# mo.api

**mo.api** مكتبة TypeScript/JavaScript تجمع تشغيل نماذج الذكاء الاصطناعي واكتشاف الموفّرين في واجهة واحدة. تدعم المكتبة التشغيل المحلي بلا مفتاح، والواجهات المتوافقة مع OpenAI، وكتالوجًا موحّدًا للموفّرين والمكتبات، مع واجهة Playground محلية لتجربة النماذج.

> لا تعني عبارة «مجاني» أن الخدمة بلا حدود أو بلا تسجيل. يصنّف الكتالوج الخيارات إلى تشغيل محلي بلا مفتاح، وخطة مجانية، وتجربة، ومفتاح API، وغير معروف، ويجب مراجعة شروط كل خدمة قبل الاستخدام.

## ما الذي يتضمنه الإصدار الحالي؟

يتضمن الإصدار الحالي **644 سجلًا** في الكتالوج: **394 موفّرًا أو مشغّلًا أو بوابة** و**250 مكتبة JavaScript/npm** جرى اكتشافها من سجل npm العام. السجلات الكتالوجية لا تدّعي أن لكل عنصر موصلًا خاصًا؛ فالدعم التنفيذي الحالي يمر عبر موصلات عامة قابلة لإعادة الاستخدام، وعلى رأسها OpenAI-compatible وOllama وHugging Face، مع إضافة موصلات خاصة لاحقًا عبر `RuntimeAdapter`.

| الفئة | الحالة |
| --- | --- |
| واجهة `MoAIClient` للتوليد والتضمين واكتشاف النماذج | منفذة ومختبرة |
| موصل OpenAI-compatible | منفذ، ويعمل مع الخوادم التي تطبق العقد نفسه |
| موصل Ollama المحلي | منفذ، ولا يحتاج مفتاح API عند التشغيل المحلي |
| كتالوج Hugging Face | منفذ للاستعلام عند الطلب |
| سجل موفّرين ومكتبات متعدد المصادر | 644 سجلًا مولّدًا مع تصنيفات المصادقة والدعم |
| بحث الموفّرين وحلّ متغيرات البيئة | منفذ |
| Playground محلي | منفذ في `playground/` |
| موصلات مباشرة خاصة لكل مزوّد | تضاف تدريجيًا؛ لا تُخفى هذه الحدود عن المستخدم |

## التثبيت

```bash
npm install mo.api
```

تتطلب الحزمة **Node.js 20 أو أحدث** وتستخدم ESM.

## استخدام موفّر محلي بلا مفتاح

يتيح [Ollama](https://ollama.com/) واجهة محلية متوافقة مع OpenAI. بعد تشغيل Ollama وتنزيل نموذج، يمكن استخدامه كما يلي:

```ts
import { MoAIClient, OllamaRuntime } from "mo.api";

const ai = new MoAIClient({
  runtimes: [new OllamaRuntime({ baseUrl: "http://localhost:11434" })],
});

const answer = await ai.generate({
  model: "llama3.2",
  prompt: "اشرح الذكاء الاصطناعي في جملة واحدة.",
});

console.log(answer.text);
```

## استخدام أي واجهة OpenAI-compatible

```ts
import { MoAIClient, OpenAICompatibleRuntime } from "mo.api";

const provider = new OpenAICompatibleRuntime({
  id: "my-provider",
  baseUrl: process.env.AI_BASE_URL ?? "https://example.com",
  apiKey: process.env.AI_API_KEY,
});

const ai = new MoAIClient({ runtimes: [provider] });
const result = await ai.generate({
  model: "provider-model",
  messages: [{ role: "user", content: "اكتب تحية قصيرة." }],
});
console.log(result.text);
```

لا تضع المفاتيح داخل المستودع أو في الواجهة الأمامية المنشورة. استخدم متغيرات البيئة أو خزّنها في مدير أسرار التطبيق المستهلك.

## اكتشاف الموفّرين

```ts
import { providers } from "mo.api";

const local = providers.search({ noKeyOnly: true, limit: 20 });
const free = providers.search({ freeOnly: true, capability: "chat", limit: 20 });
const stats = providers.stats();

console.log(stats);
console.log(local.map((item) => item.name));
console.log(free.map((item) => item.name));
```

ولحلّ مفتاح صريح أو متغير بيئة دون حفظه:

```ts
const credentials = providers.resolveCredentials("ollama", {
  env: process.env,
});
```

حلّ بيانات الاعتماد يعيد مصدر القيمة (`explicit` أو `environment` أو `none`) ولا يكتبها إلى الملفات أو الكتالوج.

## Playground محلي

بعد تثبيت الاعتماديات وبناء المشروع، شغّل الواجهة:

```bash
npm install
npm run build
node playground/server.mjs
```

ثم افتح [http://127.0.0.1:4173](http://127.0.0.1:4173). الواجهة تعرض الكتالوج وتتيح تجربة نموذج عبر عنوان OpenAI-compatible. المفاتيح تمرر للطلب الحالي فقط ولا تحفظها الواجهة.

## تطوير المشروع

```bash
npm install
npm run build
npm test
npm run pack:check
npm run publish:check
```

الأمران `pack:check` و`publish:check` فحصان محليان ولا ينفّذان نشرًا عامًا.

## توليد الكتالوج

يُعاد توليد الكتالوج من قائمة موفّرين عامة ونتيجة بحث npm محفوظة أثناء إعداد الإصدار:

```bash
node scripts/build-catalog.mjs
```

الملف الناتج هو `src/catalog/generated.ts`. لا يحتوي الكتالوج على مفاتيح أو رموز وصول. يجب اعتبار حالات الخطة المجانية snapshot مؤقتة ومراجعتها قبل أي استخدام إنتاجي.

## المعمارية

تعتمد المكتبة على عقد `RuntimeAdapter`. يستطيع أي موصل جديد تنفيذ `health` و`listModels` و`generate`، مع دعم اختياري لـ`pull` و`remove` و`embed`. هذا يسمح بربط مزوّد خاص أو خادم داخلي دون تغيير `MoAIClient`.

يستخدم الكتالوج `ProviderCatalogEntry` لتمييز نوع السجل، ونمط المصادقة، والقدرات، وحالة الدعم. ويفصل ذلك بين **وجود المزوّد في الدليل** وبين **وجود موصل تنفيذي خاص به**، وهي ضرورة عملية لأن كثيرًا من الخدمات تتبع واجهة OpenAI-compatible أو تُستخدم عبر بوابة وسيطة.

## الأمان والتراخيص

لا توفر mo.api مفاتيح مجانية ولا تتجاوز أنظمة المصادقة أو حدود الاستخدام. التشغيل بلا مفتاح يعني عادة تشغيلًا محليًا مثل Ollama، أما الخدمات السحابية فتتطلب الالتزام بشروطها. تراخيص النماذج والبيانات مستقلة عن ترخيص كود mo.api؛ راجع بطاقة كل نموذج وسياسة كل مزوّد.

## مصادر مرجعية

يعتمد تصميم الموصلات على نمط الموفّرين المتوافقين مع OpenAI كما توضحه وثائق [LiteLLM](https://docs.litellm.ai/docs/providers)، وعلى نمط موفّري الاستدلال وعميل JavaScript في [Hugging Face Inference Providers](https://huggingface.co/docs/inference-providers/index)، وعلى التوافق المحلي الموثق في [Ollama](https://ollama.com/blog/openai-compatibility).

## الرخصة

مرخّصة بموجب **Apache-2.0**. لا تغيّر هذه الرخصة تراخيص النماذج أو الخدمات الخارجية.
