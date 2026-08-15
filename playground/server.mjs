import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const catalogPath = path.join(root, "..", "dist", "catalog", "generated.js");
const port = Number(process.env.PORT ?? 4173);

function json(res, status, body) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", "access-control-allow-origin": "http://localhost:" + port });
  res.end(JSON.stringify(body));
}
function readBody(req) {
  return new Promise((resolve, reject) => { let data = ""; req.on("data", chunk => { data += chunk; if (data.length > 1_000_000) req.destroy(); }); req.on("end", () => resolve(JSON.parse(data || "{}"))); req.on("error", reject); });
}
function joinUrl(base, suffix) { return base.replace(/\/$/, "") + suffix; }

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === "GET" && req.url === "/api/catalog") {
      const { providerCatalog, providerCatalogStats } = await import(catalogPath);
      return json(res, 200, { entries: providerCatalog, stats: providerCatalogStats });
    }
    if (req.method === "POST" && req.url === "/api/generate") {
      const body = await readBody(req);
      if (typeof body.baseUrl !== "string" || typeof body.model !== "string" || typeof body.prompt !== "string") return json(res, 400, { error: "baseUrl, model, and prompt are required" });
      const headers = { accept: "application/json", "content-type": "application/json", ...(body.apiKey ? { authorization: `Bearer ${body.apiKey}` } : {}) };
      const upstream = await fetch(joinUrl(body.baseUrl, "/v1/chat/completions"), { method: "POST", headers, body: JSON.stringify({ model: body.model, messages: [{ role: "user", content: body.prompt }], stream: false }) });
      const raw = await upstream.text();
      let data; try { data = JSON.parse(raw); } catch { data = { error: raw }; }
      if (!upstream.ok) return json(res, upstream.status, { error: data?.error?.message ?? data?.error ?? `Upstream HTTP ${upstream.status}`, raw: data });
      const text = data?.choices?.[0]?.message?.content ?? "";
      return json(res, 200, { text, model: data?.model ?? body.model, usage: data?.usage, raw: data });
    }
    if (req.method === "GET" && (req.url === "/" || req.url === "/index.html")) {
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      return res.end(fs.readFileSync(path.join(root, "index.html")));
    }
    return json(res, 404, { error: "Not found" });
  } catch (error) { return json(res, 500, { error: error instanceof Error ? error.message : String(error) }); }
});
server.listen(port, "127.0.0.1", () => console.log(`mo.api playground: http://127.0.0.1:${port}`));
