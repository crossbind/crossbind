// The guide's "Introduction" page (src/guide/pages/introduction.js) in Arabic, keyed by its English.
export default {
    Introduction: 'مقدمة',
    'What crossbind does, what one import buys you, and where the output runs.':
        'ما يفعله crossbind، وما يمنحك إياه استيراد واحد، وأين يعمل الناتج.',
    'crossbind compiles C++ and Rust into WebAssembly, Node-API addons and native iOS and Android libraries, and hands them to JavaScript as an ordinary module. You import a header; the bindings are generated from it. The same sources also build into apps around a page of yours, and into executables that need no JavaScript.':
        'يحوّل crossbind كود C++\u200e و Rust برمجيًا إلى WebAssembly، وإلى إضافات Node-API، وإلى مكتبات iOS و Android أصلية، ويسلّمها إلى JavaScript كوحدة عادية. يُستورد ملف رأس، وتُولَّد منه طبقات الربط (bindings). وتُبنى المصادر نفسها أيضًا في تطبيقات حول صفحة من صفحاتك، وفي ملفات تنفيذية لا تحتاج إلى JavaScript.',
    'No glue code, no second build system. Whatever the header declares (functions, classes, inheritance, overloads, vectors, maps, enums) shows up in JavaScript under the same names.':
        'لا كود لاصق (glue code)، ولا نظام بناء ثانٍ. فكل ما يعلنه ملف الرأس (الدوال، والفئات، والوراثة، والتحميل الزائد، والمتجهات، والخرائط، والتعدادات) يظهر في JavaScript بالأسماء نفسها.',
    'One import, no glue': 'استيراد واحد، بلا كود لاصق',
    'Put your C++ in `src/native` and import the header from JavaScript. Call `initNative()` once; after it resolves, everything the header declares is callable. In a browser the module runs in a Web Worker by default, so calls return promises.':
        'يوضع كود C++\u200e لديك في `src/native`، ويُستورد ملف الرأس من JavaScript. ويُستدعى `initNative()` مرة واحدة؛ وبعد اكتماله، يصبح كل ما يعلنه ملف الرأس قابلًا للاستدعاء. وفي المتصفح تعمل الوحدة في Web Worker افتراضيًا، لذا تعيد الاستدعاءات وعودًا (promises).',
    'Rust works the same way: import a `.rs` file of the app, or a crates.io crate with `cargo:`. See [Rust](/guide/rust/).':
        'ويعمل Rust بالطريقة نفسها: يُستورد ملف `.rs` من التطبيق، أو حزمة crate من crates.io باستخدام `cargo:`. والتفاصيل في [Rust](/guide/rust/).',
    'Libraries you do not have to build': 'مكتبات لا حاجة إلى بنائها',
    '16 C and C++ libraries ship prebuilt as `@crossbind/extension-<name>`: GDAL, OpenSSL, SQLite, GEOS, PROJ and more, built from upstream sources at pinned versions. Install the variant for your platform and import its header; only your own code, the bindings and the final link are compiled.':
        'تأتي 16 مكتبة C و C++\u200e مبنية مسبقًا باسم `@crossbind/extension-<name>`: GDAL و OpenSSL و SQLite و GEOS و PROJ وغيرها، مبنية من مصادر المشروع الأصلي بإصدارات مثبَّتة. يكفي تثبيت المتغيّر الخاص بمنصتك واستيراد ملف الرأس الخاص به؛ ولا يُحوَّل برمجيًا إلا كودك أنت وطبقات الربط والربط النهائي.',
    'One `initNative()` covers every header you import. More in [Prebuilt libraries](/guide/prebuilt-libraries/); every library is listed under [Libraries](/extensions/#libraries).':
        'يغطي `initNative()` واحد كل ملف رأس مستورد. والمزيد في [المكتبات المبنية مسبقًا](/guide/prebuilt-libraries/)؛ وكل مكتبة مدرجة في [المكتبات](/extensions/#libraries).',
    'The same import reaches two registries: a Rust crate from [crates.io](/guide/crates-io/) with `cargo:`, and a C or C++ package from [ConanCenter](/guide/conan/) with `conan:`.':
        'ويصل الاستيراد نفسه إلى سجلين للحزم: حزمة crate بلغة Rust من [crates.io](/guide/crates-io/) باستخدام `cargo:`، وحزمة C أو C++\u200e من [ConanCenter](/guide/conan/) باستخدام `conan:`.',
    'Where the output runs': 'أين يعمل الناتج',
    'What is produced': 'ما يُنتَج',
    '[Browser](/guide/browser/)': '[المتصفح](/guide/browser/)',
    'WebAssembly and a JavaScript loader, through your bundler':
        'WebAssembly وأداة تحميل JavaScript، عبر أداة التجميع لديك',
    '[Node.js](/guide/node/)': '[Node.js](/guide/node/)',
    'WebAssembly, or a native Node-API addon': 'WebAssembly، أو إضافة Node-API أصلية',
    '[Edge](/guide/edge/)': '[الحافة](/guide/edge/)',
    'WebAssembly for Cloudflare Workers, or a `wasi:http` component':
        'WebAssembly لمنصة Cloudflare Workers، أو مكوّن `wasi:http`',
    '[Electron](/guide/electron/)': '[Electron](/guide/electron/)',
    'The Node-API addon, loaded in the main process': 'إضافة Node-API، تُحمَّل في العملية الرئيسية',
    '[Apps](/guide/apps/)': '[التطبيقات](/guide/apps/)',
    'A macOS, Linux, Windows, iOS or Android app around your page':
        'تطبيق macOS أو Linux أو Windows أو iOS أو Android حول صفحتك',
    '[React Native](/guide/react-native/)': '[React Native](/guide/react-native/)',
    'Native iOS and Android code over JSI, no wasm': 'كود iOS و Android أصلي عبر JSI، دون wasm',
    '[Executables](/guide/executables/)': '[الملفات التنفيذية](/guide/executables/)',
    'Native programs for macOS, Linux and Windows, or a WASI command':
        'برامج أصلية لأنظمة macOS و Linux و Windows، أو أمر WASI',
    'Your JavaScript stays the same across these platforms; only the build target changes. Executables and `wasi:http` components run without a JavaScript host.':
        'يبقى كود JavaScript لديك كما هو عبر هذه المنصات؛ ولا يتغير إلا هدف البناء. وتعمل الملفات التنفيذية ومكوّنات `wasi:http` دون مضيف JavaScript.',
    'What ends up in your bundle': 'ما ينتهي في حزمتك المجمّعة',
    'Only the code your imported headers reach is linked in: two functions of a large library cost those functions, not the whole library. Android is the exception: its builds link whole archives.':
        'لا يُربط إلا الكود الذي تصل إليه ملفات الرأس المستوردة: فدالتان من مكتبة كبيرة تكلّفان هاتين الدالتين، لا المكتبة كلها. والاستثناء هو Android: إذ تربط عمليات البناء فيه الأرشيفات كاملة.',
    'What you can tune: [Performance and size](/guide/performance/).':
        'ما يمكن ضبطه: [الأداء والحجم](/guide/performance/).',
    'Two ways to use it': 'طريقتان لاستخدامه',
    '**Write C++ or Rust yourself.** Your own sources in `src/native`, imported by header. Best when the work belongs on the native side: a whole pipeline in one call.':
        '**كتابة C++\u200e أو Rust بنفسك.** مصادرك الخاصة في `src/native`، مستوردة عبر ملف الرأس. وهي الأفضل حين ينتمي العمل إلى الجانب الأصلي: سلسلة معالجة كاملة في استدعاء واحد.',
    "**Call a prebuilt library from JavaScript.** Import the package's header and call it. The quickest start.":
        '**استدعاء مكتبة مبنية مسبقًا من JavaScript.** يُستورد ملف رأس الحزمة ويُستدعى. وهي أسرع بداية.',
    'Both use the same `initNative()` and mix freely in one project.':
        'وتستخدم الطريقتان `initNative()` نفسه، ويمكن الجمع بينهما بحرية في مشروع واحد.',
    'Build time and run time': 'وقت البناء ووقت التشغيل',
    'Two files and one call set crossbind up, each read at its own time:':
        'يُهيَّأ crossbind بملفين واستدعاء واحد، لكلٍّ منها وقته:',
    "`crossbind.config.js`, read when you build, by `crossbind build` and your bundler's plugin: what to build, for which platforms, with which extensions. Every project has one: [crossbind.config.js](/reference/config/crossbind-config/).":
        '`crossbind.config.js`، ويُقرأ عند البناء، بواسطة `crossbind build` والمكوّن الإضافي لأداة التجميع: ما يُبنى، ولأي منصات، وبأي ملحقات. ولكل مشروع ملف منه: [crossbind.config.js](/reference/config/crossbind-config/).',
    '`initNative(opts)`, called when your app runs: the worker, the files and the environment the module starts with. Every app calls it: [initNative()](/reference/js/init-native/).':
        '`initNative(opts)`، ويُستدعى عند تشغيل التطبيق: العامل والملفات والبيئة التي تبدأ بها الوحدة. ويستدعيه كل تطبيق: [initNative()\u200e](/reference/js/init-native/).',
    '`library.recipe`, read when you build, only in a package that wraps a C or C++ library: [Library recipes](/reference/extension-api/libraries/).':
        '`library.recipe`، يُقرأ عند البناء، ولا يوجد إلا في حزمة تغلّف مكتبة C أو C++\u200e: [وصفات المكتبات](/reference/extension-api/libraries/).',
    "An option goes where it is read: `useWorker: true` in `crossbind.config.js` does nothing, as it is an option of `initNative()`. And `useWorker` and `threading: 'mt'` are separate choices: a worker without threads, or threads without a worker.":
        "يوضع الخيار حيث يُقرأ: فلا يفعل `useWorker: true` في `crossbind.config.js` شيئًا، لأنه خيار من خيارات `initNative()`. و `useWorker` و `threading: 'mt'` خياران منفصلان: عامل دون سلاسل تنفيذ، أو سلاسل تنفيذ دون عامل.",
    'Why crossbind': 'لماذا crossbind',
    'Beneath the header import, crossbind distributes native libraries for JavaScript runtimes: versioned packages, binaries per target, their dependencies, build recipes and runtime adapters.':
        'تحت استيراد ملف الرأس، يوزّع crossbind مكتبات أصلية لبيئات تشغيل JavaScript: حزمًا بإصدارات، وملفات ثنائية لكل هدف، وتبعياتها، ووصفات البناء، ومهايئات وقت التشغيل.',
    '**Target-aware distribution.** One package family carries WebAssembly, iOS, Android, desktop and WASI variants, and each build takes only the one for its target.':
        '**توزيع يراعي الهدف.** تحمل عائلة حزم واحدة متغيّرات WebAssembly و iOS و Android وسطح المكتب و WASI، ولا يأخذ كل بناء إلا المتغيّر الخاص بهدفه.',
    '**Native dependency resolution.** Packages declare their native dependencies, so they are built and linked in the right order.':
        '**حل التبعيات الأصلية.** تعلن الحزم عن تبعياتها الأصلية، فتُبنى وتُربط بالترتيب الصحيح.',
    '**A reproducible package contract.** Library recipes pin upstream versions, source hashes and licenses.':
        '**عقد حزم قابل لإعادة الإنتاج.** تثبّت وصفات المكتبات إصدارات المشروع الأصلي، وقيم تجزئة المصادر، والتراخيص.',
    '**No hand-written binding glue.** Functions, classes, enums, containers and standard-library types bind from the header you already have.':
        '**لا كود ربط مكتوب يدويًا.** تُتاح الدوال والفئات والتعدادات والحاويات وأنواع المكتبة القياسية في JavaScript من ملف الرأس الموجود لديك بالفعل.',
    '**C++ and Rust.** Import your own sources, a `cargo:` crate or a native package the same way.':
        '**C++\u200e و Rust.** تُستورد مصادرك الخاصة، أو حزمة crate عبر `cargo:`، أو حزمة أصلية، بالطريقة نفسها.',
    '**First-party integrations and libraries.** Bundler plugins rebuild only what changed, and prebuilt libraries bring GDAL, SQLite, OpenSSL, GEOS, PROJ and more.':
        '**تكاملات ومكتبات من crossbind نفسه.** تعيد المكوّنات الإضافية لأدوات التجميع بناء ما تغيّر فقط، وتجلب المكتبات المبنية مسبقًا GDAL و SQLite و OpenSSL و GEOS و PROJ وغيرها.',
    'When you may not need it': 'حين قد لا يُحتاج إليه',
    'A narrower problem may have a simpler answer:': 'قد يكون للمشكلة الأضيق حل أبسط:',
    "A Node.js project whose Node-API packages already do what it needs can keep them: one of crossbind's libraries is no reason by itself to replace them.":
        'يمكن لمشروع Node.js الذي تؤدي حزم Node-API فيه ما يحتاجه أن يحتفظ بها: فوجود مكتبة crossbind مقابلة ليس سببًا كافيًا وحده لاستبدالها.',
    "An Electron app can stay on Electron and take its C++ through crossbind as a Node-API addon in its main process ([Electron](/guide/electron/)). A crossbind app runs its page in the system's webview, with no Node.js in it.":
        'يمكن لتطبيق Electron أن يبقى على Electron ويأخذ كود C++\u200e الخاص به عبر crossbind كإضافة Node-API في عمليته الرئيسية ([Electron](/guide/electron/)). أما تطبيق crossbind فيشغّل صفحته في عارض الويب الخاص بالنظام، دون Node.js.',
    'A small C module for the browser alone may need only Emscripten.':
        'قد لا تحتاج وحدة C صغيرة للمتصفح وحده إلا إلى Emscripten.',
    'A service your app calls may be simpler than shipping a large native library to every client.':
        'قد تكون خدمة يستدعيها التطبيق أبسط من طرح مكتبة أصلية كبيرة لكل عميل.',
    'Limits worth knowing': 'قيود تستحق المعرفة',
    'Browser OPFS needs `useWorker: true`: browsers give synchronous file access only in workers.':
        'يحتاج OPFS في المتصفح إلى `useWorker: true`: فالمتصفحات لا تتيح الوصول المتزامن إلى الملفات إلا داخل عامل (worker).',
    "Browser multithread builds (`runtime: 'mt'`) need COOP/COEP headers in production. The thread pool has two workers by default; its size is configurable.":
        "تحتاج عمليات بناء المتصفح متعددة سلاسل التنفيذ (`runtime: 'mt'`) إلى ترويسات COOP/COEP في بيئة الإنتاج. ويضم مجمع سلاسل التنفيذ عاملين افتراضيًا؛ ويمكن ضبط حجمه.",
    'Edge runtimes such as Cloudflare Workers run single-threaded with an in-memory filesystem: no workers, no OPFS.':
        'تعمل بيئات تشغيل الحافة، مثل Cloudflare Workers، أحادية سلسلة التنفيذ مع نظام ملفات في الذاكرة: دون عامل (worker) ودون OPFS.',
    'Android builds link whole archives: unused code is not dropped there.':
        'تربط عمليات بناء Android الأرشيفات كاملة: فلا يُحذف الكود غير المستخدم هناك.',
    'iOS and macOS builds need Xcode on a Mac, and iOS also CocoaPods. Rust for those platforms needs a local cargo. WASI commands need wasmtime on PATH.':
        'تحتاج عمليات بناء iOS و macOS إلى Xcode على جهاز Mac، ويحتاج iOS أيضًا إلى CocoaPods. ويحتاج Rust لهاتين المنصتين إلى cargo محلي. وتحتاج أوامر WASI إلى wasmtime في PATH.',
    'crossbind makes no general performance guarantee: speed depends on the workload, the runtime and the data that crosses the native boundary, and a hand-written loop in JIT JavaScript can match the same algorithm in Wasm. [Published comparisons](/compare/) include their method and raw results.':
        'لا يقدّم crossbind ضمانًا عامًا للأداء: فالسرعة تتوقف على طبيعة العمل وبيئة التشغيل والبيانات التي تعبر حدود الكود الأصلي، وقد تضاهي حلقة مكتوبة يدويًا في JavaScript مع JIT الخوارزمية نفسها في Wasm. وتضم [المقارنات المنشورة](/compare/) طريقة القياس والنتائج الخام.',
    'crossbind 2.0 is in beta: prereleases carry no compatibility guarantee until the first stable release.':
        'crossbind 2.0 في مرحلة بيتا: لا تحمل الإصدارات التمهيدية أي ضمان للتوافق حتى أول إصدار مستقر.',
    'Every option and default is in [Configuration](/reference/config/crossbind-config/), [Runtime API](/reference/js/init-native/) and [CLI](/reference/cli/).':
        'كل خيار وكل قيمة افتراضية موجودة في [الإعدادات](/reference/config/crossbind-config/) و [Runtime API](/reference/js/init-native/) و [CLI](/reference/cli/).',
    'Where to next': 'ما التالي',
    '[Quick start](/guide/quick-start/): from an empty folder to a running app.':
        '[البدء السريع](/guide/quick-start/): من مجلد فارغ إلى تطبيق يعمل.',
    '[Tutorial](/tutorial/): short steps that run in your browser, with nothing to install.':
        '[البرنامج التعليمي](/tutorial/): خطوات قصيرة تعمل في متصفحك، دون أي تثبيت.',
    '[C++](/guide/cpp/): the rules your headers follow, and the type table.':
        '[C++\u200e](/guide/cpp/): القواعد التي تتبعها ملفات الرأس لديك، وجدول الأنواع.',
    '[Troubleshooting](/guide/troubleshooting/): the most common errors and their fixes.':
        '[استكشاف الأخطاء وإصلاحها](/guide/troubleshooting/): الأخطاء الأكثر شيوعًا وطرق إصلاحها.',
    Guide: 'الدليل',
    Platform: 'المنصة',
};
