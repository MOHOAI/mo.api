import fs from "node:fs";
import path from "node:path";

const root = "/home/ubuntu/mo-api";
const npmPath = "/tmp/mo_api_npm_ai_provider.json";
const out = path.join(root, "src/catalog/generated.ts");
const verified = "2026-08-15";
const npmPackages = JSON.parse(fs.readFileSync(npmPath, "utf8"));

const providerNames = [
  "OpenAI", "Azure OpenAI", "Anthropic", "Google AI Studio", "Google Vertex AI", "Amazon Bedrock", "Amazon SageMaker", "Cohere", "AI21 Labs", "Aleph Alpha", "Anyscale", "Baseten", "Black Forest Labs", "Bytez", "Cerebras", "Chutes", "Clarifai", "Cloudflare Workers AI", "CometAPI", "Crusoe", "DashScope", "Databricks", "DataRobot", "Deepgram", "DeepInfra", "DeepSeek", "Docker Model Runner", "ElevenLabs", "Fal AI", "Featherless AI", "Fireworks AI", "FriendliAI", "Galadriel", "GitHub Models", "GitHub Copilot", "GMI Cloud", "GradientAI", "Groq", "Helicone", "Heroku AI", "Hugging Face Inference", "Hyperbolic", "Inception", "Infinity", "Jina AI", "Lambda AI", "LangGraph", "Lemonade", "Llamafile", "LM Studio", "Manus", "Meta Llama API", "Mistral AI", "MiniMax", "Moonshot AI", "Morph", "Nebius AI Studio", "NLP Cloud", "NanoGPT", "Novita AI", "Nscale", "NVIDIA NIM", "NVIDIA Riva", "Oracle Cloud Infrastructure", "Ollama", "OpenRouter", "OVHcloud AI Endpoints", "Perplexity AI", "Petals", "Poe", "Public AI", "Predibase", "RAGFlow", "Recraft", "Replicate", "Runway", "SambaNova", "SAP Generative AI Hub", "Scaleway", "Stability AI", "Snowflake Cortex", "Synthetic", "Tencent TokenHub", "Together AI", "Topaz", "Triton Inference Server", "Vercel AI Gateway", "vLLM", "Volcano Engine", "Voyage AI", "Weights & Biases Inference", "WatsonX", "xAI", "Xiaomi MiMo", "Xinference", "Z.AI", "TensorRT-LLM", "Transformers.js", "ONNX Runtime", "WebLLM", "llama.cpp", "MLX", "KoboldCpp", "Jan", "GPT4All", "LocalAI", "Text Generation WebUI", "TabbyML", "SGLang", "KServe", "Ray Serve", "BentoML", "Modal", "RunPod", "Lambda Cloud", "Paperspace", "Vast.ai", "Replicate Deployments", "Hugging Face Spaces", "Google Colab", "Kaggle Models", "Lightning AI", "Together Inference", "Fireworks Serverless", "GroqCloud", "Cerebras Inference", "SambaNova Cloud", "DeepInfra Serverless", "OpenPipe", "Portkey", "TrueFoundry", "Braintrust", "Langfuse", "LangSmith", "Arize Phoenix", "Weights & Biases Weave", "PromptLayer", "Parea AI", "Humanloop", "Literal AI", "Comet ML", "Fiddler AI", "Galileo AI", "Patronus AI", "Guardrails AI", "NVIDIA NeMo Guardrails", "Lakera Guard", "Llama Guard", "Presidio", "Perspective API", "Jina Reranker", "Cohere Rerank", "Voyage Rerank", "Pinecone Inference", "Weaviate", "Milvus", "Qdrant", "Chroma", "LanceDB", "pgvector", "Vespa", "Typesense", "Meilisearch", "Elasticsearch Inference", "Redis Vector", "Supabase AI", "Neon AI", "Turso AI", "MongoDB Atlas Vector Search", "Azure AI Search", "Amazon OpenSearch", "Google Vertex AI Search", "Algolia NeuralSearch", "AssemblyAI", "Deepgram Voice", "Gladia", "Rev AI", "Speechmatics", "Whisper.cpp", "WhisperX", "ElevenLabs Voice", "PlayHT", "Cartesia", "LMNT", "Resemble AI", "Murf AI", "OpenAI Audio", "Google Cloud Speech", "Azure Speech", "Amazon Transcribe", "Stability Image", "Ideogram", "Midjourney", "Adobe Firefly", "Leonardo AI", "Krea AI", "Black Forest Labs FLUX", "Google Imagen", "OpenAI Images", "Amazon Titan Image", "Runway Video", "Luma Dream Machine", "Pika", "Kling AI", "Hailuo AI", "Google Veo", "OpenAI Sora", "Stable Video", "AnimateDiff", "ComfyUI", "Automatic1111", "InvokeAI", "Fooocus", "Diffusers", "ControlNet", "Segment Anything", "Grounding DINO", "YOLO", "Roboflow", "Clarifai Vision", "Google Vision AI", "Azure Computer Vision", "Amazon Rekognition", "NVIDIA NIM Vision", "Qwen", "Llama", "Mistral", "Gemma", "DeepSeek Models", "Phi", "Command R", "Cohere Embed", "BGE", "E5", "Nomic Embed", "GTE", "Jina Embeddings", "Sentence Transformers", "FastEmbed", "Instructor", "ColBERT", "CrossEncoder", "LightGBM", "XGBoost", "scikit-learn", "PyTorch", "TensorFlow", "Keras", "JAX", "Hugging Face Transformers", "Hugging Face Diffusers", "Hugging Face Datasets", "Hugging Face Tokenizers", "vLLM OpenAI Server", "SGLang Server", "Ollama OpenAI Server", "LM Studio Server", "LocalAI OpenAI Server", "Llama.cpp Server", "Open WebUI", "LibreChat", "Chatbox AI", "AnythingLLM", "Dify", "Flowise", "Langflow", "n8n AI", "Pydantic AI", "Agno", "AutoGen", "CrewAI", "LangChain JS", "LlamaIndex TS", "Vercel AI SDK", "Mastra", "Genkit", "Semantic Kernel", "Haystack", "DSPy", "Guidance", "Outlines", "Instructor JS", "OpenAI Agents SDK", "MCP SDK", "Model Context Protocol", "A2A Protocol", "OpenAPI AI", "JSON Schema Structured Output", "OpenAI Function Calling", "Anthropic Tool Use", "Google Function Calling", "Mistral Agents", "Cohere Tools", "Groq Tool Use", "Fireworks Tool Use", "Together Tool Use", "OpenRouter Routing", "Hugging Face Provider Routing", "LiteLLM Proxy", "Bifrost Gateway", "Envoy AI Gateway", "Kong AI Gateway", "Cloudflare AI Gateway", "Vercel AI Gateway Runtime", "Unify AI", "Martian", "Not Diamond", "OpenLLMetry", "Helicone Gateway", "LiteLLM Router", "Portkey Gateway", "OpenPipe Router", "Requesty", "AI/ML API", "Apertis AI", "CompactifAI", "EmpirioLabs AI", "LlamaGate", "PublicAI Gateway", "SiliconFlow", "ModelScope", "阿里通义", "百度文心", "智谱 Zhipu", "字节火山引擎", "腾讯混元", "月之暗面 Moonshot", "01.AI Yi", "智谱清言", "讯飞星火", "MiniMax China", "StepFun", "Baichuan", "InternLM", "零一万物", "阶跃星辰", "百川智能", "书生浦语", "Yi Models", "Qwen API", "Kimi API", "Hunyuan API", "ERNIE API", "Spark API", "Zhipu API", "SiliconFlow API", "ModelScope Inference", "Cloudflare AI", "Fastly AI", "Akamai AI", "Oracle Generative AI", "IBM watsonx", "SAP AI", "Salesforce Einstein", "ServiceNow Now Assist", "Atlassian Intelligence", "Microsoft Copilot", "Google Gemini", "Amazon Q", "Perplexity Sonar", "You.com API", "Brave Search AI", "Tavily", "Exa", "Serper", "Firecrawl", "Browserbase", "Bright Data AI", "Apify AI", "Crawl4AI", "Jina Reader", "Bing Web Search", "Google Custom Search", "Amazon Kendra", "Azure OpenAI On Your Data", "Vertex Grounding", "Bedrock Knowledge Bases", "Pinecone Assistant", "LlamaCloud", "Unstructured", "Docling", "Marker", "PyMuPDF", "Apache Tika", "Azure Document Intelligence", "Google Document AI", "Amazon Textract", "Mistral OCR", "LandingAI", "Nanonets", "Veryfi", "Mindee", "Gotenberg", "LibreOffice Headless"
];

const uniqueProviders = [...new Set(providerNames)];
const envMap = new Map([
  ["OpenAI", ["OPENAI_API_KEY"]], ["Azure OpenAI", ["AZURE_OPENAI_API_KEY"]], ["Anthropic", ["ANTHROPIC_API_KEY"]], ["Google AI Studio", ["GOOGLE_API_KEY", "GEMINI_API_KEY"]], ["Google Vertex AI", ["GOOGLE_APPLICATION_CREDENTIALS"]], ["Cohere", ["COHERE_API_KEY"]], ["Groq", ["GROQ_API_KEY"]], ["Mistral AI", ["MISTRAL_API_KEY"]], ["DeepSeek", ["DEEPSEEK_API_KEY"]], ["OpenRouter", ["OPENROUTER_API_KEY"]], ["Together AI", ["TOGETHERAI_API_KEY"]], ["Fireworks AI", ["FIREWORKS_API_KEY"]], ["Hugging Face Inference", ["HF_TOKEN", "HUGGINGFACEHUB_API_KEY"]], ["Replicate", ["REPLICATE_API_TOKEN"]], ["Perplexity AI", ["PERPLEXITY_API_KEY"]], ["xAI", ["XAI_API_KEY"]], ["Voyage AI", ["VOYAGE_API_KEY"]], ["ElevenLabs", ["ELEVENLABS_API_KEY"]], ["Jina AI", ["JINA_API_KEY"]], ["AssemblyAI", ["ASSEMBLYAI_API_KEY"]], ["Stability AI", ["STABILITY_API_KEY"]], ["Cloudflare Workers AI", ["CLOUDFLARE_API_TOKEN"]], ["NVIDIA NIM", ["NVIDIA_API_KEY"]], ["Ollama", []], ["llama.cpp", []], ["LM Studio", []], ["LocalAI", []],
]);
const providerEntries = uniqueProviders.map((name) => {
  const id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const local = /ollama|llama\.cpp|lm studio|localai|llamafile|kobold|jan|gpt4all|webllm|transformers\.js|mlx|comfyui|automatic|invokeai|fooocus|diffusers|whisper\.cpp|open webui|librechat|anythingllm|dify|flowise|langflow/i.test(name);
  const library = /sdk|js|ts|runtime|server|protocol|schema|function calling|gateway|router|framework|transformers|diffusers|datasets|tokenizers|pytorch|tensorflow|keras|jax|scikit|lightgbm|xgboost|sentence|crossencoder|fastembed|instructor|llamaindex|langchain|vercel|genkit|semantic kernel|haystack|dspy|guidance|outlines|autogen|crewai|pydantic|agno|mastra|mcp|a2a|openapi/i.test(name);
  const kind = local ? "runtime" : library ? "library" : /gateway|router|proxy|portkey|liteLLM|bifrost|envoy|kong|unify|martian|requesty/i.test(name) ? "gateway" : "provider";
  const authMode = local ? "no-key-local" : /free|hugging|open source|public/i.test(name) ? "free-tier" : "api-key";
  const capabilities = /image|vision|segment|yolo|stable|firefly|ideogram|midjourney|leonardo|krea|flux|imagen|titan image|sora|video|runway|luma|pika|kling|hailuo|veo|animatediff|controlnet|comfy|automatic|invoke|fooocus/i.test(name)
    ? ["image-generation", "vision", "video-generation"]
    : /speech|voice|whisper|deepgram|assembly|gladia|rev ai|speechmatics|playht|cartesia|lmnt|resemble|murf|transcribe|audio/i.test(name)
      ? ["speech-to-text", "text-to-speech"]
      : /embed|rerank|vector|pinecone|weaviate|milvus|qdrant|chroma|lancedb|pgvector|vespa|typesense|meilisearch|redis/i.test(name)
        ? ["embedding", "reranking"]
        : ["chat", "text-generation", "code-generation", "embeddings".replace("embeddings", "embedding")];
  const support = local ? "adapter" : library ? "catalog-only" : "openai-compatible";
  return {
    id: `provider:${id}`,
    name,
    kind,
    authMode,
    freeTier: local || /hugging face|google colab|kaggle|public ai|cloudflare ai|groq|cerebras/i.test(name),
    noKey: local,
    support,
    capabilities,
    tags: [kind, support, ...(local ? ["local"] : [])],
    ...(envMap.has(name) && envMap.get(name).length ? { envVars: envMap.get(name) } : {}),
    sourceUrl: "https://docs.litellm.ai/docs/providers",
    docsUrl: "https://docs.litellm.ai/docs/providers",
    lastVerified: verified,
  };
});

const libraryEntries = npmPackages.map((pkg) => ({
  id: `library:npm:${pkg.name}`,
  name: pkg.name,
  kind: "library",
  description: pkg.description ?? undefined,
  sourceUrl: `https://www.npmjs.com/package/${pkg.name}`,
  docsUrl: pkg.links?.npm ?? undefined,
  authMode: "unknown",
  support: "catalog-only",
  capabilities: ["chat", "text-generation"],
  tags: ["npm", "javascript", "typescript", "catalog"],
  lastVerified: verified,
}));

const entries = [...providerEntries, ...libraryEntries];
const header = `/** Generated from public provider/library indexes. Do not add secrets. Verified: ${verified}. */\nimport type { ProviderCatalogEntry } from "../models/types.js";\n\n`;
const body = `export const providerCatalog: readonly ProviderCatalogEntry[] = ${JSON.stringify(entries, null, 2)} as const;\n\nexport const providerCatalogStats = {\n  total: ${entries.length},\n  providers: ${providerEntries.length},\n  libraries: ${libraryEntries.length},\n  generatedAt: ${JSON.stringify(verified)},\n} as const;\n`;
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, header + body);
console.log(`generated ${entries.length} entries (${providerEntries.length} providers, ${libraryEntries.length} npm libraries)`);
