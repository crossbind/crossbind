// The guide's "Configuration" page (src/guide/pages/configuration.js) in Arabic, keyed by its English.
export default {
    Configuration: 'الإعدادات',
    'Everything crossbind.config.js can declare, and how its paths resolve.':
        'كل ما يمكن أن يعلنه crossbind.config.js، وكيف تُحل مساراته.',
    '`crossbind.config.js` sits at your project root and configures the build. Runtime options go to `initNative(opts)` instead. Most projects need only the lines below.':
        'يوجد `crossbind.config.js` في جذر مشروعك ويضبط البناء. أما خيارات وقت التشغيل فتذهب إلى `initNative(opts)`. ولا تحتاج معظم المشروعات إلا إلى الأسطر أدناه.',
    'The minimum': 'الحد الأدنى',
    'Always set paths.config': 'يُعيَّن paths.config دائمًا',
    'Relative paths resolve from this file. Without it, a build started from another folder looks for your sources in the wrong place.':
        'تُحل المسارات النسبية من هذا الملف. ودونه، يبحث البناء الذي يبدأ من مجلد آخر عن مصادرك في المكان الخطأ.',
    'Identity and dependencies': 'الهوية والتبعيات',
    'Names the output (`lib<name>.a`) and the browser folder `/opfs/<name>/`.':
        'يسمّي الناتج (`lib<name>.a`) ومجلد المتصفح `/opfs/<name>/`.',
    'your package name': 'اسم حزمتك',
    "Other packages' configs, each imported from a platform variant such as `@crossbind/port-*-wasm/crossbind.config.js`, one per platform you build. Their own dependencies come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threading/#mt)).":
        'إعدادات حزم أخرى، يُستورد كل منها من متغيّر منصة مثل `@crossbind/port-*-wasm/crossbind.config.js`، واحد لكل منصة يُبنى لها. وتأتي تبعياتها الخاصة معها، والحزمة متعددة سلاسل التنفيذ تجعل بناءك `mt` ([سلاسل التنفيذ والعاملون](/guide/threading/#mt)).',
    'What the project takes from outside npm: `packages.cargo` holds the crates `cargo:` imports (crate name and Cargo dependency spec), `packages.conan` the packages `conan:` imports. See [Rust](/guide/rust/) and [Conan](/guide/conan/).':
        'ما يأخذه المشروع من خارج npm: يحمل `packages.cargo` حزم crate التي يستوردها `cargo:` (اسم الحزمة ومواصفة تبعية Cargo)، ويحمل `packages.conan` الحزم التي يستوردها `conan:`. والتفاصيل في [Rust](/guide/rust/) و [Conan](/guide/conan/).',
    Paths: 'المسارات',
    'Always `import.meta.url`.': 'دائمًا `import.meta.url`.',
    'The project root.': 'جذر المشروع.',
    'the folder of `config`': 'مجلد `config`',
    'A root above the project, for a monorepo (see below).':
        'جذر فوق المشروع، للمستودع الأحادي (monorepo)، كما يرد أدناه.',
    'The C++ source roots, **an array**. Their order sets include precedence.':
        'جذور مصادر C++\u200e، **في مصفوفة**. ويحدد ترتيبها أولوية التضمين (include).',
    'The build cache.': 'ذاكرة التخزين المؤقت للبناء.',
    'The staging folder.': 'مجلد التجهيز.',
    'Where the built files go.': 'مكان الملفات المبنية.',
    'the same as `build`': 'مثل `build`',
    'Set them only when your layout differs.': 'لا تُعيَّن إلا إذا اختلفت بنية مشروعك.',
    'derived from `native`': 'مشتق من `native`',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'لا يرى Docker شيئًا فوق مجلد المشروع. وفي المستودع الأحادي، يُوجَّه `base` إلى جذر المستودع:',
    Target: 'الهدف',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threading/).":
        "يضيّق `target` نطاق ما يُبنى. ولا تعيّن معظم المشروعات إلا `runtime`: `'st'` (الافتراضي) أو `'mt'`. ويطلب `mt` من المضيف أكثر؛ والتفاصيل في [سلاسل التنفيذ والعاملون](/guide/threading/).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'إعدادات لبعض الأهداف فقط. ويُطبَّق الإدخال حين يطابق كل حقل يعيّنه (`platform` و `arch` و `runtime` و `buildType` و `runtimeEnv`) الهدف.',
    'Its most common use, shipping data files, has its own page: [Data files](/guide/assets/).':
        'ولاستخدامه الأكثر شيوعًا، أي تضمين ملفات البيانات، صفحة خاصة: [ملفات البيانات](/guide/assets/).',
    App: 'التطبيق',
    "`app` describes an app (`target: { runtimeEnv: 'app' }`): its name, id, icon and window, the links that open it, the reasons it gives for devices, and its updates. [Apps](/guide/apps/#config) lists every key. `extensions` lists the app's extensions, each from its package's `crossbind.extension.js`.":
        "يصف `app` التطبيق (`target: { runtimeEnv: 'app' }`): اسمه ومعرّفه وأيقونته ونافذته، والروابط التي تفتحه، والأسباب التي يقدمها لطلب الأجهزة، وتحديثاته. وتسرد صفحة [التطبيقات](/guide/apps/#config) كل مفتاح. ويسرد `extensions` ملحقات التطبيق، كل منها من `crossbind.extension.js` في حزمته.",
    Export: 'التصدير',
    '`export` matters only when you publish a package: it describes what its users receive.':
        'لا يهم `export` إلا عند نشر حزمة: فهو يصف ما يتلقاه مستخدموها.',
    "`'cmake'` for C and C++, or `'cargo'` for a Rust crate built per platform.":
        "`'cmake'` لكود C و C++\u200e، أو `'cargo'` لحزمة crate بلغة Rust تُبنى لكل منصة.",
    '`cargo` only: the folder that holds `Cargo.toml`.': 'مع `cargo` فقط: المجلد الذي يحتوي على `Cargo.toml`.',
    'The `.a` basenames the build makes, one per entry.':
        'الأسماء الأساسية لملفات `.a` التي يصنعها البناء، واحد لكل إدخال.',
    'The include and library folder names inside `dist`.': 'أسماء مجلدي التضمين (include) والمكتبات داخل `dist`.',
    'Extra `Vec<T>` classes to expose without touching the Rust source.':
        'فئات `Vec<T>` إضافية تُتاح دون المساس بمصدر Rust.',
    'Links every archive whole instead of dropping unused code. Use it only when members register themselves from static initializers.':
        'يربط كل أرشيف كاملًا بدلًا من حذف الكود غير المستخدم. ولا يُستخدم إلا حين تسجّل الأعضاء نفسها من مُهيِّئات ثابتة (static initializers).',
    'TypeScript output': 'ناتج TypeScript',
    "`'promise'` wraps every generated return type in `Promise<...>`, for worker runtimes.":
        "يغلّف `'promise'` كل نوع إرجاع مولَّد في `Promise<...>`، لبيئات التشغيل داخل العامل (worker).",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'لمؤلفي الحزم: يكتب ملف `.d.ts` واحدًا يغطي ملفات الرأس العامة ويُعدّ `package.json`، فتحصل عمليات استيراد `<pkg>/<any>.h` على الأنواع.',
    'The rest': 'البقية',
    'Which file extensions count as headers, sources and SWIG modules.':
        'امتدادات الملفات التي تُعد ملفات رأس ومصادر ووحدات SWIG.',
    'Do not set it here: build hooks live in `crossbind.build.js`, which is merged in.':
        'لا يُعيَّن هنا: فخطافات البناء موجودة في `crossbind.build.js`، الذي يُدمج مع الإعدادات.',
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        'يتجاوز التحقق مما إذا كان الهدف مفعّلًا، والذي يسأل افتراضيًا عما إذا كان ناتجه موجودًا.',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see the [override hierarchy](/guide/architecture/#overrides).':
        'إعدادات الجهاز (المشغّل، وفريق Xcode، و wasi-sdk المحلي) موجودة في `~/.crossbind/config.json`، وليس في إعدادات المشروع أبدًا. وحين تستطيع أكثر من طبقة تغيير إعداد ما، يُستخدم أعلاها: والتفاصيل في [تسلسل التجاوز](/guide/architecture/#overrides).',
    'Not in this file: runtime options': 'ليست في هذا الملف: خيارات وقت التشغيل',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        'لا يفعل `useWorker: true` في `crossbind.config.js` شيئًا. فخيارات وقت التشغيل تذهب إلى `initNative`:',
    'Every option is in [Runtime API](/guide/runtime-api/#options). The ones that change behavior most: [Threads and workers](/guide/threading/) and [Files](/guide/filesystem/).':
        'كل خيار موجود في [Runtime API](/guide/runtime-api/#options). وأكثرها تغييرًا للسلوك: [سلاسل التنفيذ والعاملون](/guide/threading/) و[الملفات](/guide/filesystem/).',
};
