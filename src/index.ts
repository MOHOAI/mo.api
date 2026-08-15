export { MoAIClient } from "./core/client.js";
export { MoAIError, ValidationError, RuntimeUnavailableError, ModelNotFoundError, AdapterError } from "./core/errors.js";
export { HuggingFaceCatalog } from "./catalog/huggingface.js";
export { OllamaRuntime } from "./runtimes/ollama.js";
export { OpenAICompatibleRuntime } from "./runtimes/openai-compatible.js";
export type { HuggingFaceCatalogOptions } from "./catalog/huggingface.js";
export type { OpenAICompatibleOptions } from "./runtimes/openai-compatible.js";
export type {
  Catalog,
  ChatMessage,
  DownloadProgress,
  EmbeddingResult,
  GenerateOptions,
  GenerateResult,
  ModelCapability,
  ModelFile,
  ModelQuery,
  ModelRef,
  ModelSource,
  ModelTask,
  MoAIOptions,
  ProviderInfo,
  AuthMode,
  CatalogSupport,
  CredentialResolution,
  CredentialResolver,
  ProviderCatalogEntry,
  ProviderKind,
  ProviderQuery,
  ProviderRegistryOptions,
  RuntimeAdapter,
  RuntimeHealth,
} from "./models/types.js";

export const version = "0.2.0";
export { FeatureRegistry, features } from "./core/features.js";
export { EnvironmentCredentialResolver, ProviderRegistry, providers, providerCatalog } from "./providers/registry.js";
export { providerCatalogStats } from "./catalog/generated.js";
