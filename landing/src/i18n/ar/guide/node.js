// The guide's "Node.js" page (src/guide/pages/node.js) in Arabic, keyed by its English.
export default {
    "Bun and Deno":
        "Bun وDeno",
    "After building the addon, preload the generated hooks to import headers and Rust modules. This example uses an Apple silicon Mac. Give Deno FFI access only to the `.node` file for your machine.":
        "بعد بناء الإضافة، حمّل الخطافات المولّدة مسبقًا لاستيراد ملفات الترويسة ووحدات Rust. يستخدم هذا المثال جهاز Mac بمعالج Apple silicon. امنح Deno إذن FFI لملف `.node` الخاص بجهازك فقط.",
    'With an existing addon, use `prebuilt` for [Lambda](/reference/config/crossbind-config/#lambda) or [Vercel](/reference/config/crossbind-config/#vercel). Existing imports from `@crossbind/extension-node-addon/functions` still work.':
        'عند توفّر إضافة أصلية، يمكن استخدام `prebuilt` مع [Lambda](/reference/config/crossbind-config/#lambda) أو [Vercel](/reference/config/crossbind-config/#vercel). تظل عمليات الاستيراد من `@crossbind/extension-node-addon/functions` صالحة.',
    "Run `crossbind doctor` to check the handler and its imports. Lambda also needs `zip` on `PATH`.":
        "شغّل `crossbind doctor` لفحص المعالج والوحدات التي يستوردها. تحتاج Lambda أيضًا إلى `zip` ضمن `PATH`.",
    "Lambda and Vercel functions":
        "دوال Lambda وVercel",
    "Build a Node.js 24 function for Linux with glibc. For each architecture, `crossbind build -b release` writes a Lambda ZIP and a Vercel directory. Choose the files for the CPU that runs the function.":
        "يمكنك بناء دالة Node.js 24 لنظام Linux مع glibc. ينشئ الأمر `crossbind build -b release` ملف ZIP لـ Lambda ومجلدًا لـ Vercel لكل معمارية. يُحدّد المعالج الذي يشغّل الدالة الملفات المناسبة.",
    'Export `handler` from `index.mjs` for Lambda and a default HTTP handler from `serve.mjs` for Vercel. Import local headers and Rust files as usual. Check [which dependencies the build can bundle](/reference/config/crossbind-config/#function-dependencies).':
        'تُصدَّر الدالة `handler` من `index.mjs` لـ Lambda، ويُصدَّر معالج HTTP الافتراضي من `serve.mjs` لـ Vercel. يمكن استيراد ملفات الترويسات المحلية وملفات Rust كالمعتاد. راجع [التبعيات التي يمكن للبناء تحزيمها](/reference/config/crossbind-config/#function-dependencies).',
    "For a package that loads files at runtime, declare it as a dependency and list each required file relative to its installed directory. The build includes its `package.json` and replaces `{arch}` with `arm64` or `x64`. Supply a Linux glibc Node-API binary for each CPU. `import(name)` in the handler accepts only listed package names.":
        "إذا كانت الحزمة تحمّل ملفات وقت التشغيل، فأعلن عنها ضمن الاعتماديات وأدرج مسار كل ملف مطلوب نسبةً إلى مجلد تثبيت الحزمة. يضمّن البناء ملف `package.json` الخاص بالحزمة ويضع مكان `{arch}` القيمة `arm64` أو `x64`. وفّر لكل معالج ملفًا ثنائيًا لـ Node-API مبنيًا لنظام Linux مع glibc. لا تقبل `import(name)` داخل المعالج إلا أسماء الحزم المدرجة في القائمة.",
    "The build creates the files locally. It does not deploy them.":
        "ينشئ البناء الملفات محليًا من دون نشرها.",
    'Node.js': 'Node.js',
    'Run C++ in Node.js as WebAssembly or as a native Node-API addon, and import headers directly.':
        'تشغيل C++\u200e في Node.js بتقنية WebAssembly أو كإضافة Node-API أصلية، واستيراد ملفات الرأس مباشرةً.',
    'Node.js runs your C++ two ways: as WebAssembly, one `.wasm` file for every operating system, or as a Node-API addon, native code built for each platform. Both keep the `initNative()` contract, so the same app code runs on either.':
        'يشغّل Node.js كود C++\u200e لديك بطريقتين: بتقنية WebAssembly، بملف `.wasm` واحد لكل أنظمة التشغيل، أو كإضافة Node-API، أي كود أصلي يُبنى لكل منصة. وتحافظ الطريقتان على عقد `initNative()`، فيعمل كود التطبيق نفسه على أي منهما.',
    'Which one': 'أيهما',
    WebAssembly: 'WebAssembly',
    'Node-API addon': 'إضافة Node-API',
    'one `.wasm` and a loader, for every OS and CPU': 'ملف `.wasm` واحد وأداة تحميل، لكل نظام تشغيل ومعالج',
    'a `.node` file per platform, and a loader that picks one': 'ملف `.node` لكل منصة، وأداة تحميل تختار واحدًا منها',
    'Built on': 'يُبنى على',
    'any machine with Docker': 'أي جهاز عليه Docker',
    'Linux and Windows addons in Docker on any host, macOS addons on a Mac':
        'إضافات Linux و Windows داخل Docker على أي مضيف، وإضافات macOS على جهاز Mac',
    '`m.FS` reads and writes the host disk': 'يقرأ `m.FS` من قرص المضيف ويكتب عليه',
    'C++ uses the OS directly; there is no `m.FS`': 'يستخدم C++\u200e نظام التشغيل مباشرةً؛ ولا يوجد `m.FS`',
    Threads: 'سلاسل التنفيذ',
    '`-t mt` runs pthreads, with no setup': 'يشغّل `-t mt` سلاسل تنفيذ pthreads، دون إعداد',
    'one Node environment per process, so no `worker_threads`':
        'بيئة Node واحدة لكل عملية، لذا لا يوجد `worker_threads`',
    "Take the addon for [Electron](/guide/electron/)'s main process, for native memory or system access, or to use a prebuilt library with nothing to build. It is not automatically faster: some calls are quicker as an addon and some on wasm ([measured](/guide/performance/#speed)), so measure your workload before switching.":
        'تُختار الإضافة للعملية الرئيسية في [Electron](/guide/electron/)، أو للوصول إلى الذاكرة الأصلية أو إلى النظام، أو لاستخدام مكتبة مبنية مسبقًا دون بناء أي شيء. وهي ليست أسرع تلقائيًا: فبعض الاستدعاءات أسرع كإضافة وبعضها على wasm ([بالقياس](/guide/performance/#speed))، لذا يُنصح بقياس حمل العمل لديك قبل التحويل.',
    'Install `crossbind`, point `outDir` at `dist` and build with `-o node`:':
        'يُثبَّت `crossbind`، ويُوجَّه `outDir` إلى `dist`، ثم يُبنى باستخدام `-o node`:',
    'The loader, `dist/my-app-wasm-wasm32-st-release.node.js`, is CommonJS, so `require` and `import` both load it. Calls are synchronous: Node.js runs the module without a worker. In a module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) they return promises.':
        'أداة التحميل، `dist/my-app-wasm-wasm32-st-release.node.js`، بصيغة CommonJS، لذا يحمّلها كل من `require` و `import`. والاستدعاءات متزامنة: إذ يشغّل Node.js الوحدة دون عامل (worker). وفي وحدة مربوطة بعلامة [`-sJSPI`](/reference/bindings/cpp/#jspi) تعيد الاستدعاءات وعودًا.',
    "The same build writes `dist/node/wasm.mjs`, which exports every bound name directly: `import { initNative, Native } from '../dist/node/wasm.mjs'`.":
        "ويكتب البناء نفسه `dist/node/wasm.mjs`، الذي يصدّر كل اسم متاح مباشرةً: `import { initNative, Native } from '../dist/node/wasm.mjs'`.",
    'Import headers directly': 'استيراد ملفات الرأس مباشرةً',
    'A Node.js app can also import its native code the way a bundler app does: its own header, a library header, a `conan:` header, a `.rs` file or a `cargo:` crate.':
        'ويمكن لتطبيق Node.js أيضًا استيراد كوده الأصلي كما يفعل التطبيق الذي يستخدم أداة تجميع: ملف الرأس الخاص به، أو ملف رأس مكتبة، أو ملف رأس `conan:`، أو ملف `.rs`، أو حزمة crate عبر `cargo:`.',
    'While developing, start Node through `crossbind/node/dev`: it builds before the app starts when the native sources, the config or the imports changed. The second line also restarts the app when a file in `src/native` changes:':
        'أثناء التطوير، يُشغَّل Node عبر `crossbind/node/dev`: فهو يبني قبل بدء التطبيق إذا تغيرت المصادر الأصلية أو الإعدادات أو عمليات الاستيراد. ويعيد السطر الثاني أيضًا تشغيل التطبيق حين يتغير ملف في `src/native`:',
    '`crossbind build -o node` finds these imports in your sources, binds them and writes the hooks that serve them, `dist/node/wasm.register.mjs`. A deployed app starts with those and needs no crossbind:':
        'يجد `crossbind build -o node` عمليات الاستيراد هذه في مصادرك، ويتيحها في JavaScript، ويكتب الخطافات (hooks) التي تخدمها، `dist/node/wasm.register.mjs`. ويبدأ التطبيق المنشور بها ولا يحتاج إلى crossbind:',
    'An import the build did not see, such as a specifier computed at run time, fails until you build again. `require()` of a header works too; read its names after `initNative()` resolves.':
        'أما الاستيراد الذي لم يره البناء، كالمحدِّد (specifier) المحسوب وقت التشغيل، فيفشل حتى يُعاد البناء. ويعمل `require()` لملف رأس أيضًا؛ وتُقرأ أسماؤه بعد اكتمال `initNative()`.',
    'The build reads `import`, `export … from`, `import()` and `require()` with a string literal, in your own `.js`, `.mjs`, `.cjs`, `.ts`, `.mts` and `.cts` files, outside `node_modules`, `dist`, `build`, `target`, `ios`, `android`, `Pods` and dot folders. From there:':
        'يقرأ البناء `import` و `export … from` و `import()` و `require()` مع سلسلة نصية حرفية، في ملفات `.js` و `.mjs` و `.cjs` و `.ts` و `.mts` و `.cts` الخاصة بك، خارج `node_modules` و `dist` و `build` و `target` و `ios` و `android` و `Pods` والمجلدات التي تبدأ أسماؤها بنقطة. ومن هناك:',
    'A name first imported since the last build, a constant or a function of a dependency, stops Node at the import with `does not provide an export named` until you build again.':
        'الاسم المستورد لأول مرة منذ آخر بناء، سواء كان ثابتًا أو دالة من تبعية، يوقف Node عند الاستيراد مع `does not provide an export named` حتى يُعاد البناء.',
    'A `cargo:` or `conan:` import that the config does not declare fails the build.':
        'استيراد `cargo:` أو `conan:` الذي لا تعلنه الإعدادات يُفشل البناء.',
    'A relative import needs its file on disk when the app runs, since Node checks that it exists; a package, `conan:` or `cargo:` import does not.':
        'يحتاج الاستيراد النسبي إلى وجود ملفه على القرص عند تشغيل التطبيق، لأن Node يتحقق من وجوده؛ أما استيراد حزمة أو `conan:` أو `cargo:` فلا يحتاج إلى ذلك.',
    '`require()` takes the whole module, so the header binds every constant and function it has.':
        'يأخذ `require()` الوحدة كاملة، لذا تُتاح في JavaScript كل الثوابت والدوال في ملف الرأس.',
    'A build whose sources import nothing native writes no hooks, and removes those an earlier build wrote.':
        'البناء الذي لا تستورد مصادره شيئًا أصليًا لا يكتب أي خطافات، ويزيل الخطافات التي كتبها بناء سابق.',
    '`crossbind/node/dev` writes the build\'s output to stderr, and a build that fails stops the app with its error; a start with nothing changed costs a few tens of milliseconds. A running process cannot swap the binary it loaded: a native import added while the app runs takes a restart, which `--watch` does, and a dependency rebuilt in place takes a `crossbind build`. A command that starts Node itself takes the hooks as `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"`.':
        'يكتب `crossbind/node/dev` ناتج البناء في stderr، والبناء الذي يفشل يوقف التطبيق مع خطئه؛ والبدء دون أي تغيير يستغرق بضع عشرات من الملّي ثانية. ولا تستطيع العملية قيد التشغيل استبدال الملف الثنائي الذي حمّلته: فالاستيراد الأصلي المضاف أثناء تشغيل التطبيق يتطلب إعادة التشغيل، وهو ما يفعله `--watch`، والتبعية المعاد بناؤها في مكانها تتطلب `crossbind build`. أما الأمر الذي يبدأ Node بنفسه فيأخذ الخطافات عبر `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"`.',
    'Files and threads': 'الملفات وسلاسل التنفيذ',
    '`m.FS` is the host filesystem: C++ opens real paths, relative to `process.cwd()`, and `/memfs/` is in memory. Data files a library reads land in `dist/data`; ship them with the loader. Build with `-t mt` for a multithreaded module, which Node runs with no setup, though its first `initNative()` takes longer while the worker threads start; `dist/node/wasm.mjs` covers the single-threaded build only.':
        'يمثّل `m.FS` نظام ملفات المضيف: يفتح C++\u200e مسارات حقيقية، نسبةً إلى `process.cwd()`، أما `/memfs/` ففي الذاكرة. وتوضع ملفات البيانات التي تقرؤها المكتبة في `dist/data`؛ وتُضمَّن مع أداة التحميل. وللحصول على وحدة متعددة سلاسل التنفيذ، يُبنى باستخدام `-t mt`، ويشغّلها Node دون إعداد، وإن كان أول `initNative()` فيها يستغرق وقتًا أطول ريثما تبدأ سلاسل تنفيذ العامل؛ ولا يغطي `dist/node/wasm.mjs` إلا البناء أحادي سلسلة التنفيذ.',
    'An addon is native code inside the Node process: a `.node` file per platform and architecture, and a CommonJS loader that picks the right one (on Linux, also by C library).':
        'الإضافة كود أصلي داخل عملية Node: ملف `.node` لكل منصة ومعمارية، وأداة تحميل CommonJS تختار الملف المناسب (وعلى Linux، حسب مكتبة C أيضًا).',
    Prebuilt: 'مبنية مسبقًا',
    'Each library publishes its addon prebuilt as `@crossbind/extension-<name>-standalone-napi`: no build, no Docker, no crossbind. npm installs only the addon for the machine. These packages need Node.js 22.12 or later.':
        'تنشر كل مكتبة إضافتها مبنية مسبقًا باسم `@crossbind/extension-<name>-standalone-napi`: دون بناء، ودون Docker، ودون crossbind. ولا يثبّت npm إلا الإضافة الخاصة بالجهاز. وتحتاج هذه الحزم إلى Node.js 22.12 أو أحدث.',
    'Your own addon': 'إضافتك الخاصة',
    "Build one when the app has C++ of its own. Install the Node-API host next to `crossbind`, keep `outDir: 'dist'` in the config, and build this machine's platform with `-p host`:":
        "تُبنى الإضافة حين يكون للتطبيق كود C++\u200e خاص به. ويُثبَّت مضيف Node-API بجوار `crossbind`، ويُبقى `outDir: 'dist'` في الإعدادات، ثم تُبنى منصة هذا الجهاز باستخدام `-p host`:",
    'That writes an addon per architecture (such as `dist/my-app.darwin-arm64.node`), the loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` with every bound name, and library data files in `dist/data`; a debug build (`-b debug`) writes `my-app.native.debug.cjs` and `.debug.node` addons. A library needs its desktop packages, such as `@crossbind/extension-zlib-linux`, which `crossbind add -p` installs; see [Prebuilt libraries](/guide/prebuilt-libraries/).':
        'يكتب ذلك إضافة لكل معمارية (مثل `dist/my-app.darwin-arm64.node`)، وأداة التحميل `dist/my-app.native.cjs`، و `dist/node/napi.mjs` مع كل اسم متاح، وملفات بيانات المكتبات في `dist/data`؛ ويكتب بناء التصحيح (`-b debug`) الملف `my-app.native.debug.cjs` وإضافات `.debug.node`. وتحتاج المكتبة إلى حزم سطح المكتب الخاصة بها، مثل `@crossbind/extension-zlib-linux`، التي يثبّتها `crossbind add -p`؛ والتفاصيل في [المكتبات المبنية مسبقًا](/guide/prebuilt-libraries/).',
    'The import hooks work the same way: with `@crossbind/core-embind-napi` installed, `crossbind/node/dev` builds the addon instead of the wasm, and a deployed app starts with `--import ./dist/node/napi.register.mjs`.':
        'وتعمل خطافات الاستيراد بالطريقة نفسها: فمع تثبيت `@crossbind/core-embind-napi`، يبني `crossbind/node/dev` الإضافة بدلًا من wasm، ويبدأ التطبيق المنشور باستخدام `--import ./dist/node/napi.register.mjs`.',
    'Runs on': 'يعمل على',
    "a Mac with Xcode's command line tools": 'جهاز Mac عليه أدوات سطر الأوامر في Xcode',
    'macOS 11 or later': 'macOS 11 أو أحدث',
    'any host, in Docker': 'أي مضيف، داخل Docker',
    'glibc 2.28 or later': 'glibc 2.28 أو أحدث',
    'musl 1.2.5 or later (Alpine 3.21 and newer)': 'musl 1.2.5 أو أحدث (Alpine 3.21 وما بعده)',
    'Windows 10 or later': 'Windows 10 أو أحدث',
    "`-p host` picks this machine's platform (on Linux, `linux` or `linuxmusl` by its C library); `-p macos,linux,linuxmusl,windows` builds all four, each for arm64 and x64. A Mac builds its own addons without Docker.":
        'يختار `-p host` منصة هذا الجهاز (على Linux، `linux` أو `linuxmusl` حسب مكتبة C فيه)؛ ويبني `-p macos,linux,linuxmusl,windows` المنصات الأربع، كلًّا منها لمعماريتي arm64 و x64. ويبني جهاز Mac إضافاته دون Docker.',
    "A Linux or Windows addon carries its C++ runtime; a macOS addon uses the system's. A Windows addon also carries parts of the mingw-w64 runtime and winpthreads, whose licenses ask for their notices when you distribute it: `crossbind licenses --platform windows --notices` lists them.":
        'تحمل إضافة Linux أو Windows وقت تشغيل C++\u200e الخاص بها؛ أما إضافة macOS فتستخدم وقت تشغيل النظام. وتحمل إضافة Windows أيضًا أجزاءً من وقت تشغيل mingw-w64 و winpthreads، اللذين تطلب تراخيصهما إشعاراتهما عند توزيعها: ويسردها `crossbind licenses --platform windows --notices`.',
    "Rust, a `.rs` file or a `cargo:` crate, builds in Docker for Linux and Windows. A macOS addon builds it with this machine's Rust and the cargo target of each architecture, as `rustup target add x86_64-apple-darwin` on an arm64 Mac.":
        'يُبنى Rust، سواء كان ملف `.rs` أو حزمة crate عبر `cargo:`، في Docker لنظامي Linux و Windows. أما إضافة macOS فتبنيه باستخدام Rust المثبّت على هذا الجهاز وهدف cargo لكل معمارية، مثل `rustup target add x86_64-apple-darwin` على جهاز Mac بمعالج arm64.',
    'Publish addons as packages': 'نشر الإضافات كحزم',
    'To publish a library so that npm installs only the addon a machine needs, split it as the `@crossbind/extension-<name>-standalone-napi` packages are:':
        'لنشر مكتبة بحيث لا يثبّت npm إلا الإضافة التي يحتاجها الجهاز، تُقسَّم كما قُسّمت حزم `@crossbind/extension-<name>-standalone-napi`:',
    'One package per platform you publish for, named `<package>-<platform>-<arch>`, as `my-lib-linux-x64`. It sets `os`, `cpu` and, on Linux, `libc`, points `main` at its addon in `dist`, and builds it itself: `crossbind build -p linux -a x64 -o node-addon -b release`. Its `crossbind.config.js` binds what the package users install binds.':
        'حزمة لكل منصة يجري النشر لها، باسم `<package>-<platform>-<arch>`، مثل `my-lib-linux-x64`. وهي تعيّن `os` و `cpu`، و `libc` على Linux، وتوجّه `main` إلى إضافتها في `dist`، وتبنيها بنفسها: `crossbind build -p linux -a x64 -o node-addon -b release`. ويتيح `crossbind.config.js` الخاص بها في JavaScript ما تتيحه الحزمة التي يثبّتها المستخدمون.',
    'The package users install lists those in `optionalDependencies`. Its build, `crossbind build -p <platforms> -o node-addon -b release`, links no addon: it writes the loader, `dist/node/napi.mjs` with its types, and the data.':
        'وتُدرج الحزمة التي يثبّتها المستخدمون تلك الحزم في `optionalDependencies`. ولا يربط بناؤها، `crossbind build -p <platforms> -o node-addon -b release`، أي إضافة: بل يكتب أداة التحميل، و `dist/node/napi.mjs` مع أنواعه، والبيانات.',
    "List as many platforms as you publish for. On a machine none of them covers, `initNative()` rejects, naming the platforms the package has addons for. `crossbind licenses -o node --package`, with `--platform <platform>` for one platform, writes each package's `LICENSE`, `sbom.cdx.json` and `license` field.":
        'تُدرج كل المنصات التي يجري النشر لها. وعلى جهاز لا تغطيه أي منها، يُرفض `initNative()`، ذاكرًا المنصات التي تملك الحزمة إضافات لها. ويكتب `crossbind licenses -o node --package`، مع `--platform <platform>` لمنصة واحدة، الملف `LICENSE` و `sbom.cdx.json` والحقل `license` لكل حزمة.',
    Limits: 'القيود',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker; `initNative()` there rejects with an error.':
        '**بيئة Node واحدة لكل عملية.** لا يمكن تحميل الإضافة مرة أخرى في عامل `worker_threads`؛ إذ يُرفض الوعد الذي يعيده `initNative()` هناك بخطأ.',
    '**A Linux addon loads only on the C library it was built for.** Ship both `linux` and `linuxmusl` when the app may run on Alpine; the loader picks between them, while a glibc addon loaded by hand under musl crashes the process.':
        '**لا تُحمَّل إضافة Linux إلا على مكتبة C التي بُنيت لها.** ويُضمَّن كل من `linux` و `linuxmusl` حين يمكن أن يعمل التطبيق على Alpine؛ وتختار أداة التحميل بينهما، بينما تتسبب إضافة glibc المحمَّلة يدويًا مع musl في انهيار العملية.',
    '**The browser build does not run in Node.** A `-o browser` loader is built for the web only; build with `-o node`.':
        '**لا يعمل بناء المتصفح في Node.** فأداة التحميل من `-o browser` مبنية للويب فقط؛ ويُبنى باستخدام `-o node`.',
    'Complete apps: {wasm}, {native} and {standalone}. Each is also a template: `{create} my-app Backend Node.js WebAssembly`, with `Node-API` or `Standalone` as the last word.':
        'تطبيقات كاملة: {wasm} و {native} و {standalone}. وكل منها قالب أيضًا: `{create} my-app Backend Node.js WebAssembly`، مع `Node-API` أو `Standalone` ككلمة أخيرة.',
    Output: 'الناتج',
    Files: 'الملفات',
    Platform: 'المنصة',
};
