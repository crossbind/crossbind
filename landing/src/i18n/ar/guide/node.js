// The guide's "Node.js" page (src/guide/pages/node.js) in Arabic, keyed by its English.
export default {
    'Node.js': 'Node.js',
    'Run C++ in Node.js as WebAssembly or as a native Node-API addon, and import headers directly.':
        'تشغيل C++\u200e في Node.js بتقنية WebAssembly أو كإضافة Node-API أصلية، واستيراد ملفات الرأس مباشرةً.',
    'Node.js runs your C++ two ways: as WebAssembly, one `.wasm` file for every operating system, or as a Node-API addon, native code built for each platform. Both keep the `initNative()` contract, so the same app code runs on either.':
        'يشغّل Node.js كود C++\u200e لديك بطريقتين: بتقنية WebAssembly، بملف `.wasm` واحد لكل أنظمة التشغيل، أو كإضافة Node-API، أي كود أصلي يُبنى لكل منصة. وتحافظ الطريقتان على عقد `initNative()`، فيعمل كود التطبيق نفسه على أي منهما.',
    'Which one': 'أيهما',
    WebAssembly: 'WebAssembly',
    'Node-API addon': 'إضافة Node-API',
    Output: 'الناتج',
    'one `.wasm` and a loader, for every OS and CPU': 'ملف `.wasm` واحد وأداة تحميل، لكل نظام تشغيل ومعالج',
    'a `.node` file per platform, and a loader that picks one': 'ملف `.node` لكل منصة، وأداة تحميل تختار واحدًا منها',
    'Built on': 'يُبنى على',
    'any machine with Docker': 'أي جهاز عليه Docker',
    'Linux and Windows addons in Docker on any host, macOS addons on a Mac':
        'إضافات Linux و Windows داخل Docker على أي مضيف، وإضافات macOS على جهاز Mac',
    Files: 'الملفات',
    '`m.FS` reads and writes the host disk': 'يقرأ `m.FS` من قرص المضيف ويكتب عليه',
    'C++ uses the OS directly; there is no `m.FS`': 'يستخدم C++\u200e نظام التشغيل مباشرةً؛ ولا يوجد `m.FS`',
    Threads: 'سلاسل التنفيذ',
    '`-r mt` runs pthreads, with no setup': 'يشغّل `-r mt` سلاسل تنفيذ pthreads، دون إعداد',
    'one Node environment per process, so no `worker_threads`':
        'بيئة Node واحدة لكل عملية، لذا لا يوجد `worker_threads`',
    "Take the addon for [Electron](/guide/electron/)'s main process, for native memory or system access, or to use a prebuilt library with nothing to build. It is not automatically faster: some calls are quicker as an addon and some on wasm ([measured](/guide/performance/#speed)), so measure your workload before switching.":
        'تُختار الإضافة للعملية الرئيسية في [Electron](/guide/electron/)، أو للوصول إلى الذاكرة الأصلية أو إلى النظام، أو لاستخدام مكتبة مبنية مسبقًا دون بناء أي شيء. وهي ليست أسرع تلقائيًا: فبعض الاستدعاءات أسرع كإضافة وبعضها على wasm ([بالقياس](/guide/performance/#speed))، لذا يُنصح بقياس حمل العمل لديك قبل التحويل.',
    'Install `crossbind`, point `paths.output` at `dist` and build with `-e node`:':
        'يُثبَّت `crossbind`، ويُوجَّه `paths.output` إلى `dist`، ثم يُبنى باستخدام `-e node`:',
    'The loader, `dist/my-app-wasm-wasm32-st-release.node.js`, is CommonJS, so `require` and `import` both load it. Calls are synchronous: Node.js runs the module without a worker.':
        'أداة التحميل، `dist/my-app-wasm-wasm32-st-release.node.js`، بصيغة CommonJS، لذا يحمّلها كل من `require` و `import`. والاستدعاءات متزامنة: إذ يشغّل Node.js الوحدة دون عامل (worker).',
    "The same build writes `dist/node/wasm.mjs`, which exports every bound name directly: `import { initNative, Native } from '../dist/node/wasm.mjs'`.":
        "ويكتب البناء نفسه `dist/node/wasm.mjs`، الذي يصدّر كل اسم متاح مباشرةً: `import { initNative, Native } from '../dist/node/wasm.mjs'`.",
    'Import headers directly': 'استيراد ملفات الرأس مباشرةً',
    'A Node.js app can also import its native code the way a bundler app does: its own header, a library header, a `conan:` header, a `.rs` file or a `cargo:` crate.':
        'ويمكن لتطبيق Node.js أيضًا استيراد كوده الأصلي كما يفعل التطبيق الذي يستخدم أداة تجميع: ملف الرأس الخاص به، أو ملف رأس مكتبة، أو ملف رأس `conan:`، أو ملف `.rs`، أو حزمة crate عبر `cargo:`.',
    'While developing, start Node through `crossbind/node/dev`: it builds before the app starts when the native sources, the config or the imports changed. The second line also restarts the app when a file in `src/native` changes:':
        'أثناء التطوير، يُشغَّل Node عبر `crossbind/node/dev`: فهو يبني قبل بدء التطبيق إذا تغيرت المصادر الأصلية أو الإعدادات أو عمليات الاستيراد. ويعيد السطر الثاني أيضًا تشغيل التطبيق حين يتغير ملف في `src/native`:',
    '`crossbind build -e node` finds these imports in your sources, binds them and writes the hooks that serve them, `dist/node/wasm.register.mjs`. A deployed app starts with those and needs no crossbind:':
        'يجد `crossbind build -e node` عمليات الاستيراد هذه في مصادرك، ويتيحها في JavaScript، ويكتب الخطافات (hooks) التي تخدمها، `dist/node/wasm.register.mjs`. ويبدأ التطبيق المنشور بها ولا يحتاج إلى crossbind:',
    'An import the build did not see, such as a specifier computed at run time, fails until you build again. `require()` of a header works too; read its names after `initNative()` resolves.':
        'أما الاستيراد الذي لم يره البناء، كالمحدِّد (specifier) المحسوب وقت التشغيل، فيفشل حتى يُعاد البناء. ويعمل `require()` لملف رأس أيضًا؛ وتُقرأ أسماؤه بعد اكتمال `initNative()`.',
    'Files and threads': 'الملفات وسلاسل التنفيذ',
    '`m.FS` is the host filesystem: C++ opens real paths, relative to `process.cwd()`, and `/memfs/` is in memory. Data files a library reads land in `dist/data`; ship them with the loader. Build with `-r mt` for a multithreaded module, which Node runs with no setup; `dist/node/wasm.mjs` covers the single-threaded build only.':
        'يمثّل `m.FS` نظام ملفات المضيف: يفتح C++\u200e مسارات حقيقية، نسبةً إلى `process.cwd()`، أما `/memfs/` ففي الذاكرة. وتوضع ملفات البيانات التي تقرؤها المكتبة في `dist/data`؛ وتُضمَّن مع أداة التحميل. وللحصول على وحدة متعددة سلاسل التنفيذ، يُبنى باستخدام `-r mt`، ويشغّلها Node دون إعداد؛ ولا يغطي `dist/node/wasm.mjs` إلا البناء أحادي سلسلة التنفيذ.',
    'An addon is native code inside the Node process: a `.node` file per platform and architecture, and a CommonJS loader that picks the right one (on Linux, also by C library).':
        'الإضافة كود أصلي داخل عملية Node: ملف `.node` لكل منصة ومعمارية، وأداة تحميل CommonJS تختار الملف المناسب (وعلى Linux، حسب مكتبة C أيضًا).',
    Prebuilt: 'مبنية مسبقًا',
    'Each library publishes its addon prebuilt as `@crossbind/extension-<name>-standalone-napi`: no build, no Docker, no crossbind. npm installs only the addon for the machine. These packages need Node.js 22.12 or later.':
        'تنشر كل مكتبة إضافتها مبنية مسبقًا باسم `@crossbind/extension-<name>-standalone-napi`: دون بناء، ودون Docker، ودون crossbind. ولا يثبّت npm إلا الإضافة الخاصة بالجهاز. وتحتاج هذه الحزم إلى Node.js 22.12 أو أحدث.',
    'Your own addon': 'إضافتك الخاصة',
    "Build one when the app has C++ of its own. Install the Node-API host next to `crossbind`, keep `output: 'dist'` in the config, and build this machine's platform with `-p host`:":
        "تُبنى الإضافة حين يكون للتطبيق كود C++\u200e خاص به. ويُثبَّت مضيف Node-API بجوار `crossbind`، ويُبقى `output: 'dist'` في الإعدادات، ثم تُبنى منصة هذا الجهاز باستخدام `-p host`:",
    'That writes an addon per architecture (such as `dist/my-app.darwin-arm64.node`), the loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` with every bound name, and library data files in `dist/data`. A library needs its desktop packages, such as `@crossbind/extension-zlib-linux`, which `crossbind add -p` installs; see [Prebuilt libraries](/guide/libraries/).':
        'يكتب ذلك إضافة لكل معمارية (مثل `dist/my-app.darwin-arm64.node`)، والمحمِّل `dist/my-app.native.cjs`، و `dist/node/napi.mjs` مع كل اسم متاح، وملفات بيانات المكتبات في `dist/data`. وتحتاج المكتبة إلى حزم سطح المكتب الخاصة بها، مثل `@crossbind/extension-zlib-linux`، التي يثبّتها `crossbind add -p`؛ انظر [المكتبات المبنية مسبقًا](/guide/libraries/).',
    'The import hooks work the same way: with `@crossbind/core-embind-napi` installed, `crossbind/node/dev` builds the addon instead of the wasm, and a deployed app starts with `--import ./dist/node/napi.register.mjs`.':
        'وتعمل خطافات الاستيراد بالطريقة نفسها: فمع تثبيت `@crossbind/core-embind-napi`، يبني `crossbind/node/dev` الإضافة بدلًا من wasm، ويبدأ التطبيق المنشور باستخدام `--import ./dist/node/napi.register.mjs`.',
    Platform: 'المنصة',
    'Runs on': 'يعمل على',
    "a Mac with Xcode's command line tools": 'جهاز Mac عليه أدوات سطر الأوامر في Xcode',
    'macOS 11 or later': 'macOS 11 أو أحدث',
    'any host, in Docker': 'أي مضيف، داخل Docker',
    'glibc 2.28 or later': 'glibc 2.28 أو أحدث',
    'musl 1.2.5 or later (Alpine 3.21 and newer)': 'musl 1.2.5 أو أحدث (Alpine 3.21 وما بعده)',
    'Windows 10 or later': 'Windows 10 أو أحدث',
    "`-p host` picks this machine's platform (on Linux, `linux` or `linuxmusl` by its C library); `-p darwin,linux,linuxmusl,win32` builds all four, each for arm64 and x64. A Mac builds its own addons without Docker. To publish addons so npm installs only the one a machine needs, see [Publishing packages](/guide/publishing/#package-types).":
        'يختار `-p host` منصة هذا الجهاز (على Linux، `linux` أو `linuxmusl` حسب مكتبة C فيه)؛ ويبني `-p darwin,linux,linuxmusl,win32` المنصات الأربع، كلًّا منها لمعماريتي arm64 و x64. ويبني جهاز Mac إضافاته دون Docker. ولنشر الإضافات بحيث لا يثبّت npm إلا الإضافة التي يحتاج إليها الجهاز: [نشر الحزم](/guide/publishing/#package-types).',
    Limits: 'القيود',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker; `initNative()` there rejects with an error.':
        '**بيئة Node واحدة لكل عملية.** لا يمكن تحميل الإضافة مرة أخرى في عامل `worker_threads`؛ إذ يُرفض الوعد الذي يعيده `initNative()` هناك بخطأ.',
    '**A Linux addon loads only on the C library it was built for.** Ship both `linux` and `linuxmusl` when the app may run on Alpine; the loader picks between them.':
        '**لا تُحمَّل إضافة Linux إلا على مكتبة C التي بُنيت لها.** ويُضمَّن كل من `linux` و `linuxmusl` حين يمكن أن يعمل التطبيق على Alpine؛ وتختار أداة التحميل بينهما.',
    '**The browser build does not run in Node.** A `-e browser` loader is built for the web only; build with `-e node`.':
        '**لا يعمل بناء المتصفح في Node.** فأداة التحميل من `-e browser` مبنية للويب فقط؛ ويُبنى باستخدام `-e node`.',
    'Complete apps: {wasm}, {native} and {standalone}. Each is also a template: `{create} my-app Backend Node.js WebAssembly`, with `Node-API` or `Standalone` as the last word.':
        'تطبيقات كاملة: {wasm} و {native} و {standalone}. وكل منها قالب أيضًا: `{create} my-app Backend Node.js WebAssembly`، مع `Node-API` أو `Standalone` ككلمة أخيرة.',
};
