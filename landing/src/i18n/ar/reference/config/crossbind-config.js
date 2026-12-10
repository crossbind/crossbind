// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Arabic, keyed by its English.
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
    'Names the output, `lib<name>.a` and `<name>.xcframework`, and the browser folders `/opfs/<name>/` and `/memfs/<name>/`.':
        'يسمّي الناتج، `lib<name>.a` و `<name>.xcframework`، ومجلدي المتصفح `/opfs/<name>/` و `/memfs/<name>/`.',
    'your package name, else `crossbindsample`': 'اسم حزمتك، وإلا فالقيمة `crossbindsample`',
    "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threads/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/). An extension may also be written in the config itself, as an object of the shape a package's `crossbind.extension.js` gives ([Descriptor and roles](/reference/extension-api/descriptor/)).":
        'المكتبات ومصادر الحزم واللغات وملحقات التطبيق، وكل منها هو `crossbind.extension.js` الخاص بحزمته مستدعًى بخياراته، والتي يثبّتها `crossbind add` ويدرجها. وتأتي معها مكتبات المكتبة نفسها، والمكتبة متعددة سلاسل التنفيذ تجعل بناءك `mt` ([سلاسل التنفيذ والعاملون](/guide/threads/#mt)). ويتيح `cpp({ … })` ملفات رأس C و C++\u200e الخاصة بك ([أدناه](#cpp))، ويحمل `cargo({ … })` حزم crate التي يستوردها `cargo:`، ويحمل `conan({ … })` الحزم التي يستوردها `conan:`؛ والتفاصيل في [Rust](/guide/rust/) و [Conan](/guide/conan/). ويمكن أيضًا كتابة ملحق في الإعدادات نفسها، ككائن بالشكل الذي يعطيه `crossbind.extension.js` في الحزمة ([الواصف والأدوار](/reference/extension-api/descriptor/)).',
    "The libraries and extensions the project leaves out, by name: a library its graph would link, an extension the graph brings, or one of crossbind's own an app has, as `menu`, with what the page calls of it, its commands, stores and installers. An app option one of them reads stops the build. Read in the project being built alone.":
        'المكتبات والملحقات التي يستبعدها المشروع، بأسمائها: مكتبة كان رسمه البياني سيربطها، أو ملحق يجلبه الرسم البياني، أو أحد ملحقات crossbind الخاصة التي يملكها التطبيق، مثل `menu`، مع ما تستدعيه الصفحة منه، وأوامره ومتاجره ومثبِّتاته. وخيار التطبيق الذي يقرؤه أحدها يوقف البناء. ولا يُقرأ إلا في المشروع الجاري بناؤه.',
    none: 'لا شيء',
    "The libraries the project builds from source otherwise than their recipes say, by name, with the recipe's keys, as `zlib: { rebuild: true }` or `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }`: see [Rebuilding from source](/guide/prebuilt-libraries/#rebuild) and [Customizing a build](/guide/customizing-a-build/). A library's feature its author left out goes here too, as `gdal: { features: { gpsbabel: { getBuildParams } } }`, which the project turns on in gdal's call. Read in the project being built alone: in a library's own build, one that changes a dependency is reported, and stops the build npm runs before publishing.":
        "المكتبات التي يبنيها المشروع من المصدر على نحو يخالف ما تقوله وصفاتها، بأسمائها، مع مفاتيح الوصفة، مثل `zlib: { rebuild: true }` أو `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }`؛ والتفاصيل في [إعادة البناء من المصدر](/guide/prebuilt-libraries/#rebuild) و [تخصيص البناء](/guide/customizing-a-build/). وتوضع هنا أيضًا ميزة المكتبة التي استبعدها مؤلفها، مثل `gdal: { features: { gpsbabel: { getBuildParams } } }`، التي يفعّلها المشروع في استدعاء gdal. ولا يُقرأ إلا في المشروع الجاري بناؤه: ففي البناء الخاص بالمكتبة نفسها، يُبلَّغ عن أي تجاوز يغيّر تبعية، ويوقف البناء الذي يشغّله npm قبل النشر.",
    "`crossbind add <package>` installs an extension and lists it in `extensions`; for a library it also installs the platform packages of the project's targets. The extensions an extension brings come with it, in one graph from this list, whose rules are in [The graph](/reference/extension-api/libraries/#the-graph).":
        'يثبّت `crossbind add <package>` ملحقًا ويدرجه في `extensions`؛ ويثبّت أيضًا للمكتبة حزم المنصات لأهداف المشروع. وتأتي معه الملحقات التي يجلبها، في رسم بياني واحد من هذه القائمة، تَرِد قواعده في [الرسم البياني](/reference/extension-api/libraries/#the-graph).',
    "A library's features are its optional parts: a list turns them on, as `gdal({ features: ['jpeg2000'] })`, and `{ curl: false }` turns one off. A prebuilt that lacks what the graph asks for builds from source once, with what every declarer asked for.":
        "ميزات المكتبة هي أجزاؤها الاختيارية: تفعّلها قائمة، مثل `gdal({ features: ['jpeg2000'] })`، ويعطّل `{ curl: false }` إحداها. والمكتبة المبنية مسبقًا التي ينقصها ما يطلبه الرسم البياني تُبنى من المصدر مرة واحدة، بكل ما طلبه كل من أعلنها.",
    "A package source takes its packages as its call's parameters: `conan` a version, a Conan range such as `'[>=1.3 <2]'` or `{ version, options }`, and `cargo` a version or `{ version, features, defaultFeatures }`, bringing `rust` with it. A library or an extension declares its own packages the same way, each source merges what it is handed, and the project decides where two disagree. An undeclared `conan:` or `cargo:` import stops the build. Their options: [conan()](/reference/extension-options/conan/) and [rust() and cargo()](/reference/extension-options/rust/).":
        "يأخذ مصدر الحزم حزمه كمُعامِلات لاستدعائه: يأخذ `conan` إصدارًا، أو نطاق Conan مثل `'[>=1.3 <2]'`، أو `{ version, options }`، ويأخذ `cargo` إصدارًا أو `{ version, features, defaultFeatures }`، ويجلب معه `rust`. وتعلن المكتبة أو الملحق حزمها الخاصة بالطريقة نفسها، ويدمج كل مصدر ما يُسلَّم إليه، ويقرر المشروع حيث يختلف اثنان. والاستيراد غير المعلن من `conan:` أو `cargo:` يوقف البناء. وخياراتهما في [conan()\u200e](/reference/extension-options/conan/)\u200e و [rust()\u200e و cargo()\u200e](/reference/extension-options/rust/)\u200e.",
    Paths: 'المسارات',
    'Always `import.meta.url`.': 'دائمًا `import.meta.url`.',
    'The project root.': 'جذر المشروع.',
    'the folder of `config`, else the current folder': 'مجلد `config`، وإلا فالمجلد الحالي',
    'A root above the project, for a monorepo (see below).':
        'جذر فوق المشروع، للمستودع الأحادي (monorepo)، كما يرد أدناه.',
    'The C++ source roots, **an array**. Their order sets include precedence. `cpp()` finds headers and SWIG modules here unless its `paths` say otherwise.':
        'جذور مصادر C++\u200e، **في مصفوفة**. ويحدد ترتيبها أولوية التضمين (include). ويجد `cpp()` ملفات الرأس ووحدات SWIG هنا ما لم يحدد `paths` الخاص به غير ذلك.',
    'The build cache.': 'ذاكرة التخزين المؤقت للبناء.',
    'The staging folder.': 'مجلد التجهيز.',
    'Where the built files go.': 'مكان الملفات المبنية.',
    'the same as `build`': 'مثل `build`',
    'The path of `CMakeLists.txt`. Set it only when your layout differs.':
        'مسار `CMakeLists.txt`. ولا يُعيَّن إلا إذا اختلفت بنية مشروعك.',
    'They resolve in this order:': 'تُحَل بهذا الترتيب:',
    'With `paths.config`, `paths.project` defaults to its folder.':
        'مع `paths.config`، تكون القيمة الافتراضية للمسار `paths.project` مجلدَه.',
    'A `paths.project` given resolves to an absolute path.': 'يُحَل `paths.project` المعطى إلى مسار مطلق.',
    'With neither, the project is the current folder.': 'ودون أيٍّ منهما، يكون المشروع هو المجلد الحالي.',
    'Every other path, `base`, `cache`, `build`, `output`, `native` and `cmake`, then resolves against `paths.project`.':
        'ثم يُحَل كل مسار آخر، `base` و `cache` و `build` و `output` و `native` و `cmake`، نسبةً إلى `paths.project`.',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'لا يرى Docker شيئًا فوق مجلد المشروع. وفي المستودع الأحادي، يُوجَّه `base` إلى جذر المستودع:',
    'C and C++ headers': 'ملفات رأس C و C++\u200e',
    "Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries' headers lists nothing more. Its settings are its call's:":
        'تُتاح ملفات الرأس الخاصة بك لكود JavaScript عبر `cpp` من `@crossbind/extension-cpp`، الذي يثبّته `crossbind add @crossbind/extension-cpp` ويدرجه. والمكتبة التي تضم ملفات رأس تجلبه معها، فلا يدرج المشروع الذي يستورد ملفات رأس مكتباته وحدها شيئًا آخر. وإعداداته هي خيارات استدعائه:',
    '[cpp()](/reference/extension-options/cpp/) lists every option, with its default.':
        'تسرد صفحة [cpp()\u200e](/reference/extension-options/cpp/)\u200e كل خيار، مع قيمته الافتراضية.',
    Target: 'الهدف',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threads/).":
        "يضيّق `target` نطاق ما يُبنى. ولا تعيّن معظم المشروعات إلا `runtime`: `'st'` (الافتراضي) أو `'mt'`. ويطلب `mt` من المضيف أكثر؛ والتفاصيل في [سلاسل التنفيذ والعاملون](/guide/threads/).",
    "`'st'`, single-threaded, or `'mt'`, multithreaded wasm, which needs `SharedArrayBuffer`, and so COOP/COEP headers, in a browser's production ([Threads and workers](/guide/threads/)). A library of `extensions` that is `'mt'` makes it `'mt'`.":
        "`'st'`، أحادي سلسلة التنفيذ، أو `'mt'`، أي wasm متعدد سلاسل التنفيذ، الذي يحتاج إلى `SharedArrayBuffer`، ومن ثم إلى ترويسات COOP/COEP، في بيئة الإنتاج في المتصفح ([سلاسل التنفيذ والعاملون](/guide/threads/)). والمكتبة في `extensions` التي تكون `'mt'` تجعله `'mt'`.",
    "The binary a build makes: `'browser'`, `'edge'`, `'node'`, `'native'`, `'wasi'`, `'http'` or `'app'`. Usually unset: the bundler plugins pick their own, and on the command line `-e` picks one or more and wins over this. With neither, `crossbind build` makes only the static archives in `<paths.output>/prebuilt/<target>/`. `'node'` is a wasm module under `-p wasm` and a Node-API addon under `-p darwin`, `linux`, `linuxmusl` or `win32`, and `'native'` an executable on those four. Under `-p wasi`, `'wasi'` is a command and `'http'` a wasi:http service component ([Executables and WASI](/guide/executables/)). `'app'` is an app's host under `-p darwin` or `linux`, an Xcode project under `-p ios` and a Gradle project under `-p android`; set here, it also makes the Vite plugin's build the app's ([Apps](/guide/apps/)).":
        "الملف الثنائي الذي يصنعه البناء: `'browser'` أو `'edge'` أو `'node'` أو `'native'` أو `'wasi'` أو `'http'` أو `'app'`. ويُترك عادةً دون تعيين: إذ تختار المكوّنات الإضافية لأدوات التجميع قيمتها الخاصة، ويختار `-e` في سطر الأوامر قيمة واحدة أو أكثر ويتقدّم على هذا الإعداد. ودون أيٍّ منهما، لا يصنع `crossbind build` إلا الأرشيفات الثابتة في `<paths.output>/prebuilt/<target>/`. وتكون `'node'` وحدة wasm مع `-p wasm`، وإضافة Node-API مع `-p darwin` أو `linux` أو `linuxmusl` أو `win32`، وتكون `'native'` ملفًا تنفيذيًا على هذه الأربع. ومع `-p wasi`، تكون `'wasi'` أمرًا، و `'http'` مكوّن خدمة wasi:http ([الملفات التنفيذية و WASI](/guide/executables/)). وتكون `'app'` مضيف تطبيق مع `-p darwin` أو `linux`، ومشروع Xcode مع `-p ios`، ومشروع Gradle مع `-p android`؛ وإذا عُيّنت هنا، فإنها تجعل أيضًا بناء المكوّن الإضافي في Vite بناءً للتطبيق ([التطبيقات](/guide/apps/)).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'إعدادات لبعض الأهداف فقط. ويُطبَّق الإدخال حين يطابق كل حقل يعيّنه (`platform` و `arch` و `runtime` و `buildType` و `runtimeEnv`) الهدف.',
    'An entry applies where each of these it sets matches:': 'ينطبق العنصر حيث يتطابق كل ما يعيّنه من هذه:',
    "`'wasm'`, `'wasi'`, `'android'`, `'ios'`, `'darwin'`, `'linux'`, `'linuxmusl'` or `'win32'`":
        "`'wasm'` أو `'wasi'` أو `'android'` أو `'ios'` أو `'darwin'` أو `'linux'` أو `'linuxmusl'` أو `'win32'`",
    "`'wasm32'`, `'wasm64'`, `'arm64-v8a'`, `'x86_64'`, `'iphoneos'`, `'iphonesimulator'`, `'arm64'` or `'x64'`":
        "`'wasm32'` أو `'wasm64'` أو `'arm64-v8a'` أو `'x86_64'` أو `'iphoneos'` أو `'iphonesimulator'` أو `'arm64'` أو `'x64'`",
    "`'st'` or `'mt'`": "`'st'` أو `'mt'`",
    "`'release'` or `'debug'`": "`'release'` أو `'debug'`",
    "`'browser'`, `'node'` or `'edge'`": "`'browser'` أو `'node'` أو `'edge'`",
    'And its `specs`:': 'و `specs` الخاص به:',
    'Compiler flags for the sources crossbind compiles itself ([Override points](/reference/config/overrides/)).':
        'علامات المحوّل البرمجي للمصادر التي يحوّلها crossbind برمجيًا بنفسه ([نقاط التجاوز](/reference/config/overrides/)).',
    '`-s` and `-O` flags for emcc, on wasm alone. They follow the default `-O3`, so `-Oz` or `-Os` wins.':
        'علامات `-s` و `-O` لأداة emcc، على wasm وحدها. وتأتي بعد `-O3` الافتراضية، لذا يتقدّم `-Oz` أو `-Os`.',
    "Flags added to the link of a wasi command, on platform `'wasi'` alone ([Executables and WASI](/guide/executables/)).":
        "علامات تُضاف إلى ربط أمر wasi، على المنصة `'wasi'` وحدها ([الملفات التنفيذية و WASI](/guide/executables/)).",
    "The system libraries the native link of an addon, an executable or an app needs, on every platform but `'wasm'` and `'wasi'`. Dependencies' flags add up.":
        "مكتبات النظام التي يحتاج إليها الربط الأصلي لإضافة أو ملف تنفيذي أو تطبيق، على كل منصة عدا `'wasm'` و `'wasi'`. وتتراكم علامات التبعيات.",
    "Environment variables of the running module. A value may be a function of `(state, target)`, and the app's value wins over a dependency's.":
        'متغيرات بيئة الوحدة أثناء تشغيلها. ويمكن أن تكون القيمة دالة في `(state, target)`، وتتقدّم قيمة التطبيق على قيمة التبعية.',
    "Data files bundled into the `.data` preload, as `{ 'src-dir': 'dest-dir' }`.":
        "ملفات بيانات تُضمَّن في التحميل المسبق `.data`، مثل `{ 'src-dir': 'dest-dir' }`.",
    '`.a` names left off the link line.': 'أسماء `.a` المستبعدة من سطر الربط.',
    "On platform `'wasi'`, `env` and `data` are also the runtime contract of a `-bin` command's runner: data folders become `--dir` preopens, and `env` the guest's environment, where `_CROSSBIND_DATA_PATH_` stands for the mounted `/data`.":
        "على المنصة `'wasi'`، يكون `env` و `data` أيضًا عقد التشغيل لمشغّل أمر `-bin`: إذ تصبح مجلدات البيانات مجلدات تُفتح مسبقًا عبر `--dir`، ويصبح `env` بيئة الضيف (guest)، حيث يمثّل `_CROSSBIND_DATA_PATH_` المجلد `/data` المركَّب.",
    'Its most common use, shipping data files, has its own page: [Data files](/guide/data-files/).':
        'ولاستخدامه الأكثر شيوعًا، أي تضمين ملفات البيانات، صفحة خاصة: [ملفات البيانات](/guide/data-files/).',
    App: 'التطبيق',
    "`app()` in `extensions` describes an app (`target: { runtimeEnv: 'app' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [App settings](/reference/app/window/) lists every option. `extensions` lists the app's other extensions as well, each called with its options, as `updater({ url, publicKey })`.":
        "يصف `app()` في `extensions` تطبيقًا (`target: { runtimeEnv: 'app' }`) بخياراته: اسمه ومعرّفه وأيقونته ونافذته، والروابط التي تفتحه، والأسباب التي يقدّمها للأجهزة. وتسرد صفحة [إعدادات التطبيق](/reference/app/window/) كل خيار. ويسرد `extensions` أيضًا ملحقات التطبيق الأخرى، كل منها مستدعًى بخياراته، مثل `updater({ url, publicKey })`.",
    'An option given to `app()` that neither crossbind nor an extension the config lists reads stops the build.':
        'والخيار الذي يُعطى إلى `app()` ولا يقرؤه crossbind ولا أي ملحق تسرده الإعدادات يوقف البناء.',
    Export: 'التصدير',
    '`export` matters only when you publish a package: it describes what its users receive.':
        'لا يهم `export` إلا عند نشر حزمة: فهو يصف ما يتلقاه مستخدموها.',
    "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing-a-library/#rust)).":
        "`'cmake'` لكود C و C++\u200e. وتدرج حزمة crate بلغة Rust بدلًا من ذلك `rust({ crate: '.' })` في `extensions` الخاصة بها ([نشر الحزم](/guide/publishing-a-library/#rust)).",
    'The `.a` basenames the build makes, one per entry.':
        'الأسماء الأساسية لملفات `.a` التي يصنعها البناء، واحد لكل إدخال.',
    'The include and library folder names inside `dist`.': 'أسماء مجلدي التضمين (include) والمكتبات داخل `dist`.',
    "By default only the generated bridge archive links whole, and every other archive is cut down to what the bridge reaches. `true` links every archive whole: on an app, the older layout; in a package's own config, for members that register themselves from static initializers and must never be dropped.":
        'افتراضيًا لا يُربط كاملًا إلا أرشيف الجسر المولَّد، ويُقلَّص كل أرشيف آخر إلى ما يصل إليه الجسر. وتربط القيمة `true` كل أرشيف كاملًا: في التطبيق، وهو التخطيط الأقدم؛ وفي إعدادات الحزمة نفسها، للأعضاء التي تسجّل نفسها من مُهيِّئات ثابتة (static initializers) ويجب ألا تُسقط أبدًا.',
    'A library of its own C++:': 'مكتبة من كود C++\u200e الخاص بها:',
    'TypeScript output': 'ناتج TypeScript',
    "`'sync'` types the bindings as they are. `'promise'` wraps every generated return type in `Promise<...>`, for an app that runs with `initNative({ useWorker: true })`, or another async bridge, where every call resolves later. Constructors stay typed as sync either way: write `await new X(...)`, which does nothing on a sync runtime and is needed under a worker ([TypeScript](/reference/js/typescript/)).":
        "تعطي `'sync'` طبقات الربط أنواعها كما هي. وتغلّف `'promise'` كل نوع إرجاع مولَّد في `Promise<...>`، للتطبيق الذي يعمل مع `initNative({ useWorker: true })`، أو مع جسر غير متزامن آخر، حيث يُحَل كل استدعاء لاحقًا. وتبقى الدوال الإنشائية بأنواع متزامنة في الحالتين: لذا يُكتب `await new X(...)`، الذي لا يفعل شيئًا في بيئة تشغيل متزامنة ويلزم تحت العامل ([TypeScript](/reference/js/typescript/)).",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'لمؤلفي الحزم: يكتب ملف `.d.ts` واحدًا يغطي ملفات الرأس العامة ويُعدّ `package.json`، فتحصل عمليات استيراد `<pkg>/<any>.h` على الأنواع.',
    'The rest': 'البقية',
    "The endings of C and C++ sources; those of headers and SWIG modules are cpp's ([above](#cpp)).":
        'امتدادات مصادر C و C++\u200e؛ أما امتدادات ملفات الرأس ووحدات SWIG فيحددها cpp ([أعلاه](#cpp)).',
    'Do not set it here: build hooks live in [crossbind.build.js](/reference/config/crossbind-build/), which is merged in.':
        'لا يُعيَّن هنا: فخطافات البناء موجودة في [crossbind.build.js](/reference/config/crossbind-build/)، الذي يُدمج مع الإعدادات.',
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        'يتجاوز التحقق مما إذا كان الهدف مفعّلًا، والذي يسأل افتراضيًا عما إذا كان ناتجه موجودًا.',
    "The git tag a published package's source is at, which the relinking steps of an LGPL library link to, as `{repository}/tree/{tag}`. `{name}` and `{version}` are the package's own; a project that tags each release once writes `'v{version}'`. The tag must exist where the repository is public.":
        "وسم git الذي يوجد عنده مصدر الحزمة المنشورة، والذي تشير إليه خطوات إعادة ربط مكتبة LGPL، مثل `{repository}/tree/{tag}`. وقيمتا `{name}` و `{version}` هما قيمتا الحزمة نفسها؛ والمشروع الذي يضع وسمًا لكل إصدار مرة واحدة يكتب `'v{version}'`. ويجب أن يوجد الوسم حيث يكون المستودع عامًا.",
    'The project\'s own WASI command as an npm command: `bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }` makes the `main()` of `src/native`, which `crossbind build -p wasi -e wasi` builds, the npm command `wordfreq-wasi`. It needs `paths: { output: \'dist\' }` and, in `package.json`, `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }` ([Executables and WASI](/guide/executables/)).':
        'أمر WASI الخاص بالمشروع كأمر npm: إذ يجعل `bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }` الدالة `main()` في `src/native`، التي يبنيها `crossbind build -p wasi -e wasi`، أمر npm باسم `wordfreq-wasi`. ويحتاج إلى `paths: { output: \'dist\' }`، وإلى `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }` في `package.json` ([الملفات التنفيذية و WASI](/guide/executables/)).',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see [Override points](/reference/config/overrides/).':
        'إعدادات الجهاز (المشغّل، وفريق Xcode، و wasi-sdk المحلي) موجودة في `~/.crossbind/config.json`، وليس في إعدادات المشروع أبدًا. وحين تستطيع أكثر من طبقة تغيير إعداد ما، يُستخدم أعلاها؛ والتفاصيل في [نقاط التجاوز](/reference/config/overrides/).',
    'Not in this file: runtime options': 'ليست في هذا الملف: خيارات وقت التشغيل',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        'لا يفعل `useWorker: true` في `crossbind.config.js` شيئًا. فخيارات وقت التشغيل تذهب إلى `initNative`:',
    'Every option is in [Runtime API](/reference/js/init-native/#options). The ones that change behavior most: [Threads and workers](/guide/threads/) and [Files](/guide/files/).':
        'كل خيار موجود في [Runtime API](/reference/js/init-native/#options). وأكثرها تغييرًا للسلوك: [سلاسل التنفيذ والعاملون](/guide/threads/) و [الملفات](/guide/files/).',
};
