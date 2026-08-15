import { AdapterError } from "../core/errors.js";
import { joinUrl, parseJsonResponse, requiredString, validateGenerateOptions } from "../core/validation.js";
import type {
  EmbeddingResult,
  GenerateOptions,
  GenerateResult,
  ModelRef,
  RuntimeAdapter,
  RuntimeHealth,
  DownloadProgress,
} from "../models/types.js";

interface OllamaOptions {
  readonly id?: string;
  readonly baseUrl?: string;
  readonly fetch?: typeof globalThis.fetch;
}

type OllamaModel = {
  name?: string;
  model?: string;
  modified_at?: string;
  size?: number;
  digest?: string;
  details?: Record<string, unknown>;
};

export class OllamaRuntime implements RuntimeAdapter {
  readonly id: string;
  readonly supportsNoKeyExecution = true;
  private readonly baseUrl: string;
  private readonly http: typeof globalThis.fetch;

  constructor(options: OllamaOptions = {}) {
    this.id = options.id ?? "ollama";
    this.baseUrl = (options.baseUrl ?? "http://127.0.0.1:11434").replace(/\/$/, "");
    this.http = options.fetch ?? globalThis.fetch;
    if (!this.http) throw new AdapterError("A fetch implementation is required.");
  }

  async health(options: { readonly signal?: AbortSignal } = {}): Promise<RuntimeHealth> {
    try {
      const response = await this.http(joinUrl(this.baseUrl, "/api/version"), {
        method: "GET",
        ...(options.signal ? { signal: options.signal } : {}),
      });
      const body = await parseJsonResponse(response) as { version?: string };
      return {
        runtime: this.id,
        available: true,
        ...(body.version ? { version: body.version } : {}),
      };
    } catch (error) {
      return {
        runtime: this.id,
        available: false,
        message: error instanceof Error ? error.message : String(error),
      };
    }
  }

  async listModels(options: { readonly signal?: AbortSignal } = {}): Promise<readonly ModelRef[]> {
    const response = await this.http(joinUrl(this.baseUrl, "/api/tags"), {
      method: "GET",
      ...(options.signal ? { signal: options.signal } : {}),
    });
    const body = await parseJsonResponse(response) as { models?: OllamaModel[] };
    return (body.models ?? []).map((model) => {
      const id = model.name ?? model.model;
      if (!id) throw new AdapterError("Ollama returned a model without a name.");
      return {
        id,
        name: id,
        source: "ollama" as const,
        tags: ["local", "ollama"],
        ...(model.modified_at ? { lastModified: model.modified_at } : {}),
        metadata: {
          ...(model.size !== undefined ? { size: model.size } : {}),
          ...(model.digest ? { digest: model.digest } : {}),
          ...(model.details ? { details: model.details } : {}),
        },
      };
    });
  }

  async pull(model: string, options: { readonly signal?: AbortSignal; readonly onProgress?: (progress: DownloadProgress) => void } = {}): Promise<void> {
    const modelId = requiredString(model, "model");
    const response = await this.http(joinUrl(this.baseUrl, "/api/pull"), {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ model: modelId, stream: true }),
      ...(options.signal ? { signal: options.signal } : {}),
    });
    if (!response.ok) {
      await parseJsonResponse(response);
      return;
    }
    if (!response.body) return;
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    try {
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.trim()) continue;
          const payload = JSON.parse(line) as DownloadProgress & { error?: string };
          options.onProgress?.(payload);
          if (payload.error) {
            throw new AdapterError(payload.error);
          }
        }
      }
    } finally {
      reader.releaseLock();
    }
  }

  async remove(model: string, options: { readonly signal?: AbortSignal } = {}): Promise<void> {
    const modelId = requiredString(model, "model");
    const response = await this.http(joinUrl(this.baseUrl, "/api/delete"), {
      method: "DELETE",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ model: modelId }),
      ...(options.signal ? { signal: options.signal } : {}),
    });
    if (!response.ok) await parseJsonResponse(response);
  }

  async generate(options: GenerateOptions): Promise<GenerateResult> {
    validateGenerateOptions(options);
    const messages = options.messages?.map((message) => ({ role: message.role, content: message.content }));
    const generationOptions = {
      ...(options.temperature !== undefined ? { temperature: options.temperature } : {}),
      ...(options.maxTokens !== undefined ? { num_predict: options.maxTokens } : {}),
      ...(options.topP !== undefined ? { top_p: options.topP } : {}),
    };
    const body = {
      model: options.model,
      ...(messages?.length ? { messages } : { prompt: options.prompt }),
      stream: false,
      ...(Object.keys(generationOptions).length ? { options: generationOptions } : {}),
      ...(options.responseFormat === "json" ? { format: "json" } : {}),
    };
    const response = await this.http(joinUrl(this.baseUrl, "/api/chat"), {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
      ...(options.signal ? { signal: options.signal } : {}),
    });
    const result = await parseJsonResponse(response) as {
      model?: string;
      message?: { content?: string };
      response?: string;
      done_reason?: string;
      prompt_eval_count?: number;
      eval_count?: number;
    };
    return {
      id: `ollama-${Date.now().toString(36)}`,
      model: result.model ?? options.model,
      text: result.message?.content ?? result.response ?? "",
      ...(result.done_reason ? { finishReason: result.done_reason } : {}),
      ...((result.prompt_eval_count !== undefined || result.eval_count !== undefined) ? {
        usage: {
          ...(result.prompt_eval_count !== undefined ? { promptTokens: result.prompt_eval_count } : {}),
          ...(result.eval_count !== undefined ? { completionTokens: result.eval_count } : {}),
          ...((result.prompt_eval_count !== undefined && result.eval_count !== undefined) ? { totalTokens: result.prompt_eval_count + result.eval_count } : {}),
        },
      } : {}),
      raw: result,
    };
  }

  async embed(model: string, inputs: readonly string[], options: { readonly signal?: AbortSignal } = {}): Promise<EmbeddingResult> {
    const modelId = requiredString(model, "model");
    if (!inputs.length) throw new AdapterError("At least one input is required for embeddings.");
    const response = await this.http(joinUrl(this.baseUrl, "/api/embed"), {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ model: modelId, input: inputs }),
      ...(options.signal ? { signal: options.signal } : {}),
    });
    const result = await parseJsonResponse(response) as { model?: string; embeddings?: number[][] };
    return {
      model: result.model ?? modelId,
      embeddings: result.embeddings ?? [],
      raw: result,
    };
  }
}
