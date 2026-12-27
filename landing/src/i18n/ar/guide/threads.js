// The guide's "Threads and workers" page (src/guide/pages/threads.js) in Arabic, keyed by its English.
export default {
    'Threads and workers': 'سلاسل التنفيذ والعاملون',
    'st versus mt, useWorker, and the COOP/COEP headers production needs.':
        'الفرق بين st و mt، و useWorker، وترويسات COOP/COEP التي تحتاج إليها بيئة الإنتاج.',
    "Two independent switches: `threading: 'st' | 'mt'` is a build-time choice of threads inside the wasm module, and `useWorker` a runtime choice of the JavaScript thread the module runs on. Use either, both or neither.":
        "مفتاحان مستقلان: `threading: 'st' | 'mt'` اختيار وقت البناء لسلاسل التنفيذ داخل وحدة wasm، و `useWorker` اختيار وقت التشغيل لسلسلة تنفيذ JavaScript التي تعمل عليها الوحدة. ويمكن استخدام أحدهما، أو كليهما، أو لا شيء منهما.",
    'The two axes': 'المحوران',
    "threading: 'st'": "threading: 'st'",
    "threading: 'mt'": "threading: 'mt'",
    '`useWorker: true`, the browser default': '`useWorker: true`، الافتراضي في المتصفح',
    'wasm in one Web Worker, main thread stays free': 'wasm في Web Worker واحد، وتبقى سلسلة التنفيذ الرئيسية حرة',
    'wasm in a worker, pthreads started from there: needs COOP/COEP; OPFS on by default':
        'wasm في عامل، وتبدأ سلاسل pthreads من هناك: يحتاج إلى COOP/COEP؛ و OPFS مفعّل افتراضيًا',
    'wasm on the main thread, synchronous calls': 'wasm على سلسلة التنفيذ الرئيسية، واستدعاءات متزامنة',
    'pthreads through `SharedArrayBuffer` on the main thread: needs COOP/COEP':
        'سلاسل pthreads عبر `SharedArrayBuffer` على سلسلة التنفيذ الرئيسية: يحتاج إلى COOP/COEP',
    'You want': 'المطلوب',
    Pick: 'الاختيار',
    'The quickest path to C++ in the browser': 'أسرع طريق إلى C++\u200e في المتصفح',
    '`st`, the defaults': '`st`، مع القيم الافتراضية',
    'Synchronous calls from the page': 'استدعاءات متزامنة من الصفحة',
    'Persistent storage in the browser (OPFS)': 'تخزين دائم في المتصفح (OPFS)',
    '`mt`, or `st` with [`-sJSPI`](/reference/bindings/cpp/#jspi), in the default worker':
        '`mt`، أو `st` مع [`-sJSPI`](/reference/bindings/cpp/#jspi)، في العامل الافتراضي',
    'CPU-bound parallelism (image, geo, crypto)':
        'التوازي في المهام كثيفة المعالجة (الصور، والبيانات الجغرافية، والتشفير)',
    'Cloudflare Workers, Deno Deploy, Vercel Edge': 'Cloudflare Workers و Deno Deploy و Vercel Edge',
    '`st` only, with no worker': '`st` فقط، دون عامل',
    'React Native': 'React Native',
    'always `mt`; no host configuration needed': 'دائمًا `mt`؛ ولا حاجة إلى إعداد المضيف',
    'Turning on multithreading': 'تفعيل تعدد سلاسل التنفيذ',
    'If any dependency is `mt`, your project becomes `mt` too: a multithreaded library cannot be used single-threaded.':
        'إذا كانت أي تبعية `mt`، يصبح مشروعك `mt` أيضًا: فلا يمكن استخدام مكتبة متعددة سلاسل التنفيذ في بناء أحادي سلسلة التنفيذ.',
    'The COOP/COEP requirement': 'متطلب COOP/COEP',
    'Multithreaded wasm needs `SharedArrayBuffer`, which browsers gate behind cross-origin isolation. Your host has to send two response headers:':
        'يحتاج wasm متعدد سلاسل التنفيذ إلى `SharedArrayBuffer`، الذي لا تتيحه المتصفحات إلا مع العزل عن الأصول الأخرى (cross-origin isolation). لذا يجب أن يرسل خادمك ترويستي استجابة:',
    'Without them `SharedArrayBuffer` is undefined and init fails quietly. Check it from the console on the deployed page:':
        'ودونهما يكون `SharedArrayBuffer` غير معرّف، وتفشل التهيئة بصمت. ويمكن التحقق من ذلك من وحدة التحكم في الصفحة المنشورة:',
    Host: 'المضيف',
    'Where the headers go': 'مكان الترويسات',
    'Vite dev server and preview': 'خادم التطوير والمعاينة في Vite',
    'sent by `crossbind()`': 'يرسلها `crossbind()`',
    'Webpack and Rspack dev servers': 'خوادم التطوير في Webpack و Rspack',
    'Rsbuild dev server and preview': 'خادم التطوير والمعاينة في Rsbuild',
    '`next dev` and `next start`': '`next dev` و `next start`',
    'sent by `crossbind(nextConfig)`': 'يرسلها `crossbind(nextConfig)`',
    Vercel: 'Vercel',
    'the `headers` array in `vercel.json`': 'المصفوفة `headers` في `vercel.json`',
    'Netlify, Cloudflare Pages': 'Netlify و Cloudflare Pages',
    'a `_headers` file': 'ملف `_headers`',
    nginx: 'nginx',
    '`add_header Cross-Origin-Opener-Policy same-origin;` and the COEP twin':
        '`add_header Cross-Origin-Opener-Policy same-origin;` ونظيرها لترويسة COEP',
    'Express or your own server': 'Express أو خادمك الخاص',
    'middleware that sets both on every response': 'برمجيات وسيطة تعيّن الاثنتين في كل استجابة',
    '`serve`, for a static page': '`serve`، لصفحة ثابتة',
    'a `serve.json` in the folder it starts in': 'ملف `serve.json` في المجلد الذي يبدأ فيه',
    'Amazon CloudFront': 'Amazon CloudFront',
    'a response headers policy': 'سياسة ترويسات الاستجابة',
    'GitHub Pages': 'GitHub Pages',
    'none: it sends no headers of yours, so an `mt` build cannot run there':
        'لا شيء: فهو لا يرسل أي ترويسات مخصصة، لذا لا يمكن تشغيل بناء `mt` هناك',
    'require-corp blocks third-party assets': 'يحظر require-corp موارد الجهات الخارجية',
    'Cross-origin images, fonts and scripts stop loading unless they send `Cross-Origin-Resource-Policy: cross-origin`. Load them with a `crossorigin` attribute from a server that answers CORS, switch to `Cross-Origin-Embedder-Policy: credentialless`, or proxy them through your own origin.':
        'تتوقف الصور والخطوط والنصوص البرمجية من الأصول الأخرى عن التحميل ما لم ترسل `Cross-Origin-Resource-Policy: cross-origin`. والحل تحميلها مع السمة `crossorigin` من خادم يستجيب لطلبات CORS، أو التحول إلى `Cross-Origin-Embedder-Policy: credentialless`، أو تمريرها عبر وكيل على أصلك الخاص.',
    'The headers reach the whole page, and `Cross-Origin-Opener-Policy: same-origin` also cuts the link between it and a popup of another origin it opens, which a popup sign-in uses.':
        'تشمل الترويسات الصفحة كلها، ويقطع `Cross-Origin-Opener-Policy: same-origin` أيضًا الصلة بينها وبين نافذة منبثقة من أصل آخر تفتحها، وهي الصلة التي يستخدمها تسجيل الدخول عبر نافذة منبثقة.',
    'What changes with useWorker': 'ما يتغير مع useWorker',
    'The module runs in its own Web Worker, and the page talks to it through proxies: the same API, but every call returns a promise. It is on by default in every browser; pass `useWorker: false` to keep the module on the page thread. [Worker mode](/reference/js/init-native/#worker) lists everything that changes.':
        'تعمل الوحدة في Web Worker خاص بها، وتتواصل الصفحة معها عبر وكلاء (proxies): واجهة API نفسها، لكن كل استدعاء يعيد وعدًا. وهو مفعّل افتراضيًا في كل متصفح؛ ولإبقاء الوحدة على سلسلة تنفيذ الصفحة، يُمرَّر `useWorker: false`. ويسرد قسم [وضع العامل](/reference/js/init-native/#worker) كل ما يتغير.',
    'Where it does not apply': 'حيث لا ينطبق',
    '**Edge runtimes** (Cloudflare Workers, Deno Deploy, Vercel Edge) have no Worker constructor and no `SharedArrayBuffer`: `st` only, with `m.FS` in memory.':
        '**بيئات تشغيل الحافة** (Cloudflare Workers و Deno Deploy و Vercel Edge) ليس فيها الدالة الإنشائية Worker ولا `SharedArrayBuffer`: `st` فقط، مع `m.FS` في الذاكرة.',
    "**React Native** builds are always `mt`, with the device's own threads: no headers are needed, and `useWorker` does not apply. An Expo app's web build is a browser build: `mt` there needs the headers.":
        'عمليات بناء **React Native** دائمًا `mt`، بسلاسل تنفيذ الجهاز نفسه: فلا حاجة إلى ترويسات، ولا ينطبق `useWorker`. أما بناء الويب لتطبيق Expo فهو بناء للمتصفح: ويحتاج `mt` فيه إلى الترويسات.',
    '**Node.js** runs `mt` without any host configuration.': 'يشغّل **Node.js** بناء `mt` دون أي إعداد للمضيف.',
    Pitfalls: 'المزالق',
    '**Works in dev, fails in production.** An `mt` build needs the headers the dev server sends and your host may not. Check `crossOriginIsolated`.':
        '**يعمل أثناء التطوير ويفشل في بيئة الإنتاج.** يحتاج بناء `mt` إلى الترويسات التي يرسلها خادم التطوير وقد لا يرسلها خادمك. ويمكن التحقق من `crossOriginIsolated`.',
    '**Mixed builds.** Mixing `mt` and `st` builds in one bundle fails with a streaming-compile error. Rebuild from clean after switching.':
        '**عمليات بناء مختلطة.** يفشل خلط عمليات بناء `mt` و `st` في حزمة مجمّعة واحدة بخطأ في التحويل البرمجي المتدفق (streaming compile). ويُعاد البناء من حالة نظيفة بعد التبديل.',
    '**A multithreaded start that hangs with no error.** Suspect a blocked storage backend first: an OPFS that is there need not work, as in the WebKit that Playwright bundles. The runtime tries it before mounting and falls back to `/memfs/` with a logged error.':
        '**بدء متعدد سلاسل التنفيذ يتوقف دون خطأ.** يُشتبه أولًا في واجهة تخزين خلفية محجوبة: فوجود OPFS لا يعني أنه يعمل، كما في WebKit الذي يضمّنه Playwright. ويجرّبه وقت التشغيل قبل التركيب، ويعود إلى `/memfs/` مع تسجيل خطأ.',
};
