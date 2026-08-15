import { AdapterError } from "../core/errors.js";
import { joinUrl } from "../core/validation.js";
import type { Catalog, ModelFile, ModelQuery, ModelRef, ProviderInfo } from "../models/types.js";

export interface HuggingFaceCatalogOptions {
  readonly baseUrl?: string;
  readonly token?: string;
  readonly defaultLimit?: number;
  readonly fetch?: typeof globalThis.fetch;
}

type HuggingFaceModel = {
  id?: string;
  modelId?: string;
  author?: string;
  pipeline_tag?: string;
  tags?: string[];
  downloads?: number;
  likes?: number;
  private?: boolean;
  gated?: boolean | string;
  lastModified?: string;
  last_modified?: string;
  inference?: string;
  inferenceProviderMapping?: Record<string, {
    status?: string;
    providerId?: string;
    task?: string;
  }>;
  cardData?: { license?: string };
  license?: string;
};

type HuggingFaceTreeEntry = {
  type?: string;
  path?: string;
  size?: number;
  oid?: string;
  lfs?: { size?: number };
};

export class HuggingFaceCatalog implements Catalog {
  private readonly baseUrl: string;
  private readonly token: string | undefined;
  private readonly defaultLimit: number;
  private readonly http: typeof globalThis.fetch;

  constructor(options: HuggingFaceCatalogOptions = {}) {
    this.baseUrl = (options.baseUrl ?? "https://huggingface.co").replace(/\/$/, "");
    this.token = options.token;
    this.defaultLimit = options.defaultLimit ?? 20;
    this.http = options.fetch ?? globalThis.fetch;
    if (!this.http) throw new AdapterError("A fetch implementation is required.");
  }

  private headers(): Record<string, string> {
    return {
      accept: "application/json",
      ...(this.token ? { authorization: `Bearer ${this.token}` } : {}),
    };
  }

  async search(query: ModelQuery = {}, options: { readonly signal?: AbortSignal } = {}): Promise<readonly ModelRef[]> {
    const url = new URL(joinUrl(this.baseUrl, "/api/models"));
    if (query.search) url.searchParams.set("search", query.search);
    if (query.pipelineTag) url.searchParams.set("pipeline_tag", query.pipelineTag);
    if (query.provider) url.searchParams.set("inference_provider", query.provider);
    if (query.sort) url.searchParams.set("sort", query.sort === "lastModified" ? "lastModified" : query.sort);
    url.searchParams.set("limit", String(Math.min(Math.max(query.limit ?? this.defaultLimit, 1), 100)));
    if (query.offset) url.searchParams.set("offset", String(Math.max(query.offset, 0)));
    const response = await this.http(url, {
      method: "GET",
      headers: this.headers(),
      ...(options.signal ? { signal: options.signal } : {}),
    });
    if (!response.ok) throw new AdapterError(`Hugging Face catalog request failed with HTTP ${response.status}.`);
    const body = await response.json() as unknown;
    if (!Array.isArray(body)) throw new AdapterError("Hugging Face returned an unexpected catalog response.");
    const models = body as HuggingFaceModel[];
    return models.flatMap((model) => this.toModelRef(model));
  }

  async get(id: string, options: { readonly signal?: AbortSignal } = {}): Promise<ModelRef | null> {
    const modelId = id.trim();
    if (!modelId) throw new AdapterError("A model id is required.");
    const response = await this.http(joinUrl(this.baseUrl, `/api/models/${encodeURIComponent(modelId)}`), {
      method: "GET",
      headers: this.headers(),
      ...(options.signal ? { signal: options.signal } : {}),
    });
    if (response.status === 404) return null;
    if (!response.ok) throw new AdapterError(`Hugging Face model request failed with HTTP ${response.status}.`);
    return this.toModelRef(await response.json() as HuggingFaceModel)[0] ?? null;
  }

  async listFiles(id: string, options: { readonly signal?: AbortSignal } = {}): Promise<readonly ModelFile[]> {
    const modelId = id.trim();
    if (!modelId) throw new AdapterError("A model id is required.");
    const response = await this.http(joinUrl(this.baseUrl, `/api/models/${encodeURIComponent(modelId)}/tree/main?recursive=true`), {
      method: "GET",
      headers: this.headers(),
      ...(options.signal ? { signal: options.signal } : {}),
    });
    if (!response.ok) throw new AdapterError(`Hugging Face file request failed with HTTP ${response.status}.`);
    const body = await response.json() as unknown;
    if (!Array.isArray(body)) throw new AdapterError("Hugging Face returned an unexpected model file response.");
    return (body as HuggingFaceTreeEntry[]).flatMap((entry) => {
      if (entry.type !== "file" || !entry.path) return [];
      const path = entry.path;
      const name = path.split("/").at(-1) ?? path;
      const suffix = name.includes(".") ? name.split(".").at(-1)?.toLowerCase() : undefined;
      return [{
        path,
        name,
        format: suffix ?? "other",
        ...(entry.lfs?.size ?? entry.size ? { size: entry.lfs?.size ?? entry.size } : {}),
        ...(entry.oid ? { oid: entry.oid } : {}),
        ...(entry.lfs ? { lfs: true } : {}),
        downloadUrl: `${this.baseUrl}/${modelId}/resolve/main/${path.split("/").map(encodeURIComponent).join("/")}`,
      }];
    });
  }

  private toModelRef(model: HuggingFaceModel): readonly [ModelRef] | readonly [] {
    const id = model.id ?? model.modelId;
    if (!id) return [];
    const mappings = model.inferenceProviderMapping ?? {};
    const providers: ProviderInfo[] = Object.entries(mappings).map(([provider, info]) => {
      if (info.status) return { id: provider, status: info.status as NonNullable<ProviderInfo["status"]> };
      return { id: provider };
    });
    return [{
      id,
      source: "huggingface",
      ...(model.author ? { author: model.author } : {}),
      ...(model.pipeline_tag ? { pipelineTag: model.pipeline_tag } : {}),
      ...(model.cardData?.license ?? model.license ? { license: model.cardData?.license ?? model.license } : {}),
      tags: model.tags ?? [],
      ...(model.downloads !== undefined ? { downloads: model.downloads } : {}),
      ...(model.likes !== undefined ? { likes: model.likes } : {}),
      ...(model.private !== undefined ? { private: model.private } : {}),
      ...(model.gated !== undefined ? { gated: Boolean(model.gated) } : {}),
      ...(model.lastModified ?? model.last_modified ? { lastModified: model.lastModified ?? model.last_modified } : {}),
      ...(providers.length ? { providers } : {}),
      metadata: {
        ...(model.inference ? { inference: model.inference } : {}),
        ...(Object.keys(mappings).length ? { inferenceProviderMapping: mappings } : {}),
      },
    }];
  }
}
