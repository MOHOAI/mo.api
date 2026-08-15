/** Generated from public provider/library indexes. Do not add secrets. Verified: 2026-08-15. */
import type { ProviderCatalogEntry } from "../models/types.js";

export const providerCatalog: readonly ProviderCatalogEntry[] = [
  {
    "id": "provider:openai",
    "name": "OpenAI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "envVars": [
      "OPENAI_API_KEY"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:azure-openai",
    "name": "Azure OpenAI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "envVars": [
      "AZURE_OPENAI_API_KEY"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:anthropic",
    "name": "Anthropic",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "envVars": [
      "ANTHROPIC_API_KEY"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:google-ai-studio",
    "name": "Google AI Studio",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "envVars": [
      "GOOGLE_API_KEY",
      "GEMINI_API_KEY"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:google-vertex-ai",
    "name": "Google Vertex AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "envVars": [
      "GOOGLE_APPLICATION_CREDENTIALS"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:amazon-bedrock",
    "name": "Amazon Bedrock",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:amazon-sagemaker",
    "name": "Amazon SageMaker",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:cohere",
    "name": "Cohere",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "envVars": [
      "COHERE_API_KEY"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:ai21-labs",
    "name": "AI21 Labs",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:aleph-alpha",
    "name": "Aleph Alpha",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:anyscale",
    "name": "Anyscale",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:baseten",
    "name": "Baseten",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:black-forest-labs",
    "name": "Black Forest Labs",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:bytez",
    "name": "Bytez",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:cerebras",
    "name": "Cerebras",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": true,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:chutes",
    "name": "Chutes",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:clarifai",
    "name": "Clarifai",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:cloudflare-workers-ai",
    "name": "Cloudflare Workers AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "envVars": [
      "CLOUDFLARE_API_TOKEN"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:cometapi",
    "name": "CometAPI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:crusoe",
    "name": "Crusoe",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:dashscope",
    "name": "DashScope",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:databricks",
    "name": "Databricks",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:datarobot",
    "name": "DataRobot",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:deepgram",
    "name": "Deepgram",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "speech-to-text",
      "text-to-speech"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:deepinfra",
    "name": "DeepInfra",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:deepseek",
    "name": "DeepSeek",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "envVars": [
      "DEEPSEEK_API_KEY"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:docker-model-runner",
    "name": "Docker Model Runner",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:elevenlabs",
    "name": "ElevenLabs",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "envVars": [
      "ELEVENLABS_API_KEY"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:fal-ai",
    "name": "Fal AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:featherless-ai",
    "name": "Featherless AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:fireworks-ai",
    "name": "Fireworks AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "envVars": [
      "FIREWORKS_API_KEY"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:friendliai",
    "name": "FriendliAI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:galadriel",
    "name": "Galadriel",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:github-models",
    "name": "GitHub Models",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:github-copilot",
    "name": "GitHub Copilot",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:gmi-cloud",
    "name": "GMI Cloud",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:gradientai",
    "name": "GradientAI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:groq",
    "name": "Groq",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": true,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "envVars": [
      "GROQ_API_KEY"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:helicone",
    "name": "Helicone",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:heroku-ai",
    "name": "Heroku AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:hugging-face-inference",
    "name": "Hugging Face Inference",
    "kind": "provider",
    "authMode": "free-tier",
    "freeTier": true,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "envVars": [
      "HF_TOKEN",
      "HUGGINGFACEHUB_API_KEY"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:hyperbolic",
    "name": "Hyperbolic",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:inception",
    "name": "Inception",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:infinity",
    "name": "Infinity",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:jina-ai",
    "name": "Jina AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "envVars": [
      "JINA_API_KEY"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:lambda-ai",
    "name": "Lambda AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:langgraph",
    "name": "LangGraph",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:lemonade",
    "name": "Lemonade",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:llamafile",
    "name": "Llamafile",
    "kind": "runtime",
    "authMode": "no-key-local",
    "freeTier": true,
    "noKey": true,
    "support": "adapter",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "runtime",
      "adapter",
      "local"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:lm-studio",
    "name": "LM Studio",
    "kind": "runtime",
    "authMode": "no-key-local",
    "freeTier": true,
    "noKey": true,
    "support": "adapter",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "runtime",
      "adapter",
      "local"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:manus",
    "name": "Manus",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:meta-llama-api",
    "name": "Meta Llama API",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:mistral-ai",
    "name": "Mistral AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "envVars": [
      "MISTRAL_API_KEY"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:minimax",
    "name": "MiniMax",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:moonshot-ai",
    "name": "Moonshot AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:morph",
    "name": "Morph",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:nebius-ai-studio",
    "name": "Nebius AI Studio",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:nlp-cloud",
    "name": "NLP Cloud",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:nanogpt",
    "name": "NanoGPT",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:novita-ai",
    "name": "Novita AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:nscale",
    "name": "Nscale",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:nvidia-nim",
    "name": "NVIDIA NIM",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "envVars": [
      "NVIDIA_API_KEY"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:nvidia-riva",
    "name": "NVIDIA Riva",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:oracle-cloud-infrastructure",
    "name": "Oracle Cloud Infrastructure",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:ollama",
    "name": "Ollama",
    "kind": "runtime",
    "authMode": "no-key-local",
    "freeTier": true,
    "noKey": true,
    "support": "adapter",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "runtime",
      "adapter",
      "local"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:openrouter",
    "name": "OpenRouter",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "envVars": [
      "OPENROUTER_API_KEY"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:ovhcloud-ai-endpoints",
    "name": "OVHcloud AI Endpoints",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:perplexity-ai",
    "name": "Perplexity AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "envVars": [
      "PERPLEXITY_API_KEY"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:petals",
    "name": "Petals",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:poe",
    "name": "Poe",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:public-ai",
    "name": "Public AI",
    "kind": "provider",
    "authMode": "free-tier",
    "freeTier": true,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:predibase",
    "name": "Predibase",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:ragflow",
    "name": "RAGFlow",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:recraft",
    "name": "Recraft",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:replicate",
    "name": "Replicate",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "envVars": [
      "REPLICATE_API_TOKEN"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:runway",
    "name": "Runway",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:sambanova",
    "name": "SambaNova",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:sap-generative-ai-hub",
    "name": "SAP Generative AI Hub",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:scaleway",
    "name": "Scaleway",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:stability-ai",
    "name": "Stability AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "envVars": [
      "STABILITY_API_KEY"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:snowflake-cortex",
    "name": "Snowflake Cortex",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:synthetic",
    "name": "Synthetic",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:tencent-tokenhub",
    "name": "Tencent TokenHub",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:together-ai",
    "name": "Together AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "envVars": [
      "TOGETHERAI_API_KEY"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:topaz",
    "name": "Topaz",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:triton-inference-server",
    "name": "Triton Inference Server",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:vercel-ai-gateway",
    "name": "Vercel AI Gateway",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:vllm",
    "name": "vLLM",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:volcano-engine",
    "name": "Volcano Engine",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:voyage-ai",
    "name": "Voyage AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "envVars": [
      "VOYAGE_API_KEY"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:weights-biases-inference",
    "name": "Weights & Biases Inference",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:watsonx",
    "name": "WatsonX",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:xai",
    "name": "xAI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "envVars": [
      "XAI_API_KEY"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:xiaomi-mimo",
    "name": "Xiaomi MiMo",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:xinference",
    "name": "Xinference",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:z-ai",
    "name": "Z.AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:tensorrt-llm",
    "name": "TensorRT-LLM",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:transformers-js",
    "name": "Transformers.js",
    "kind": "runtime",
    "authMode": "no-key-local",
    "freeTier": true,
    "noKey": true,
    "support": "adapter",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "runtime",
      "adapter",
      "local"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:onnx-runtime",
    "name": "ONNX Runtime",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:webllm",
    "name": "WebLLM",
    "kind": "runtime",
    "authMode": "no-key-local",
    "freeTier": true,
    "noKey": true,
    "support": "adapter",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "runtime",
      "adapter",
      "local"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:llama-cpp",
    "name": "llama.cpp",
    "kind": "runtime",
    "authMode": "no-key-local",
    "freeTier": true,
    "noKey": true,
    "support": "adapter",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "runtime",
      "adapter",
      "local"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:mlx",
    "name": "MLX",
    "kind": "runtime",
    "authMode": "no-key-local",
    "freeTier": true,
    "noKey": true,
    "support": "adapter",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "runtime",
      "adapter",
      "local"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:koboldcpp",
    "name": "KoboldCpp",
    "kind": "runtime",
    "authMode": "no-key-local",
    "freeTier": true,
    "noKey": true,
    "support": "adapter",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "runtime",
      "adapter",
      "local"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:jan",
    "name": "Jan",
    "kind": "runtime",
    "authMode": "no-key-local",
    "freeTier": true,
    "noKey": true,
    "support": "adapter",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "runtime",
      "adapter",
      "local"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:gpt4all",
    "name": "GPT4All",
    "kind": "runtime",
    "authMode": "no-key-local",
    "freeTier": true,
    "noKey": true,
    "support": "adapter",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "runtime",
      "adapter",
      "local"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:localai",
    "name": "LocalAI",
    "kind": "runtime",
    "authMode": "no-key-local",
    "freeTier": true,
    "noKey": true,
    "support": "adapter",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "runtime",
      "adapter",
      "local"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:text-generation-webui",
    "name": "Text Generation WebUI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:tabbyml",
    "name": "TabbyML",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:sglang",
    "name": "SGLang",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:kserve",
    "name": "KServe",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:ray-serve",
    "name": "Ray Serve",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:bentoml",
    "name": "BentoML",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:modal",
    "name": "Modal",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:runpod",
    "name": "RunPod",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:lambda-cloud",
    "name": "Lambda Cloud",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:paperspace",
    "name": "Paperspace",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:vast-ai",
    "name": "Vast.ai",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:replicate-deployments",
    "name": "Replicate Deployments",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:hugging-face-spaces",
    "name": "Hugging Face Spaces",
    "kind": "provider",
    "authMode": "free-tier",
    "freeTier": true,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:google-colab",
    "name": "Google Colab",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": true,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:kaggle-models",
    "name": "Kaggle Models",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": true,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:lightning-ai",
    "name": "Lightning AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:together-inference",
    "name": "Together Inference",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:fireworks-serverless",
    "name": "Fireworks Serverless",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:groqcloud",
    "name": "GroqCloud",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": true,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:cerebras-inference",
    "name": "Cerebras Inference",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": true,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:sambanova-cloud",
    "name": "SambaNova Cloud",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:deepinfra-serverless",
    "name": "DeepInfra Serverless",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:openpipe",
    "name": "OpenPipe",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:portkey",
    "name": "Portkey",
    "kind": "gateway",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "gateway",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:truefoundry",
    "name": "TrueFoundry",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:braintrust",
    "name": "Braintrust",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:langfuse",
    "name": "Langfuse",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:langsmith",
    "name": "LangSmith",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:arize-phoenix",
    "name": "Arize Phoenix",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:weights-biases-weave",
    "name": "Weights & Biases Weave",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:promptlayer",
    "name": "PromptLayer",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:parea-ai",
    "name": "Parea AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:humanloop",
    "name": "Humanloop",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:literal-ai",
    "name": "Literal AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:comet-ml",
    "name": "Comet ML",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:fiddler-ai",
    "name": "Fiddler AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:galileo-ai",
    "name": "Galileo AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:patronus-ai",
    "name": "Patronus AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:guardrails-ai",
    "name": "Guardrails AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:nvidia-nemo-guardrails",
    "name": "NVIDIA NeMo Guardrails",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:lakera-guard",
    "name": "Lakera Guard",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:llama-guard",
    "name": "Llama Guard",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:presidio",
    "name": "Presidio",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:perspective-api",
    "name": "Perspective API",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:jina-reranker",
    "name": "Jina Reranker",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "embedding",
      "reranking"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:cohere-rerank",
    "name": "Cohere Rerank",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "embedding",
      "reranking"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:voyage-rerank",
    "name": "Voyage Rerank",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "embedding",
      "reranking"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:pinecone-inference",
    "name": "Pinecone Inference",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "embedding",
      "reranking"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:weaviate",
    "name": "Weaviate",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "embedding",
      "reranking"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:milvus",
    "name": "Milvus",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "embedding",
      "reranking"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:qdrant",
    "name": "Qdrant",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "embedding",
      "reranking"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:chroma",
    "name": "Chroma",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "embedding",
      "reranking"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:lancedb",
    "name": "LanceDB",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "embedding",
      "reranking"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:pgvector",
    "name": "pgvector",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "embedding",
      "reranking"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:vespa",
    "name": "Vespa",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "embedding",
      "reranking"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:typesense",
    "name": "Typesense",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "embedding",
      "reranking"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:meilisearch",
    "name": "Meilisearch",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "embedding",
      "reranking"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:elasticsearch-inference",
    "name": "Elasticsearch Inference",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:redis-vector",
    "name": "Redis Vector",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "embedding",
      "reranking"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:supabase-ai",
    "name": "Supabase AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:neon-ai",
    "name": "Neon AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:turso-ai",
    "name": "Turso AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:mongodb-atlas-vector-search",
    "name": "MongoDB Atlas Vector Search",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "embedding",
      "reranking"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:azure-ai-search",
    "name": "Azure AI Search",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:amazon-opensearch",
    "name": "Amazon OpenSearch",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:google-vertex-ai-search",
    "name": "Google Vertex AI Search",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:algolia-neuralsearch",
    "name": "Algolia NeuralSearch",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:assemblyai",
    "name": "AssemblyAI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "speech-to-text",
      "text-to-speech"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "envVars": [
      "ASSEMBLYAI_API_KEY"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:deepgram-voice",
    "name": "Deepgram Voice",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "speech-to-text",
      "text-to-speech"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:gladia",
    "name": "Gladia",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "speech-to-text",
      "text-to-speech"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:rev-ai",
    "name": "Rev AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "speech-to-text",
      "text-to-speech"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:speechmatics",
    "name": "Speechmatics",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "speech-to-text",
      "text-to-speech"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:whisper-cpp",
    "name": "Whisper.cpp",
    "kind": "runtime",
    "authMode": "no-key-local",
    "freeTier": true,
    "noKey": true,
    "support": "adapter",
    "capabilities": [
      "speech-to-text",
      "text-to-speech"
    ],
    "tags": [
      "runtime",
      "adapter",
      "local"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:whisperx",
    "name": "WhisperX",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "speech-to-text",
      "text-to-speech"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:elevenlabs-voice",
    "name": "ElevenLabs Voice",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "speech-to-text",
      "text-to-speech"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:playht",
    "name": "PlayHT",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "speech-to-text",
      "text-to-speech"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:cartesia",
    "name": "Cartesia",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "speech-to-text",
      "text-to-speech"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:lmnt",
    "name": "LMNT",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "speech-to-text",
      "text-to-speech"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:resemble-ai",
    "name": "Resemble AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "speech-to-text",
      "text-to-speech"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:murf-ai",
    "name": "Murf AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "speech-to-text",
      "text-to-speech"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:openai-audio",
    "name": "OpenAI Audio",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "speech-to-text",
      "text-to-speech"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:google-cloud-speech",
    "name": "Google Cloud Speech",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "speech-to-text",
      "text-to-speech"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:azure-speech",
    "name": "Azure Speech",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "speech-to-text",
      "text-to-speech"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:amazon-transcribe",
    "name": "Amazon Transcribe",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "speech-to-text",
      "text-to-speech"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:stability-image",
    "name": "Stability Image",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:ideogram",
    "name": "Ideogram",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:midjourney",
    "name": "Midjourney",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:adobe-firefly",
    "name": "Adobe Firefly",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:leonardo-ai",
    "name": "Leonardo AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:krea-ai",
    "name": "Krea AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:black-forest-labs-flux",
    "name": "Black Forest Labs FLUX",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:google-imagen",
    "name": "Google Imagen",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:openai-images",
    "name": "OpenAI Images",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:amazon-titan-image",
    "name": "Amazon Titan Image",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:runway-video",
    "name": "Runway Video",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:luma-dream-machine",
    "name": "Luma Dream Machine",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:pika",
    "name": "Pika",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:kling-ai",
    "name": "Kling AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:hailuo-ai",
    "name": "Hailuo AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:google-veo",
    "name": "Google Veo",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:openai-sora",
    "name": "OpenAI Sora",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:stable-video",
    "name": "Stable Video",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:animatediff",
    "name": "AnimateDiff",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:comfyui",
    "name": "ComfyUI",
    "kind": "runtime",
    "authMode": "no-key-local",
    "freeTier": true,
    "noKey": true,
    "support": "adapter",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "runtime",
      "adapter",
      "local"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:automatic1111",
    "name": "Automatic1111",
    "kind": "runtime",
    "authMode": "no-key-local",
    "freeTier": true,
    "noKey": true,
    "support": "adapter",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "runtime",
      "adapter",
      "local"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:invokeai",
    "name": "InvokeAI",
    "kind": "runtime",
    "authMode": "no-key-local",
    "freeTier": true,
    "noKey": true,
    "support": "adapter",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "runtime",
      "adapter",
      "local"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:fooocus",
    "name": "Fooocus",
    "kind": "runtime",
    "authMode": "no-key-local",
    "freeTier": true,
    "noKey": true,
    "support": "adapter",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "runtime",
      "adapter",
      "local"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:diffusers",
    "name": "Diffusers",
    "kind": "runtime",
    "authMode": "no-key-local",
    "freeTier": true,
    "noKey": true,
    "support": "adapter",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "runtime",
      "adapter",
      "local"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:controlnet",
    "name": "ControlNet",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:segment-anything",
    "name": "Segment Anything",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:grounding-dino",
    "name": "Grounding DINO",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:yolo",
    "name": "YOLO",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:roboflow",
    "name": "Roboflow",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:clarifai-vision",
    "name": "Clarifai Vision",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:google-vision-ai",
    "name": "Google Vision AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:azure-computer-vision",
    "name": "Azure Computer Vision",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:amazon-rekognition",
    "name": "Amazon Rekognition",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:nvidia-nim-vision",
    "name": "NVIDIA NIM Vision",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "image-generation",
      "vision",
      "video-generation"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:qwen",
    "name": "Qwen",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:llama",
    "name": "Llama",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:mistral",
    "name": "Mistral",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:gemma",
    "name": "Gemma",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:deepseek-models",
    "name": "DeepSeek Models",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:phi",
    "name": "Phi",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:command-r",
    "name": "Command R",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:cohere-embed",
    "name": "Cohere Embed",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "embedding",
      "reranking"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:bge",
    "name": "BGE",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:e5",
    "name": "E5",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:nomic-embed",
    "name": "Nomic Embed",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "embedding",
      "reranking"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:gte",
    "name": "GTE",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:jina-embeddings",
    "name": "Jina Embeddings",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "embedding",
      "reranking"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:sentence-transformers",
    "name": "Sentence Transformers",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:fastembed",
    "name": "FastEmbed",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "embedding",
      "reranking"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:instructor",
    "name": "Instructor",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:colbert",
    "name": "ColBERT",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:crossencoder",
    "name": "CrossEncoder",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:lightgbm",
    "name": "LightGBM",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:xgboost",
    "name": "XGBoost",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:scikit-learn",
    "name": "scikit-learn",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:pytorch",
    "name": "PyTorch",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:tensorflow",
    "name": "TensorFlow",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:keras",
    "name": "Keras",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:jax",
    "name": "JAX",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:hugging-face-transformers",
    "name": "Hugging Face Transformers",
    "kind": "library",
    "authMode": "free-tier",
    "freeTier": true,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:hugging-face-diffusers",
    "name": "Hugging Face Diffusers",
    "kind": "runtime",
    "authMode": "no-key-local",
    "freeTier": true,
    "noKey": true,
    "support": "adapter",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "runtime",
      "adapter",
      "local"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:hugging-face-datasets",
    "name": "Hugging Face Datasets",
    "kind": "library",
    "authMode": "free-tier",
    "freeTier": true,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:hugging-face-tokenizers",
    "name": "Hugging Face Tokenizers",
    "kind": "library",
    "authMode": "free-tier",
    "freeTier": true,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:vllm-openai-server",
    "name": "vLLM OpenAI Server",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:sglang-server",
    "name": "SGLang Server",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:ollama-openai-server",
    "name": "Ollama OpenAI Server",
    "kind": "runtime",
    "authMode": "no-key-local",
    "freeTier": true,
    "noKey": true,
    "support": "adapter",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "runtime",
      "adapter",
      "local"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:lm-studio-server",
    "name": "LM Studio Server",
    "kind": "runtime",
    "authMode": "no-key-local",
    "freeTier": true,
    "noKey": true,
    "support": "adapter",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "runtime",
      "adapter",
      "local"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:localai-openai-server",
    "name": "LocalAI OpenAI Server",
    "kind": "runtime",
    "authMode": "no-key-local",
    "freeTier": true,
    "noKey": true,
    "support": "adapter",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "runtime",
      "adapter",
      "local"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:llama-cpp-server",
    "name": "Llama.cpp Server",
    "kind": "runtime",
    "authMode": "no-key-local",
    "freeTier": true,
    "noKey": true,
    "support": "adapter",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "runtime",
      "adapter",
      "local"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:open-webui",
    "name": "Open WebUI",
    "kind": "runtime",
    "authMode": "no-key-local",
    "freeTier": true,
    "noKey": true,
    "support": "adapter",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "runtime",
      "adapter",
      "local"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:librechat",
    "name": "LibreChat",
    "kind": "runtime",
    "authMode": "no-key-local",
    "freeTier": true,
    "noKey": true,
    "support": "adapter",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "runtime",
      "adapter",
      "local"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:chatbox-ai",
    "name": "Chatbox AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:anythingllm",
    "name": "AnythingLLM",
    "kind": "runtime",
    "authMode": "no-key-local",
    "freeTier": true,
    "noKey": true,
    "support": "adapter",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "runtime",
      "adapter",
      "local"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:dify",
    "name": "Dify",
    "kind": "runtime",
    "authMode": "no-key-local",
    "freeTier": true,
    "noKey": true,
    "support": "adapter",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "runtime",
      "adapter",
      "local"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:flowise",
    "name": "Flowise",
    "kind": "runtime",
    "authMode": "no-key-local",
    "freeTier": true,
    "noKey": true,
    "support": "adapter",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "runtime",
      "adapter",
      "local"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:langflow",
    "name": "Langflow",
    "kind": "runtime",
    "authMode": "no-key-local",
    "freeTier": true,
    "noKey": true,
    "support": "adapter",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "runtime",
      "adapter",
      "local"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:n8n-ai",
    "name": "n8n AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:pydantic-ai",
    "name": "Pydantic AI",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:agno",
    "name": "Agno",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:autogen",
    "name": "AutoGen",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:crewai",
    "name": "CrewAI",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:langchain-js",
    "name": "LangChain JS",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:llamaindex-ts",
    "name": "LlamaIndex TS",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:vercel-ai-sdk",
    "name": "Vercel AI SDK",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:mastra",
    "name": "Mastra",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:genkit",
    "name": "Genkit",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:semantic-kernel",
    "name": "Semantic Kernel",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:haystack",
    "name": "Haystack",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:dspy",
    "name": "DSPy",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:guidance",
    "name": "Guidance",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:outlines",
    "name": "Outlines",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:instructor-js",
    "name": "Instructor JS",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:openai-agents-sdk",
    "name": "OpenAI Agents SDK",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:mcp-sdk",
    "name": "MCP SDK",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:model-context-protocol",
    "name": "Model Context Protocol",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:a2a-protocol",
    "name": "A2A Protocol",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:openapi-ai",
    "name": "OpenAPI AI",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:json-schema-structured-output",
    "name": "JSON Schema Structured Output",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:openai-function-calling",
    "name": "OpenAI Function Calling",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:anthropic-tool-use",
    "name": "Anthropic Tool Use",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:google-function-calling",
    "name": "Google Function Calling",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:mistral-agents",
    "name": "Mistral Agents",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:cohere-tools",
    "name": "Cohere Tools",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:groq-tool-use",
    "name": "Groq Tool Use",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": true,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:fireworks-tool-use",
    "name": "Fireworks Tool Use",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:together-tool-use",
    "name": "Together Tool Use",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:openrouter-routing",
    "name": "OpenRouter Routing",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:hugging-face-provider-routing",
    "name": "Hugging Face Provider Routing",
    "kind": "provider",
    "authMode": "free-tier",
    "freeTier": true,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:litellm-proxy",
    "name": "LiteLLM Proxy",
    "kind": "gateway",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "gateway",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:bifrost-gateway",
    "name": "Bifrost Gateway",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:envoy-ai-gateway",
    "name": "Envoy AI Gateway",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:kong-ai-gateway",
    "name": "Kong AI Gateway",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:cloudflare-ai-gateway",
    "name": "Cloudflare AI Gateway",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": true,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:vercel-ai-gateway-runtime",
    "name": "Vercel AI Gateway Runtime",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:unify-ai",
    "name": "Unify AI",
    "kind": "gateway",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "gateway",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:martian",
    "name": "Martian",
    "kind": "gateway",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "gateway",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:not-diamond",
    "name": "Not Diamond",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:openllmetry",
    "name": "OpenLLMetry",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:helicone-gateway",
    "name": "Helicone Gateway",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:litellm-router",
    "name": "LiteLLM Router",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:portkey-gateway",
    "name": "Portkey Gateway",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:openpipe-router",
    "name": "OpenPipe Router",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:requesty",
    "name": "Requesty",
    "kind": "gateway",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "gateway",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:ai-ml-api",
    "name": "AI/ML API",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:apertis-ai",
    "name": "Apertis AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:compactifai",
    "name": "CompactifAI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:empiriolabs-ai",
    "name": "EmpirioLabs AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:llamagate",
    "name": "LlamaGate",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:publicai-gateway",
    "name": "PublicAI Gateway",
    "kind": "library",
    "authMode": "free-tier",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:siliconflow",
    "name": "SiliconFlow",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:modelscope",
    "name": "ModelScope",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:",
    "name": "阿里通义",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:",
    "name": "百度文心",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:zhipu",
    "name": "智谱 Zhipu",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:",
    "name": "字节火山引擎",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:",
    "name": "腾讯混元",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:moonshot",
    "name": "月之暗面 Moonshot",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:01-ai-yi",
    "name": "01.AI Yi",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:",
    "name": "智谱清言",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:",
    "name": "讯飞星火",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:minimax-china",
    "name": "MiniMax China",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:stepfun",
    "name": "StepFun",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:baichuan",
    "name": "Baichuan",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:internlm",
    "name": "InternLM",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:",
    "name": "零一万物",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:",
    "name": "阶跃星辰",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:",
    "name": "百川智能",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:",
    "name": "书生浦语",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:yi-models",
    "name": "Yi Models",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:qwen-api",
    "name": "Qwen API",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:kimi-api",
    "name": "Kimi API",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:hunyuan-api",
    "name": "Hunyuan API",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:ernie-api",
    "name": "ERNIE API",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:spark-api",
    "name": "Spark API",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:zhipu-api",
    "name": "Zhipu API",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:siliconflow-api",
    "name": "SiliconFlow API",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:modelscope-inference",
    "name": "ModelScope Inference",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:cloudflare-ai",
    "name": "Cloudflare AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": true,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:fastly-ai",
    "name": "Fastly AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:akamai-ai",
    "name": "Akamai AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:oracle-generative-ai",
    "name": "Oracle Generative AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:ibm-watsonx",
    "name": "IBM watsonx",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:sap-ai",
    "name": "SAP AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:salesforce-einstein",
    "name": "Salesforce Einstein",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:servicenow-now-assist",
    "name": "ServiceNow Now Assist",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:atlassian-intelligence",
    "name": "Atlassian Intelligence",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:microsoft-copilot",
    "name": "Microsoft Copilot",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:google-gemini",
    "name": "Google Gemini",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:amazon-q",
    "name": "Amazon Q",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:perplexity-sonar",
    "name": "Perplexity Sonar",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:you-com-api",
    "name": "You.com API",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:brave-search-ai",
    "name": "Brave Search AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:tavily",
    "name": "Tavily",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:exa",
    "name": "Exa",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:serper",
    "name": "Serper",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:firecrawl",
    "name": "Firecrawl",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:browserbase",
    "name": "Browserbase",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:bright-data-ai",
    "name": "Bright Data AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:apify-ai",
    "name": "Apify AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:crawl4ai",
    "name": "Crawl4AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:jina-reader",
    "name": "Jina Reader",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:bing-web-search",
    "name": "Bing Web Search",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:google-custom-search",
    "name": "Google Custom Search",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:amazon-kendra",
    "name": "Amazon Kendra",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:azure-openai-on-your-data",
    "name": "Azure OpenAI On Your Data",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:vertex-grounding",
    "name": "Vertex Grounding",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:bedrock-knowledge-bases",
    "name": "Bedrock Knowledge Bases",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:pinecone-assistant",
    "name": "Pinecone Assistant",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "embedding",
      "reranking"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:llamacloud",
    "name": "LlamaCloud",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:unstructured",
    "name": "Unstructured",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:docling",
    "name": "Docling",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:marker",
    "name": "Marker",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:pymupdf",
    "name": "PyMuPDF",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:apache-tika",
    "name": "Apache Tika",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:azure-document-intelligence",
    "name": "Azure Document Intelligence",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:google-document-ai",
    "name": "Google Document AI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:amazon-textract",
    "name": "Amazon Textract",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:mistral-ocr",
    "name": "Mistral OCR",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:landingai",
    "name": "LandingAI",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:nanonets",
    "name": "Nanonets",
    "kind": "library",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "library",
      "catalog-only"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:veryfi",
    "name": "Veryfi",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:mindee",
    "name": "Mindee",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:gotenberg",
    "name": "Gotenberg",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "provider:libreoffice-headless",
    "name": "LibreOffice Headless",
    "kind": "provider",
    "authMode": "api-key",
    "freeTier": false,
    "noKey": false,
    "support": "openai-compatible",
    "capabilities": [
      "chat",
      "text-generation",
      "code-generation",
      "embedding"
    ],
    "tags": [
      "provider",
      "openai-compatible"
    ],
    "sourceUrl": "https://docs.litellm.ai/docs/providers",
    "docsUrl": "https://docs.litellm.ai/docs/providers",
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:workers-ai-provider",
    "name": "workers-ai-provider",
    "kind": "library",
    "description": "Workers AI Provider for the vercel AI SDK",
    "sourceUrl": "https://www.npmjs.com/package/workers-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/workers-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:ollama-ai-provider",
    "name": "ollama-ai-provider",
    "kind": "library",
    "description": "Vercel AI Provider for running LLMs locally using Ollama",
    "sourceUrl": "https://www.npmjs.com/package/ollama-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/ollama-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:voyage-ai-provider",
    "name": "voyage-ai-provider",
    "kind": "library",
    "description": "Voyage AI Provider for running Voyage AI models with Vercel AI SDK",
    "sourceUrl": "https://www.npmjs.com/package/voyage-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/voyage-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@jerome-benoit/sap-ai-provider",
    "name": "@jerome-benoit/sap-ai-provider",
    "kind": "library",
    "description": "SAP AI Provider for Vercel AI SDK (powered by @sap-ai-sdk/orchestration and @sap-ai-sdk/foundation-models)",
    "sourceUrl": "https://www.npmjs.com/package/@jerome-benoit/sap-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/@jerome-benoit/sap-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:vercel-minimax-ai-provider",
    "name": "vercel-minimax-ai-provider",
    "kind": "library",
    "description": "Vercel AI Provider for running MiniMax AI models",
    "sourceUrl": "https://www.npmjs.com/package/vercel-minimax-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/vercel-minimax-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@mem0/vercel-ai-provider",
    "name": "@mem0/vercel-ai-provider",
    "kind": "library",
    "description": "Vercel AI Provider for providing memory to LLMs",
    "sourceUrl": "https://www.npmjs.com/package/@mem0/vercel-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/@mem0/vercel-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@mcpc-tech/acp-ai-provider",
    "name": "@mcpc-tech/acp-ai-provider",
    "kind": "library",
    "description": "[![NPM Version](https://img.shields.io/npm/v/@mcpc-tech/acp-ai-provider)](https://www.npmjs.com/package/@mcpc-tech/acp-ai-provider) [![JSR](https://jsr.io/badges/@mcpc/acp-ai-provider)](https://jsr.io/@mcpc/acp-ai-provider)",
    "sourceUrl": "https://www.npmjs.com/package/@mcpc-tech/acp-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/@mcpc-tech/acp-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:venice-ai-sdk-provider",
    "name": "venice-ai-sdk-provider",
    "kind": "library",
    "description": "Venice AI provider for the Vercel AI SDK",
    "sourceUrl": "https://www.npmjs.com/package/venice-ai-sdk-provider",
    "docsUrl": "https://www.npmjs.com/package/venice-ai-sdk-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:qwen-ai-provider",
    "name": "qwen-ai-provider",
    "kind": "library",
    "description": "Vercel AI Provider for running Qwen AI models",
    "sourceUrl": "https://www.npmjs.com/package/qwen-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/qwen-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:zeroentropy-ai-provider",
    "name": "zeroentropy-ai-provider",
    "kind": "library",
    "description": "ZeroEntropy AI Provider for Vercel AI SDK",
    "sourceUrl": "https://www.npmjs.com/package/zeroentropy-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/zeroentropy-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:mixedbread-ai-provider",
    "name": "mixedbread-ai-provider",
    "kind": "library",
    "description": "Mixedbread AI Provider for running Mixedbread AI models with Vercel AI SDK",
    "sourceUrl": "https://www.npmjs.com/package/mixedbread-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/mixedbread-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:sambanova-ai-provider",
    "name": "sambanova-ai-provider",
    "kind": "library",
    "description": "Vercel AI Provider for running LLMs locally using SambaNova models",
    "sourceUrl": "https://www.npmjs.com/package/sambanova-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/sambanova-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:jina-ai-provider",
    "name": "jina-ai-provider",
    "kind": "library",
    "description": "Jina AI Provider for running Jina AI models with Vercel AI SDK",
    "sourceUrl": "https://www.npmjs.com/package/jina-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/jina-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:qwen-ai-provider-v5",
    "name": "qwen-ai-provider-v5",
    "kind": "library",
    "description": "Vercel AI Provider v6 for running Qwen AI models",
    "sourceUrl": "https://www.npmjs.com/package/qwen-ai-provider-v5",
    "docsUrl": "https://www.npmjs.com/package/qwen-ai-provider-v5",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@platformatic/ai-provider",
    "name": "@platformatic/ai-provider",
    "kind": "library",
    "description": "The Platformatic AI provider interface",
    "sourceUrl": "https://www.npmjs.com/package/@platformatic/ai-provider",
    "docsUrl": "https://www.npmjs.com/package/@platformatic/ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@jerome-benoit/sap-ai-provider-v2",
    "name": "@jerome-benoit/sap-ai-provider-v2",
    "kind": "library",
    "description": "SAP AI Provider for Vercel AI SDK (LanguageModelV2/EmbeddingModelV2 interfaces)",
    "sourceUrl": "https://www.npmjs.com/package/@jerome-benoit/sap-ai-provider-v2",
    "docsUrl": "https://www.npmjs.com/package/@jerome-benoit/sap-ai-provider-v2",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@tanstack/ai-utils",
    "name": "@tanstack/ai-utils",
    "kind": "library",
    "description": "Shared TypeScript utilities for TanStack AI provider adapters and runtime packages.",
    "sourceUrl": "https://www.npmjs.com/package/@tanstack/ai-utils",
    "docsUrl": "https://www.npmjs.com/package/@tanstack/ai-utils",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@genesislcap/foundation-ai",
    "name": "@genesislcap/foundation-ai",
    "kind": "library",
    "description": "Genesis Foundation AI - Provider-agnostic AI configuration and shared utilities",
    "sourceUrl": "https://www.npmjs.com/package/@genesislcap/foundation-ai",
    "docsUrl": "https://www.npmjs.com/package/@genesislcap/foundation-ai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@memberjunction/ai-provider-bundle",
    "name": "@memberjunction/ai-provider-bundle",
    "kind": "library",
    "description": "MemberJunction AI Provider Bundle - Loads all standard AI providers to prevent tree shaking",
    "sourceUrl": "https://www.npmjs.com/package/@memberjunction/ai-provider-bundle",
    "docsUrl": "https://www.npmjs.com/package/@memberjunction/ai-provider-bundle",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@memberjunction/ai-azure",
    "name": "@memberjunction/ai-azure",
    "kind": "library",
    "description": "Azure AI Provider for MemberJunction",
    "sourceUrl": "https://www.npmjs.com/package/@memberjunction/ai-azure",
    "docsUrl": "https://www.npmjs.com/package/@memberjunction/ai-azure",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@standardagents/cloudflare",
    "name": "@standardagents/cloudflare",
    "kind": "library",
    "description": "Cloudflare Workers AI provider for Standard Agents",
    "sourceUrl": "https://www.npmjs.com/package/@standardagents/cloudflare",
    "docsUrl": "https://www.npmjs.com/package/@standardagents/cloudflare",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@robota-sdk/agent-provider",
    "name": "@robota-sdk/agent-provider",
    "kind": "library",
    "description": "Consolidated AI provider implementations for Robota SDK",
    "sourceUrl": "https://www.npmjs.com/package/@robota-sdk/agent-provider",
    "docsUrl": "https://www.npmjs.com/package/@robota-sdk/agent-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@standardagents/novita",
    "name": "@standardagents/novita",
    "kind": "library",
    "description": "Novita AI provider for Standard Agents",
    "sourceUrl": "https://www.npmjs.com/package/@standardagents/novita",
    "docsUrl": "https://www.npmjs.com/package/@standardagents/novita",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@silyze/browsary-ai-provider",
    "name": "@silyze/browsary-ai-provider",
    "kind": "library",
    "description": "Browsary AI provider interface",
    "sourceUrl": "https://www.npmjs.com/package/@silyze/browsary-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/@silyze/browsary-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:chat-ai-provider",
    "name": "chat-ai-provider",
    "kind": "library",
    "description": "Chat Ai Provider",
    "sourceUrl": "https://www.npmjs.com/package/chat-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/chat-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@bernierllc/ai-provider-openai",
    "name": "@bernierllc/ai-provider-openai",
    "kind": "library",
    "description": "OpenAI API adapter implementing the unified AI provider interface",
    "sourceUrl": "https://www.npmjs.com/package/@bernierllc/ai-provider-openai",
    "docsUrl": "https://www.npmjs.com/package/@bernierllc/ai-provider-openai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@neuronai/ai-provider",
    "name": "@neuronai/ai-provider",
    "kind": "library",
    "description": "NeuronAI / ai-provider - package for Neuron - AI Memory",
    "sourceUrl": "https://www.npmjs.com/package/@neuronai/ai-provider",
    "docsUrl": "https://www.npmjs.com/package/@neuronai/ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:ollama-ai-provider-v2",
    "name": "ollama-ai-provider-v2",
    "kind": "library",
    "description": "Use Ollama with the Vercel AI SDK, implementing the official Ollama API. This provider has minimal dependencies and is web-compatible out of the box.",
    "sourceUrl": "https://www.npmjs.com/package/ollama-ai-provider-v2",
    "docsUrl": "https://www.npmjs.com/package/ollama-ai-provider-v2",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@memberjunction/ai-local-embeddings",
    "name": "@memberjunction/ai-local-embeddings",
    "kind": "library",
    "description": "MemberJunction AI Provider - Local Embeddings Models",
    "sourceUrl": "https://www.npmjs.com/package/@memberjunction/ai-local-embeddings",
    "docsUrl": "https://www.npmjs.com/package/@memberjunction/ai-local-embeddings",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@openclaw/featherless-provider",
    "name": "@openclaw/featherless-provider",
    "kind": "library",
    "description": "OpenClaw Featherless AI provider plugin.",
    "sourceUrl": "https://www.npmjs.com/package/@openclaw/featherless-provider",
    "docsUrl": "https://www.npmjs.com/package/@openclaw/featherless-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@bernierllc/ai-provider-anthropic",
    "name": "@bernierllc/ai-provider-anthropic",
    "kind": "library",
    "description": "Anthropic Claude API adapter implementing the unified AI provider interface",
    "sourceUrl": "https://www.npmjs.com/package/@bernierllc/ai-provider-anthropic",
    "docsUrl": "https://www.npmjs.com/package/@bernierllc/ai-provider-anthropic",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@bernierllc/ai-provider-core",
    "name": "@bernierllc/ai-provider-core",
    "kind": "library",
    "description": "Abstract AI provider interface for unified multi-provider AI integration",
    "sourceUrl": "https://www.npmjs.com/package/@bernierllc/ai-provider-core",
    "docsUrl": "https://www.npmjs.com/package/@bernierllc/ai-provider-core",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@microfox/ai-provider-google",
    "name": "@microfox/ai-provider-google",
    "kind": "library",
    "description": "A Wrapped Google AI Provider for Vercels AI SDK",
    "sourceUrl": "https://www.npmjs.com/package/@microfox/ai-provider-google",
    "docsUrl": "https://www.npmjs.com/package/@microfox/ai-provider-google",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:dify-ai-provider",
    "name": "dify-ai-provider",
    "kind": "library",
    "description": "Dify provider for Vercel AI SDK",
    "sourceUrl": "https://www.npmjs.com/package/dify-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/dify-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@doc77/ai",
    "name": "@doc77/ai",
    "kind": "library",
    "description": "Doc77 AI — provider abstraction layer, agent core, chat API",
    "sourceUrl": "https://www.npmjs.com/package/@doc77/ai",
    "docsUrl": "https://www.npmjs.com/package/@doc77/ai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@batonfx/providers",
    "name": "@batonfx/providers",
    "kind": "library",
    "description": "Effect AI provider registration helpers and model metadata for Baton",
    "sourceUrl": "https://www.npmjs.com/package/@batonfx/providers",
    "docsUrl": "https://www.npmjs.com/package/@batonfx/providers",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@bunny-agent/sdk",
    "name": "@bunny-agent/sdk",
    "kind": "library",
    "description": "BunnyAgent SDK - AI Provider and React hooks for building AI agents",
    "sourceUrl": "https://www.npmjs.com/package/@bunny-agent/sdk",
    "docsUrl": "https://www.npmjs.com/package/@bunny-agent/sdk",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk-tools/agents",
    "name": "@ai-sdk-tools/agents",
    "kind": "library",
    "description": "Multi-agent orchestration system built on AI SDK v5 - handoffs, routing, and coordination for any AI provider",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk-tools/agents",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk-tools/agents",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:stability-ai-provider",
    "name": "stability-ai-provider",
    "kind": "library",
    "description": "Stability AI provider for the Vercel AI SDK",
    "sourceUrl": "https://www.npmjs.com/package/stability-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/stability-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@zenmux/rosetta-ai",
    "name": "@zenmux/rosetta-ai",
    "kind": "library",
    "description": "Universal translator between AI provider protocols",
    "sourceUrl": "https://www.npmjs.com/package/@zenmux/rosetta-ai",
    "docsUrl": "https://www.npmjs.com/package/@zenmux/rosetta-ai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@workglow/chrome-ai",
    "name": "@workglow/chrome-ai",
    "kind": "library",
    "description": "Chrome built-in AI provider for @workglow/ai.",
    "sourceUrl": "https://www.npmjs.com/package/@workglow/chrome-ai",
    "docsUrl": "https://www.npmjs.com/package/@workglow/chrome-ai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:ai-ping",
    "name": "ai-ping",
    "kind": "library",
    "description": "ping AI provider to check if a api key is valid",
    "sourceUrl": "https://www.npmjs.com/package/ai-ping",
    "docsUrl": "https://www.npmjs.com/package/ai-ping",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:gitlab-ai-provider",
    "name": "gitlab-ai-provider",
    "kind": "library",
    "description": "GitLab Duo provider for Vercel AI SDK",
    "sourceUrl": "https://www.npmjs.com/package/gitlab-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/gitlab-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@memberjunction/ai-cohere",
    "name": "@memberjunction/ai-cohere",
    "kind": "library",
    "description": "MemberJunction: Cohere AI Provider - Semantic reranking using Cohere's Rerank API",
    "sourceUrl": "https://www.npmjs.com/package/@memberjunction/ai-cohere",
    "docsUrl": "https://www.npmjs.com/package/@memberjunction/ai-cohere",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@x12i/ai-provider-grok",
    "name": "@x12i/ai-provider-grok",
    "kind": "library",
    "description": "AI provider adapter for xAI Grok, implementing @athenices/ai-provider-interface",
    "sourceUrl": "https://www.npmjs.com/package/@x12i/ai-provider-grok",
    "docsUrl": "https://www.npmjs.com/package/@x12i/ai-provider-grok",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@mcpc-tech/mcp-sampling-ai-provider",
    "name": "@mcpc-tech/mcp-sampling-ai-provider",
    "kind": "library",
    "description": "[![NPM Version](https://img.shields.io/npm/v/@mcpc-tech/mcp-sampling-ai-provider)](https://www.npmjs.com/package/@mcpc-tech/mcp-sampling-ai-provider) [![JSR](https://jsr.io/badges/@mcpc/mcp-sampling-ai-provider)](https://jsr.io/@mcpc/mcp-sampling-ai-provi",
    "sourceUrl": "https://www.npmjs.com/package/@mcpc-tech/mcp-sampling-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/@mcpc-tech/mcp-sampling-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/moonshotai",
    "name": "@ai-sdk/moonshotai",
    "kind": "library",
    "description": "The **[Moonshot AI provider](https://ai-sdk.dev/providers/ai-sdk-providers/moonshotai)** for the [AI SDK](https://ai-sdk.dev/docs) contains language model support for the [Moonshot AI](https://platform.moonshot.cn) platform, including the Kimi model serie",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/moonshotai",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/moonshotai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@apicity/fireworks",
    "name": "@apicity/fireworks",
    "kind": "library",
    "description": "Fireworks AI provider for chat completions, completions, and embeddings.",
    "sourceUrl": "https://www.npmjs.com/package/@apicity/fireworks",
    "docsUrl": "https://www.npmjs.com/package/@apicity/fireworks",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@agentprodready/ai-provider-openai",
    "name": "@agentprodready/ai-provider-openai",
    "kind": "library",
    "description": "OpenAI and OpenAI-compatible AI provider adapters for AgentProdReady (chat, tools, streaming, embeddings).",
    "sourceUrl": "https://www.npmjs.com/package/@agentprodready/ai-provider-openai",
    "docsUrl": "https://www.npmjs.com/package/@agentprodready/ai-provider-openai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@sqlrooms/ai-settings",
    "name": "@sqlrooms/ai-settings",
    "kind": "library",
    "description": "AI provider/model settings state and UI components for SQLRooms.",
    "sourceUrl": "https://www.npmjs.com/package/@sqlrooms/ai-settings",
    "docsUrl": "https://www.npmjs.com/package/@sqlrooms/ai-settings",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@voltagent/vercel-ai",
    "name": "@voltagent/vercel-ai",
    "kind": "library",
    "description": "VoltAgent Vercel AI - Vercel AI provider integration for VoltAgent",
    "sourceUrl": "https://www.npmjs.com/package/@voltagent/vercel-ai",
    "docsUrl": "https://www.npmjs.com/package/@voltagent/vercel-ai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@bernierllc/ai-provider-router",
    "name": "@bernierllc/ai-provider-router",
    "kind": "library",
    "description": "Intelligent AI provider routing service with load balancing, cost optimization, and automatic failover",
    "sourceUrl": "https://www.npmjs.com/package/@bernierllc/ai-provider-router",
    "docsUrl": "https://www.npmjs.com/package/@bernierllc/ai-provider-router",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@agentprodready/ai-provider-anthropic",
    "name": "@agentprodready/ai-provider-anthropic",
    "kind": "library",
    "description": "Anthropic Messages API adapter for AgentProdReady AI Provider",
    "sourceUrl": "https://www.npmjs.com/package/@agentprodready/ai-provider-anthropic",
    "docsUrl": "https://www.npmjs.com/package/@agentprodready/ai-provider-anthropic",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@computesdk/lightning",
    "name": "@computesdk/lightning",
    "kind": "library",
    "description": "Lightning AI provider for ComputeSDK - cloud sandboxes for code execution, command running, and filesystem access",
    "sourceUrl": "https://www.npmjs.com/package/@computesdk/lightning",
    "docsUrl": "https://www.npmjs.com/package/@computesdk/lightning",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@xxanderwp/ai-conductor",
    "name": "@xxanderwp/ai-conductor",
    "kind": "library",
    "description": "Orchestrate any AI provider through one API.",
    "sourceUrl": "https://www.npmjs.com/package/@xxanderwp/ai-conductor",
    "docsUrl": "https://www.npmjs.com/package/@xxanderwp/ai-conductor",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:zhipu-ai-provider",
    "name": "zhipu-ai-provider",
    "kind": "library",
    "description": "Vercel AI SDK Custom Provider for Services from Zhipu (Z.ai)",
    "sourceUrl": "https://www.npmjs.com/package/zhipu-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/zhipu-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:offrouter-fireworks",
    "name": "offrouter-fireworks",
    "kind": "library",
    "description": "Fireworks AI provider package for OffRouter.",
    "sourceUrl": "https://www.npmjs.com/package/offrouter-fireworks",
    "docsUrl": "https://www.npmjs.com/package/offrouter-fireworks",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@molecule/api-ai-deepseek",
    "name": "@molecule/api-ai-deepseek",
    "kind": "library",
    "description": "DeepSeek AI provider for molecule.dev",
    "sourceUrl": "https://www.npmjs.com/package/@molecule/api-ai-deepseek",
    "docsUrl": "https://www.npmjs.com/package/@molecule/api-ai-deepseek",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/klingai",
    "name": "@ai-sdk/klingai",
    "kind": "library",
    "description": "The **Kling AI provider** for the [AI SDK](https://ai-sdk.dev/docs) contains video model support for the [Kling AI API](https://app.klingai.com/global/dev/document-api/quickStart/productIntroduction/overview).",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/klingai",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/klingai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@molecule/api-ai-minimax",
    "name": "@molecule/api-ai-minimax",
    "kind": "library",
    "description": "MiniMax AI provider for molecule.dev",
    "sourceUrl": "https://www.npmjs.com/package/@molecule/api-ai-minimax",
    "docsUrl": "https://www.npmjs.com/package/@molecule/api-ai-minimax",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:chrome-ai",
    "name": "chrome-ai",
    "kind": "library",
    "description": "Vercel AI provider for Chrome built-in model (Gemini Nano)",
    "sourceUrl": "https://www.npmjs.com/package/chrome-ai",
    "docsUrl": "https://www.npmjs.com/package/chrome-ai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/voyage",
    "name": "@ai-sdk/voyage",
    "kind": "library",
    "description": "The **[Voyage AI provider](https://ai-sdk.dev/providers/ai-sdk-providers/voyage)** for the [AI SDK](https://ai-sdk.dev/docs) contains embedding and reranking model support for the [Voyage AI](https://voyageai.com/) APIs.",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/voyage",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/voyage",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@contractspec/lib.ai-providers",
    "name": "@contractspec/lib.ai-providers",
    "kind": "library",
    "description": "Unified AI provider abstraction layer",
    "sourceUrl": "https://www.npmjs.com/package/@contractspec/lib.ai-providers",
    "docsUrl": "https://www.npmjs.com/package/@contractspec/lib.ai-providers",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@molecule/api-ai-moonshot",
    "name": "@molecule/api-ai-moonshot",
    "kind": "library",
    "description": "Moonshot (Kimi) AI provider for molecule.dev",
    "sourceUrl": "https://www.npmjs.com/package/@molecule/api-ai-moonshot",
    "docsUrl": "https://www.npmjs.com/package/@molecule/api-ai-moonshot",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@mymediset/sap-ai-provider",
    "name": "@mymediset/sap-ai-provider",
    "kind": "library",
    "description": "SAP AI Core provider for AI SDK (powered by @sap-ai-sdk/orchestration)",
    "sourceUrl": "https://www.npmjs.com/package/@mymediset/sap-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/@mymediset/sap-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@molecule/api-ai-zhipu",
    "name": "@molecule/api-ai-zhipu",
    "kind": "library",
    "description": "Zhipu GLM AI provider for molecule.dev",
    "sourceUrl": "https://www.npmjs.com/package/@molecule/api-ai-zhipu",
    "docsUrl": "https://www.npmjs.com/package/@molecule/api-ai-zhipu",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@molecule/api-ai-anthropic",
    "name": "@molecule/api-ai-anthropic",
    "kind": "library",
    "description": "Anthropic Claude AI provider for molecule.dev",
    "sourceUrl": "https://www.npmjs.com/package/@molecule/api-ai-anthropic",
    "docsUrl": "https://www.npmjs.com/package/@molecule/api-ai-anthropic",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@molecule/api-ai-google",
    "name": "@molecule/api-ai-google",
    "kind": "library",
    "description": "Google Gemini AI provider for molecule.dev",
    "sourceUrl": "https://www.npmjs.com/package/@molecule/api-ai-google",
    "docsUrl": "https://www.npmjs.com/package/@molecule/api-ai-google",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:offrouter-cloudflare",
    "name": "offrouter-cloudflare",
    "kind": "library",
    "description": "Cloudflare Workers AI provider package for OffRouter.",
    "sourceUrl": "https://www.npmjs.com/package/offrouter-cloudflare",
    "docsUrl": "https://www.npmjs.com/package/offrouter-cloudflare",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@molecule/api-ai-xai",
    "name": "@molecule/api-ai-xai",
    "kind": "library",
    "description": "xAI Grok AI provider for molecule.dev",
    "sourceUrl": "https://www.npmjs.com/package/@molecule/api-ai-xai",
    "docsUrl": "https://www.npmjs.com/package/@molecule/api-ai-xai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:nexusroute",
    "name": "nexusroute",
    "kind": "library",
    "description": "The Intelligent AI Nexus — one gateway, every AI provider, $0 to start.",
    "sourceUrl": "https://www.npmjs.com/package/nexusroute",
    "docsUrl": "https://www.npmjs.com/package/nexusroute",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@molecule/api-ai-alibaba",
    "name": "@molecule/api-ai-alibaba",
    "kind": "library",
    "description": "Alibaba Qwen AI provider for molecule.dev",
    "sourceUrl": "https://www.npmjs.com/package/@molecule/api-ai-alibaba",
    "docsUrl": "https://www.npmjs.com/package/@molecule/api-ai-alibaba",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@friendliai/ai-provider",
    "name": "@friendliai/ai-provider",
    "kind": "library",
    "description": "<!-- header start --> <p align=\"center\">   <img src=\"https://huggingface.co/datasets/FriendliAI/documentation-images/resolve/main/model-card-assets/friendliai.png\" width=\"100%\" alt=\"FriendliAI Logo\"> </p> <!-- header end -->",
    "sourceUrl": "https://www.npmjs.com/package/@friendliai/ai-provider",
    "docsUrl": "https://www.npmjs.com/package/@friendliai/ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ailib-official/ai-protocol",
    "name": "@ailib-official/ai-protocol",
    "kind": "library",
    "description": "Provider-agnostic AI provider + model registry specification",
    "sourceUrl": "https://www.npmjs.com/package/@ailib-official/ai-protocol",
    "docsUrl": "https://www.npmjs.com/package/@ailib-official/ai-protocol",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@arcote.tech/arc-ai",
    "name": "@arcote.tech/arc-ai",
    "kind": "library",
    "description": "AI provider abstraction, completion tracking, and budget management for Arc framework",
    "sourceUrl": "https://www.npmjs.com/package/@arcote.tech/arc-ai",
    "docsUrl": "https://www.npmjs.com/package/@arcote.tech/arc-ai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@revenium/middleware",
    "name": "@revenium/middleware",
    "kind": "library",
    "description": "Unified Revenium middleware for AI provider usage tracking - OpenAI, Anthropic, Google, Perplexity, LiteLLM, fal.ai",
    "sourceUrl": "https://www.npmjs.com/package/@revenium/middleware",
    "docsUrl": "https://www.npmjs.com/package/@revenium/middleware",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@vedmalex/ai-connect",
    "name": "@vedmalex/ai-connect",
    "kind": "library",
    "description": "Bun-first TypeScript library for unified AI provider access across browser and local runtimes.",
    "sourceUrl": "https://www.npmjs.com/package/@vedmalex/ai-connect",
    "docsUrl": "https://www.npmjs.com/package/@vedmalex/ai-connect",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@adocforge/ai",
    "name": "@adocforge/ai",
    "kind": "library",
    "description": "Vendor-independent AI provider contracts for AdocForge",
    "sourceUrl": "https://www.npmjs.com/package/@adocforge/ai",
    "docsUrl": "https://www.npmjs.com/package/@adocforge/ai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@podley/ai-provider",
    "name": "@podley/ai-provider",
    "kind": "library",
    "description": "AI provider integrations for Podley, supporting OpenAI, Hugging Face Transformers, MediaPipe, and GGML models.",
    "sourceUrl": "https://www.npmjs.com/package/@podley/ai-provider",
    "docsUrl": "https://www.npmjs.com/package/@podley/ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@core-ai/kimi",
    "name": "@core-ai/kimi",
    "kind": "library",
    "description": "Kimi (Moonshot AI) provider package for @core-ai/core-ai",
    "sourceUrl": "https://www.npmjs.com/package/@core-ai/kimi",
    "docsUrl": "https://www.npmjs.com/package/@core-ai/kimi",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@encodets/copilot-api",
    "name": "@encodets/copilot-api",
    "kind": "library",
    "description": "GitHub Copilot, OpenAI Codex, and third-party AI provider gateway with OpenAI and Anthropic API compatibility.",
    "sourceUrl": "https://www.npmjs.com/package/@encodets/copilot-api",
    "docsUrl": "https://www.npmjs.com/package/@encodets/copilot-api",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:stub-auth",
    "name": "stub-auth",
    "kind": "library",
    "description": "Stub AI provider driver for core-auth: canned responses to validate the auth pipeline; the reference example for building provider plugins.",
    "sourceUrl": "https://www.npmjs.com/package/stub-auth",
    "docsUrl": "https://www.npmjs.com/package/stub-auth",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@kontourai/datum",
    "name": "@kontourai/datum",
    "kind": "library",
    "description": "Portfolio AI provider/model registry: define providers, models, roles once; resolve which backend, which model, whose key, what base URL. Never makes model calls.",
    "sourceUrl": "https://www.npmjs.com/package/@kontourai/datum",
    "docsUrl": "https://www.npmjs.com/package/@kontourai/datum",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@jeffreycao/copilot-api",
    "name": "@jeffreycao/copilot-api",
    "kind": "library",
    "description": "GitHub Copilot, OpenAI Codex, OpenCode Go, and third-party AI provider gateway with OpenAI and Anthropic API compatibility.",
    "sourceUrl": "https://www.npmjs.com/package/@jeffreycao/copilot-api",
    "docsUrl": "https://www.npmjs.com/package/@jeffreycao/copilot-api",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@smahtz/ollama-ai-provider",
    "name": "@smahtz/ollama-ai-provider",
    "kind": "library",
    "description": "Vercel AI Provider for running LLMs locally using Ollama",
    "sourceUrl": "https://www.npmjs.com/package/@smahtz/ollama-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/@smahtz/ollama-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-oauth-sdk/core",
    "name": "@ai-oauth-sdk/core",
    "kind": "library",
    "description": "Framework-agnostic OAuth 2.0 + PKCE core for AI provider sign-in (ChatGPT, Claude, Gemini, Grok). Zero dependencies, runs anywhere.",
    "sourceUrl": "https://www.npmjs.com/package/@ai-oauth-sdk/core",
    "docsUrl": "https://www.npmjs.com/package/@ai-oauth-sdk/core",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@lssm/lib.ai-providers",
    "name": "@lssm/lib.ai-providers",
    "kind": "library",
    "description": "**Unified AI provider abstraction** for ContractSpec applications.",
    "sourceUrl": "https://www.npmjs.com/package/@lssm/lib.ai-providers",
    "docsUrl": "https://www.npmjs.com/package/@lssm/lib.ai-providers",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@pipeline-builder/ai-core",
    "name": "@pipeline-builder/ai-core",
    "kind": "library",
    "description": "Shared AI provider registry for Pipeline Builder: lazily initialized SDK wrappers for Anthropic, OpenAI, Google, xAI, and Bedrock used by AI-assisted pipeline and plugin generation.",
    "sourceUrl": "https://www.npmjs.com/package/@pipeline-builder/ai-core",
    "docsUrl": "https://www.npmjs.com/package/@pipeline-builder/ai-core",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:tokenless",
    "name": "tokenless",
    "kind": "library",
    "description": "Tokenless CLI for managed Playwright access to visible AI provider sessions.",
    "sourceUrl": "https://www.npmjs.com/package/tokenless",
    "docsUrl": "https://www.npmjs.com/package/tokenless",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:simple-ai-provider",
    "name": "simple-ai-provider",
    "kind": "library",
    "description": "A simple and extensible AI provider package for easy integration of multiple AI services",
    "sourceUrl": "https://www.npmjs.com/package/simple-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/simple-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@krutai/ai-provider",
    "name": "@krutai/ai-provider",
    "kind": "library",
    "description": "AI provider package for KrutAI — fetch-based client for your deployed LangChain server with API key validation",
    "sourceUrl": "https://www.npmjs.com/package/@krutai/ai-provider",
    "docsUrl": "https://www.npmjs.com/package/@krutai/ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:commit-wizard",
    "name": "commit-wizard",
    "kind": "library",
    "description": "Automagically generate commit messages using AI provider.",
    "sourceUrl": "https://www.npmjs.com/package/commit-wizard",
    "docsUrl": "https://www.npmjs.com/package/commit-wizard",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:claude-code-ai-provider",
    "name": "claude-code-ai-provider",
    "kind": "library",
    "description": "Vercel AI Provider for Claude Code CLI integration",
    "sourceUrl": "https://www.npmjs.com/package/claude-code-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/claude-code-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:llamacpp-ai-provider",
    "name": "llamacpp-ai-provider",
    "kind": "library",
    "description": "Vercel AI Provider for running LLMs locally using LLamaCpp",
    "sourceUrl": "https://www.npmjs.com/package/llamacpp-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/llamacpp-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:acpx-ai-provider",
    "name": "acpx-ai-provider",
    "kind": "library",
    "description": "Vercel AI SDK provider on top of acpx/runtime — bring any ACP agent (Claude, Codex, Gemini, Copilot, Cursor…) to AI SDK with one install.",
    "sourceUrl": "https://www.npmjs.com/package/acpx-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/acpx-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@intisy-ai/stub-auth",
    "name": "@intisy-ai/stub-auth",
    "kind": "library",
    "description": "Stub AI provider driver for core-auth: canned responses to validate the auth pipeline; the reference example for building provider plugins.",
    "sourceUrl": "https://www.npmjs.com/package/@intisy-ai/stub-auth",
    "docsUrl": "https://www.npmjs.com/package/@intisy-ai/stub-auth",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@astratra/ai",
    "name": "@astratra/ai",
    "kind": "library",
    "description": "Generic AI provider routing, tool registry, and agent loop utilities for Astratra.",
    "sourceUrl": "https://www.npmjs.com/package/@astratra/ai",
    "docsUrl": "https://www.npmjs.com/package/@astratra/ai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:pi-fireworks-provider",
    "name": "pi-fireworks-provider",
    "kind": "library",
    "description": "Fireworks AI provider extension for pi - Access Kimi, MiniMax, GLM, DeepSeek, and GPT-OSS models through the Fireworks AI API",
    "sourceUrl": "https://www.npmjs.com/package/pi-fireworks-provider",
    "docsUrl": "https://www.npmjs.com/package/pi-fireworks-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:ai-providers",
    "name": "ai-providers",
    "kind": "library",
    "description": "Unified AI provider registry with Cloudflare AI Gateway support",
    "sourceUrl": "https://www.npmjs.com/package/ai-providers",
    "docsUrl": "https://www.npmjs.com/package/ai-providers",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/provider-utils",
    "name": "@ai-sdk/provider-utils",
    "kind": "library",
    "description": "",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/provider-utils",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/provider-utils",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/provider",
    "name": "@ai-sdk/provider",
    "kind": "library",
    "description": "",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/provider",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@tombcato/ai-selector-react",
    "name": "@tombcato/ai-selector-react",
    "kind": "library",
    "description": "React adapter for AI Provider Selector",
    "sourceUrl": "https://www.npmjs.com/package/@tombcato/ai-selector-react",
    "docsUrl": "https://www.npmjs.com/package/@tombcato/ai-selector-react",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:pi-moonshot-provider",
    "name": "pi-moonshot-provider",
    "kind": "library",
    "description": "Moonshot AI provider extension for pi - Access Kimi K2.6, K2.5, K2 Thinking, and Moonshot V1 models through the Moonshot API",
    "sourceUrl": "https://www.npmjs.com/package/pi-moonshot-provider",
    "docsUrl": "https://www.npmjs.com/package/pi-moonshot-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@pipeline-builder/api-core",
    "name": "@pipeline-builder/api-core",
    "kind": "library",
    "description": "Core server-side utilities (auth middleware, response helpers, error codes, quota service, HTTP client, logging, AI provider catalog) shared by every Pipeline Builder backend service.",
    "sourceUrl": "https://www.npmjs.com/package/@pipeline-builder/api-core",
    "docsUrl": "https://www.npmjs.com/package/@pipeline-builder/api-core",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:hatz-provider",
    "name": "hatz-provider",
    "kind": "library",
    "description": "Hatz AI provider installer for coding agents — omp, pi, hermes, claude-code, openclaw",
    "sourceUrl": "https://www.npmjs.com/package/hatz-provider",
    "docsUrl": "https://www.npmjs.com/package/hatz-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@cherrystudio/ai-core",
    "name": "@cherrystudio/ai-core",
    "kind": "library",
    "description": "Cherry Studio AI Core - Unified AI Provider Interface Based on Vercel AI SDK",
    "sourceUrl": "https://www.npmjs.com/package/@cherrystudio/ai-core",
    "docsUrl": "https://www.npmjs.com/package/@cherrystudio/ai-core",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@molecule/api-ai",
    "name": "@molecule/api-ai",
    "kind": "library",
    "description": "Model-agnostic AI provider interface with streaming chat and tool use",
    "sourceUrl": "https://www.npmjs.com/package/@molecule/api-ai",
    "docsUrl": "https://www.npmjs.com/package/@molecule/api-ai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@askdb/ai-google",
    "name": "@askdb/ai-google",
    "kind": "library",
    "description": "AskDB Google Generative AI provider adapter for @askdb/ai.",
    "sourceUrl": "https://www.npmjs.com/package/@askdb/ai-google",
    "docsUrl": "https://www.npmjs.com/package/@askdb/ai-google",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@digitalchokro/provider-gemini",
    "name": "@digitalchokro/provider-gemini",
    "kind": "library",
    "description": "Google Gemini AI provider for AskChokro using @google/genai",
    "sourceUrl": "https://www.npmjs.com/package/@digitalchokro/provider-gemini",
    "docsUrl": "https://www.npmjs.com/package/@digitalchokro/provider-gemini",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@sandagent/sdk",
    "name": "@sandagent/sdk",
    "kind": "library",
    "description": "SandAgent SDK - AI Provider and React hooks for building AI agents",
    "sourceUrl": "https://www.npmjs.com/package/@sandagent/sdk",
    "docsUrl": "https://www.npmjs.com/package/@sandagent/sdk",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@metorial/mistral",
    "name": "@metorial/mistral",
    "kind": "library",
    "description": "Mistral AI provider integration for Metorial - enables using Metorial tools with Mistral's language models through function calling.",
    "sourceUrl": "https://www.npmjs.com/package/@metorial/mistral",
    "docsUrl": "https://www.npmjs.com/package/@metorial/mistral",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@metorial/togetherai",
    "name": "@metorial/togetherai",
    "kind": "library",
    "description": "Together AI provider integration for Metorial - enables using Metorial tools with Together AI's language models through function calling.",
    "sourceUrl": "https://www.npmjs.com/package/@metorial/togetherai",
    "docsUrl": "https://www.npmjs.com/package/@metorial/togetherai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/gateway",
    "name": "@ai-sdk/gateway",
    "kind": "library",
    "description": "The Gateway provider for the [AI SDK](https://ai-sdk.dev/docs) allows the use of a wide variety of AI models and providers.",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/gateway",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/gateway",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@reaatech/media-pipeline-mcp-stability",
    "name": "@reaatech/media-pipeline-mcp-stability",
    "kind": "library",
    "description": "Stability AI provider — SD3/SDXL/SD1.5 image generation via Stable Image API",
    "sourceUrl": "https://www.npmjs.com/package/@reaatech/media-pipeline-mcp-stability",
    "docsUrl": "https://www.npmjs.com/package/@reaatech/media-pipeline-mcp-stability",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@platformatic/ai-warp",
    "name": "@platformatic/ai-warp",
    "kind": "library",
    "description": "The Platformatic AI provider interface",
    "sourceUrl": "https://www.npmjs.com/package/@platformatic/ai-warp",
    "docsUrl": "https://www.npmjs.com/package/@platformatic/ai-warp",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@spiceai/spice-ai-provider",
    "name": "@spiceai/spice-ai-provider",
    "kind": "library",
    "description": "<img src=\"https://www.spiceai.org/spice-logotype.png\" alt=\"spice ai\" width=\"64\" />",
    "sourceUrl": "https://www.npmjs.com/package/@spiceai/spice-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/@spiceai/spice-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@lhl/pi-vertex",
    "name": "@lhl/pi-vertex",
    "kind": "library",
    "description": "Google Vertex AI provider for Pi coding agent - supports Gemini, Claude, and all MaaS models",
    "sourceUrl": "https://www.npmjs.com/package/@lhl/pi-vertex",
    "docsUrl": "https://www.npmjs.com/package/@lhl/pi-vertex",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@quail-ai/azure-ai-provider",
    "name": "@quail-ai/azure-ai-provider",
    "kind": "library",
    "description": "ai sdk compatible provider for azure(non OpenAI models)",
    "sourceUrl": "https://www.npmjs.com/package/@quail-ai/azure-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/@quail-ai/azure-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@contractspec/lib.provider-ranking",
    "name": "@contractspec/lib.provider-ranking",
    "kind": "library",
    "description": "AI provider ranking: benchmark ingestion, scoring, and model comparison",
    "sourceUrl": "https://www.npmjs.com/package/@contractspec/lib.provider-ranking",
    "docsUrl": "https://www.npmjs.com/package/@contractspec/lib.provider-ranking",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@faimulus/driver-sdk",
    "name": "@faimulus/driver-sdk",
    "kind": "library",
    "description": "TypeScript contracts for Faimulus AI provider, memory, toolset, and channel drivers",
    "sourceUrl": "https://www.npmjs.com/package/@faimulus/driver-sdk",
    "docsUrl": "https://www.npmjs.com/package/@faimulus/driver-sdk",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@gorenku/providers",
    "name": "@gorenku/providers",
    "kind": "library",
    "description": "AI provider integrations for Renku",
    "sourceUrl": "https://www.npmjs.com/package/@gorenku/providers",
    "docsUrl": "https://www.npmjs.com/package/@gorenku/providers",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@husar.ai/genai",
    "name": "@husar.ai/genai",
    "kind": "library",
    "description": "Husar AI provider utilities and registry (MVP)",
    "sourceUrl": "https://www.npmjs.com/package/@husar.ai/genai",
    "docsUrl": "https://www.npmjs.com/package/@husar.ai/genai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:opencode-usage-tracker",
    "name": "opencode-usage-tracker",
    "kind": "library",
    "description": "Track AI provider usage (Copilot, OpenAI) directly in OpenCode",
    "sourceUrl": "https://www.npmjs.com/package/opencode-usage-tracker",
    "docsUrl": "https://www.npmjs.com/package/opencode-usage-tracker",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:canaryone",
    "name": "canaryone",
    "kind": "library",
    "description": "Route your test suite through every AI provider hosting your model; compare cost-per-passing-outcome and trajectory quality locally.",
    "sourceUrl": "https://www.npmjs.com/package/canaryone",
    "docsUrl": "https://www.npmjs.com/package/canaryone",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/anthropic",
    "name": "@ai-sdk/anthropic",
    "kind": "library",
    "description": "The **[Anthropic provider](https://ai-sdk.dev/providers/ai-sdk-providers/anthropic)** for the [AI SDK](https://ai-sdk.dev/docs) contains language model support for the [Anthropic Messages API](https://docs.anthropic.com/claude/reference/messages_post).",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/anthropic",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/anthropic",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@aigne/afs-workers-ai",
    "name": "@aigne/afs-workers-ai",
    "kind": "library",
    "description": "AFS Cloudflare Workers AI Provider — native on-account inference (embeddings) via the env.AI binding, surfaced as an AI Device hub",
    "sourceUrl": "https://www.npmjs.com/package/@aigne/afs-workers-ai",
    "docsUrl": "https://www.npmjs.com/package/@aigne/afs-workers-ai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/react",
    "name": "@ai-sdk/react",
    "kind": "library",
    "description": "[React](https://react.dev/) UI components for the [AI SDK](https://ai-sdk.dev/docs):",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/react",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/react",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/openai",
    "name": "@ai-sdk/openai",
    "kind": "library",
    "description": "The **[OpenAI provider](https://ai-sdk.dev/providers/ai-sdk-providers/openai)** for the [AI SDK](https://ai-sdk.dev/docs) contains language model support for the OpenAI chat and completion APIs and embedding model support for the OpenAI embeddings API.",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/openai",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/openai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@layrx/providers",
    "name": "@layrx/providers",
    "kind": "library",
    "description": "Unified AI provider abstraction for LayrX Gateway",
    "sourceUrl": "https://www.npmjs.com/package/@layrx/providers",
    "docsUrl": "https://www.npmjs.com/package/@layrx/providers",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@hrz6976/copilot-api",
    "name": "@hrz6976/copilot-api",
    "kind": "library",
    "description": "GitHub Copilot, OpenAI Codex, and third-party AI provider gateway with OpenAI and Anthropic API compatibility.",
    "sourceUrl": "https://www.npmjs.com/package/@hrz6976/copilot-api",
    "docsUrl": "https://www.npmjs.com/package/@hrz6976/copilot-api",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/google",
    "name": "@ai-sdk/google",
    "kind": "library",
    "description": "The **[Google provider](https://ai-sdk.dev/providers/ai-sdk-providers/google)** for the [AI SDK](https://ai-sdk.dev/docs) contains language model support for the [Google Generative AI](https://ai.google/discover/generativeai/) APIs.",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/google",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/google",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@aidex/connections",
    "name": "@aidex/connections",
    "kind": "library",
    "description": "Aidex Connection Manager — framework-agnostic management of named AI-provider connection configurations, resolved into Provider instances.",
    "sourceUrl": "https://www.npmjs.com/package/@aidex/connections",
    "docsUrl": "https://www.npmjs.com/package/@aidex/connections",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@juspay/kriya",
    "name": "@juspay/kriya",
    "kind": "library",
    "description": "Pure automation execution engine for web actions — no AI, no UI. Execute action commands (click, fill, submit, navigate, capture) from any AI provider. TypeScript-first, browser + Node, dual CJS/ESM.",
    "sourceUrl": "https://www.npmjs.com/package/@juspay/kriya",
    "docsUrl": "https://www.npmjs.com/package/@juspay/kriya",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@askdb/ai",
    "name": "@askdb/ai",
    "kind": "library",
    "description": "AskDB AI provider registry and shared config helpers for AI SDK language and embedding models.",
    "sourceUrl": "https://www.npmjs.com/package/@askdb/ai",
    "docsUrl": "https://www.npmjs.com/package/@askdb/ai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:ai",
    "name": "ai",
    "kind": "library",
    "description": "AI SDK by Vercel - build apps like ChatGPT, Claude, Gemini, and more with a single interface for any model using the Vercel AI Gateway or go direct to OpenAI, Anthropic, Google, or any other model provider.",
    "sourceUrl": "https://www.npmjs.com/package/ai",
    "docsUrl": "https://www.npmjs.com/package/ai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@flusys/ai-assistant-core",
    "name": "@flusys/ai-assistant-core",
    "kind": "library",
    "description": "MCP-powered, framework-agnostic natural-language assistant platform — bring your own AI provider (Claude, OpenAI, Groq, Gemini) and host app permissions.",
    "sourceUrl": "https://www.npmjs.com/package/@flusys/ai-assistant-core",
    "docsUrl": "https://www.npmjs.com/package/@flusys/ai-assistant-core",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@testapiw/ai-providers",
    "name": "@testapiw/ai-providers",
    "kind": "library",
    "description": "A unified JavaScript SDK for interacting with multiple AI provider APIs (OpenAI, Anthropic, Google, DeepSeek)",
    "sourceUrl": "https://www.npmjs.com/package/@testapiw/ai-providers",
    "docsUrl": "https://www.npmjs.com/package/@testapiw/ai-providers",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:anthropic-vertex-ai-provider",
    "name": "anthropic-vertex-ai-provider",
    "kind": "library",
    "description": "[fry69/anthropic-vertex-ai-provider](https://github.com/fry69/anthropic-vertex-ai-provider) is a community provider that uses Anthropic models through Vertex AI to provide language model support for the Vercel AI SDK.",
    "sourceUrl": "https://www.npmjs.com/package/anthropic-vertex-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/anthropic-vertex-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@runtypelabs/mixlayer-ai-provider",
    "name": "@runtypelabs/mixlayer-ai-provider",
    "kind": "library",
    "description": "AI SDK (Vercel) provider for Mixlayer — open-weight text and vision model inference over an OpenAI-compatible endpoint.",
    "sourceUrl": "https://www.npmjs.com/package/@runtypelabs/mixlayer-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/@runtypelabs/mixlayer-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:pi-scheduled-router",
    "name": "pi-scheduled-router",
    "kind": "library",
    "description": "Switch Pi's AI provider and model based on time of day via YAML time-slot configuration.",
    "sourceUrl": "https://www.npmjs.com/package/pi-scheduled-router",
    "docsUrl": "https://www.npmjs.com/package/pi-scheduled-router",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@hanzo/usage",
    "name": "@hanzo/usage",
    "kind": "library",
    "description": "Track AI provider usage, rate limits, and spend across every Hanzo surface. Headless provider engine + full provider catalog.",
    "sourceUrl": "https://www.npmjs.com/package/@hanzo/usage",
    "docsUrl": "https://www.npmjs.com/package/@hanzo/usage",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/google-vertex",
    "name": "@ai-sdk/google-vertex",
    "kind": "library",
    "description": "The **[Google Vertex provider](https://ai-sdk.dev/providers/ai-sdk-providers/google-vertex)** for the [AI SDK](https://ai-sdk.dev/docs) contains language model support for the [Google Vertex AI](https://cloud.google.com/vertex-ai) APIs.",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/google-vertex",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/google-vertex",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/openai-compatible",
    "name": "@ai-sdk/openai-compatible",
    "kind": "library",
    "description": "This package provides a foundation for implementing providers that expose an OpenAI-compatible API.",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/openai-compatible",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/openai-compatible",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@agentprodready/ai-provider",
    "name": "@agentprodready/ai-provider",
    "kind": "library",
    "description": "Provider-neutral AI contracts for AgentProdReady — execute, stream, tools, and embeddings without vendor lock-in at the boundary.",
    "sourceUrl": "https://www.npmjs.com/package/@agentprodready/ai-provider",
    "docsUrl": "https://www.npmjs.com/package/@agentprodready/ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@convex-dev/ai-sdk-google",
    "name": "@convex-dev/ai-sdk-google",
    "kind": "library",
    "description": "The **[Google Generative AI provider](https://ai-sdk.dev/providers/ai-sdk-providers/google-generative-ai)** for the [AI SDK](https://ai-sdk.dev/docs) contains language model support for the [Google Generative AI](https://ai.google/discover/generativeai/) ",
    "sourceUrl": "https://www.npmjs.com/package/@convex-dev/ai-sdk-google",
    "docsUrl": "https://www.npmjs.com/package/@convex-dev/ai-sdk-google",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:catalyst-ai",
    "name": "catalyst-ai",
    "kind": "library",
    "description": "AI provider for catalyst-core — cloud/web/native useAI hooks + OpenAI/Gemini SSE route",
    "sourceUrl": "https://www.npmjs.com/package/catalyst-ai",
    "docsUrl": "https://www.npmjs.com/package/catalyst-ai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:mock-ai-provider",
    "name": "mock-ai-provider",
    "kind": "library",
    "description": "Provider-compatible mock servers for OpenAI, Anthropic, and other AI APIs.",
    "sourceUrl": "https://www.npmjs.com/package/mock-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/mock-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@sciexpr/ai",
    "name": "@sciexpr/ai",
    "kind": "library",
    "description": "Scientific Expression Engine - AI Provider SPI interfaces & built-in fallbacks",
    "sourceUrl": "https://www.npmjs.com/package/@sciexpr/ai",
    "docsUrl": "https://www.npmjs.com/package/@sciexpr/ai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@nikhil_31/ai-commit",
    "name": "@nikhil_31/ai-commit",
    "kind": "library",
    "description": "Generate git commit messages from your staged diff using the AI provider of your choice (OpenRouter, Groq, Gemini, Ollama, or any OpenAI-compatible endpoint).",
    "sourceUrl": "https://www.npmjs.com/package/@nikhil_31/ai-commit",
    "docsUrl": "https://www.npmjs.com/package/@nikhil_31/ai-commit",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@martinrempel/ionos-ai-provider",
    "name": "@martinrempel/ionos-ai-provider",
    "kind": "library",
    "description": "Vercel AI Provider for running LLMs via IONOS AI Model Hub",
    "sourceUrl": "https://www.npmjs.com/package/@martinrempel/ionos-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/@martinrempel/ionos-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@openrouter/ai-sdk-provider",
    "name": "@openrouter/ai-sdk-provider",
    "kind": "library",
    "description": "The [OpenRouter](https://openrouter.ai/) provider for the [Vercel AI SDK](https://sdk.vercel.ai/docs) gives access to over 300 large language models on the OpenRouter chat and completion APIs.",
    "sourceUrl": "https://www.npmjs.com/package/@openrouter/ai-sdk-provider",
    "docsUrl": "https://www.npmjs.com/package/@openrouter/ai-sdk-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:ai-sdk-zhipu",
    "name": "ai-sdk-zhipu",
    "kind": "library",
    "description": "Zhipu AI provider for Vercel AI SDK with full V3 specification support",
    "sourceUrl": "https://www.npmjs.com/package/ai-sdk-zhipu",
    "docsUrl": "https://www.npmjs.com/package/ai-sdk-zhipu",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:nexo-ai-cli",
    "name": "nexo-ai-cli",
    "kind": "library",
    "description": "An interactive agentic CLI that works with any AI provider",
    "sourceUrl": "https://www.npmjs.com/package/nexo-ai-cli",
    "docsUrl": "https://www.npmjs.com/package/nexo-ai-cli",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/azure",
    "name": "@ai-sdk/azure",
    "kind": "library",
    "description": "The **[Azure provider](https://ai-sdk.dev/providers/ai-sdk-providers/azure)** for the [AI SDK](https://ai-sdk.dev/docs) contains language model support for the Azure OpenAI API.",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/azure",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/azure",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@plurnk/plurnk-providers-cloudflare",
    "name": "@plurnk/plurnk-providers-cloudflare",
    "kind": "library",
    "description": "Cloudflare Workers AI provider for plurnk-service. Routes @cf/{...} aliases through Workers AI's OpenAI-compatible relay; resolves real per-token pricing and context_window from /ai/models/search at fromEnv time.",
    "sourceUrl": "https://www.npmjs.com/package/@plurnk/plurnk-providers-cloudflare",
    "docsUrl": "https://www.npmjs.com/package/@plurnk/plurnk-providers-cloudflare",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/amazon-bedrock",
    "name": "@ai-sdk/amazon-bedrock",
    "kind": "library",
    "description": "The **[Amazon Bedrock provider](https://ai-sdk.dev/providers/ai-sdk-providers/amazon-bedrock)** for the [AI SDK](https://ai-sdk.dev/docs) contains language model support for the Amazon Bedrock [converse API](https://docs.aws.amazon.com/bedrock/latest/APIR",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/amazon-bedrock",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/amazon-bedrock",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/deepseek",
    "name": "@ai-sdk/deepseek",
    "kind": "library",
    "description": "The **[DeepSeek provider](https://ai-sdk.dev/providers/ai-sdk-providers/deepseek)** for the [AI SDK](https://ai-sdk.dev/docs) contains language model support for the [DeepSeek](https://www.deepseek.com) platform.",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/deepseek",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/deepseek",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:ai-sdk-pollinations",
    "name": "ai-sdk-pollinations",
    "kind": "library",
    "description": "Pollinations AI provider for Vercel AI SDK - supporting text generation, image generation, and tool calling",
    "sourceUrl": "https://www.npmjs.com/package/ai-sdk-pollinations",
    "docsUrl": "https://www.npmjs.com/package/ai-sdk-pollinations",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@contractspec/module.provider-ranking",
    "name": "@contractspec/module.provider-ranking",
    "kind": "library",
    "description": "AI provider ranking module with persistence and pipeline orchestration",
    "sourceUrl": "https://www.npmjs.com/package/@contractspec/module.provider-ranking",
    "docsUrl": "https://www.npmjs.com/package/@contractspec/module.provider-ranking",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/xai",
    "name": "@ai-sdk/xai",
    "kind": "library",
    "description": "The **[xAI Grok provider](https://ai-sdk.dev/providers/ai-sdk-providers/xai)** for the [AI SDK](https://ai-sdk.dev/docs) contains language model support for the xAI chat and completion APIs.",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/xai",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/xai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@jz92/ai-provider",
    "name": "@jz92/ai-provider",
    "kind": "library",
    "description": "This library was generated with [Nx](https://nx.dev).",
    "sourceUrl": "https://www.npmjs.com/package/@jz92/ai-provider",
    "docsUrl": "https://www.npmjs.com/package/@jz92/ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ottimis/jack-provider-sdk",
    "name": "@ottimis/jack-provider-sdk",
    "kind": "library",
    "description": "Plugin contract for AI provider integrations in Jack — backend interface, capability matrix, spawner primitives, knowledge context. Consumed both by in-tree providers and external packages.",
    "sourceUrl": "https://www.npmjs.com/package/@ottimis/jack-provider-sdk",
    "docsUrl": "https://www.npmjs.com/package/@ottimis/jack-provider-sdk",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@astrapi69/ai-key-vault-react",
    "name": "@astrapi69/ai-key-vault-react",
    "kind": "library",
    "description": "React UI for BYOK AI provider settings and the encrypted key vault: settings panel, provider table, key vault import/export — storage-, i18n- and UI-slot-injectable",
    "sourceUrl": "https://www.npmjs.com/package/@astrapi69/ai-key-vault-react",
    "docsUrl": "https://www.npmjs.com/package/@astrapi69/ai-key-vault-react",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:vigil-link",
    "name": "vigil-link",
    "kind": "library",
    "description": "Link supported AI provider accounts to Vigil and check subscription usage, credits, and balances from the terminal.",
    "sourceUrl": "https://www.npmjs.com/package/vigil-link",
    "docsUrl": "https://www.npmjs.com/package/vigil-link",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/mistral",
    "name": "@ai-sdk/mistral",
    "kind": "library",
    "description": "The **[Mistral provider](https://ai-sdk.dev/providers/ai-sdk-providers/mistral)** for the [AI SDK](https://ai-sdk.dev/docs) contains language model, embedding model, and speech model support for Mistral APIs.",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/mistral",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/mistral",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/groq",
    "name": "@ai-sdk/groq",
    "kind": "library",
    "description": "The **[Groq provider](https://ai-sdk.dev/providers/ai-sdk-providers/groq)** for the [AI SDK](https://ai-sdk.dev/docs) contains language model support for the Groq chat and completion APIs, transcription support, and browser search tool.",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/groq",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/groq",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@umituz/react-native-ai-pruna-provider",
    "name": "@umituz/react-native-ai-pruna-provider",
    "kind": "library",
    "description": "Pruna AI provider for React Native - implements IAIProvider interface for unified AI generation",
    "sourceUrl": "https://www.npmjs.com/package/@umituz/react-native-ai-pruna-provider",
    "docsUrl": "https://www.npmjs.com/package/@umituz/react-native-ai-pruna-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:pi-moonshot",
    "name": "pi-moonshot",
    "kind": "library",
    "description": "Pi extension adding Moonshot AI provider with Kimi K2.6, K2.5 and other models",
    "sourceUrl": "https://www.npmjs.com/package/pi-moonshot",
    "docsUrl": "https://www.npmjs.com/package/pi-moonshot",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@lumiarq/ai",
    "name": "@lumiarq/ai",
    "kind": "library",
    "description": "Framework-agnostic AI provider gateway. Zero platform lock-in, zero dependencies. Supports OpenAI, Anthropic, Gemini, Groq, and custom providers.",
    "sourceUrl": "https://www.npmjs.com/package/@lumiarq/ai",
    "docsUrl": "https://www.npmjs.com/package/@lumiarq/ai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@earendil-works/pi-ai",
    "name": "@earendil-works/pi-ai",
    "kind": "library",
    "description": "Unified LLM API with automatic model discovery and provider configuration",
    "sourceUrl": "https://www.npmjs.com/package/@earendil-works/pi-ai",
    "docsUrl": "https://www.npmjs.com/package/@earendil-works/pi-ai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@patchhivehq/ai-models",
    "name": "@patchhivehq/ai-models",
    "kind": "library",
    "description": "Shared AI provider catalogs, model discovery hooks, and model selector components for PatchHive products.",
    "sourceUrl": "https://www.npmjs.com/package/@patchhivehq/ai-models",
    "docsUrl": "https://www.npmjs.com/package/@patchhivehq/ai-models",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@constela/ai",
    "name": "@constela/ai",
    "kind": "library",
    "description": "AI provider abstraction layer for Constela DSL",
    "sourceUrl": "https://www.npmjs.com/package/@constela/ai",
    "docsUrl": "https://www.npmjs.com/package/@constela/ai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/vue",
    "name": "@ai-sdk/vue",
    "kind": "library",
    "description": "[Vue.js](https://vuejs.org/) UI components for the [AI SDK](https://ai-sdk.dev/docs):",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/vue",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/vue",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@tetherai/mistral",
    "name": "@tetherai/mistral",
    "kind": "library",
    "description": "Mistral AI provider for TetherAI (streaming-first + middleware).",
    "sourceUrl": "https://www.npmjs.com/package/@tetherai/mistral",
    "docsUrl": "https://www.npmjs.com/package/@tetherai/mistral",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:claud-prism-aireview",
    "name": "claud-prism-aireview",
    "kind": "library",
    "description": "Multi-AI provider toolkit for Claude Code — cross-provider code review, research, and UI design via Codex + Gemini",
    "sourceUrl": "https://www.npmjs.com/package/claud-prism-aireview",
    "docsUrl": "https://www.npmjs.com/package/claud-prism-aireview",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/perplexity",
    "name": "@ai-sdk/perplexity",
    "kind": "library",
    "description": "The **[Perplexity provider](https://ai-sdk.dev/providers/ai-sdk-providers/perplexity)** for the [AI SDK](https://ai-sdk.dev/docs) contains language model support for Perplexity's Sonar API - a powerful answer engine with real-time web search capabilities.",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/perplexity",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/perplexity",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:pi-qwen-provider",
    "name": "pi-qwen-provider",
    "kind": "library",
    "description": "Qwen AI provider extension for Pi - OAuth authentication with qwen.ai",
    "sourceUrl": "https://www.npmjs.com/package/pi-qwen-provider",
    "docsUrl": "https://www.npmjs.com/package/pi-qwen-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:bobbytools",
    "name": "bobbytools",
    "kind": "library",
    "description": "AI Provider Manager, anti-429 Router & CLI Launcher. Pool multiple AI accounts with auto-rotation, cross-provider fallback, and on-the-fly format translation (Anthropic / OpenAI / Gemini / Responses), then point any CLI tool at one local endpoint",
    "sourceUrl": "https://www.npmjs.com/package/bobbytools",
    "docsUrl": "https://www.npmjs.com/package/bobbytools",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:kiro-acp-ai-provider",
    "name": "kiro-acp-ai-provider",
    "kind": "library",
    "description": "Kiro ACP (AWS) provider for Vercel AI SDK",
    "sourceUrl": "https://www.npmjs.com/package/kiro-acp-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/kiro-acp-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/cerebras",
    "name": "@ai-sdk/cerebras",
    "kind": "library",
    "description": "The **Cerebras provider** for the [AI SDK](https://ai-sdk.dev/docs) contains language model support for [Cerebras](https://cerebras.ai), offering high-speed AI model inference powered by Cerebras Wafer-Scale Engines and CS-3 systems.",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/cerebras",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/cerebras",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:agent-intent-protocol",
    "name": "agent-intent-protocol",
    "kind": "library",
    "description": "AIP — Agent Intent Protocol. Declare an intent, route to the optimal AI provider.",
    "sourceUrl": "https://www.npmjs.com/package/agent-intent-protocol",
    "docsUrl": "https://www.npmjs.com/package/agent-intent-protocol",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@thisisayande/tokentracker",
    "name": "@thisisayande/tokentracker",
    "kind": "library",
    "description": "AI Provider Quota Monitor - track usage, rate limits, and spend across 40+ LLM providers",
    "sourceUrl": "https://www.npmjs.com/package/@thisisayande/tokentracker",
    "docsUrl": "https://www.npmjs.com/package/@thisisayande/tokentracker",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:everyai-core",
    "name": "everyai-core",
    "kind": "library",
    "description": "Connect to every free AI provider with zero setup",
    "sourceUrl": "https://www.npmjs.com/package/everyai-core",
    "docsUrl": "https://www.npmjs.com/package/everyai-core",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/togetherai",
    "name": "@ai-sdk/togetherai",
    "kind": "library",
    "description": "The **[Together.ai provider](https://ai-sdk.dev/providers/ai-sdk-providers/togetherai)** for the [AI SDK](https://ai-sdk.dev/docs) contains language model support for the [Together.ai](https://together.ai) platform.",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/togetherai",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/togetherai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@aiand/opencode-plugin",
    "name": "@aiand/opencode-plugin",
    "kind": "library",
    "description": "ai& provider plugin for OpenCode — live model catalog + API-key auth via the ai& gateway",
    "sourceUrl": "https://www.npmjs.com/package/@aiand/opencode-plugin",
    "docsUrl": "https://www.npmjs.com/package/@aiand/opencode-plugin",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@nordlys-labs/nordlys-ai-provider",
    "name": "@nordlys-labs/nordlys-ai-provider",
    "kind": "library",
    "description": "AI provider for [Vercel AI SDK v5](https://ai-sdk.dev/docs) that provides access to Nordlys models—a Mixture of Models system that behaves like a single unified model. V3 specification compliant.",
    "sourceUrl": "https://www.npmjs.com/package/@nordlys-labs/nordlys-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/@nordlys-labs/nordlys-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@tailored-ai/provider-openrouter",
    "name": "@tailored-ai/provider-openrouter",
    "kind": "library",
    "description": "OpenRouter model provider for Tailored AI agents. Ships as a register(ctx) plugin — install with `tai plugin install @tailored-ai/provider-openrouter`, list under `plugins:`, and select with `agent.defaultProvider: openrouter`.",
    "sourceUrl": "https://www.npmjs.com/package/@tailored-ai/provider-openrouter",
    "docsUrl": "https://www.npmjs.com/package/@tailored-ai/provider-openrouter",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/cohere",
    "name": "@ai-sdk/cohere",
    "kind": "library",
    "description": "The **[Cohere provider](https://ai-sdk.dev/providers/ai-sdk-providers/cohere)** for the [AI SDK](https://ai-sdk.dev/docs) contains language model support for the Cohere API.",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/cohere",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/cohere",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:doubao-ai-provider",
    "name": "doubao-ai-provider",
    "kind": "library",
    "description": "Community-built Doubao AI Provider for Vercel AI SDK",
    "sourceUrl": "https://www.npmjs.com/package/doubao-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/doubao-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:a2a-ai-provider",
    "name": "a2a-ai-provider",
    "kind": "library",
    "description": "Community A2A provider for the ai-sdk from vercel",
    "sourceUrl": "https://www.npmjs.com/package/a2a-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/a2a-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@auxiora/providers",
    "name": "@auxiora/providers",
    "kind": "library",
    "description": "AI provider adapters for Auxiora",
    "sourceUrl": "https://www.npmjs.com/package/@auxiora/providers",
    "docsUrl": "https://www.npmjs.com/package/@auxiora/providers",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:portos-ai-toolkit",
    "name": "portos-ai-toolkit",
    "kind": "library",
    "description": "Shared AI provider, model, and prompt template patterns for PortOS-style applications",
    "sourceUrl": "https://www.npmjs.com/package/portos-ai-toolkit",
    "docsUrl": "https://www.npmjs.com/package/portos-ai-toolkit",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@umituz/react-native-ai-fal-provider",
    "name": "@umituz/react-native-ai-fal-provider",
    "kind": "library",
    "description": "FAL AI provider for React Native - implements IAIProvider interface for unified AI generation",
    "sourceUrl": "https://www.npmjs.com/package/@umituz/react-native-ai-fal-provider",
    "docsUrl": "https://www.npmjs.com/package/@umituz/react-native-ai-fal-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@thtmf/cc-switch-cli",
    "name": "@thtmf/cc-switch-cli",
    "kind": "library",
    "description": "CLI tool to manage Claude Code AI provider configurations",
    "sourceUrl": "https://www.npmjs.com/package/@thtmf/cc-switch-cli",
    "docsUrl": "https://www.npmjs.com/package/@thtmf/cc-switch-cli",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:kimi-vercel-ai-sdk-provider",
    "name": "kimi-vercel-ai-sdk-provider",
    "kind": "library",
    "description": "Kimi (Moonshot AI) provider for Vercel AI SDK v6",
    "sourceUrl": "https://www.npmjs.com/package/kimi-vercel-ai-sdk-provider",
    "docsUrl": "https://www.npmjs.com/package/kimi-vercel-ai-sdk-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:pi-fireworks",
    "name": "pi-fireworks",
    "kind": "library",
    "description": "Fireworks AI provider extension package for pi",
    "sourceUrl": "https://www.npmjs.com/package/pi-fireworks",
    "docsUrl": "https://www.npmjs.com/package/pi-fireworks",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@astrapi69/ai-key-vault",
    "name": "@astrapi69/ai-key-vault",
    "kind": "library",
    "description": "Storage-agnostic BYOK AI provider settings core: provider registry, key store adapter interface, passphrase-encrypted key vault, browser-direct chat clients with SSE streaming, and model discovery",
    "sourceUrl": "https://www.npmjs.com/package/@astrapi69/ai-key-vault",
    "docsUrl": "https://www.npmjs.com/package/@astrapi69/ai-key-vault",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@cat-factory/provider-cloudflare",
    "name": "@cat-factory/provider-cloudflare",
    "kind": "library",
    "description": "Opt-in Cloudflare Workers AI model registry for the Agent Architecture Board's AI provisioning facade. Mix into a CompositeModelProvider to add the `workers-ai` provider (in-process binding on the Worker, OpenAI-compatible REST elsewhere).",
    "sourceUrl": "https://www.npmjs.com/package/@cat-factory/provider-cloudflare",
    "docsUrl": "https://www.npmjs.com/package/@cat-factory/provider-cloudflare",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/solid",
    "name": "@ai-sdk/solid",
    "kind": "library",
    "description": "> **Warning** `@ai-sdk/solid` has been deprecated and will be removed in AI SDK 5",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/solid",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/solid",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@howaboua/opencode-usage-plugin",
    "name": "@howaboua/opencode-usage-plugin",
    "kind": "library",
    "description": "opencode plugin for tracking AI provider usage, rate limits, and quotas",
    "sourceUrl": "https://www.npmjs.com/package/@howaboua/opencode-usage-plugin",
    "docsUrl": "https://www.npmjs.com/package/@howaboua/opencode-usage-plugin",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/svelte",
    "name": "@ai-sdk/svelte",
    "kind": "library",
    "description": "[Svelte](https://svelte.dev/) UI components for the [AI SDK](https://ai-sdk.dev/docs):",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/svelte",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/svelte",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:digitalocean-ai-provider",
    "name": "digitalocean-ai-provider",
    "kind": "library",
    "description": "DigitalOcean AI Provider for the Vercel AI SDK - Integrate with DigitalOcean's Gradient AI Platform agents",
    "sourceUrl": "https://www.npmjs.com/package/digitalocean-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/digitalocean-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@microfox/ai-provider-anthropic",
    "name": "@microfox/ai-provider-anthropic",
    "kind": "library",
    "description": "A Wrapped Anthropic AI Provider for Vercels AI SDK",
    "sourceUrl": "https://www.npmjs.com/package/@microfox/ai-provider-anthropic",
    "docsUrl": "https://www.npmjs.com/package/@microfox/ai-provider-anthropic",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@classytic/ai-io",
    "name": "@classytic/ai-io",
    "kind": "library",
    "description": "AI provider primitives — thin SDK wrappers for OpenAI, Gemini, ElevenLabs, Fal, Kling, Pexels, Pixabay, Giphy, Tenor, Wikimedia, Openverse. Pure I/O (no DB, no runtime), ESM-first, tree-shakable, subpath-imported. The leaf-level toolbox that Prism (and an",
    "sourceUrl": "https://www.npmjs.com/package/@classytic/ai-io",
    "docsUrl": "https://www.npmjs.com/package/@classytic/ai-io",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@tetherai/grok",
    "name": "@tetherai/grok",
    "kind": "library",
    "description": "Grok AI provider for TetherAI (streaming-first + middleware).",
    "sourceUrl": "https://www.npmjs.com/package/@tetherai/grok",
    "docsUrl": "https://www.npmjs.com/package/@tetherai/grok",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@agentic-profile/ai-provider",
    "name": "@agentic-profile/ai-provider",
    "kind": "library",
    "description": "Provides adapters for the common AI providers such as Google/Gemini, OpenAI, and Groq",
    "sourceUrl": "https://www.npmjs.com/package/@agentic-profile/ai-provider",
    "docsUrl": "https://www.npmjs.com/package/@agentic-profile/ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@kapishdima/ai-ledger",
    "name": "@kapishdima/ai-ledger",
    "kind": "library",
    "description": "AI provider balance and spending tracker for OpenCode",
    "sourceUrl": "https://www.npmjs.com/package/@kapishdima/ai-ledger",
    "docsUrl": "https://www.npmjs.com/package/@kapishdima/ai-ledger",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:chatgpt-web-ai-provider",
    "name": "chatgpt-web-ai-provider",
    "kind": "library",
    "description": "ai-provider for chatgpt web",
    "sourceUrl": "https://www.npmjs.com/package/chatgpt-web-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/chatgpt-web-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/fireworks",
    "name": "@ai-sdk/fireworks",
    "kind": "library",
    "description": "The **[Fireworks provider](https://ai-sdk.dev/providers/ai-sdk-providers/fireworks)** for the [AI SDK](https://ai-sdk.dev/docs) contains language model and image model support for the [Fireworks](https://fireworks.ai) platform.",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/fireworks",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/fireworks",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:anyai",
    "name": "anyai",
    "kind": "library",
    "description": "One API. Any AI provider.",
    "sourceUrl": "https://www.npmjs.com/package/anyai",
    "docsUrl": "https://www.npmjs.com/package/anyai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@anjartiyo/giogia-ai",
    "name": "@anjartiyo/giogia-ai",
    "kind": "library",
    "description": "AI provider abstraction for GioGia - explore, generate, heal",
    "sourceUrl": "https://www.npmjs.com/package/@anjartiyo/giogia-ai",
    "docsUrl": "https://www.npmjs.com/package/@anjartiyo/giogia-ai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@spacex110/core",
    "name": "@spacex110/core",
    "kind": "library",
    "description": "Framework-agnostic AI Provider Selector core utilities",
    "sourceUrl": "https://www.npmjs.com/package/@spacex110/core",
    "docsUrl": "https://www.npmjs.com/package/@spacex110/core",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@apertis/ai-sdk-provider",
    "name": "@apertis/ai-sdk-provider",
    "kind": "library",
    "description": "Apertis AI provider for Vercel AI SDK",
    "sourceUrl": "https://www.npmjs.com/package/@apertis/ai-sdk-provider",
    "docsUrl": "https://www.npmjs.com/package/@apertis/ai-sdk-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@clawapi/engine",
    "name": "@clawapi/engine",
    "kind": "library",
    "description": "Open-source AI API Key Manager + Smart Router. Manage multiple AI provider keys and route requests intelligently.",
    "sourceUrl": "https://www.npmjs.com/package/@clawapi/engine",
    "docsUrl": "https://www.npmjs.com/package/@clawapi/engine",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/elevenlabs",
    "name": "@ai-sdk/elevenlabs",
    "kind": "library",
    "description": "The **[ElevenLabs provider](https://ai-sdk.dev/providers/ai-sdk-providers/elevenlabs)** for the [AI SDK](https://ai-sdk.dev/docs) contains speech generation plus batch and realtime transcription support for the ElevenLabs APIs.",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/elevenlabs",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/elevenlabs",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:ai-sdk-provider-claude-code",
    "name": "ai-sdk-provider-claude-code",
    "kind": "library",
    "description": "AI SDK v7 provider for Claude via Claude Agent SDK (use Pro/Max subscription)",
    "sourceUrl": "https://www.npmjs.com/package/ai-sdk-provider-claude-code",
    "docsUrl": "https://www.npmjs.com/package/ai-sdk-provider-claude-code",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:ai-sdk-provider-opencode-sdk",
    "name": "ai-sdk-provider-opencode-sdk",
    "kind": "library",
    "description": "AI SDK v7 provider for OpenCode via @opencode-ai/sdk",
    "sourceUrl": "https://www.npmjs.com/package/ai-sdk-provider-opencode-sdk",
    "docsUrl": "https://www.npmjs.com/package/ai-sdk-provider-opencode-sdk",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/deepgram",
    "name": "@ai-sdk/deepgram",
    "kind": "library",
    "description": "The **[Deepgram provider](https://ai-sdk.dev/providers/ai-sdk-providers/deepgram)** for the [AI SDK](https://ai-sdk.dev/docs) contains transcription model support for the Deepgram transcription API and speech model support for the Deepgram text-to-speech ",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/deepgram",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/deepgram",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@bmichaellee/ai-provider",
    "name": "@bmichaellee/ai-provider",
    "kind": "library",
    "description": "LLM client with interchangeable backends behind one provider-agnostic interface. Ships two Claude backends: the Anthropic API, or a local Claude Code install for keyless development and testing.",
    "sourceUrl": "https://www.npmjs.com/package/@bmichaellee/ai-provider",
    "docsUrl": "https://www.npmjs.com/package/@bmichaellee/ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:ai-gateway-provider",
    "name": "ai-gateway-provider",
    "kind": "library",
    "description": "AI Gateway Provider for AI-SDK",
    "sourceUrl": "https://www.npmjs.com/package/ai-gateway-provider",
    "docsUrl": "https://www.npmjs.com/package/ai-gateway-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:infomaniak-ai-provider",
    "name": "infomaniak-ai-provider",
    "kind": "library",
    "description": "The Infomaniak provider for the [AI SDK](https://ai-sdk.dev/docs/introduction) contains language model support for the [Infomaniak AI Tools API](https://www.infomaniak.com/en/hosting/ai-services/open-source-models).",
    "sourceUrl": "https://www.npmjs.com/package/infomaniak-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/infomaniak-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/deepinfra",
    "name": "@ai-sdk/deepinfra",
    "kind": "library",
    "description": "The **[DeepInfra provider](https://ai-sdk.dev/providers/ai-sdk-providers/deepinfra)** for the [AI SDK](https://ai-sdk.dev/docs) contains language model support for the DeepInfra API, giving you access to models like Llama 3, Mixtral, and other state-of-th",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/deepinfra",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/deepinfra",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ssweens/pi-vertex",
    "name": "@ssweens/pi-vertex",
    "kind": "library",
    "description": "Google Vertex AI provider for Pi coding agent - supports Gemini, Claude, and all MaaS models",
    "sourceUrl": "https://www.npmjs.com/package/@ssweens/pi-vertex",
    "docsUrl": "https://www.npmjs.com/package/@ssweens/pi-vertex",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:ai-sdk-provider-codex-cli",
    "name": "ai-sdk-provider-codex-cli",
    "kind": "library",
    "description": "AI SDK v7 provider for OpenAI Codex CLI (use ChatGPT Plus/Pro subscription)",
    "sourceUrl": "https://www.npmjs.com/package/ai-sdk-provider-codex-cli",
    "docsUrl": "https://www.npmjs.com/package/ai-sdk-provider-codex-cli",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:tradux",
    "name": "tradux",
    "kind": "library",
    "description": "Automated JSON i18n translation for React, Vue, Svelte, Astro and Vanilla JS — powered by any AI provider.",
    "sourceUrl": "https://www.npmjs.com/package/tradux",
    "docsUrl": "https://www.npmjs.com/package/tradux",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@d3ara1n/pi-provider-agnes",
    "name": "@d3ara1n/pi-provider-agnes",
    "kind": "library",
    "description": "Agnes AI provider for pi — registers agnes (token billing) and agnes-plan (subscription) providers with text and image input models",
    "sourceUrl": "https://www.npmjs.com/package/@d3ara1n/pi-provider-agnes",
    "docsUrl": "https://www.npmjs.com/package/@d3ara1n/pi-provider-agnes",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@openclaw/ai",
    "name": "@openclaw/ai",
    "kind": "library",
    "description": "Reusable model provider adapters and streaming runtime from OpenClaw",
    "sourceUrl": "https://www.npmjs.com/package/@openclaw/ai",
    "docsUrl": "https://www.npmjs.com/package/@openclaw/ai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@tafeen/fireworks-tafeen-provider",
    "name": "@tafeen/fireworks-tafeen-provider",
    "kind": "library",
    "description": "Fireworks AI provider for OpenCode with field sanitization",
    "sourceUrl": "https://www.npmjs.com/package/@tafeen/fireworks-tafeen-provider",
    "docsUrl": "https://www.npmjs.com/package/@tafeen/fireworks-tafeen-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:command-opencode-plugin",
    "name": "command-opencode-plugin",
    "kind": "library",
    "description": "Command Code AI provider plugin for OpenCode",
    "sourceUrl": "https://www.npmjs.com/package/command-opencode-plugin",
    "docsUrl": "https://www.npmjs.com/package/command-opencode-plugin",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:openai-oauth-ai-provider",
    "name": "openai-oauth-ai-provider",
    "kind": "library",
    "description": "OpenAI OAuth provider for AI SDK 7 and TanStack AI backed by the Codex Responses endpoint",
    "sourceUrl": "https://www.npmjs.com/package/openai-oauth-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/openai-oauth-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@localmode/chrome-ai",
    "name": "@localmode/chrome-ai",
    "kind": "library",
    "description": "Chrome AI provider for @localmode - on-device inference via Chrome's built-in Gemini Nano",
    "sourceUrl": "https://www.npmjs.com/package/@localmode/chrome-ai",
    "docsUrl": "https://www.npmjs.com/package/@localmode/chrome-ai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@supaproxy/providers",
    "name": "@supaproxy/providers",
    "kind": "library",
    "description": "Plugin package for SupaProxy AI provider types",
    "sourceUrl": "https://www.npmjs.com/package/@supaproxy/providers",
    "docsUrl": "https://www.npmjs.com/package/@supaproxy/providers",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@effect-uai/jina",
    "name": "@effect-uai/jina",
    "kind": "library",
    "description": "Jina AI provider for @effect-uai/core (embeddings, rerank, web read).",
    "sourceUrl": "https://www.npmjs.com/package/@effect-uai/jina",
    "docsUrl": "https://www.npmjs.com/package/@effect-uai/jina",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:motion-canvas-narrator",
    "name": "motion-canvas-narrator",
    "kind": "library",
    "description": "A Motion Canvas component for handling narration and subtitles with AI provider support",
    "sourceUrl": "https://www.npmjs.com/package/motion-canvas-narrator",
    "docsUrl": "https://www.npmjs.com/package/motion-canvas-narrator",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:ngx-ai-devtools",
    "name": "ngx-ai-devtools",
    "kind": "library",
    "description": "Network-tab-style DevTools for LLM calls in Angular apps. See every prompt, response, token, and dollar your app spends — without leaving the browser.",
    "sourceUrl": "https://www.npmjs.com/package/ngx-ai-devtools",
    "docsUrl": "https://www.npmjs.com/package/ngx-ai-devtools",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@untiny/qwen-ai-provider",
    "name": "@untiny/qwen-ai-provider",
    "kind": "library",
    "description": "Vercel AI Provider v6 for running Qwen AI models",
    "sourceUrl": "https://www.npmjs.com/package/@untiny/qwen-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/@untiny/qwen-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:novixo-ai",
    "name": "novixo-ai",
    "kind": "library",
    "description": "Unified AI provider client with auto-fallback, rate-limit detection, and response caching. Works with Groq, Gemini, and Anthropic.",
    "sourceUrl": "https://www.npmjs.com/package/novixo-ai",
    "docsUrl": "https://www.npmjs.com/package/novixo-ai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:ai-sdk-ollama",
    "name": "ai-sdk-ollama",
    "kind": "library",
    "description": "Vercel AI SDK Provider for Ollama using official ollama-js library",
    "sourceUrl": "https://www.npmjs.com/package/ai-sdk-ollama",
    "docsUrl": "https://www.npmjs.com/package/ai-sdk-ollama",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:ernie-ai-provider",
    "name": "ernie-ai-provider",
    "kind": "library",
    "description": "Community-built ERNIE AI Provider for Vercel AI SDK - Integrate Baidu's ERNIE models with Vercel's AI application framework",
    "sourceUrl": "https://www.npmjs.com/package/ernie-ai-provider",
    "docsUrl": "https://www.npmjs.com/package/ernie-ai-provider",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@workflow/ai",
    "name": "@workflow/ai",
    "kind": "library",
    "description": "Workflow SDK compatible helper library for the AI SDK",
    "sourceUrl": "https://www.npmjs.com/package/@workflow/ai",
    "docsUrl": "https://www.npmjs.com/package/@workflow/ai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:hivekeep-plugin-mistral",
    "name": "hivekeep-plugin-mistral",
    "kind": "library",
    "description": "Mistral AI provider for Hivekeep — chat models (with tool calling, vision, streaming) AND Voxtral speech-to-text, via api.mistral.ai.",
    "sourceUrl": "https://www.npmjs.com/package/hivekeep-plugin-mistral",
    "docsUrl": "https://www.npmjs.com/package/hivekeep-plugin-mistral",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@yuting4281/opencode-usage-plugin",
    "name": "@yuting4281/opencode-usage-plugin",
    "kind": "library",
    "description": "OpenCode TUI plugin — shows AI provider usage (GitHub Copilot, Kiro, etc.) with collapsible panels and /usage screen.",
    "sourceUrl": "https://www.npmjs.com/package/@yuting4281/opencode-usage-plugin",
    "docsUrl": "https://www.npmjs.com/package/@yuting4281/opencode-usage-plugin",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@tanstack/ai",
    "name": "@tanstack/ai",
    "kind": "library",
    "description": "Type-safe TypeScript AI SDK for streaming chat, tool calling, agents, structured outputs, and multimodal generation.",
    "sourceUrl": "https://www.npmjs.com/package/@tanstack/ai",
    "docsUrl": "https://www.npmjs.com/package/@tanstack/ai",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/fal",
    "name": "@ai-sdk/fal",
    "kind": "library",
    "description": "The **[fal provider](https://ai-sdk.dev/providers/ai-sdk-providers/fal)** for the [AI SDK](https://ai-sdk.dev/docs) contains image model support for the [fal.ai API](https://fal.ai/).",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/fal",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/fal",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@governxone/ai-monitor",
    "name": "@governxone/ai-monitor",
    "kind": "library",
    "description": "AI Monitoring SDK for GovernXOne — automatically intercepts AI provider calls, tracks usage, and sends telemetry without application code changes.",
    "sourceUrl": "https://www.npmjs.com/package/@governxone/ai-monitor",
    "docsUrl": "https://www.npmjs.com/package/@governxone/ai-monitor",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:vcskill",
    "name": "vcskill",
    "kind": "library",
    "description": "Author agent skills once in canonical Claude format, install to any AI provider.",
    "sourceUrl": "https://www.npmjs.com/package/vcskill",
    "docsUrl": "https://www.npmjs.com/package/vcskill",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@tether-labs/cli",
    "name": "@tether-labs/cli",
    "kind": "library",
    "description": "Tether CLI - manage AI provider sessions across devices with persistent gateway",
    "sourceUrl": "https://www.npmjs.com/package/@tether-labs/cli",
    "docsUrl": "https://www.npmjs.com/package/@tether-labs/cli",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/alibaba",
    "name": "@ai-sdk/alibaba",
    "kind": "library",
    "description": "The **[Alibaba provider](https://ai-sdk.dev/providers/ai-sdk-providers/alibaba)** for the [AI SDK](https://ai-sdk.dev/docs) contains language model, embedding model, and video model support for [Alibaba Cloud Model Studio](https://modelstudio.console.alib",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/alibaba",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/alibaba",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@ai-sdk/baseten",
    "name": "@ai-sdk/baseten",
    "kind": "library",
    "description": "The **[Baseten provider](https://ai-sdk.dev/providers/ai-sdk-providers/baseten)** for the [AI SDK](https://ai-sdk.dev/docs) contains language model and embedding model support for the [Baseten](https://baseten.co) platform.",
    "sourceUrl": "https://www.npmjs.com/package/@ai-sdk/baseten",
    "docsUrl": "https://www.npmjs.com/package/@ai-sdk/baseten",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  },
  {
    "id": "library:npm:@digitalchokro/provider-vertex",
    "name": "@digitalchokro/provider-vertex",
    "kind": "library",
    "description": "Google Vertex AI provider for AskChokro using @google-cloud/vertexai.",
    "sourceUrl": "https://www.npmjs.com/package/@digitalchokro/provider-vertex",
    "docsUrl": "https://www.npmjs.com/package/@digitalchokro/provider-vertex",
    "authMode": "unknown",
    "support": "catalog-only",
    "capabilities": [
      "chat",
      "text-generation"
    ],
    "tags": [
      "npm",
      "javascript",
      "typescript",
      "catalog"
    ],
    "lastVerified": "2026-08-15"
  }
] as const;

export const providerCatalogStats = {
  total: 644,
  providers: 394,
  libraries: 250,
  generatedAt: "2026-08-15",
} as const;
