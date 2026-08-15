import { AdapterError } from "../core/errors.js";
import { joinUrl, parseJsonResponse, requiredString, validateGenerateOptions } from "../core/validation.js";
import type { EmbeddingResult, GenerateOptions, GenerateResult, ModelRef, RuntimeAdapter, RuntimeHealth } from "../models/types.js";

export interface OpenAICompatibleOptions {
  readonly id?: string;
  readonly baseUrl: string;
  readonly apiKey?: string;
  readonly headers?: Readonly<Record<string, string>>;
  readonly source?: ModelRef["source"];
  readonly fetch?: typeof globalThis.fetch;
}

type OpenAIModel = { id?: string; owned_by?: string; created?: number };

export class OpenAICompatibleRuntime implements RuntimeAdapter {
  readonly id: string;
  readonly supportsNoKeyExecution: boolean;
  private readonly baseUrl: string;
  private readonly apiKey: string | undefined;
  private readonly headers: Readonly<Record<string, string>>;
  private readonly source: ModelRef["source"];
  private readonly http: typeof globalThis.fetch;

  constructor(options: OpenAICompatibleOptions) {
    this.id = options.id ?? "openai-compatible";
    this.supportsNoKeyExecution = !options.apiKey;
    this.baseUrl = options.baseUrl.replace(/\/$/, "");
    this.apiKey = options.apiKey;
    this.headers = options.headers ?? {};
    this.source = options.source ?? "openai-compatible";
    this.http = options.fetch ?? globalThis.fetch;
    if (!this.http) throw new AdapterError("A fetch implementation is required.");
  }

  private requestHeaders(): Record<string, string> {
    return {
      accept: "application/json",
      "content-type": "application/json",
      ...this.headers,
      ...(this.apiKey ? { authorization: `Bearer ${this.apiKey}` } : {}),
    };
  }

  async health(options: { readonly signal?: AbortSignal } = {}): Promise<RuntimeHealth> {
    try {
      const response = await this.http(joinUrl(this.baseUrl, "/v1/models"), {
        method: "GET",
        headers: this.requestHeaders(),
        ...(options.signal ? { signal: options.signal } : {}),
      });
      await parseJsonResponse(response);
      return { runtime: this.id, available: true };
    } catch (error) {
      return { runtime: this.id, available: false, message: error instanceof Error ? error.message : String(error) };
    }
  }

  async listModels(options: { readonly signal?: AbortSignal } = {}): Promise<readonly ModelRef[]> {
    const response = await this.http(joinUrl(this.baseUrl, "/v1/models"), {
      method: "GET",
      headers: this.requestHeaders(),
      ...(options.signal ? { signal: options.signal } : {}),
    });
    const body = await parseJsonResponse(response) as { data?: OpenAIModel[] };
    return (body.data ?? []).flatMap((model) => {
      if (!model.id) return [];
      return [{
        id: model.id,
        name: model.id,
        source: this.source,
        tags: ["openai-compatible", this.id],
        ...(model.owned_by ? { author: model.owned_by } : {}),
        ...(model.created ? { metadata: { created: model.created } } : {}),
      }];
    });
  }

  async generate(options: GenerateOptions): Promise<GenerateResult> {
    validateGenerateOptions(options);
    const messages = options.messages?.map((message) => ({ role: message.role, content: message.content }));
    const fallbackMessages = options.prompt ? [{ role: "user" as const, content: options.prompt }] : undefined;
    const requestBody = {
      model: options.model,
      messages: messages ?? fallbackMessages,
      ...(options.temperature !== undefined ? { temperature: options.temperature } : {}),
      ...(options.maxTokens !== undefined ? { max_tokens: options.maxTokens } : {}),
      ...(options.topP !== undefined ? { top_p: options.topP } : {}),
      ...(options.stop?.length ? { stop: options.stop } : {}),
      ...(options.responseFormat === "json" ? { response_format: { type: "json_object" } } : {}),
      ...(options.tools?.length ? { tools: options.tools } : {}),
      stream: false,
    };
    const response = await this.http(joinUrl(this.baseUrl, "/v1/chat/completions"), {
      method: "POST",
      headers: this.requestHeaders(),
      body: JSON.stringify(requestBody),
      ...(options.signal ? { signal: options.signal } : {}),
    });
    const result = await parseJsonResponse(response) as {
      id?: string;
      model?: string;
      choices?: Array<{ message?: { content?: string }; finish_reason?: string }>;
      usage?: { prompt_tokens?: number; completion_tokens?: number; total_tokens?: number };
    };
    const choice = result.choices?.[0];
    if (!choice) throw new AdapterError("The runtime returned no completion choices.");
    return {
      id: result.id ?? `${this.id}-${Date.now().toString(36)}`,
      model: result.model ?? options.model,
      text: choice.message?.content ?? "",
      ...(choice.finish_reason ? { finishReason: choice.finish_reason } : {}),
      ...(result.usage ? {
        usage: {
          ...(result.usage.prompt_tokens !== undefined ? { promptTokens: result.usage.prompt_tokens } : {}),
          ...(result.usage.completion_tokens !== undefined ? { completionTokens: result.usage.completion_tokens } : {}),
          ...(result.usage.total_tokens !== undefined ? { totalTokens: result.usage.total_tokens } : {}),
        },
      } : {}),
      raw: result,
    };
  }

  async embed(model: string, inputs: readonly string[], options: { readonly signal?: AbortSignal } = {}): Promise<EmbeddingResult> {
    const modelId = requiredString(model, "model");
    if (!inputs.length) throw new AdapterError("At least one input is required for embeddings.");
    const response = await this.http(joinUrl(this.baseUrl, "/v1/embeddings"), {
      method: "POST",
      headers: this.requestHeaders(),
      body: JSON.stringify({ model: modelId, input: inputs }),
      ...(options.signal ? { signal: options.signal } : {}),
    });
    const result = await parseJsonResponse(response) as { model?: string; data?: Array<{ embedding?: number[] }> };
    return {
      model: result.model ?? modelId,
      embeddings: (result.data ?? []).flatMap((item) => item.embedding ? [item.embedding] : []),
      raw: result,
    };
  }
}
