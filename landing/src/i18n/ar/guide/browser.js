// The guide's "Browser" page (src/guide/pages/browser.js) in Arabic, keyed by its English.
export default {
    Browser: 'المتصفح',
    'WebAssembly in the browser: setup, a page without a bundler, workers and production hosting.':
        'WebAssembly في المتصفح: الإعداد، وصفحة دون أداة تجميع، والعاملون، والاستضافة في بيئة الإنتاج.',
    'In the browser your C++ runs as WebAssembly behind a JavaScript loader. A [bundler plugin](/reference/extension-options/tools/) turns each header you import into a module and ships the wasm with your bundle; without a bundler, the CLI builds both for a `<script>` tag.':
        'في المتصفح يعمل كود C++\u200e لديك بتقنية WebAssembly خلف أداة تحميل JavaScript. ويحوّل [المكوّن الإضافي لأداة التجميع](/reference/extension-options/tools/) كل ملف رأس مستورد إلى وحدة، ويضمّن ملف wasm في حزمتك المجمّعة؛ ودون أداة تجميع، تبني CLI الاثنين لوسم `<script>`.',
    Setup: 'الإعداد',
    'A browser project needs the plugin for its bundler, a `crossbind.config.js` at the root and a header imported from app code. The scaffolder sets up all three for React, Vue or Svelte on Vite, React on Rspack, or a page with no bundler:':
        'يحتاج مشروع المتصفح إلى المكوّن الإضافي لأداة التجميع، وملف `crossbind.config.js` في الجذر، وملف رأس يُستورد من كود التطبيق. وتُعدّ أداة الإنشاء الثلاثة لمشروعات React أو Vue أو Svelte مع Vite، و React مع Rspack، أو لصفحة دون أداة تجميع:',
    'In an existing app, add `crossbind()` to your bundler ([Bundler plugins](/reference/extension-options/tools/)) and this config:':
        'وفي تطبيق قائم، يمكنك إضافة `crossbind()` إلى أداة التجميع ([المكوّنات الإضافية لأدوات التجميع](/reference/extension-options/tools/)) وهذه الإعدادات:',
    'C++ lives in `src/native`. Import a header and call `initNative()` once:':
        'يوجد كود C++\u200e في `src/native`. ويُستورد ملف رأس ويُستدعى `initNative()` مرة واحدة:',
    'Calls return promises because the module runs in a Web Worker by default; see [Workers and storage](#runtime).':
        'تعيد الاستدعاءات وعودًا لأن الوحدة تعمل في Web Worker افتراضيًا؛ والتفاصيل في [العاملون والتخزين](#runtime).',
    'No bundler': 'دون أداة تجميع',
    'A static page builds with the CLI and loads the result with a `<script>` tag. Point `paths.output` at the folder you serve and build for the browser:':
        'تُبنى الصفحة الثابتة باستخدام CLI وتحمّل النتيجة بوسم `<script>`. ويُوجَّه `paths.output` إلى المجلد الذي يُخدَم، ثم يُبنى للمتصفح:',
    'That writes `dist/my-app-wasm-wasm32-st-release.browser.js` and its `.wasm`. Load the script with a classic `<script>` tag: it defines a global `initNative`. `path` says where the files are, relative to the page.':
        'يكتب ذلك `dist/my-app-wasm-wasm32-st-release.browser.js` وملف `.wasm` الخاص به. ويُحمَّل النص البرمجي بوسم `<script>` تقليدي: فيعرّف `initNative` عامًا. ويحدد `path` مكان الملفات، نسبةً إلى الصفحة.',
    'Without a bundler, the build binds every `.h` file in `src/native`, and a library reaches the page through a header of your own. There is no dev server and no rebuild on save.':
        'دون أداة تجميع، يتيح البناء كل ملف `.h` في `src/native` في JavaScript، وتصل المكتبة إلى الصفحة عبر ملف رأس خاص بك. ولا يوجد خادم تطوير ولا إعادة بناء عند الحفظ.',
    'Any static server shows the page, as `npx serve` does. Deploy the `dist` folder with it: the page loads its files from there. A multithreaded build (`-r mt`) also needs the [isolation headers](/guide/threads/#coop-coep), which `serve` takes from a `serve.json` in the folder it starts in.':
        'يعرض أي خادم ثابت الصفحة، كما يفعل `npx serve`. ويُنشر المجلد `dist` باستخدامه: فالصفحة تحمّل ملفاتها من هناك. ويحتاج البناء متعدد سلاسل التنفيذ (`-r mt`) أيضًا إلى [ترويسات العزل](/guide/threads/#coop-coep)، التي يأخذها `serve` من ملف `serve.json` في المجلد الذي يبدأ فيه.',
    'Workers and storage': 'العاملون والتخزين',
    "In a browser, `initNative()` starts the module in a Web Worker. The page never blocks on C++, and every call returns a promise, construction included (`await new X()`). Set `dts: 'promise'` in `crossbind.config.js` so the generated types say the same.":
        "في المتصفح، يبدأ `initNative()` الوحدة في Web Worker. فلا تتوقف الصفحة أبدًا بانتظار C++\u200e، ويعيد كل استدعاء وعدًا، بما في ذلك الإنشاء (`await new X()`). ويُعيَّن `dts: 'promise'` في `crossbind.config.js` لتعبّر الأنواع المولَّدة عن ذلك أيضًا.",
    'Pass `useWorker: false` to keep the module on the page thread, where calls return their values directly and a long call blocks the page:':
        'ولإبقاء الوحدة على سلسلة تنفيذ الصفحة، يُمرَّر `useWorker: false`، فتعيد الاستدعاءات قيمها مباشرةً، ويوقف الاستدعاء الطويل الصفحة:',
    "Files under `/opfs/<app>/` survive a reload; OPFS needs the worker and is on by default only in `mt` builds. Files under `/memfs/<app>/` last for the session. More in [Files](/guide/files/). `useWorker` and `runtime: 'mt'` are independent choices ([Threads and workers](/guide/threads/)).":
        "تبقى الملفات في `/opfs/<app>/` بعد إعادة التحميل؛ ويحتاج OPFS إلى العامل، ولا يكون مفعّلًا افتراضيًا إلا في عمليات بناء `mt`. وتدوم الملفات في `/memfs/<app>/` طوال الجلسة. والمزيد في [الملفات](/guide/files/). و `useWorker` و `runtime: 'mt'` خياران مستقلان ([سلاسل التنفيذ والعاملون](/guide/threads/)).",
    Development: 'التطوير',
    'The first dev start compiles in Docker (or on a [remote runner](/guide/remote-builds/)) and takes a while; later starts reuse the cache in `.crossbind/`. Dev servers build debug, production builds release.':
        'يجري أول تشغيل للتطوير التحويل البرمجي داخل Docker (أو على [مشغّل بعيد](/guide/remote-builds/)) ويستغرق بعض الوقت؛ وتعيد مرات التشغيل اللاحقة استخدام ذاكرة التخزين المؤقت في `.crossbind/`. وتبني خوادم التطوير نسخة debug، وتبني عمليات بناء الإنتاج نسخة release.',
    'Saving a header, a C++ source or a `.rs` file in `src/native` rebuilds and reloads the page. The Vite and webpack dev servers, and `vite preview`, send the COOP/COEP headers, so a multithreaded build runs locally.':
        'حفظ ملف رأس، أو مصدر C++\u200e، أو ملف `.rs` في `src/native` يعيد البناء ويعيد تحميل الصفحة. وترسل خوادم التطوير في Vite و webpack، و `vite preview`، ترويسات COOP/COEP، فيعمل البناء متعدد سلاسل التنفيذ محليًا.',
    'Production build': 'بناء الإنتاج',
    "A production build (`vite build`, `rspack build` or webpack) writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` to the output folder. Deploy them with the bundle. They load from Vite's `base` or webpack's `output.publicPath`, so an app on a sub-path finds them.":
        'يكتب بناء الإنتاج (`vite build` أو `rspack build` أو webpack) الملفات `crossbind.js` و `crossbind.wasm`، ومع [ملفات البيانات](/guide/data-files/) الملف `crossbind.data.txt`، في مجلد الناتج. وتُنشر مع الحزمة المجمّعة. وتُحمَّل من `base` في Vite أو `output.publicPath` في webpack، فيجدها التطبيق الموجود على مسار فرعي.',
    "A single-threaded build needs no special headers. A `runtime: 'mt'` build needs `SharedArrayBuffer`, which browsers enable only on a cross-origin isolated page, so the production host has to send:":
        "لا يحتاج البناء أحادي سلسلة التنفيذ إلى ترويسات خاصة. أما بناء `runtime: 'mt'` فيحتاج إلى `SharedArrayBuffer`، الذي لا تفعّله المتصفحات إلا في صفحة معزولة عن الأصول الأخرى (cross-origin isolated)، لذا يجب أن يرسل خادم الإنتاج:",
    'Without them the module fails to start; `crossOriginIsolated` must be `true` in the console of the deployed page. [Threads and workers](/guide/threads/#coop-coep) shows how each host sends them. GitHub Pages cannot, so a multithreaded build does not run there.':
        'ودونها تفشل الوحدة في البدء؛ ويجب أن تكون قيمة `crossOriginIsolated` هي `true` في وحدة التحكم للصفحة المنشورة. وتوضح صفحة [سلاسل التنفيذ والعاملون](/guide/threads/#coop-coep) كيف يرسلها كل خادم. ولا يستطيع GitHub Pages ذلك، لذا لا يعمل البناء متعدد سلاسل التنفيذ هناك.',
    Limits: 'القيود',
    '**Next.js** has no example or test in the repository, and the webpack plugin does not run under Turbopack.':
        '**Next.js** ليس له مثال ولا اختبار في المستودع، ولا يعمل المكوّن الإضافي الخاص بأداة webpack مع Turbopack.',
    '**COEP in development.** The dev servers send `Cross-Origin-Embedder-Policy: require-corp` for every build, single-threaded too, so a cross-origin image or script without a `Cross-Origin-Resource-Policy` header fails to load in dev but not in production.':
        '**COEP أثناء التطوير.** ترسل خوادم التطوير `Cross-Origin-Embedder-Policy: require-corp` لكل بناء، حتى أحادي سلسلة التنفيذ، لذا تفشل الصورة أو النص البرمجي من أصل آخر دون ترويسة `Cross-Origin-Resource-Policy` في التحميل أثناء التطوير، لا في بيئة الإنتاج.',
    '**Synchronous callbacks into page code** do not cross the worker: design them as promise round-trips, or set `useWorker: false`.':
        '**دوال رد النداء المتزامنة إلى كود الصفحة** لا تعبر العامل: يمكن تصميمها كرحلات ذهاب وإياب بالوعود، أو تعيين `useWorker: false`.',
    'Complete apps, each also a scaffolder template: [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite), [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite), [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack) and [web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla).':
        'تطبيقات كاملة، وكل منها أيضًا قالب في أداة الإنشاء: [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite)، و [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite)، و [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite)، و [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack)، و [web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla).',
};
