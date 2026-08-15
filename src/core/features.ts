import type { ModelCapability, ModelTask } from "../models/types.js";

const CORE_CAPABILITIES: readonly ModelCapability[] = [
  { id: "catalog.search", label: "Dynamic model discovery", task: "custom", status: "implemented" },
  { id: "catalog.filters", label: "Catalog filtering and pagination", task: "custom", status: "implemented" },
  { id: "catalog.providers", label: "Inference provider metadata", task: "custom", status: "implemented" },
  { id: "runtime.health", label: "Runtime health checks", task: "custom", status: "implemented" },
  { id: "runtime.local-no-key", label: "Local execution without API keys", task: "custom", status: "implemented" },
  { id: "runtime.model-list", label: "Local model listing", task: "custom", status: "implemented" },
  { id: "runtime.model-pull", label: "Model download with progress", task: "custom", status: "implemented" },
  { id: "generation.chat", label: "Chat completion", task: "chat", status: "implemented" },
  { id: "generation.prompt", label: "Prompt generation", task: "text-generation", status: "implemented" },
  { id: "generation.temperature", label: "Temperature control", task: "text-generation", status: "implemented" },
  { id: "generation.top-p", label: "Top-p sampling", task: "text-generation", status: "implemented" },
  { id: "generation.max-tokens", label: "Maximum token control", task: "text-generation", status: "implemented" },
  { id: "generation.stop", label: "Stop sequences", task: "text-generation", status: "implemented" },
  { id: "generation.json", label: "JSON response mode", task: "text-generation", status: "implemented" },
  { id: "generation.tools", label: "Tool payload forwarding", task: "chat", status: "implemented" },
  { id: "embeddings.batch", label: "Batch embeddings", task: "embedding", status: "implemented" },
  { id: "adapter.ollama", label: "Ollama adapter", task: "custom", status: "implemented" },
  { id: "adapter.openai-compatible", label: "OpenAI-compatible adapter", task: "custom", status: "implemented" },
  { id: "adapter.llama-cpp", label: "llama.cpp compatibility through OpenAI adapter", task: "custom", status: "implemented" },
  { id: "adapter.custom", label: "Custom adapter registration", task: "custom", status: "implemented" },
  { id: "errors.typed", label: "Typed error categories", task: "custom", status: "implemented" },
  { id: "security.no-secrets", label: "No embedded credentials", task: "custom", status: "implemented" },
  { id: "typescript.types", label: "Generated TypeScript declarations", task: "custom", status: "implemented" },
  { id: "runtime.abort", label: "AbortSignal support", task: "custom", status: "implemented" },
  { id: "tasks.vision", label: "Vision task model metadata", task: "vision", status: "experimental" },
  { id: "tasks.image", label: "Image-generation model metadata", task: "image-generation", status: "experimental" },
  { id: "tasks.audio", label: "Audio task model metadata", task: "speech-to-text", status: "experimental" },
  { id: "tasks.video", label: "Video task model metadata", task: "video-generation", status: "experimental" },
  { id: "routing.provider-aware", label: "Provider-aware catalog routing", task: "custom", status: "experimental" },
  { id: "licensing.metadata", label: "License metadata exposure", task: "custom", status: "experimental" },
];

export class FeatureRegistry {
  private readonly features = new Map<string, ModelCapability>(CORE_CAPABILITIES.map((feature) => [feature.id, feature]));

  list(): readonly ModelCapability[] {
    return [...this.features.values()];
  }

  get(id: string): ModelCapability | undefined {
    return this.features.get(id);
  }

  register(feature: ModelCapability): this {
    if (!feature.id.trim()) throw new Error("Feature id must be a non-empty string.");
    this.features.set(feature.id, feature);
    return this;
  }

  byTask(task: ModelTask): readonly ModelCapability[] {
    return this.list().filter((feature) => feature.task === task);
  }
}

export const features = new FeatureRegistry();
