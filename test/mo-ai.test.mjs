import test from "node:test";
import assert from "node:assert/strict";
import {
  AdapterError,
  FeatureRegistry,
  HuggingFaceCatalog,
  MoAIClient,
  ModelNotFoundError,
  OllamaRuntime,
  OpenAICompatibleRuntime,
  ValidationError,
  features,
} from "../dist/index.js";

function response(body, status = 200, headers = { "content-type": "application/json" }) {
  return new Response(typeof body === "string" ? body : JSON.stringify(body), { status, headers });
}

test("public exports expose the core building blocks", () => {
  assert.equal(typeof MoAIClient, "function");
  assert.equal(typeof OllamaRuntime, "function");
  assert.equal(typeof OpenAICompatibleRuntime, "function");
  assert.ok(features.list().length >= 20);
});

test("FeatureRegistry can be extended without changing the core", () => {
  const registry = new FeatureRegistry();
  registry.register({ id: "test.custom", label: "Test", task: "custom", status: "implemented" });
  assert.equal(registry.get("test.custom")?.label, "Test");
});

test("MoAIClient rejects invalid generation input", async () => {
  const client = new MoAIClient({ runtimes: [] });
  await assert.rejects(() => client.generate({ model: "", prompt: "hello" }), ValidationError);
  await assert.rejects(() => client.generate({ model: "model" }), ValidationError);
});

test("OpenAI-compatible runtime normalizes chat completions", async () => {
  const runtime = new OpenAICompatibleRuntime({
    id: "fake-local",
    baseUrl: "http://local.test",
    fetch: async (input) => {
      const url = String(input);
      if (url.endsWith("/v1/chat/completions")) {
        return response({ id: "1", model: "tiny", choices: [{ message: { content: "hello" }, finish_reason: "stop" }] });
      }
      if (url.endsWith("/v1/models")) return response({ data: [{ id: "tiny", owned_by: "test" }] });
      return response({ data: [] });
    },
  });
  assert.equal((await runtime.listModels())[0].id, "tiny");
  const result = await runtime.generate({ model: "tiny", prompt: "hi" });
  assert.equal(result.text, "hello");
});

test("Ollama runtime normalizes local tags and chat responses", async () => {
  const runtime = new OllamaRuntime({
    baseUrl: "http://ollama.test",
    fetch: async (input) => {
      const url = String(input);
      if (url.endsWith("/api/version")) return response({ version: "0.1" });
      if (url.endsWith("/api/tags")) return response({ models: [{ name: "llama3" }] });
      if (url.endsWith("/api/chat")) return response({ model: "llama3", message: { content: "local answer" } });
      return response({});
    },
  });
  assert.equal((await runtime.health()).available, true);
  assert.equal((await runtime.listModels())[0].source, "ollama");
  assert.equal((await runtime.generate({ model: "llama3", prompt: "hi" })).text, "local answer");
});

test("Hugging Face catalog applies query parameters and maps metadata", async () => {
  let requested;
  const catalog = new HuggingFaceCatalog({
    baseUrl: "https://hf.test",
    fetch: async (input) => {
      requested = String(input);
      return response([{ id: "org/model", pipeline_tag: "text-generation", tags: ["open"] }]);
    },
  });
  const models = await catalog.search({ search: "model", pipelineTag: "text-generation", limit: 5 });
  assert.match(requested, /pipeline_tag=text-generation/);
  assert.equal(models[0].id, "org/model");
  assert.equal(models[0].pipelineTag, "text-generation");
});

test("MoAIClient resolves local models and reports missing models", async () => {
  const adapter = {
    id: "fake",
    supportsNoKeyExecution: true,
    health: async () => ({ runtime: "fake", available: true }),
    listModels: async () => [{ id: "local", source: "custom", tags: [] }],
    generate: async (options) => ({ id: "1", model: options.model, text: "ok" }),
  };
  const client = new MoAIClient({ runtimes: [adapter] });
  assert.equal((await client.requireModel("local")).id, "local");
  await assert.rejects(() => client.requireModel("missing"), ModelNotFoundError);
});

test("HTTP errors become typed adapter errors", async () => {
  const runtime = new OpenAICompatibleRuntime({ baseUrl: "http://local.test", fetch: async () => response({ error: "bad" }, 500) });
  await assert.rejects(() => runtime.listModels(), AdapterError);
});

import { EnvironmentCredentialResolver, ProviderRegistry, providerCatalog, providerCatalogStats } from "../dist/index.js";

test("provider catalog contains the promised multi-source directory", () => {
  assert.ok(providerCatalogStats.total > 400);
  assert.equal(providerCatalog.length, providerCatalogStats.total);
  assert.ok(providerCatalog.some((entry) => entry.authMode === "no-key-local"));
  assert.ok(providerCatalog.some((entry) => entry.kind === "library"));
});

test("ProviderRegistry filters free and no-key entries", () => {
  const registry = new ProviderRegistry({ entries: [
    { id: "provider:local", name: "Local", kind: "runtime", authMode: "no-key-local", noKey: true, support: "adapter", capabilities: ["chat"], tags: ["local"] },
    { id: "provider:cloud", name: "Cloud", kind: "provider", authMode: "api-key", freeTier: false, support: "openai-compatible", capabilities: ["chat"], tags: ["cloud"] },
  ] });
  assert.equal(registry.search({ noKeyOnly: true }).length, 1);
  assert.equal(registry.search({ freeOnly: true }).length, 0);
  assert.equal(registry.stats().total, 2);
});

test("credential resolution uses explicit keys before environment and never persists them", () => {
  const resolver = new EnvironmentCredentialResolver();
  const provider = { id: "provider:test", name: "Test", kind: "provider", authMode: "api-key", envVars: ["TEST_API_KEY"], support: "adapter", capabilities: ["chat"], tags: [] };
  assert.deepEqual(resolver.resolve(provider, { apiKey: "explicit", env: { TEST_API_KEY: "env" } }), { providerId: "provider:test", apiKey: "explicit", source: "explicit" });
  assert.deepEqual(resolver.resolve(provider, { env: { TEST_API_KEY: "env" } }), { providerId: "provider:test", apiKey: "env", source: "environment", envVar: "TEST_API_KEY" });
  assert.deepEqual(resolver.resolve(provider, { env: {} }), { providerId: "provider:test", source: "none" });
});
