// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in Arabic, keyed by its English.
export default {
    'Build state and targets': 'حالة البناء والأهداف',
    'The state and target objects a build hook receives, and every built-in target.':
        'كائنا الحالة والهدف اللذان يتلقاهما خطاف البناء، وكل هدف مضمّن.',
    'A `crossbind.build.js` hook receives a `state` object and a `target` object. This page lists every key of both and the built-in targets.':
        'يتلقى الخطاف (hook) في `crossbind.build.js` كائن `state` وكائن `target`. وتسرد هذه الصفحة كل مفاتيحهما والأهداف المضمّنة.',
    'The state object': 'كائن الحالة',
    'state.config (the resolved configuration)': 'state.config (الإعدادات بعد حلّها)',
    'The output of `loadConfig()` in `src/state/loadConfig.js`. Every key:':
        'ناتج `loadConfig()` في `src/state/loadConfig.js`. وهذه كل مفاتيحه:',
    'state.cache': 'state.cache',
    'Persisted to `.crossbind/cache.json` between builds:': 'يُحفظ في `.crossbind/cache.json` بين عمليات البناء:',
    '`isSourceNewer` checks mtime against this cache to decide whether to rebuild a target.':
        'يقارن `isSourceNewer` قيمة mtime بذاكرة التخزين المؤقت هذه ليقرر هل يُعاد بناء هدف ما.',
    'Alongside `cache.json`, the build writes fingerprint files next to its artifacts and treats a mismatch as a cache miss even when the artifact exists:':
        'وإلى جانب `cache.json`، يكتب البناء ملفات بصمة بجوار ملفاته المبنية، ويعامل عدم التطابق كإخفاق في ذاكرة التخزين المؤقت (cache miss) حتى حين يكون الملف المبني موجودًا:',
    "The Bridge lib's bridge-file set (names + contents, and each bridge's `.key`: the hash of what it was made from, its header included), so a lib built from a smaller bridge set, or from a header that has changed since, cannot satisfy later builds.":
        'مجموعة ملفات الجسر في مكتبة Bridge (الأسماء + المحتويات، و `.key` لكل جسر: قيمة تجزئة ما صُنع منه، بما في ذلك ملف الرأس)، لذا لا تستطيع مكتبة بُنيت من مجموعة جسور أصغر، أو من ملف رأس تغيّر منذ ذلك الحين، أن تفي بحاجة عمليات البناء اللاحقة.',
    'The config `emccFlags`, which also feed compile-time state (`CROSSBIND_JSPI`).':
        'قيمة `emccFlags` في الإعدادات، التي تغذي أيضًا الحالة وقت التحويل البرمجي (`CROSSBIND_JSPI`).',
    "The final link's inputs: resolved `emccFlags`, the lib list with each archive's size+mtime, the preloaded data map, the runtime assets bundled into the artifact (`assets/js-runtime` + `assets/cpp-runtime`, content-hashed), and the link layout (which archives are `--whole-archive`d, so flipping `export.wholeArchive` relinks automatically).":
        'مدخلات الربط النهائي: قيمة `emccFlags` بعد حلّها، وقائمة المكتبات مع حجم كل أرشيف و mtime الخاص به، وخريطة البيانات المحمّلة مسبقًا، وملفات بيئة التشغيل المضمّنة في الملف المبني (`assets/js-runtime` + `assets/cpp-runtime`، مع تجزئة محتواها)، وتخطيط الربط (أي الأرشيفات تُربط مع `--whole-archive`، لذا يعيد تبديل `export.wholeArchive` الربط تلقائيًا).',
    'So changing `emccFlags`, adding or removing a `.h` import, rebuilding a dependency package or editing the crossbind runtime relinks by itself, with no `.crossbind` clear. `crossbind build` does not stop at an existing dist file either: the link fingerprint decides, and a wiped dist forces a fresh link. Clear `.crossbind` only when the toolchain itself changes (the Docker image or emsdk).':
        'لذا فإن تغيير `emccFlags`، أو إضافة استيراد `.h` أو إزالته، أو إعادة بناء حزمة تبعية، أو تعديل بيئة تشغيل crossbind، يعيد الربط من تلقاء نفسه، دون مسح `.crossbind`. ولا يتوقف `crossbind build` عند ملف dist موجود أيضًا: فبصمة الربط هي التي تقرر، ومسح dist يفرض ربطًا جديدًا. ولا يُمسح `.crossbind` إلا حين تتغير سلسلة الأدوات نفسها (صورة Docker أو emsdk).',
    'state.system': 'state.system',
    'Loaded from `~/.crossbind/config.json`, merged with defaults from `core/crossbind/src/utils/systemKeys.js`:':
        'يُحمَّل من `~/.crossbind/config.json`، ويُدمج مع القيم الافتراضية من `core/crossbind/src/utils/systemKeys.js`:',
    'The target object': 'كائن الهدف',
    'A single entry from `state.targets[]`. Every key:': 'عنصر واحد من `state.targets[]`. وهذه كل مفاتيحه:',
    'The 32 built-in targets': '32 هدفًا مضمّنًا',
    'From `core/crossbind/src/utils/targets.js` (the single source; state and the wasi bin runner both read it):':
        'من `core/crossbind/src/utils/targets.js` (المصدر الوحيد؛ إذ يقرؤه كلٌّ من الحالة ومشغّل wasi bin):',
    Wasm32: 'Wasm32',
    platform: 'platform',
    arch: 'arch',
    runtime: 'runtime',
    buildType: 'buildType',
    runtimeEnv: 'runtimeEnv',
    wasm: 'wasm',
    wasm32: 'wasm32',
    st: 'st',
    release: 'release',
    browser: 'browser',
    edge: 'edge',
    node: 'node',
    debug: 'debug',
    mt: 'mt',
    "**mt has no `edge` runtimeEnv.** Edge runtimes (Cloudflare Workers, Deno Deploy) don't expose Web Workers / SharedArrayBuffer. See [Edge](/guide/edge/#limits).":
        '**لا يتوفر runtimeEnv بقيمة `edge` في mt.** فبيئات تشغيل الحافة (Cloudflare Workers و Deno Deploy) لا توفر Web Workers / SharedArrayBuffer. والتفاصيل في [الحافة](/guide/edge/#limits).',
    'Wasm64 (memory-64; same axes)': 'Wasm64 (بذاكرة memory-64؛ والمحاور نفسها)',
    "Same shape as wasm32 above, but `arch: 'wasm64'`. Used when you need >4GB linear memory. Browser support is partial (Chrome 119+).":
        "الشكل نفسه كما في wasm32 أعلاه، لكن مع `arch: 'wasm64'`. ويُستخدم عند الحاجة إلى ذاكرة خطية أكبر من 4\u00a0GB. ودعم المتصفحات جزئي (Chrome 119+\u200e).",
    WASI: 'WASI',
    wasi: 'wasi',
    http: 'http',
    '**Single-module builds** (`wasm32-wasip3`): `wasi` makes a command and `http` an HTTP component (a `wasi:http/handler` export) of the same archives; both run under a WASI runtime like wasmtime, not a JS host. See [Executables and WASI](/guide/executables/#wasi).':
        '**أبنية الوحدة الواحدة** (`wasm32-wasip3`): يصنع `wasi` أمرًا، ويصنع `http` مكوّن HTTP (يصدّر `wasi:http/handler`) من الأرشيفات نفسها؛ ويعمل كلاهما تحت بيئة تشغيل WASI مثل wasmtime، لا تحت مضيف JS. والتفاصيل في [الملفات التنفيذية و WASI](/guide/executables/#wasi).',
    Android: 'Android',
    android: 'android',
    'arm64-v8a': 'arm64-v8a',
    x86_64: 'x86_64',
    '**Android is always `mt`.** No single-thread variant. NDK API 33, NDK {ndk}.':
        '**يكون Android دائمًا `mt`.** فلا يوجد متغيّر أحادي سلسلة التنفيذ. NDK API 33، و NDK {ndk}.',
    iOS: 'iOS',
    ios: 'ios',
    iphoneos: 'iphoneos',
    iphonesimulator: 'iphonesimulator',
    "**iOS is always `mt`.** No single-thread variant. iOS deployment target 15.1 (Xcode 27 accepts nothing below 15.0; React Native's floor is 15.1); bitcode embedded.":
        '**يكون iOS دائمًا `mt`.** فلا يوجد متغيّر أحادي سلسلة التنفيذ. والحد الأدنى لإصدار iOS المستهدف (deployment target) هو 15.1 (إذ لا يقبل Xcode 27 أي شيء أقل من 15.0، والحد الأدنى في React Native هو 15.1)؛ مع تضمين bitcode.',
    targetSpecs: 'targetSpecs',
    'The entries of `targetSpecs[]` are on the configuration page: [targetSpecs](/reference/config/crossbind-config/#target-specs).':
        'عناصر `targetSpecs[]` موجودة في صفحة الإعدادات: [targetSpecs](/reference/config/crossbind-config/#target-specs).',
    "When you write a hook, here's what to do": 'ما يُفعل عند كتابة خطاف',
    'You want to': 'المطلوب',
    'Use this': 'ما يُستخدم',
    'Read which target is being built': 'قراءة الهدف الجاري بناؤه',
    'Find where source code is': 'العثور على مكان الكود المصدري',
    '`state.config.paths.build` (extracted upstream sources land here)':
        '`state.config.paths.build` (تصل إليه مصادر المشروع الأصلي المستخرجة)',
    'Find where artifacts go': 'العثور على مكان الملفات المبنية',
    "Find a dep's installed headers/libs": 'العثور على ملفات الرأس والمكتبات المثبّتة لتبعية ما',
    '`state.allDependencyPaths[target.path][libName].header` / `.lib`':
        '`state.allDependencyPaths[target.path][libName].header` / `.lib`',
    'Add a CMake configure flag (`-D…`) to a recipe build': 'إضافة علامة تهيئة CMake (`-D…`) إلى بناء وصفة',
    '`getBuildParams` return value': 'القيمة المعادة من `getBuildParams`',
    'Add a compiler flag to the sources crossbind compiles itself':
        'إضافة علامة للمحوّل البرمجي إلى المصادر التي يحوّلها crossbind برمجيًا بنفسه',
    'Add an emcc flag': 'إضافة علامة emcc',
    'Inject env to the running Wasm': 'حقن متغيرات البيئة في Wasm أثناء تشغيله',
    'Patch upstream source': 'تصحيح مصدر المشروع الأصلي',
    '`crossbind.build.js` `replaceList` or `sourceReplaceList(target, depPaths)` hook':
        'الخطاف `replaceList` أو `sourceReplaceList(target, depPaths)` في `crossbind.build.js`',
    'Bundle data files into the .data preload': 'تضمين ملفات البيانات في التحميل المسبق \u200e.data',
    '`targetSpecs[].specs.data` or platform-variant `data: {}`':
        '`targetSpecs[].specs.data` أو `data: {}` الخاص بمتغيّر المنصة',
    'Run something before cmake': 'تشغيل شيء ما قبل cmake',
};
