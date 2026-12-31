// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Arabic, keyed by its English.
export default {
    Configuration: 'الإعدادات',
    'Set build defaults in crossbind.config.js or crossbind.config.mjs at the project root.':
        'تُعيَّن القيم الافتراضية للبناء في crossbind.config.js أو crossbind.config.mjs في جذر المشروع.',
    'Set build defaults in `crossbind.config.js` or `crossbind.config.mjs` at the project root. The file exports one object. Runtime options belong to [initNative](/reference/js/init-native/).':
        'تُعيَّن القيم الافتراضية للبناء في `crossbind.config.js` أو `crossbind.config.mjs` في جذر المشروع. ويصدّر الملف كائنًا واحدًا. أما خيارات وقت التشغيل فمكانها [initNative](/reference/js/init-native/).',
    'A browser project': 'مشروع متصفح',
    'Project and extensions': 'المشروع والملحقات',
    'Base name for files. Defaults to the package name without its scope.':
        'الاسم الأساسي للملفات. والقيمة الافتراضية اسم الحزمة دون نطاقها.',
    'An array of extension descriptors or a function of `{ platform }` that returns one. Import the package and call its default export with its options.':
        'مصفوفة من واصفات الملحقات، أو دالة تأخذ `{ platform }` وتعيد مصفوفة كهذه. وتُستورد الحزمة ويُستدعى تصديرها الافتراضي مع خياراتها.',
    "Names of extensions to leave out, for example `['deb', 'zip']`. A required package can make that selection invalid.":
        "أسماء الملحقات المراد استبعادها، مثل `['deb', 'zip']`. وقد تجعل حزمة مطلوبة هذا الاختيار غير صالح.",
    'Change [library settings](/reference/config/overrides/) by extension name.':
        'تغيير [إعدادات المكتبات](/reference/config/overrides/) حسب اسم الملحق.',
    Directories: 'المجلدات',
    'One folder or a list of folders containing native sources. Paths are relative to the project.':
        'مجلد واحد أو قائمة مجلدات تحتوي على المصادر الأصلية. والمسارات نسبية إلى المشروع.',
    'Folder for the finished files. Defaults to `dist`. Use `release` for an app whose web tool writes to `dist`. The two directories must be separate, including through symlinks.':
        'مجلد الملفات النهائية. والقيمة الافتراضية `dist`. ويُستخدم `release` للتطبيق الذي تكتب أداة الويب فيه إلى `dist`. ويجب أن يكون المجلدان منفصلين، حتى عبر الارتباطات الرمزية.',
    'C++ sources': 'مصادر C++\u200e',
    "Give the [C++ extension](/reference/extension-options/cpp/) any additional directories, for example `cpp({ headerDir: ['include'] })`.":
        "تُعطى أي مجلدات إضافية إلى [ملحق C++\u200e](/reference/extension-options/cpp/)، مثل `cpp({ headerDir: ['include'] })`.",
    Targets: 'الأهداف',
    'A name or list. Built-in choices include `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` and `wasi-http`. Extensions can add outputs such as `app` and `react-native`.':
        'اسم أو قائمة. وتشمل الخيارات المدمجة `browser` و `edge` و `node` و `node-addon` و `executable` و `wasi-cli` و `wasi-http`. ويمكن للملحقات إضافة نواتج مثل `app` و `react-native`.',
    'List of platforms. Use `host` for this machine or choose `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` or `wasi`.':
        'قائمة المنصات. ويُستخدم `host` لهذا الجهاز، أو يُختار `macos` أو `windows` أو `linux` أو `linuxmusl` أو `ios` أو `android` أو `wasm` أو `wasi`.',
    'An architecture, an array or a function that selects architectures. A macOS app combines arm64 and x64 by default.':
        'معمارية، أو مصفوفة، أو دالة تختار المعماريات. ويجمع تطبيق macOS بين arm64 و x64 افتراضيًا.',
    'Select `st` or `mt`, or an array, for outputs that support a choice.':
        'اختيار `st` أو `mt`، أو مصفوفة، للنواتج التي تدعم الاختيار.',
    'Settings that vary by target': 'إعدادات تختلف باختلاف الهدف',
    'The following settings also accept functions of the target. Returning `null` or `undefined` leaves a setting at its default for that target. Give a literal setting a value of the declared type.':
        'تقبل الإعدادات التالية أيضًا دوالًّا تأخذ الهدف. وإعادة `null` أو `undefined` تُبقي الإعداد على قيمته الافتراضية لذلك الهدف. ويُعطى الإعداد الحرفي قيمة من النوع المعلن.',
    'List of compiler arguments for project sources.': 'قائمة وسيطات المحوّل البرمجي لمصادر المشروع.',
    'List of linker arguments.': 'قائمة وسيطات برنامج الربط.',
    'Map environment names to string values.': 'ربط أسماء متغيرات البيئة بقيم نصية.',
    'Map data files to their destinations in the build.': 'ربط ملفات البيانات بوجهاتها في البناء.',
    "Names or prefixes ending in `*` to forward to WASI programs. Only the application project can opt into every variable with `['*']`.":
        "أسماء، أو بادئات آخرها `*`، تُمرَّر إلى برامج WASI. ولا يستطيع اختيار كل المتغيرات عبر `['*']` إلا مشروع التطبيق.",
    'Apps and stores': 'التطبيقات والمتاجر',
    "Choose a tool by name when several have config files. For a custom build give a command array such as `['node', 'build.mjs']`.":
        "اختيار أداة بالاسم حين يكون لعدة أدوات ملفات إعدادات. وللبناء المخصص، تُعطى مصفوفة أمر مثل `['node', 'build.mjs']`.",
    'List of store names to use by default for upload, release and store commands.':
        'قائمة أسماء المتاجر المستخدمة افتراضيًا في أوامر الرفع والطرح والمتاجر.',
    'An explicit `page` applies to all page outputs. Omit it to let each static output use its own `source` alongside your bundler. In `files`, list exact relative paths with stable ASCII filenames and no spaces.':
        'يسري `page` الصريح على كل مخرجات الصفحات. احذفه ليستخدم كل مخرج ثابت مجلد `source` الخاص به إلى جانب أداة التجميع. أدرج في `files` مسارات نسبية دقيقة بأسماء ملفات ثابتة بأحرف ASCII دون مسافات.',
    'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).':
        'يعلن ملحق الناتج ما يصنعه. وتُعيَّن هوية التطبيق وخيارات العرض في [app()](/reference/app/window/)، وتفاصيل أرشيف المكتبة ووصفتها في [library](/reference/extension-api/libraries/).',
    QuickJS: 'QuickJS',
    'Use the [QuickJS extension](/extensions/quickjs/) to build a release executable on macOS or for Linux ARM64. Supply a Rust file, a C++ header with declarations in `quickjs_api`, or both. This example uses Rust on an Apple silicon Mac.':
        'استخدم [إضافة QuickJS](/extensions/quickjs/) لبناء ملف تنفيذي في وضع الإصدار على macOS أو لنظام Linux بمعمارية ARM64. حدّد ملف Rust أو ملف ترويسة C++ يحتوي على التصريحات ضمن نطاق الأسماء `quickjs_api`، أو كليهما. يستخدم هذا المثال لغة Rust على جهاز Mac بمعالج Apple silicon.',
    'The script prints `42`. Each script runs in its own context. For C++ add `header` to `quickjs()` and list the source folders in `nativeDir`.':
        'يطبع البرنامج النصي `42`. يعمل كل برنامج نصي في سياق مستقل. لاستخدام C++، أضف `header` إلى `quickjs()` وأدرج مجلدات الشيفرة المصدرية في `nativeDir`.',
    'QuickJS runs queued promise jobs. Top-level `await` must finish without external events.':
        'ينفّذ QuickJS مهام الوعود المنتظرة. يجب أن يكتمل `await` في المستوى الأعلى من دون أحداث خارجية.',
    'Set `CROSSBIND_QUICKJS_CACHE` to an absolute directory outside `node_modules` to store the QuickJS source archive. The default is `~/.crossbind/cache/quickjs`.':
        'لتخزين أرشيف مصدر QuickJS، اضبط `CROSSBIND_QUICKJS_CACHE` على مسار مطلق لمجلد خارج `node_modules`. المسار الافتراضي هو `~/.crossbind/cache/quickjs`.',
    'AWS Lambda': 'AWS Lambda',
    'The [Lambda extension](/extensions/lambda/) packages `index.mjs` as `index.handler`. Use `handler` to select a different source file. Omit `prebuilt` to [build from source](/guide/node/#functions).':
        'تُحزّم [إضافة Lambda](/extensions/lambda/) الملف `index.mjs` بنقطة الدخول `index.handler`. يمكن اختيار ملف مصدر آخر باستخدام `handler`. ولإجراء [بناء من المصدر](/guide/node/#functions)، يمكن حذف `prebuilt`.',
    'For Lambda and Vercel, `prebuilt` is a directory relative to the project root. For each `{arch}`, include `<name>.linux-<arch>.node`, `<name>.native.cjs` and any `data/` files. Replace `<name>` with the project name.':
        'يُحدّد `prebuilt` في Lambda وVercel مجلدًا بمسار نسبي من جذر المشروع. لكل `{arch}`، يجب تضمين الملفين `<name>.linux-<arch>.node` و`<name>.native.cjs` وأي ملفات في `data/`. يوضع اسم المشروع مكان `<name>`.',
    'Lambda and Vercel dependencies': 'تبعيات Lambda وVercel',
    'In installed dependencies, the build bundles JavaScript and JSON loaded by `import` or `require` with literal paths. `#imports` must resolve to files inside the same package. Project code cannot import relative `.json` files.':
        'داخل التبعيات المثبّتة، يجمع البناء ملفات JavaScript وJSON التي يحمّلها `import` أو `require` بمسارات نصية ثابتة. يجب أن يشير `#imports` إلى ملفات داخل الحزمة نفسها. لا يمكن لشيفرة المشروع استيراد ملفات `.json` بمسارات نسبية.',
    'Use `runtimePackages` for packages that read files at runtime, compute `require` paths or use `__dirname` or `__filename`. Map each direct dependency to package-relative files. The build includes `package.json` automatically and expands `{arch}` to the target CPU.':
        'استخدم `runtimePackages` للحزم التي تقرأ الملفات وقت التشغيل أو تحسب مسارات `require` أو تستخدم `__dirname` أو `__filename`. اربط كل تبعية مباشرة بملفات مساراتها نسبية إلى الحزمة. يضمّن البناء `package.json` تلقائيًا ويستبدل `{arch}` بمعمارية المعالج المستهدف.',
    'For a JSON file in `runtimePackages`, use `with { type: \'json\' }` in the ESM import. JSON exports only `default`.':
        'لملف JSON في `runtimePackages`، استخدم `with { type: \'json\' }` عند الاستيراد بصيغة ESM. لا يصدّر JSON سوى `default`.',
    'Only handlers built with `prebuilt` can import bindings from the virtual module `crossbind/native`. Node.js cannot load it directly. These examples use an addon that exports `rustDouble`.':
        'وحدها دوال المعالجة المبنية باستخدام `prebuilt` تستطيع استيراد الارتباطات من الوحدة الافتراضية `crossbind/native`. لا يمكن لـ Node.js تحميلها مباشرةً. تستخدم الأمثلة إضافة تُصدّر `rustDouble`.',
    Vercel: 'Vercel',
    'The [Vercel extension](/extensions/vercel/) bundles the default export of `serve.mjs` for the Node.js runtime. Set `handler` to change the source file. Each architecture gets its own Build Output API v3 directory.':
        'تُحزّم [إضافة Vercel](/extensions/vercel/) التصدير الافتراضي للملف `serve.mjs` لبيئة تشغيل Node.js. يمكن تغيير ملف المصدر بتعيين `handler`. لكل معمارية مجلد Build Output API v3 مستقل.',
    'Raspberry Pi': 'Raspberry Pi',
    'The [Raspberry Pi extension](/extensions/raspberry-pi/) builds a fullscreen Linux ARM64 kiosk as a Debian package. `labwc: true` writes a separate `.labwc` snippet and leaves autostart unchanged. For an existing app with a bundler, use `piDeb()` and set `without` to `["deb", "tar-gz"]`.':
        'تُنشئ [إضافة Raspberry Pi](/extensions/raspberry-pi/) حزمة Debian لتطبيق كشك يعمل بملء الشاشة على Linux ARM64. يكتب `labwc: true` مقتطفًا في ملف `.labwc` منفصل ويُبقي إعدادات التشغيل التلقائي كما هي. إذا كان التطبيق يستخدم أداة تحزيم، فيمكن استدعاء `piDeb()` وضبط `without` على `["deb", "tar-gz"]`.',
    'In `piKiosk()`, use a synchronous `prepare(directory)` to edit only the listed copies.':
        'في `piKiosk()`، استخدم `prepare(directory)` متزامنة لتعديل النسخ المدرجة فقط.',
    FreeBSD: 'FreeBSD',
    'The [FreeBSD extension](/extensions/freebsd/) uses Clang on FreeBSD amd64. To cross-compile, put `clang`, `clang++` and `ld.lld` on `PATH`. Set `CROSSBIND_FREEBSD_SYSROOT` or the `sysroot` option to the absolute path of an extracted FreeBSD 14.4 amd64 base system.':
        'تستخدم [إضافة FreeBSD](/extensions/freebsd/) المترجم Clang على FreeBSD amd64. للترجمة المتقاطعة، يجب إضافة `clang` و`clang++` و`ld.lld` إلى `PATH`. يُضبط `CROSSBIND_FREEBSD_SYSROOT` أو الخيار `sysroot` على المسار المطلق لنظام FreeBSD 14.4 amd64 الأساسي بعد فك ضغطه.',
    'Fastly Compute': 'Fastly Compute',
    'The [Fastly extension](/extensions/fastly/) packages an HTTP handler locally. Match the project name in `fastly.toml`. A prebuilt Wasm module must export `_start` and import `fastly_http_resp.send_downstream`.':
        'تُنشئ [إضافة Fastly](/extensions/fastly/) حزمة لمعالج طلبات HTTP محليًا. استخدم اسم المشروع نفسه الوارد في `fastly.toml`. يجب أن تُصدّر وحدة Wasm المبنية مسبقًا `_start` وأن تستورد `fastly_http_resp.send_downstream`.',
    'The build downloads missing archives and checks their hashes before running `Fastly CLI 18.0.0` and, for C++, `WASI SDK 35`. Rust builds also fetch the `wasm32-wasip1` standard library.':
        'ينزّل البناء الأرشيفات الناقصة ويتحقّق من قيم التجزئة قبل تشغيل `Fastly CLI 18.0.0`، وكذلك `WASI SDK 35` عند استخدام C++. ويجلب أيضًا مكتبة `wasm32-wasip1` القياسية عند البناء بلغة Rust.',
    'Run `npx crossbind build` to create `handler.tar.gz`. To build from source, select `fastly-cpp` for `main.cpp` or `fastly-rust` for `main.rs` with `Cargo.toml` and `Cargo.lock`. Override these paths with `cpp` or `rust` and list additional source files in `inputs`.':
        'شغّل `npx crossbind build` لإنشاء `handler.tar.gz`. للبناء من المصدر، اختر `fastly-cpp` لملف `main.cpp` أو `fastly-rust` لملف `main.rs` مع `Cargo.toml` و`Cargo.lock`. استخدم `cpp` أو `rust` لتغيير هذه المسارات وأدرج ملفات المصدر الإضافية في `inputs`.',
    '`fastly-rust` requires Rust 1.99.1. To change the cache directory from `~/.crossbind/cache/fastly`, set `CROSSBIND_FASTLY_CACHE` to an absolute path. With `CROSSBIND_FASTLY_OFFLINE=1`, missing archives stop the build and Cargo uses `--frozen`.':
        'يتطلب `fastly-rust` إصدار Rust 1.99.1. لتغيير مجلد التخزين المؤقت من `~/.crossbind/cache/fastly`، اضبط `CROSSBIND_FASTLY_CACHE` على مسار مطلق. عند ضبط `CROSSBIND_FASTLY_OFFLINE=1`، يتوقف البناء إذا كان أي أرشيف مطلوب مفقودًا ويستخدم Cargo الخيار `--frozen`.',
    'Browser extensions': 'إضافات المتصفح',
    'The [browser extension package](/extensions/web-extension/) copies the files you list from `source`. Include a Manifest V3 popup and service worker. Firefox uses the worker as a background script. Declare the data your extension actually collects.':
        'تنسخ [حزمة إضافات المتصفح](/extensions/web-extension/) الملفات التي تدرجها في القائمة من المجلد `source`. أضف نافذة منبثقة وعامل خدمة وفق مواصفات Manifest V3. يستخدم Firefox عامل الخدمة كبرنامج نصي يعمل في الخلفية. صرّح بالبيانات التي تجمعها إضافتك فعليًا.',
    'Put `zip` on `PATH` for Chrome and Firefox. All three browsers use the offline profile. Set `connect-src \'self\'` and `script-src \'self\' \'wasm-unsafe-eval\'` exactly as shown.':
        'أضف `zip` إلى `PATH` لاستخدام Chrome وFirefox. تستخدم المتصفحات الثلاثة إعداد العمل دون اتصال. اضبط `connect-src \'self\'` و`script-src \'self\' \'wasm-unsafe-eval\'` كما في المثال تمامًا.',
    'Run `npx crossbind build` to create the two ZIPs and a Firefox source archive. On macOS with Xcode, also import `safari`, add `safari` to `output` and add the following call to `extensions`. Supply a 1024 × 1024 PNG at the project root. Both the macOS and iOS apps are unsigned.':
        'شغّل `npx crossbind build` لإنشاء ملفّي ZIP وأرشيف للشيفرة المصدرية لإضافة Firefox. على macOS مع Xcode، استورد `safari` أيضًا، وأضف `safari` إلى `output`، ثم أضف الاستدعاء التالي إلى `extensions`. ضع صورة PNG بأبعاد 1024 × 1024 بكسل في جذر المشروع. يُبنى كلّ من تطبيقي macOS وiOS من دون توقيع.',
    'All three extensions can edit the staged files and manifest in `prepare(directory, context, manifest)`. Return `{ files: [...] }` listing any new files.':
        'يمكن للإضافات الثلاث تعديل الملفات المجهّزة وملف البيان في `prepare(directory, context, manifest)`. أرجع `{ files: [...] }` مع قائمة الملفات الجديدة.',
    Figma: 'Figma',
    'The [Figma extension](/extensions/figma/) copies the listed files to `figma/`. Set `main` to `code.js` and `ui` to `ui.html` in `src/manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in the UI script.':
        'ينسخ [امتداد Figma](/extensions/figma/) الملفات المدرجة إلى `figma/`. في الملف `src/manifest.json`، يمكنك ضبط `main` على `code.js` وضبط `ui` على `ui.html`. يُدرج `new Uint8Array([/* crossbind.wasm */])` مرة واحدة في نص الواجهة البرمجي.',
    Obsidian: 'Obsidian',
    'The [Obsidian extension](/extensions/obsidian/) names the plugin folder after the `id` in `manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in `main.js`. Omit `styles.css` from `files` if unused.':
        'يستخدم [امتداد Obsidian](/extensions/obsidian/) قيمة `id` في `manifest.json` لتسمية مجلد الإضافة. يُدرج `new Uint8Array([/* crossbind.wasm */])` مرة واحدة في `main.js`. يمكنك حذف `styles.css` من `files` إن لم تكن هناك حاجة إليه.',
    'Figma and Obsidian accept a `wasm` path relative to `root` or a function that takes the build context and returns a `Uint8Array`, optionally through a promise. Omit `wasm` if the script already contains the bytes.':
        'في Figma و Obsidian، تقبل الخاصية `wasm` مسارًا نسبيًا انطلاقًا من `root` أو دالة تتلقى سياق البناء وتُرجع `Uint8Array` مباشرة أو عبر وعد. يمكنك إغفال `wasm` إذا كان النص البرمجي يتضمن البايتات بالفعل.',
    'VS Code': 'VS Code',
    'The [VS Code extension](/extensions/vscode/) uses `vsce` on `PATH` to build two VSIX packages. First bundle the scripts named by `main` and `browser` in `package.json`. Each package includes its script and the shared `files`. List extra assets under `host` or `web`.':
        'يستخدم [امتداد VS Code](/extensions/vscode/) الأداة `vsce` المتاحة في `PATH` لإنشاء حزمتين بصيغة VSIX. الخطوة الأولى هي تجميع النصوص البرمجية التي تحددها الخاصيتان `main` و `browser` في `package.json`. تتضمن كل حزمة نصها البرمجي والملفات المشتركة المدرجة في `files`. تُدرج الملفات الإضافية في `host` أو `web`.',
    'Build on macOS or Linux with `@vscode/vsce` 4.1.1.':
        'استخدم `@vscode/vsce` 4.1.1 للبناء على macOS أو Linux.',
    'Adobe UXP': 'Adobe UXP',
    'On macOS the [Adobe UXP extension](/extensions/uxp/) reads a Photoshop manifest v6. Set `host.app` to `PS`, `host.minVersion` to `24.2.0` or later, `requiredPermissions.enableAddon` to `true` and `addon.name` to `counter.uxpaddon`.':
        'في macOS، يقرأ [امتداد Adobe UXP](/extensions/uxp/) الإصدار السادس من ملف بيان Photoshop. تُضبط قيمة `host.app` على `PS`، و`host.minVersion` على `24.2.0` أو إصدار أحدث، و`requiredPermissions.enableAddon` على `true`، و`addon.name` على `counter.uxpaddon`.',
    'Map each plugin path in `files` to a source under `root`. Set `main` to `main.js`. Guard Node-API registration with `CROSSBIND_NODE_CHECK`. Run `npx crossbind build` to create `dist/counter.node` for local tests. Set `NODE_INCLUDE_DIR` if Node headers are elsewhere.':
        'يُربط كل مسار للإضافة في `files` بملف مصدر ضمن `root`. تُضبط قيمة `main` على `main.js`. لا يُسجَّل مكوّن Node-API إلا عند تعريف `CROSSBIND_NODE_CHECK`. يمكنك تشغيل `npx crossbind build` لإنشاء `dist/counter.node` للاختبارات المحلية. إذا كانت ملفات ترويسة Node في مكان آخر، يمكنك ضبط `NODE_INCLUDE_DIR`.',
    'For Photoshop, select `uxp` and point `UXP_HYBRID_SDK` at the extracted SDK. Alternatively, replace `cpp`, `headers` and `rust` with `prebuilt: "counter.uxpaddon"`. The local plugin in `dist/<id>/` includes `mac/<arch>/counter.uxpaddon`. Packaging as `.ccx` is separate.':
        'لإنشاء إضافة Photoshop، يمكنك اختيار `uxp` وتوجيه `UXP_HYBRID_SDK` إلى حزمة SDK بعد فك ضغطها. ويمكنك أيضًا استخدام `prebuilt: "counter.uxpaddon"` بدلًا من `cpp` و`headers` و`rust`. تتضمن الإضافة المحلية في `dist/<id>/` الملف `mac/<arch>/counter.uxpaddon`. تُنشأ حزمة `.ccx` بشكل منفصل.',
    '`uxp-node` tests the native code in Node.js. Verify the plugin separately in Photoshop.':
        'يختبر `uxp-node` الشيفرة الأصلية في Node.js. تحقّق من الإضافة بشكل منفصل في Photoshop.',
    'Tizen TV / webOS TV': 'Tizen TV / webOS TV',
    'The [TV extension](/extensions/tv/) packages one page for Samsung and LG. Place `config.xml`, `appinfo.json` and a square PNG at the project root. Both manifests should reference `index.html` and `icon.png`.':
        'ينشئ [امتداد التلفزيون](/extensions/tv/) حزمتين من صفحة واحدة لشاشات Samsung و LG. يوضع الملفان `config.xml` و `appinfo.json` وصورة PNG مربعة في جذر المشروع. يجب أن يشير كلا ملفَي البيان إلى `index.html` و `icon.png`.',
    'Both outputs accept a custom `manifest` path. Return `{ files: [...] }` from `prepare(directory, context)` for generated assets. On Tizen, `archive` names the widget file.':
        'يقبل كلا المخرجين مسار `manifest` مخصّصًا. أرجع `{ files: [...] }` من `prepare(directory, context)` للملفات المولّدة. في Tizen يحدّد `archive` اسم ملف الأداة.',
    'With `source: null`, webOS reuses the page selected by `page`. List assets in `files` and omit `exclude` from `appinfo.json`.':
        'عند ضبط `source: null`، يعيد webOS استخدام الصفحة المحددة في `page`. تُدرج الملفات في `files` ويُحذف `exclude` من `appinfo.json`.',
    'The unsigned Tizen widget needs `zip` and `unzip`. The webOS IPK requires `ares-package` and the `tv` profile in `ares-config`. Run `npx crossbind build` to create both archives.':
        'يتطلب إنشاء أداة Tizen غير الموقّعة وجود `zip` و `unzip`. وتتطلب حزمة IPK لنظام webOS وجود `ares-package` وملف التعريف `tv` في `ares-config`. يمكن إنشاء الأرشيفين بتشغيل `npx crossbind build`.',
    'Android TV / Wear OS': 'Android TV / Wear OS',
    'For Android TV and Wear OS, set `ANDROID_HOME` to an SDK with platform 36, Build Tools 37.0.0 and NDK 30.0.16248370. Install JDK 17 or later and Gradle 9.8.1. Gradle runs offline and needs its dependencies cached. Check the tools with `npx crossbind doctor`.':
        'لمنصتَي Android TV و Wear OS، يُضبط `ANDROID_HOME` على مسار حزمة SDK التي تضم المنصة 36 و Build Tools 37.0.0 و NDK 30.0.16248370. يلزم تثبيت JDK 17 أو أحدث و Gradle 9.8.1. يعمل Gradle دون اتصال، لذا يجب أن تتوفر اعتمادياته في ذاكرة التخزين المؤقت. يمكن فحص الأدوات باستخدام `npx crossbind doctor`.',
    'On macOS or Linux, run the command for your target once online. `prepare()` downloads the Gradle dependencies to `GRADLE_USER_HOME` (default `~/.gradle`).':
        'على macOS أو Linux شغّل أمر المنصة المستهدفة مرة واحدة مع الاتصال بالإنترنت. تنزّل `prepare()` تبعيات Gradle إلى `GRADLE_USER_HOME` (المسار الافتراضي `~/.gradle`).',
    'Under `main`, supply `AndroidManifest.xml`, `java/`, `res/` and any `assets/`. Use the Java namespace as `id`. List JNI sources in `cpp` and extra headers in `headers`. The default `library` name is `screen`.':
        'يحتوي المجلد `main` على `AndroidManifest.xml` و `java/` و `res/` و `assets/` إن وُجد. يُستخدم نطاق أسماء Java لقيمة `id`. تُدرج ملفات مصدر JNI في `cpp` وملفات الترويسة الإضافية في `headers`. الاسم الافتراضي لخيار `library` هو `screen`.',
    'Select `arm64` once to build both ABIs. Each output produces `<name>-<output>.apk` and `<name>-<output>.aab` in `dist/`, signed with a debug key for testing.':
        'يكفي اختيار `arm64` مرة واحدة للبناء لكلتا واجهتَي ABI. يُنتج كل خيار إخراج ملفَّي `<name>-<output>.apk` و `<name>-<output>.aab` في `dist/`، ويُوقَّعان بمفتاح تصحيح الأخطاء للاختبار.',
    'Android TV': 'Android TV',
    'Beside [`app()`](/guide/apps/#config), `androidTV({ banner })` gives the app a package of its own for TVs. The banner is a PNG of 320 × 180, by which a TV shows the app.':
        'إلى جانب [`app()`](/guide/apps/#config)، يمنح `androidTV({ banner })` التطبيق حزمة خاصة به لأجهزة التلفاز. والبانر صورة PNG بأبعاد 320 × 180 يعرض بها التلفاز التطبيق.',
    '`crossbind build -p android -o android-tv` builds that package alone: `<name>-android-tv.apk`, and an `.aab` with an upload key. It runs from Android 12 on and holds 32-bit code too, which many a TV runs alone. Google Play takes it apart from the phone’s, on a TV track and with a build number of its own.':
        'يبني `crossbind build -p android -o android-tv` تلك الحزمة وحدها: `<name>-android-tv.apk`، وملف `.aab` حين يتوفر مفتاح الرفع. وتعمل الحزمة بدءًا من Android 12 وتضم أيضًا شيفرة 32 بت، وهي الوحيدة التي تشغّلها أجهزة تلفاز كثيرة. ويستقبلها Google Play منفصلة عن حزمة الهاتف، على مسار خاص بالتلفاز وبرقم بناء خاص بها.',
    'In 32-bit code, `std::fstream` does not seek past 2 GiB in a file and `std::filesystem::resize_file` does not make a file larger than that, a limit of the NDK’s C++ library. Use `fopen` and `fseeko` for such files.':
        'في شيفرة 32 بت، لا ينتقل `std::fstream` إلى موضع بعد 2 GiB في الملف، ولا يكبّر `std::filesystem::resize_file` ملفًا إلى أكثر من ذلك، وهو حدّ في مكتبة C++ الخاصة بـ NDK. استخدم `fopen` و`fseeko` لمثل هذه الملفات.',
    'In the page, `takeArrows()` from `@crossbind/extension-android-tv/page` has the arrows of the remote move the focus from control to control. On any other device it does nothing.':
        'في الصفحة، تجعل `takeArrows()` من `@crossbind/extension-android-tv/page` أسهم جهاز التحكم تنقل التركيز من عنصر تحكم إلى آخر. ولا تفعل شيئًا على أي جهاز آخر.',
    'Without `app()`, the extension builds a TV app of your own Android sources. Prepare it once:':
        'من دون `app()`، تبني الإضافة تطبيق تلفاز من مصادر Android الخاصة بك. ويكفي إعداده مرة واحدة:',
    'This one builds for ARMv7 and ARM64 from API 31. Require `android.software.leanback` in the manifest, declare a `LEANBACK_LAUNCHER` activity and a banner, and make `android.hardware.touchscreen` optional.':
        'يُبنى هذا التطبيق لمعمارِيَّتَي ARMv7 و ARM64 بدءًا من API 31. في ملف البيان يجب جعل `android.software.leanback` إلزامية و `android.hardware.touchscreen` اختيارية، وتحديد نشاط بفئة `LEANBACK_LAUNCHER` وصورة بانر.',
    'Wear OS': 'Wear OS',
    'The [Wear OS extension](/extensions/wear-os/) builds for ARM64 and x64 from API 33. Require `android.hardware.type.watch` in the manifest, declare a `LAUNCHER` activity and set `com.google.android.wearable.standalone` to `true`.':
        'تبني [إضافة Wear OS](/extensions/wear-os/) التطبيق لمعمارِيَّتَي ARM64 و x64 بدءًا من API 33. في ملف البيان يجب جعل `android.hardware.type.watch` إلزامية، وتحديد نشاط بفئة `LAUNCHER`، وضبط `com.google.android.wearable.standalone` على `true`.',
    SwiftUI: 'SwiftUI',
    'On a Mac, install Xcode, the selected SDKs and XcodeGen. For all three platforms, call `swiftui()` once. List `swift` files, the `cpp` source and the bridging `header` relative to `root`. Use `headers` for extra headers and `resources` for files to copy to the bundle root.':
        'يتطلب البناء على Mac تثبيت Xcode وحزم SDK المختارة و XcodeGen. يكفي استدعاء `swiftui()` مرة واحدة للمنصات الثلاث. تُحدَّد مسارات ملفات `swift` وملف المصدر `cpp` وترويسة الربط `header` بالنسبة إلى `root`. يضم `headers` الترويسات الإضافية و `resources` الملفات التي ستُنسخ إلى جذر حزمة التطبيق.',
    'The minimum OS defaults to each SDK version. Setting `deployment` overrides it for all platforms. List individual files with unique basenames in `resources`.':
        'الحد الأدنى الافتراضي لإصدار النظام هو إصدار كل SDK. يغيّر `deployment` هذا الحد لكل المنصات. أدرج في `resources` ملفات منفردة بأسماء فريدة دون المسار.',
    'Optionally set `rust` to a `no_std` crate directory with a `Cargo.lock` file. Its object must have no unresolved symbols. Install Rust nightly with `rust-src` and select the toolchain with `CROSSBIND_APPLE_RUST_TOOLCHAIN`.':
        'يمكن ضبط `rust` على مجلد حزمة Rust من نوع `no_std` يحتوي على ملف `Cargo.lock`. يجب أن يخلو ملف الكائن من أي رموز غير محلولة. يلزم تثبيت Rust nightly مع `rust-src` واختيار سلسلة الأدوات باستخدام `CROSSBIND_APPLE_RUST_TOOLCHAIN`.',
    '`npx crossbind build` writes `Counter.app` and `lib<sdk>-arm64.a` under `dist/<platform>/<arch>/`. Device apps are unsigned. Simulator apps use an ad hoc signature.':
        'يكتب `npx crossbind build` الملفين `Counter.app` و`lib<sdk>-arm64.a` في `dist/<platform>/<arch>/`. تطبيقات الأجهزة غير موقّعة، وتستخدم تطبيقات المحاكي توقيعًا محليًا مؤقتًا.',
    visionOS: 'visionOS',
    'The [visionOS extension](/extensions/visionos/) uses `xros` for the device and `xrsimulator` for the simulator.':
        'تستخدم [إضافة visionOS](/extensions/visionos/) الحزمة `xros` للجهاز و `xrsimulator` للمحاكي.',
    tvOS: 'tvOS',
    'The [tvOS extension](/extensions/tvos/) uses `appletvos` for Apple TV and `appletvsimulator` for the simulator.':
        'تستخدم [إضافة tvOS](/extensions/tvos/) الحزمة `appletvos` لجهاز Apple TV و `appletvsimulator` للمحاكي.',
    watchOS: 'watchOS',
    'The [watchOS extension](/extensions/watchos/) uses `watchos` for Apple Watch and `watchsimulator` for the simulator. ARM64 device builds require watchOS 26.0 or later.':
        'تستخدم [إضافة watchOS](/extensions/watchos/) الحزمة `watchos` لساعة Apple Watch و `watchsimulator` للمحاكي. يتطلب البناء لأجهزة ARM64 نظام watchOS 26.0 أو أحدث.',
    'HarmonyOS NEXT': 'HarmonyOS NEXT',
    'The [HarmonyOS extension](/extensions/harmonyos/) prepares an ARM64 module in `dist/entry/` without an SDK. Each module key names a native library. Import `libcounter.so` and `librustcounter.so` in ArkTS. The bridge receives the module name as `CROSSBIND_HARMONY_NAME`.':
        'يُعِدّ [امتداد HarmonyOS](/extensions/harmonyos/) وحدة ARM64 في `dist/entry/` من دون حزمة SDK. يحدّد مفتاح كل وحدة اسم مكتبة أصلية. يمكنك استيراد `libcounter.so` و`librustcounter.so` في ArkTS. يتلقى الجسر اسم الوحدة عبر `CROSSBIND_HARMONY_NAME`.',
    'Merge `dist/entry/` into an existing application module.':
        'ادمج `dist/entry/` في وحدة تطبيق موجودة.',
    'To build `dist/arm64-v8a/*.so`, select `harmonyos-native` and set `OHOS_NDK_HOME` to the SDK’s `openharmony/native` directory. Rust needs `aarch64-unknown-linux-ohos`. Set `OHOS_RUST_SYSROOT` for a custom sysroot. Build the HAP separately in DevEco Studio. The app needs a matching `libc++_shared.so` from the SDK.':
        'لبناء `dist/arm64-v8a/*.so`، يمكنك اختيار `harmonyos-native` وتوجيه `OHOS_NDK_HOME` إلى المجلد `openharmony/native` في حزمة SDK. تتطلب Rust الهدف `aarch64-unknown-linux-ohos`. عند استخدام sysroot مخصّص، يمكن ضبط `OHOS_RUST_SYSROOT`. تُبنى حزمة HAP بشكل منفصل في DevEco Studio. يجب أن يتضمن التطبيق الإصدار المتوافق من `libc++_shared.so` من حزمة SDK.',
    'To test with Node-API 7, select `harmonyos-node`, platform `macos` or `linux`, and `arch: process.arch`. Use `CROSSBIND_HARMONY_NODE` to select the Node code in the bridge. CMake 3.18 or later builds `dist/host/*.node` for local tests.':
        'للاختبار باستخدام Node-API 7، يمكنك اختيار المخرج `harmonyos-node` والمنصة `macos` أو `linux` والإعداد `arch: process.arch`. يُستخدم `CROSSBIND_HARMONY_NODE` لاختيار شيفرة Node في الجسر. يبني CMake 3.18 أو إصدار أحدث ملفات `dist/host/*.node` للاختبارات المحلية.',
    Godot: 'Godot',
    'Install the [Godot extension](/extensions/godot/) and matching export templates. Enable the crossbind plugin in Godot. For Gradle and [OpenXR](/reference/js/xr/#godot), keep `godot()` to export an ARM64 APK, or an app bundle for Google Play.':
        'ثبّت [إضافة Godot](/extensions/godot/) وقوالب التصدير المطابقة. فعّل ملحق crossbind في Godot. عند استخدام Gradle و[OpenXR](/reference/js/xr/#godot)، أبقِ على `godot()` لتصدير ملف APK لمعمارية ARM64، أو حزمة تطبيق لـ Google Play.',
    'For Android phones, this configuration includes `arm64-v8a` and `x86_64`. Use the stock APK template, disable Gradle and set `package/unique_name` to an explicit ID such as `com.example.game`.':
        'بالنسبة إلى هواتف Android، يشمل هذا الإعداد `arm64-v8a` و`x86_64`. استخدم قالب APK الافتراضي وعطّل Gradle وحدّد معرّفًا صريحًا في `package/unique_name` مثل `com.example.game`.',
    'Install JDK 17 and `python3`. Point `ANDROID_HOME` at an SDK with Build Tools 35 or later.':
        'ثبّت JDK 17 و`python3`. اضبط `ANDROID_HOME` ليشير إلى حزمة SDK تتضمّن Build Tools بالإصدار 35 أو أحدث.',
    'Debug builds and releases without an upload key produce an APK signed for testing. For a release APK and AAB, configure the [upload key](/guide/google-play/#upload-key) and set `BUNDLETOOL_CLASSPATH` to the bundletool JAR and its dependencies.':
        'تنتج عمليات بناء نسخ تصحيح الأخطاء ونسخ الإصدار التي تفتقر إلى مفتاح الرفع ملف APK موقّعًا للاختبار. للحصول على ملفّي APK وAAB للإصدار، اضبط [مفتاح الرفع](/guide/google-play/#upload-key) وحدّد في `BUNDLETOOL_CLASSPATH` ملف JAR لأداة bundletool وتبعياتها.',
    'For an AAB, use Godot 4.6.3 with matching templates. The build requires `targetSdkVersion` of at least 36 and `compileSdkVersion` at least as high.':
        'لإنشاء AAB استخدم Godot 4.6.3 مع القوالب المطابقة. يتطلب البناء أن تكون قيمة `targetSdkVersion` على الأقل 36 وأن تكون قيمة `compileSdkVersion` مساوية لها أو أعلى.',
    "For a TV, keep `godot()` and set `arch: ['arm64', 'arm']`, since many a TV runs 32-bit code alone. In the preset, select `arm64-v8a` and `armeabi-v7a`, use the Gradle build, set `gradle_build/min_sdk` to `31` and turn on `package/show_in_android_tv`. For Google Play, add a banner and an optional `android.hardware.touchscreen` to the manifest of the project’s Android build template.":
        "للتلفاز، أبقِ `godot()` واضبط `arch: ['arm64', 'arm']`، لأن أجهزة تلفاز كثيرة لا تشغّل إلا شيفرة 32 بت. وفي الإعداد المسبق، اختر `arm64-v8a` و `armeabi-v7a`، واستخدم بناء Gradle، واضبط `gradle_build/min_sdk` على `31`، وفعّل `package/show_in_android_tv`. ومن أجل Google Play، أضف بانر و `android.hardware.touchscreen` اختيارية إلى ملف البيان في قالب بناء Android الخاص بالمشروع.",
    'Change `platforms` for other targets. macOS builds are universal by default. On Windows and Linux, each preset selects one CPU with `binary_format/architecture` (`x86_64` or `arm64`).':
        'عدّل `platforms` لاستهداف منصات أخرى. تكون بنى macOS شاملة افتراضيًا. في Windows وLinux، يحدّد كل إعداد مسبق معمارية معالج واحدة باستخدام `binary_format/architecture` (`x86_64` أو `arm64`).',
    'Linux and Windows default to x64. For ARM64, pass `-a arm64` and set `binary_format/architecture` to `arm64` in the preset. In a project with a preset for each CPU, `-a` picks the preset.':
        'الخيار الافتراضي على Linux وWindows هو x64. لمعمارية ARM64، مرّر `-a arm64` واضبط `binary_format/architecture` على `arm64` في الإعداد المسبق. وفي مشروع له إعداد مسبق لكل معالج، يختار `-a` الإعداد المسبق.',
    'On a Mac with Xcode, set `application/export_project_only=true` and `application/bundle_identifier` in the iOS preset. The device build produces an unsigned `.xcarchive` and the simulator build an unsigned `.app`.':
        'على جهاز Mac مزوّد بـ Xcode، اضبط `application/export_project_only=true` و`application/bundle_identifier` في إعداد التصدير المسبق لنظام iOS. ينتج عن البناء للجهاز أرشيف `.xcarchive` غير موقّع، وعن البناء للمحاكي تطبيق `.app` غير موقّع.',
    'The iOS simulator template in Godot 4.6.1 contains only `x86_64`. An `arm64` simulator needs a compatible template and GDExtension.':
        'يتضمّن قالب محاكي iOS في Godot 4.6.1 معمارية `x86_64` فقط. يحتاج محاكي `arm64` إلى قالب وملحق GDExtension متوافقين معه.',
    'Rust dependencies require an `arm64` simulator template. Use `-a device` to build just the device archive.':
        'تتطلب تبعيات Rust قالب محاكي `arm64`. استخدم `-a device` لبناء أرشيف الجهاز فقط.',
    Unity: 'Unity',
    'On macOS, the [Unity extension](/extensions/unity/) packages C# scripts and native libraries for Unity 6000.3. Each key in `libraries` names a library. Supply a C++ source, a standalone Rust file or a `.dylib` for the host architecture.':
        'على macOS تجمع [إضافة Unity](/extensions/unity/) نصوص C#\u200e البرمجية والمكتبات الأصلية في حزمة مخصصة لإصدار Unity 6000.3. يحدد كل مفتاح في `libraries` اسم مكتبة. يمكنك تحديد ملف مصدر بلغة C++\u200e أو ملف Rust مستقل أو مكتبة `.dylib` تناسب معمارية الجهاز المضيف.',
    'The package `displayName` defaults to `assembly`.':
        'القيمة الافتراضية لـ `displayName` في الحزمة هي `assembly`.',
    'List extra C++ headers in `headers` and C# tests in `tests`. Run `npx crossbind build` to create `dist/org.example.counter-1.0.0.tgz` with an ad hoc signature on `libcounter.dylib`. Packaging works without Unity Editor.':
        'يمكنك إدراج ملفات الترويسة الإضافية للغة C++\u200e في `headers` واختبارات C#\u200e في `tests`. ينشئ الأمر `npx crossbind build` الأرشيف `dist/org.example.counter-1.0.0.tgz` ويوقع المكتبة `libcounter.dylib` بتوقيع مخصص مؤقت. لا يتطلب التحزيم محرر Unity.',
    'Unreal Engine': 'Unreal Engine',
    'The [Unreal Engine extension](/extensions/unreal/) uses `zip` to package plugin sources and prebuilt Win64 DLLs in `Counter-Win64.zip`. Declare the DLLs in `RuntimeDependencies` in the build rules. Packaging skips UnrealBuildTool.':
        'تستخدم [إضافة Unreal Engine](/extensions/unreal/) الأداة `zip` لجمع ملفات مصدر الملحق ومكتبات DLL المترجمة مسبقًا لمنصة Win64 في `Counter-Win64.zip`. يلزم التصريح بمكتبات DLL في `RuntimeDependencies` ضمن قواعد البناء. لا يجري تشغيل UnrealBuildTool أثناء التحزيم.',
    'In `Counter.uplugin`, set `FileVersion` to `3` and `SupportedTargetPlatforms` to `["Win64"]`. Declare one `Runtime` module named `Counter` with `PlatformAllowList` set to `["Win64"]`.':
        'في الملف `Counter.uplugin`، تكون قيمة `FileVersion` هي `3` وقيمة `SupportedTargetPlatforms` هي `["Win64"]`. يلزم التصريح بوحدة واحدة من النوع `Runtime` باسم `Counter` مع ضبط `PlatformAllowList` على `["Win64"]`.',
    Defold: 'Defold',
    'On a Mac with Apple silicon, the [Defold extension](/extensions/defold/) builds `libcounter.a` for `arm64-osx` without calling Extender. Match the name in `ext.manifest` to `DM_DECLARE_EXTENSION` in the C++ bridge.':
        'على جهاز Mac مزود بشريحة Apple، تبني [إضافة Defold](/extensions/defold/) المكتبة `libcounter.a` لمنصة `arm64-osx` من دون استدعاء Extender. يجب أن يطابق الاسم في `ext.manifest` الاسم المعلن في `DM_DECLARE_EXTENSION` في جسر C++\u200e.',
    'Supply `cpp`, a standalone `rust` source or both. The `library` option defaults to `name`. Copy either `dist/cpp/counter/` or `dist/rust/counter/` into the game.':
        'يمكنك تحديد ملف مصدر بلغة C++\u200e في `cpp` أو ملف Rust مستقل في `rust` أو كليهما. يأخذ الخيار `library` قيمة `name` افتراضيًا. يُنسخ إلى اللعبة مجلد واحد فقط من المجلدين `dist/cpp/counter/` و `dist/rust/counter/`.',
    'Cocos Creator': 'Cocos Creator',
    'On macOS, the [Cocos Creator extension](/extensions/cocos/) maps each destination in `files` to a source under `root`. It packages the TypeScript, CMake and native sources in `Counter-Creator-3.8.7.zip` without compiling them.':
        'على macOS تربط [إضافة Cocos Creator](/extensions/cocos/) كل وجهة في `files` بملف مصدر ضمن `root`. تجمع ملفات TypeScript و CMake وملفات مصدر الشيفرة الأصلية في `Counter-Creator-3.8.7.zip` من دون ترجمتها.',
    'Each source must be nonempty and at most 1 MiB, with a total limit of 32 MiB. First export the macOS project so that `native/engine/mac/CMakeLists.txt` exists.':
        'يجب أن يحتوي كل ملف مصدر على بيانات وألا يتجاوز حجمه 1 MiB، بحد إجمالي 32 MiB. يلزم أولًا تصدير مشروع macOS لإنشاء الملف `native/engine/mac/CMakeLists.txt`.',
    'Install `zip` and `unzip`. To add a trusted archive to an exported Creator 3.8.7 project, call the named export `install(project, archive, { name: "Counter", files: Object.keys(files) })`. It preserves local edits.':
        'يلزم تثبيت `zip` و `unzip`. لإضافة أرشيف موثوق إلى مشروع مُصدَّر من Creator 3.8.7، يمكنك استدعاء الدالة المُصدَّرة باسمها `install(project, archive, { name: "Counter", files: Object.keys(files) })`. تبقى التعديلات المحلية محفوظة.',
    'Steam Deck': 'Steam Deck',
    'The [Steam Deck extension](/extensions/steam-deck/) uses `tar` on macOS or Linux to package the entire `export/` directory. Supply a Linux x64 executable linked statically or against glibc. Exclude symlinks and reserve `launch.sh` for the launcher.':
        'تستخدم [إضافة Steam Deck](/extensions/steam-deck/) الأداة `tar` على macOS أو Linux لتحزيم مجلد `export/` بالكامل. يلزم ملف تنفيذي لمنصة Linux x64 مرتبط ربطًا ساكنًا أو مرتبط بمكتبة glibc. تُستبعد الروابط الرمزية ويُحجز اسم `launch.sh` لبرنامج التشغيل.',
    'Replace the sample IDs. The `.steam.tar.gz` archive includes a local SteamPipe preview. The build runs without signing in or uploading files. If your Linux x64 app already declares its executable, use its existing `output` with `steamDeck({ appId, depotId })` and omit `deckGame()`.':
        'يمكنك استبدال المعرّفات الواردة في المثال بمعرّفاتك. يتضمن الأرشيف `.steam.tar.gz` معاينة محلية لخدمة SteamPipe. يجري البناء من دون تسجيل الدخول أو رفع الملفات. إذا كان تطبيق Linux x64 يصرّح بملفه التنفيذي مسبقًا، فيكفي الإبقاء على القيمة الحالية للخيار `output` وعلى استدعاء `steamDeck({ appId, depotId })` وحذف `deckGame()`.',
    'Type declarations': 'تعريفات الأنواع',
    'Use `sync` or `promise` for the generated declaration style. With `-sJSPI` in `linkFlags` it is `promise` by itself.':
        'يُستخدم `sync` أو `promise` لأسلوب التعريفات المولَّدة. ومع `-sJSPI` في `linkFlags` يصبح `promise` تلقائيًا.',
    'License metadata': 'بيانات الترخيص الوصفية',
    'Tag identifying the source revision in the license information.':
        'الوسم الذي يحدد مراجعة المصدر في معلومات الترخيص.',
    'Runtime settings': 'إعدادات وقت التشغيل',
    'A build can target several platforms at once. [Select an output at the command line](/reference/cli/build/) to narrow it. Configure workers and files when you initialize the module.':
        'يمكن أن يستهدف البناء عدة منصات في آن واحد. ويُضيَّق نطاقه [باختيار ناتج في سطر الأوامر](/reference/cli/build/). وتُضبط العوامل والملفات عند تهيئة الوحدة.',
    none: 'لا شيء',
    App: 'التطبيق',
    Export: 'التصدير',
};
