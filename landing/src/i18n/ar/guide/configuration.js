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
    'Identity and extensions': 'الهوية والملحقات',
    'Names the output (`lib<name>.a`) and the browser folder `/opfs/<name>/`.':
        'يسمّي الناتج (`lib<name>.a`) ومجلد المتصفح `/opfs/<name>/`.',
    'your package name': 'اسم حزمتك',
    "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threading/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/).":
        'المكتبات ومصادر الحزم واللغات وملحقات التطبيق، وكل منها هو `crossbind.extension.js` الخاص بحزمته مستدعًى بخياراته، والتي يثبّتها `crossbind add` ويدرجها. وتأتي مكتبات المكتبة الخاصة معها، والمكتبة متعددة سلاسل التنفيذ تجعل بناءك `mt` ([سلاسل التنفيذ والعاملون](/guide/threading/#mt)). ويتيح `cpp({ … })` ملفات رأس C و C++ الخاصة بك لـ JavaScript ([أدناه](#cpp))، ويحمل `cargo({ … })` حزم crate التي يستوردها `cargo:`، ويحمل `conan({ … })` الحزم التي يستوردها `conan:`: انظر [Rust](/guide/rust/) و [Conan](/guide/conan/).',
    'A library rebuilt from source with other flags, and the libraries and extensions left out, read in the project being built alone: see [Rebuilding from source](/guide/libraries/#rebuild).':
        'مكتبة يُعاد بناؤها من المصدر بأعلام أخرى، والمكتبات والملحقات المستبعدة، تُقرأ في المشروع الجاري بناؤه وحده: انظر [إعادة البناء من المصدر](/guide/libraries/#rebuild).',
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
    'Set it only when your layout differs.': 'لا يُعيَّن إلا إذا اختلفت بنية مشروعك.',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'لا يرى Docker شيئًا فوق مجلد المشروع. وفي المستودع الأحادي، يُوجَّه `base` إلى جذر المستودع:',
    'C and C++ headers': 'ملفات رأس C و C++',
    "Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries' headers lists nothing more. Its settings are its call's:":
        'تُتاح ملفات الرأس الخاصة بك لـ JavaScript عبر `cpp` من `@crossbind/extension-cpp`، الذي يثبّته `crossbind add @crossbind/extension-cpp` ويدرجه. والمكتبة التي تضم ملفات رأس تجلبه معها، فلا يدرج المشروع الذي يستورد ملفات رأس مكتباته وحدها شيئًا آخر. وإعداداته هي خيارات استدعائه:',
    'The folders of your headers and of your SWIG modules (`.i`), relative to this file.':
        'مجلدات ملفات الرأس ووحدات SWIG (`.i`) الخاصة بك، نسبةً إلى هذا الملف.',
    'The endings of headers and of SWIG modules.': 'امتدادات ملفات الرأس ووحدات SWIG.',
    "Your libraries' headers a package binds whole into its Node.js addons, by path or by package name.":
        'ملفات رأس مكتباتك التي تتيحها حزمة كاملةً في إضافات Node.js الخاصة بها، بالمسار أو باسم الحزمة.',
    "What SWIG needs to read a library's headers, which the library gives cpp in its own `crossbind.extension.js` and which reach its headers alone: see [Publishing](/guide/publishing/#family).":
        'ما يحتاجه SWIG لقراءة ملفات رأس مكتبة، وتعطيه المكتبة لـ cpp في `crossbind.extension.js` الخاص بها، ولا يسري إلا على ملفات رأسها: انظر [نشر الحزم](/guide/publishing/#family).',
    Target: 'الهدف',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threading/).":
        "يضيّق `target` نطاق ما يُبنى. ولا تعيّن معظم المشروعات إلا `runtime`: `'st'` (الافتراضي) أو `'mt'`. ويطلب `mt` من المضيف أكثر؛ والتفاصيل في [سلاسل التنفيذ والعاملون](/guide/threading/).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'إعدادات لبعض الأهداف فقط. ويُطبَّق الإدخال حين يطابق كل حقل يعيّنه (`platform` و `arch` و `runtime` و `buildType` و `runtimeEnv`) الهدف.',
    'Its most common use, shipping data files, has its own page: [Data files](/guide/assets/).':
        'ولاستخدامه الأكثر شيوعًا، أي تضمين ملفات البيانات، صفحة خاصة: [ملفات البيانات](/guide/assets/).',
    App: 'التطبيق',
    "`app()` in `extensions` describes an app (`target: { runtimeEnv: 'app' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [Apps](/guide/apps/#config) lists every option. `extensions` lists the app's other extensions as well, each called with its options, as `updater({ url, publicKey })`.":
        "يصف `app()` في `extensions` تطبيقًا (`target: { runtimeEnv: 'app' }`) بخياراته: اسمه ومعرّفه وأيقونته ونافذته، والروابط التي تفتحه، والأسباب التي يقدّمها للأجهزة. ويسرد [التطبيقات](/guide/apps/#config) كل خيار. ويسرد `extensions` أيضًا ملحقات التطبيق الأخرى، كل منها مستدعًى بخياراته، مثل `updater({ url, publicKey })`.",
    Export: 'التصدير',
    '`export` matters only when you publish a package: it describes what its users receive.':
        'لا يهم `export` إلا عند نشر حزمة: فهو يصف ما يتلقاه مستخدموها.',
    "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing/#rust)).":
        "`'cmake'` لـ C و C++. وتدرج حزمة crate بلغة Rust بدلًا من ذلك `rust({ crate: '.' })` في `extensions` الخاصة بها ([نشر الحزم](/guide/publishing/#rust)).",
    'The `.a` basenames the build makes, one per entry.':
        'الأسماء الأساسية لملفات `.a` التي يصنعها البناء، واحد لكل إدخال.',
    'The include and library folder names inside `dist`.': 'أسماء مجلدي التضمين (include) والمكتبات داخل `dist`.',
    'Links every archive whole instead of dropping unused code. Use it only when members register themselves from static initializers.':
        'يربط كل أرشيف كاملًا بدلًا من حذف الكود غير المستخدم. ولا يُستخدم إلا حين تسجّل الأعضاء نفسها من مُهيِّئات ثابتة (static initializers).',
    'TypeScript output': 'ناتج TypeScript',
    "`'promise'` wraps every generated return type in `Promise<...>`, for worker runtimes.":
        "يغلّف `'promise'` كل نوع إرجاع مولَّد في `Promise<...>`، لبيئات التشغيل داخل العامل (worker).",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'لمؤلفي الحزم: يكتب ملف `.d.ts` واحدًا يغطي ملفات الرأس العامة ويُعدّ `package.json`، فتحصل عمليات استيراد `<pkg>/<any>.h` على الأنواع.',
    'The rest': 'البقية',
    "Which file extensions count as C and C++ sources; those of headers and SWIG modules are cpp's ([above](#cpp)).":
        'امتدادات الملفات التي تُعد مصادر C و C++؛ أما امتدادات ملفات الرأس ووحدات SWIG فيحددها cpp ([أعلاه](#cpp)).',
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
