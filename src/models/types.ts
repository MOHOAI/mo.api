export type ModelTask =
  | "chat"
  | "text-generation"
  | "code-generation"
  | "vision"
  | "embedding"
  | "reranking"
  | "image-generation"
  | "speech-to-text"
  | "text-to-speech"
  | "video-generation"
  | "classification"
  | "summarization"
  | "translation"
  | "custom";

export type ModelSource = "huggingface" | "ollama" | "llama.cpp" | "openai-compatible" | "custom" | "provider";

export type ProviderKind = "provider" | "library" | "runtime" | "gateway";
export type AuthMode = "api-key" | "oauth" | "no-key-local" | "no-key-public" | "free-tier" | "trial" | "custom" | "unknown";
export type CatalogSupport = "adapter" | "openai-compatible" | "catalog-only";

export interface ProviderCatalogEntry {
  readonly id: string;
  readonly name: string;
  readonly kind: ProviderKind;
  readonly description?: string;
  readonly sourceUrl?: string;
  readonly docsUrl?: string;
  readonly authMode: AuthMode;
  readonly envVars?: readonly string[];
  readonly freeTier?: boolean;
  readonly noKey?: boolean;
  readonly support: CatalogSupport;
  readonly capabilities: readonly ModelTask[];
  readonly tags: readonly string[];
  readonly lastVerified?: string;
}

export interface ProviderQuery {
  readonly search?: string;
  readonly kind?: ProviderKind;
  readonly authMode?: AuthMode;
  readonly freeOnly?: boolean;
  readonly noKeyOnly?: boolean;
  readonly support?: CatalogSupport;
  readonly capability?: ModelTask;
  readonly limit?: number;
  readonly offset?: number;
}

export interface CredentialResolution {
  readonly providerId: string;
  readonly apiKey?: string;
  readonly source: "explicit" | "environment" | "none";
  readonly envVar?: string;
}

export interface CredentialResolver {
  resolve(provider: ProviderCatalogEntry, options?: { readonly apiKey?: string; readonly env?: Readonly<Record<string, string | undefined>> }): CredentialResolution;
}

export interface ProviderRegistryOptions {
  readonly entries?: readonly ProviderCatalogEntry[];
  readonly credentialResolver?: CredentialResolver;
}

export interface ModelCapability {
  readonly id: string;
  readonly label: string;
  readonly task: ModelTask;
  readonly status: "implemented" | "experimental" | "planned";
}

export interface ModelRef {
  readonly id: string;
  readonly source: ModelSource;
  readonly task?: ModelTask;
  readonly name?: string;
  readonly author?: string;
  readonly license?: string;
  readonly pipelineTag?: string;
  readonly tags: readonly string[];
  readonly downloads?: number;
  readonly likes?: number;
  readonly private?: boolean;
  readonly gated?: boolean;
  readonly lastModified?: string;
  readonly providers?: readonly ProviderInfo[];
  readonly metadata?: Readonly<Record<string, unknown>>;
}

export interface ModelFile {
  readonly path: string;
  readonly name: string;
  readonly format: string;
  readonly size?: number;
  readonly oid?: string;
  readonly lfs?: boolean;
  readonly downloadUrl: string;
}

export interface ProviderInfo {
  readonly id: string;
  readonly status?: "live" | "staging" | "error" | "unknown";
  readonly isFree?: boolean;
  readonly contextLength?: number;
  readonly supportsTools?: boolean;
  readonly supportsStructuredOutput?: boolean;
  readonly inputPricePerMillionTokens?: number;
  readonly outputPricePerMillionTokens?: number;
}

export interface ModelQuery {
  readonly search?: string;
  readonly source?: ModelSource;
  readonly task?: ModelTask;
  readonly pipelineTag?: string;
  readonly provider?: string;
  readonly freeOnly?: boolean;
  readonly localOnly?: boolean;
  readonly limit?: number;
  readonly offset?: number;
  readonly sort?: "downloads" | "likes" | "lastModified" | "trending";
}

export interface ChatMessage {
  readonly role: "system" | "user" | "assistant" | "tool";
  readonly content: string;
  readonly name?: string;
}

export interface GenerateOptions {
  readonly model: string;
  readonly messages?: readonly ChatMessage[];
  readonly prompt?: string;
  readonly temperature?: number;
  readonly maxTokens?: number;
  readonly topP?: number;
  readonly stop?: readonly string[];
  readonly stream?: boolean;
  readonly responseFormat?: "text" | "json";
  readonly tools?: readonly unknown[];
  readonly signal?: AbortSignal;
}

export interface GenerateResult {
  readonly id: string;
  readonly model: string;
  readonly text: string;
  readonly finishReason?: string;
  readonly usage?: {
    readonly promptTokens?: number;
    readonly completionTokens?: number;
    readonly totalTokens?: number;
  };
  readonly raw?: unknown;
}

export interface EmbeddingResult {
  readonly model: string;
  readonly embeddings: readonly (readonly number[])[];
  readonly usage?: Readonly<Record<string, number>>;
  readonly raw?: unknown;
}

export interface RuntimeHealth {
  readonly runtime: string;
  readonly available: boolean;
  readonly version?: string;
  readonly message?: string;
}

export interface RuntimeAdapter {
  readonly id: string;
  readonly supportsNoKeyExecution: boolean;
  health(options?: { readonly signal?: AbortSignal }): Promise<RuntimeHealth>;
  listModels(options?: { readonly signal?: AbortSignal }): Promise<readonly ModelRef[]>;
  pull?(model: string, options?: { readonly signal?: AbortSignal; readonly onProgress?: (progress: DownloadProgress) => void }): Promise<void>;
  remove?(model: string, options?: { readonly signal?: AbortSignal }): Promise<void>;
  generate(options: GenerateOptions): Promise<GenerateResult>;
  embed?(model: string, inputs: readonly string[], options?: { readonly signal?: AbortSignal }): Promise<EmbeddingResult>;
}

export interface DownloadProgress {
  readonly status: string;
  readonly completed?: number;
  readonly total?: number;
  readonly digest?: string;
}

export interface Catalog {
  search(query?: ModelQuery, options?: { readonly signal?: AbortSignal }): Promise<readonly ModelRef[]>;
  get(id: string, options?: { readonly signal?: AbortSignal }): Promise<ModelRef | null>;
  listFiles?(id: string, options?: { readonly signal?: AbortSignal }): Promise<readonly ModelFile[]>;
}

export interface MoAIOptions {
  readonly catalog?: Catalog;
  readonly runtimes?: readonly RuntimeAdapter[];
  readonly defaultRuntime?: string;
  readonly fetch?: typeof globalThis.fetch;
}
