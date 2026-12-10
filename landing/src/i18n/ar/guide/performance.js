// The guide's "Performance and size" page (src/guide/pages/performance.js) in Arabic, keyed by its English.
export default {
    'Performance and size': 'الأداء والحجم',
    'What ships in a crossbind binary, the build defaults, the flags safe to change, and how to measure speed.':
        'ما يُضمَّن في ملف crossbind الثنائي، والقيم الافتراضية للبناء، والعلامات الآمن تغييرها، وكيف تُقاس السرعة.',
    'Every build links only what your imports reach and compiles with production flags. Most apps need none of the settings below, and native code is faster only where a measurement says so.':
        'لا يربط كل بناء إلا ما تصل إليه عمليات الاستيراد لديك، ويُحوَّل برمجيًا بعلامات بيئة الإنتاج. ولا تحتاج معظم التطبيقات إلى أي من الإعدادات أدناه، ولا يكون الكود الأصلي أسرع إلا حيث يثبت القياس ذلك.',
    'What ends up in the binary': 'ما ينتهي في الملف الثنائي',
    'Libraries link statically, so only the parts your bindings reach ship. Release builds compile with `-O3`; dev servers serve debug builds, so measure size and speed on a production build.':
        'تُربط المكتبات ربطًا ثابتًا، لذا لا يُضمَّن إلا ما تصل إليه طبقات الربط لديك. وتُحوَّل عمليات بناء الإصدار برمجيًا باستخدام `-O3`؛ أما خوادم التطوير فتقدّم عمليات بناء debug، لذا يُقاس الحجم والسرعة على بناء الإنتاج.',
    "The bindings decide what is reachable. From a dependency's header only what you import binds ([C++](/guide/cpp/#imports)), and library code that nothing you import reaches stays out:":
        'تحدد طبقات الربط ما يمكن الوصول إليه. فمن ملف رأس التبعية لا يُتاح إلا ما يُستورد ([C++\u200e](/guide/cpp/#imports))، ويبقى خارجًا كود المكتبة الذي لا يصل إليه أي شيء مستورد:',
    "`import * as`, `import()`, `require` and a bare `import 'x.h'` bind the whole header. On this site's library demos (2.0.0-beta.63), binding only the imported functions shrank the wasm by 47% for GEOS, 40% for OpenSSL, 11% for zlib and 4% for GDAL.":
        "تتيح `import * as` و `import()` و `require` و `import 'x.h'` المجرد ملف الرأس كاملًا. وفي العروض التوضيحية للمكتبات على هذا الموقع (\u200e2.0.0-beta.63)، قلّصت إتاحة الدوال المستوردة وحدها حجم ملف wasm بنسبة 47% لمكتبة GEOS، وبنسبة 40% لمكتبة OpenSSL، وبنسبة 11% لمكتبة zlib، وبنسبة 4% لمكتبة GDAL.",
    'Android ships libraries whole': 'يضمّن Android المكتبات كاملة',
    'crossbind builds Android libraries as shared libraries (`.so`), which keep everything they export: on Android, importing fewer functions trims the bindings, not the libraries.':
        'يبني crossbind مكتبات Android كمكتبات مشتركة (`.so`)، تحتفظ بكل ما تصدّره: فعلى Android، يقلّص استيراد دوال أقل طبقات الربط، لا المكتبات.',
    'Two more things add to what ships: the [data files](/guide/data-files/) you declare, and `export.wholeArchive: true`, which links every archive whole (for libraries whose members register themselves from static initializers).':
        'ويضيف أمران آخران إلى ما يُضمَّن: [ملفات البيانات](/guide/data-files/) المعلنة، و `export.wholeArchive: true`، الذي يربط كل أرشيف كاملًا (للمكتبات التي تسجّل أعضاؤها أنفسها من مُهيِّئات ثابتة).',
    'An [app](/guide/apps/) ships no browser engine. The sample app is 6.7 MB on an arm64 Mac, 1.8 MB zipped, 6 MB of it Hermes, the JavaScript engine the bindings run in; it shows its first native result 0.34 s after launch on an M-series Mac. Its Windows executable is 4.6 MB on x64, its iOS app 4.7 MB, and its Android release APK 14.8 MB with both ABIs, of which Google Play delivers one. Leaving out every default extension a plain app has saved 0.22 MB of 12.82 MB on macOS and 0.23 MB of 5.20 MB on Linux.':
        'لا يحمل [التطبيق](/guide/apps/) أي محرك متصفح. فحجم التطبيق النموذجي 6.7\u00a0MB على جهاز Mac بمعمارية arm64، و 1.8\u00a0MB مضغوطًا، منها 6\u00a0MB لمحرك Hermes، وهو محرك JavaScript الذي تعمل فيه طبقات الربط؛ ويعرض أول نتيجة أصلية بعد 0.34\u00a0s من التشغيل على جهاز Mac بمعالج من سلسلة M. وحجم ملفه التنفيذي على Windows هو 4.6\u00a0MB على x64، وتطبيقه على iOS هو 4.7\u00a0MB، وملف APK لإصدار Android هو 14.8\u00a0MB مع واجهتي ABI، يسلّم Google Play واحدة منهما. وقد وفّر استبعاد كل الملحقات الافتراضية في تطبيق بسيط 0.22\u00a0MB من 12.82\u00a0MB على macOS، و 0.23\u00a0MB من 5.20\u00a0MB على Linux.',
    'Speed: measure, do not assume': 'السرعة: القياس لا الافتراض',
    'Native code is not automatically faster than JavaScript. Every call converts its arguments and results, and for a small function that can cost more than the work. What a call costs depends on what crosses. Measured in Node.js on an M-series Mac:':
        'الكود الأصلي ليس أسرع من JavaScript تلقائيًا. فكل استدعاء يحوّل وسائطه ونتائجه، وفي دالة صغيرة قد يكلّف ذلك أكثر من العمل نفسه. وتعتمد تكلفة الاستدعاء على ما يعبر. القياسات في Node.js على جهاز Mac بمعالج من سلسلة M:',
    Call: 'الاستدعاء',
    wasm: 'wasm',
    'Node-API addon': 'إضافة Node-API',
    'returns a short `std::string`': 'يعيد `std::string` قصيرة',
    'about 160 ns': 'نحو 160\u00a0ns',
    'about 70 ns': 'نحو 70\u00a0ns',
    'takes a short `std::string`': 'يأخذ `std::string` قصيرة',
    'about 155 ns': 'نحو 155\u00a0ns',
    'about 85 ns': 'نحو 85\u00a0ns',
    'takes a `const char*`': 'يأخذ `const char*`',
    'about 0.33 µs': 'نحو 0.33\u00a0µs',
    'about 1.2 µs': 'نحو 1.2\u00a0µs',
    'calls back into JavaScript': 'يستدعي دالة رد نداء في JavaScript',
    'about 0.5 µs': 'نحو 0.5\u00a0µs',
    'about 2.1 µs': 'نحو 2.1\u00a0µs',
    'Compute-bound runs went either way. Before moving work to native code:':
        'وجاءت نتائج المهام كثيفة الحساب في الاتجاهين. وقبل نقل العمل إلى الكود الأصلي:',
    '**Benchmark the real workload** against the JavaScript you would otherwise ship, with representative inputs, on a production build.':
        '**يُقاس أداء حمل العمل الحقيقي** مقابل كود JavaScript الذي كان سيُستخدم بدلًا منه، بمدخلات تمثيلية، على بناء الإنتاج.',
    '**Keep loops on the native side.** One call that runs a whole pipeline crosses the boundary once; a call per element crosses it every time.':
        '**تُبقى الحلقات في الجانب الأصلي.** فالاستدعاء الواحد الذي يشغّل سلسلة معالجة كاملة يعبر الحد مرة واحدة؛ أما استدعاء لكل عنصر فيعبره في كل مرة.',
    "**Count the worker hop.** In a browser `useWorker` is on by default, so every call is also a message to the module's worker and back ([Runtime API](/reference/js/init-native/#worker)).":
        '**تُحتسب قفزة العامل.** في المتصفح يكون `useWorker` مفعّلًا افتراضيًا، لذا يكون كل استدعاء أيضًا رسالة إلى عامل الوحدة وعودة منه ([Runtime API](/reference/js/init-native/#worker)).',
    "**Profile with the browser's tools:** the Performance tab for time spent in JavaScript and wasm, the Memory tab for the heap, and Lighthouse for the download, which counts toward the page's load metrics.":
        '**يُحلَّل الأداء بأدوات المتصفح:** علامة التبويب «Performance» للوقت المستغرق في JavaScript و wasm، وعلامة التبويب «Memory» للكومة، و Lighthouse للتنزيل، الذي يُحتسب ضمن مقاييس تحميل الصفحة.',
    "To see where the time goes, the browser's Performance tab splits a run between JavaScript and wasm, and its Memory tab shows how the heap allocates. Lighthouse counts the wasm's download in the page's first paints.":
        'لمعرفة أين يذهب الوقت، تقسم علامة التبويب «Performance» في المتصفح التشغيل بين JavaScript و wasm، وتعرض علامة التبويب «Memory» كيف تُخصَّص الكومة. ويحتسب Lighthouse تنزيل ملف wasm ضمن أول عمليات الرسم للصفحة.',
    'The defaults': 'القيم الافتراضية',
    'Every wasm build gets these. If the app works, leave them.':
        'يحصل كل بناء wasm على هذه القيم. وإذا كان التطبيق يعمل، تُترك كما هي.',
    'An `-O` flag of your own comes later and replaces it.': 'علامة `-O` الخاصة بك تأتي بعدها وتحل محلها.',
    '`-O3` in release builds, none in debug': '`-O3` في عمليات بناء release، ولا شيء في debug',
    'On in every wasm build.': 'مفعّل في كل بناء wasm.',
    'A C++ throw reaches JavaScript as an `Error`.': 'يصل الرمي (throw) في C++\u200e إلى JavaScript كخطأ `Error`.',
    "Starts at Emscripten's initial size and grows on demand.": 'يبدأ بالحجم الأولي في Emscripten وينمو عند الحاجة.',
    'A fixed size with no guard page.': 'حجم ثابت دون صفحة حماية (guard page).',
    '64 KB, or 1 MB when the link includes Rust': '64\u00a0KB، أو 1\u00a0MB حين يتضمن الربط Rust',
    'At most two pthread workers; asking for more aborts.': 'عاملا pthread على الأكثر؛ وطلب المزيد يُجهض التشغيل.',
    '`-pthread`, a pool of `Math.min(navigator.hardwareConcurrency || 1, 2)` workers, `PTHREAD_POOL_SIZE_STRICT=2`':
        '`-pthread`، ومجمع من العاملين عدده `Math.min(navigator.hardwareConcurrency || 1, 2)`، و `PTHREAD_POOL_SIZE_STRICT=2`',
    'Raise it on `Cannot enlarge function table`.': 'يُرفع عند ظهور `Cannot enlarge function table`.',
    '`m.FS`, OPFS and data files rely on them.': 'يعتمد عليها `m.FS` و OPFS وملفات البيانات.',
    '`FORCE_FILESYSTEM=1` in every build, `WASMFS` in browser and Node.js builds':
        '`FORCE_FILESYSTEM=1` في كل بناء، و `WASMFS` في عمليات بناء المتصفح و Node.js',
    'The module runs under a strict Content Security Policy.':
        'تعمل الوحدة في ظل سياسة أمان محتوى (Content Security Policy) صارمة.',
    'Strings crossing the boundary need it in Firefox and WebKit.':
        'تحتاج إليه السلاسل النصية التي تعبر الحد في Firefox و WebKit.',
    'Safe overrides': 'تجاوزات آمنة',
    'Emscripten flags go in `binary.emccFlags` of a `targetSpecs` entry. Filter the entry by `platform`, `arch`, `runtime`, `buildType` or `runtimeEnv` so a flag reaches only the builds that need it.':
        'توضع علامات Emscripten في `binary.emccFlags` ضمن إدخال `targetSpecs`. ويُصفّى الإدخال حسب `platform` أو `arch` أو `runtime` أو `buildType` أو `runtimeEnv` لكي لا تصل العلامة إلا إلى عمليات البناء التي تحتاج إليها.',
    'Flags worth changing, and when:': 'علامات يجدر تغييرها، ومتى:',
    'Startup allocates a lot, such as a model or a large dataset, and you see pauses while the heap grows.':
        'يخصص بدء التشغيل الكثير من الذاكرة، كنموذج أو مجموعة بيانات كبيرة، وتظهر توقفات أثناء نمو الكومة.',
    'The C++ uses large local arrays or deep recursion. An overflow is silent in a release build: later, unrelated calls fail with `unreachable` or `memory access out of bounds`. Add `-sSTACK_OVERFLOW_CHECK=2` to find the function.':
        'يستخدم كود C++\u200e مصفوفات محلية كبيرة أو تعاودًا عميقًا. والفيضان صامت في بناء release: فلاحقًا تفشل استدعاءات أخرى لا صلة لها، بالخطأ `unreachable` أو `memory access out of bounds`. ويُضاف `-sSTACK_OVERFLOW_CHECK=2` للعثور على الدالة.',
    'An `mt` build measurably scales past two threads. Strict mode 1 warns and grows the pool instead of aborting.':
        'يتوسع بناء `mt` بشكل قابل للقياس فوق سلسلتي تنفيذ. والوضع الصارم 1 ينبّه ويوسّع المجمع بدلًا من إجهاض التشغيل.',
    'A run fails with `Cannot enlarge function table`.': 'يفشل التشغيل بالخطأ `Cannot enlarge function table`.',
    "A wasm32 heap cannot pass 4 GB. For more, build `wasm64`: `crossbind build -a wasm64` (a plain build skips it), or `target: { arch: 'wasm64' }` with a bundler plugin. Every flag crossbind sets is in [Override points](/reference/config/overrides/#defaults-reference).":
        "لا يمكن لكومة wasm32 أن تتجاوز 4\u00a0GB. وللمزيد، يُبنى `wasm64`: باستخدام `crossbind build -a wasm64` (يتخطاه البناء العادي)، أو `target: { arch: 'wasm64' }` مع مكوّن إضافي لأداة التجميع. وكل علامة يعيّنها crossbind موجودة في [نقاط التجاوز](/reference/config/overrides/#defaults-reference).",
    'What to leave alone': 'ما يُترك كما هو',
    '`-Os` or `-Oz` for a smaller file: an `-O` flag in `emccFlags` comes after the default `-O3` and replaces it, trading speed for size. Measure both on your own binary before keeping it: on the GDAL demo `-Oz` took 1.5% off the wasm and 0.1% off what brotli sends, since the libraries come compiled and the flag reaches only the link.':
        '`-Os` أو `-Oz` لملف أصغر: علامة `-O` في `emccFlags` تأتي بعد `-O3` الافتراضية وتحل محلها، فتقايض السرعة بالحجم. ويُقاس الاثنان على ملفك الثنائي قبل الإبقاء على أحدهما: ففي العرض التوضيحي لمكتبة GDAL، خفّض `-Oz` حجم ملف wasm بنسبة 1.5% وما يرسله brotli بنسبة 0.1%، لأن المكتبات تأتي محوّلة برمجيًا مسبقًا ولا تصل العلامة إلا إلى خطوة الربط.',
    'Turning off `ALLOW_MEMORY_GROWTH` for predictable allocation: the first allocation past the initial heap then fails with out of memory instead of growing.':
        'تعطيل `ALLOW_MEMORY_GROWTH` من أجل تخصيص يمكن التنبؤ به: فعندها يفشل أول تخصيص يتجاوز الكومة الأولية بنفاد الذاكرة بدلًا من النمو.',
    'A pool of 32 pthreads for parallelism: each pthread is a Web Worker with its own startup, runtime and stack (only the heap is shared), so raise the pool only as far as a measurement shows the work scales.':
        'مجمع من 32 سلسلة pthread من أجل التوازي: فكل سلسلة pthread هي Web Worker له بدء تشغيله ووقت تشغيله ومكدّسه (ولا تُشارك إلا الكومة)، لذا لا يُرفع حجم المجمع إلا بالقدر الذي يُظهر القياس أن العمل يتوسع معه.',
    'Flags that fight the defaults: the loader, `m.FS`, OPFS and data files depend on `MODULARIZE`, `WASMFS` and `FORCE_FILESYSTEM`; strict-CSP pages on `DYNAMIC_EXECUTION=0`; and C++ errors in JavaScript on `-fwasm-exceptions` (the standard library throws even when your own code does not).':
        'العلامات التي تعارض القيم الافتراضية: فأداة التحميل و `m.FS` و OPFS وملفات البيانات تعتمد على `MODULARIZE` و `WASMFS` و `FORCE_FILESYSTEM`؛ والصفحات ذات سياسة CSP الصارمة على `DYNAMIC_EXECUTION=0`؛ وأخطاء C++\u200e في JavaScript على `-fwasm-exceptions` (فالمكتبة القياسية ترمي الاستثناءات حتى حين لا يفعل كودك ذلك).',
    Apps: 'التطبيقات',
};
