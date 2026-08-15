import type {
  AuthMode,
  CredentialResolution,
  CredentialResolver,
  ProviderCatalogEntry,
  ProviderQuery,
  ProviderRegistryOptions,
} from "../models/types.js";
import { providerCatalog } from "../catalog/generated.js";

function normalize(value: string | undefined): string {
  return value?.trim().toLocaleLowerCase() ?? "";
}

function matches(entry: ProviderCatalogEntry, query: ProviderQuery): boolean {
  const haystack = [entry.id, entry.name, entry.description, ...(entry.tags ?? [])].filter(Boolean).join(" ").toLocaleLowerCase();
  if (query.search && !haystack.includes(normalize(query.search))) return false;
  if (query.kind && entry.kind !== query.kind) return false;
  if (query.authMode && entry.authMode !== query.authMode) return false;
  if (query.support && entry.support !== query.support) return false;
  if (query.freeOnly && !entry.freeTier) return false;
  if (query.noKeyOnly && !entry.noKey) return false;
  if (query.capability && !entry.capabilities.includes(query.capability)) return false;
  return true;
}

export class EnvironmentCredentialResolver implements CredentialResolver {
  resolve(provider: ProviderCatalogEntry, options: { readonly apiKey?: string; readonly env?: Readonly<Record<string, string | undefined>> } = {}): CredentialResolution {
    if (options.apiKey?.trim()) {
      return { providerId: provider.id, apiKey: options.apiKey, source: "explicit" };
    }
    const env = options.env ?? process.env;
    for (const envVar of provider.envVars ?? []) {
      const value = env[envVar];
      if (value?.trim()) return { providerId: provider.id, apiKey: value, source: "environment", envVar };
    }
    return { providerId: provider.id, source: "none" };
  }
}

export class ProviderRegistry {
  readonly entries: readonly ProviderCatalogEntry[];
  readonly credentials: CredentialResolver;

  constructor(options: ProviderRegistryOptions = {}) {
    this.entries = options.entries ?? providerCatalog;
    this.credentials = options.credentialResolver ?? new EnvironmentCredentialResolver();
  }

  get(id: string): ProviderCatalogEntry | undefined {
    return this.entries.find((entry) => entry.id === id || entry.id === `provider:${id}` || entry.name.toLocaleLowerCase() === id.toLocaleLowerCase());
  }

  search(query: ProviderQuery = {}): readonly ProviderCatalogEntry[] {
    const offset = Math.max(0, query.offset ?? 0);
    const limit = Math.max(0, query.limit ?? 50);
    return this.entries.filter((entry) => matches(entry, query)).slice(offset, offset + limit);
  }

  resolveCredentials(id: string, options: { readonly apiKey?: string; readonly env?: Readonly<Record<string, string | undefined>> } = {}): CredentialResolution {
    const provider = this.get(id);
    if (!provider) throw new Error(`Unknown provider: ${id}`);
    return this.credentials.resolve(provider, options);
  }

  stats(): { readonly total: number; readonly byKind: Readonly<Record<string, number>>; readonly noKey: number; readonly freeTier: number } {
    const byKind: Record<string, number> = {};
    for (const entry of this.entries) byKind[entry.kind] = (byKind[entry.kind] ?? 0) + 1;
    return {
      total: this.entries.length,
      byKind,
      noKey: this.entries.filter((entry) => entry.noKey).length,
      freeTier: this.entries.filter((entry) => entry.freeTier).length,
    };
  }
}

export const providers = new ProviderRegistry();
export { providerCatalog } from "../catalog/generated.js";
