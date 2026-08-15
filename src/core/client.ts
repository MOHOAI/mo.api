import { ModelNotFoundError, RuntimeUnavailableError, ValidationError } from "./errors.js";
import { validateGenerateOptions } from "./validation.js";
import type {
  Catalog,
  EmbeddingResult,
  GenerateOptions,
  GenerateResult,
  ModelQuery,
  ModelRef,
  ModelFile,
  MoAIOptions,
  RuntimeAdapter,
  RuntimeHealth,
} from "../models/types.js";

export class MoAIClient {
  readonly catalog: Catalog | undefined;
  private readonly runtimes = new Map<string, RuntimeAdapter>();
  private readonly defaultRuntime: string | undefined;

  constructor(options: MoAIOptions = {}) {
    this.catalog = options.catalog;
    this.defaultRuntime = options.defaultRuntime;
    for (const runtime of options.runtimes ?? []) this.registerRuntime(runtime);
  }

  registerRuntime(runtime: RuntimeAdapter): this {
    if (!runtime.id.trim()) throw new ValidationError("Runtime id must be a non-empty string.");
    this.runtimes.set(runtime.id, runtime);
    return this;
  }

  removeRuntime(id: string): boolean {
    return this.runtimes.delete(id);
  }

  getRuntime(id?: string): RuntimeAdapter {
    const selected = id ?? this.defaultRuntime;
    if (selected) {
      const runtime = this.runtimes.get(selected);
      if (!runtime) throw new RuntimeUnavailableError(selected);
      return runtime;
    }
    const first = this.runtimes.values().next().value as RuntimeAdapter | undefined;
    if (!first) throw new RuntimeUnavailableError("default", "No runtime has been configured.");
    return first;
  }

  async health(): Promise<readonly RuntimeHealth[]> {
    return Promise.all([...this.runtimes.values()].map((runtime) => runtime.health()));
  }

  async listLocalModels(runtimeId?: string): Promise<readonly ModelRef[]> {
    return this.getRuntime(runtimeId).listModels();
  }

  async searchModels(query: ModelQuery = {}, options: { readonly signal?: AbortSignal } = {}): Promise<readonly ModelRef[]> {
    const results: ModelRef[] = [];
    if (this.catalog && !query.localOnly) {
      results.push(...await this.catalog.search(query, options));
    }
    if (query.localOnly || !this.catalog) {
      const runtimes = query.source ? [...this.runtimes.values()].filter((runtime) => runtime.id === query.source) : [...this.runtimes.values()];
      const local = await Promise.all(runtimes.map((runtime) => runtime.listModels(options)));
      results.push(...local.flat());
    }
    const deduped = new Map(results.map((model) => [`${model.source}:${model.id}`, model]));
    return [...deduped.values()].slice(0, query.limit ?? 50);
  }

  async pull(model: string, runtimeId?: string, options?: Parameters<NonNullable<RuntimeAdapter["pull"]>>[1]): Promise<void> {
    const runtime = this.getRuntime(runtimeId);
    if (!runtime.pull) throw new RuntimeUnavailableError(runtime.id, `Runtime \"${runtime.id}\" does not support model downloads.`);
    await runtime.pull(model, options);
  }

  async removeModel(model: string, runtimeId?: string, options?: Parameters<NonNullable<RuntimeAdapter["remove"]>>[1]): Promise<void> {
    const runtime = this.getRuntime(runtimeId);
    if (!runtime.remove) throw new RuntimeUnavailableError(runtime.id, `Runtime "${runtime.id}" does not support model removal.`);
    await runtime.remove(model, options);
  }

  async generate(options: GenerateOptions & { readonly runtime?: string }): Promise<GenerateResult> {
    validateGenerateOptions(options);
    return this.getRuntime(options.runtime).generate(options);
  }

  async embed(model: string, inputs: readonly string[], runtimeId?: string): Promise<EmbeddingResult> {
    const runtime = this.getRuntime(runtimeId);
    if (!runtime.embed) throw new RuntimeUnavailableError(runtime.id, `Runtime \"${runtime.id}\" does not support embeddings.`);
    return runtime.embed(model, inputs);
  }

  async resolveModel(model: string, options: { readonly signal?: AbortSignal } = {}): Promise<ModelRef | null> {
    if (this.catalog) {
      const remote = await this.catalog.get(model, options);
      if (remote) return remote;
    }
    for (const runtime of this.runtimes.values()) {
      const local = (await runtime.listModels(options)).find((candidate) => candidate.id === model);
      if (local) return local;
    }
    return null;
  }

  async requireModel(model: string, options: { readonly signal?: AbortSignal } = {}): Promise<ModelRef> {
    const resolved = await this.resolveModel(model, options);
    if (!resolved) throw new ModelNotFoundError(model);
    return resolved;
  }

  async listModelFiles(model: string, options: { readonly signal?: AbortSignal } = {}): Promise<readonly ModelFile[]> {
    if (!this.catalog?.listFiles) throw new RuntimeUnavailableError("catalog", "The configured catalog does not expose model files.");
    return this.catalog.listFiles(model, options);
  }
}
