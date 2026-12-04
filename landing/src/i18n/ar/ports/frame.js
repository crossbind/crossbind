// The Libraries page (src/ports/pages.js) and the frame every library's page shares, its install tabs
// (src/ports/platforms.js) and target labels (src/ports/catalog.js), in Arabic, keyed by the English.
export default {
    '`wasm32`, single-threaded and multi-threaded': '`wasm32`، أحادي سلسلة التنفيذ ومتعدد سلاسل التنفيذ',
    '`arm64-v8a` devices and the `x86_64` emulator': 'أجهزة `arm64-v8a` والمحاكي `x86_64`',
    '`arm64` devices and simulators': 'أجهزة `arm64` والمحاكيات',
    macOS: 'macOS',
    '`arm64` and `x64`, macOS 11 or later': '`arm64` و `x64`، macOS 11 أو أحدث',
    Linux: 'Linux',
    '`x64` and `arm64`, glibc 2.28 or later': '`x64` و `arm64`، glibc 2.28 أو أحدث',
    'Linux (musl)': 'Linux (musl)\u200e',
    '`x64` and `arm64`, musl 1.2.5 or later': '`x64` و `arm64`، musl 1.2.5 أو أحدث',
    Windows: 'Windows',
    '`x64` and `arm64`, Windows 10 or later': '`x64` و `arm64`، Windows 10 أو أحدث',
    '`wasm32-wasip3`, single-threaded': '`wasm32-wasip3`، أحادي سلسلة التنفيذ',
    'Built for': 'مبنية من أجل',
    'Runs in browsers; Node.js and edge runtimes use the same package. Built for {builds}.':
        'تعمل في المتصفحات؛ وتستخدم Node.js وبيئات تشغيل الحافة الحزمة نفسها. مبنية من أجل {builds}.',
    'crossbind itself comes with your bundler plugin; [Bundler plugins]({href}) has Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js.':
        'يأتي crossbind نفسه مع المكوّن الإضافي لأداة التجميع لديك؛ وتضم صفحة [المكوّنات الإضافية لأدوات التجميع]({href}) كلًا من Vite و Webpack و Rspack و Rsbuild و Rollup و esbuild و Bun و Next.js.',
    'Prebuilt addon': 'إضافة مبنية مسبقًا',
    'The prebuilt package needs no build: npm installs the addon of the machine, and every binding is an export.':
        'لا تحتاج الحزمة المبنية مسبقًا إلى أي بناء: إذ يثبّت npm الإضافة المناسبة للجهاز، وكل ما تتيحه طبقة الربط يصبح تصديرًا (export).',
    'The `-wasm` package runs in Node.js too, as one file for every platform and with no native build. Start Node through crossbind, and it builds whenever the native imports change.':
        'تعمل حزمة `-wasm` في Node.js أيضًا، كملف واحد لكل المنصات ودون بناء أصلي. ويُشغَّل Node عبر crossbind، فيبني كلما تغيّرت عمليات الاستيراد الأصلية.',
    '[Node.js]({href}#wasm) has the build a deployed app starts with.':
        'تشرح صفحة [Node.js]({href}#wasm) البناء الذي يبدأ به التطبيق المنشور.',
    'With C++ of your own': 'مع كود C++\u200e خاص بك',
    'Build the addon': 'بناء الإضافة',
    'Your own headers and the library build into one addon. Install the platform packages you ship; the addon and its loader, `dist/<name>.native.cjs`, land in `dist`.':
        'تُبنى ملفات الرأس الخاصة بك والمكتبة في إضافة واحدة. وتُثبَّت حزم المنصات المستهدفة؛ فتوضع الإضافة وأداة تحميلها، `dist/<name>.native.cjs`، في `dist`.',
    "`-p host` builds this machine's platform. [Node.js]({href}#addon) has the whole flow.":
        'يبني `-p host` منصة هذا الجهاز. وتشرح صفحة [Node.js]({href}#addon) المسار كاملًا.',
    'Cloudflare Workers, and the edge runtimes that follow their model, run the `-wasm` package single-threaded, with no Worker and no OPFS. A Worker has no bundler plugin, so it reaches {name} through a header of your own in `src/native`.':
        'تشغّل Cloudflare Workers، وبيئات تشغيل الحافة التي تتبع نموذجها، حزمة `-wasm` أحادية سلسلة التنفيذ، دون عامل (Worker) ودون OPFS. ولا يوجد مكوّن إضافي لأداة التجميع في Worker، لذا يصل إلى {name} عبر ملف رأس خاص بك في `src/native`.',
    "A free Worker gets 10 ms of CPU a request, and every plan caps a Worker's size: check the library's `.wasm` against yours. [Edge]({href}#cloudflare-workers) has the rest.":
        'يحصل Worker المجاني على 10\u00a0ms من وقت المعالج لكل طلب، وكل خطة تحدّ من حجم Worker: لذا يُقارن ملف `.wasm` الخاص بالمكتبة بحدود خطتك. وتشرح صفحة [الحافة]({href}#cloudflare-workers) الباقي.',
    'WASI 0.3': 'WASI 0.3',
    'Spin, wasmCloud and `wasmtime serve` run an HTTP component, one that exports `wasi:http/handler`: a handler of your own in `src/native`, with {name} from the `-wasi` package linked in.':
        'يشغّل Spin و wasmCloud و `wasmtime serve` مكوّن HTTP، أي مكوّنًا يصدّر `wasi:http/handler`: معالجًا خاصًا بك في `src/native`، مع ربط {name} فيه من حزمة `-wasi`.',
    'The handler gets each request with its whole body. [Edge]({href}#http) has what it does and does not do yet.':
        'يتلقى المعالج كل طلب بجسمه كاملًا. وتشرح صفحة [الحافة]({href}#http) ما يفعله وما لا يفعله بعد.',
    "Electron's main process loads the same Node-API addon as Node.js, with no rebuild for each Electron version. Load it there and hand the window its results over IPC; the window has no Node.js.":
        'تحمّل العملية الرئيسية في Electron إضافة Node-API نفسها التي يحمّلها Node.js، دون إعادة بناء لكل إصدار من Electron. وتُحمَّل هناك وتُسلَّم نتائجها إلى النافذة عبر IPC؛ إذ لا يوجد Node.js في النافذة.',
    "A packaged app keeps the addon and its data outside the asar archive, where native code can read them: `asarUnpack: ['node_modules/@crossbind/**']` in electron-builder. [Electron]({href}) has the whole setup.":
        "يحتفظ التطبيق المحزّم بالإضافة وبياناتها خارج أرشيف asar، حيث يستطيع الكود الأصلي قراءتها: `asarUnpack: ['node_modules/@crossbind/**']` في electron-builder. وتشرح صفحة [Electron]({href}) الإعداد كاملًا.",
    'Built for {platform} {builds}.': 'مبنية من أجل {platform}: {builds}.',
    'Built for {platform} {builds}, and {other} {otherBuilds}.':
        'مبنية من أجل {platform}: {builds}، ومن أجل {other}: {otherBuilds}.',
    'The whole flow, Expo included, is on the [React Native]({href}) page.':
        'المسار كاملًا، بما في ذلك Expo، في صفحة [React Native]({href}).',
    "Run {name}'s own command-line tools as they are, or build a program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.":
        'تشغيل أدوات سطر الأوامر الخاصة بمكتبة {name} كما هي، أو بناء برنامج خاص بك: `main(int, char**)` في `src/native`، و {name} كتبعية، مبنيًا كملف تنفيذي أصلي أو كأمر WASI.',
    'A program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.':
        'برنامج خاص بك: `main(int, char**)` في `src/native`، و {name} كتبعية، مبنيًا كملف تنفيذي أصلي أو كأمر WASI.',
    'Prebuilt tools': 'أدوات مبنية مسبقًا',
    'One upstream command ships as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        'يُطرح أمر واحد من المشروع الأصلي كملفات تنفيذية في npm مبنية من أجل `wasm32-wasip3`. وتحتاج إلى `wasmtime` في `PATH` ولا تحتاج إلى محوّل برمجي؛ والتفاصيل في [الملفات التنفيذية]({href}#tools).',
    '{count} upstream commands ship as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        'تُطرح أوامر من المشروع الأصلي عددها {count} كملفات تنفيذية في npm مبنية من أجل `wasm32-wasip3`. وتحتاج إلى `wasmtime` في `PATH` ولا تحتاج إلى محوّل برمجي؛ والتفاصيل في [الملفات التنفيذية]({href}#tools).',
    'All {count} commands': 'كل الأوامر ({count})',
    "`-p host` builds this machine's platform, `-p linux,linuxmusl,darwin,win32` all four; the musl executable is fully static.":
        'يبني `-p host` منصة هذا الجهاز، ويبني `-p linux,linuxmusl,darwin,win32` المنصات الأربع كلها؛ والملف التنفيذي المبني مع musl ثابت بالكامل (fully static).',
    '[The command-line tool under Examples](#{id}) is a whole program built this way.':
        '[أداة سطر الأوامر ضمن الأمثلة](#{id}) برنامج كامل مبني بهذه الطريقة.',
    'With your own build system': 'مع نظام بناء خاص بك',
    'Each platform package ships headers, static archives and pkg-config files under `dist/prebuilt/<platform>-<arch>-mt-release`: put its `lib/pkgconfig` on `PKG_CONFIG_PATH`, or the tree on `CMAKE_PREFIX_PATH` where upstream installs CMake configs. A C++ library, and anything that links one, needs clang with `-stdlib=libc++`. [Executables]({href}#archives) has the rules.':
        'تضم كل حزمة منصة ملفات الرأس والأرشيفات الثابتة وملفات pkg-config تحت `dist/prebuilt/<platform>-<arch>-mt-release`: يُضاف مجلد `lib/pkgconfig` الخاص بها إلى `PKG_CONFIG_PATH`، أو تُضاف الشجرة إلى `CMAKE_PREFIX_PATH` حيث يثبّت المشروع الأصلي إعدادات CMake. ومكتبة C++\u200e، وكل ما يربطها، تحتاج إلى clang مع `-stdlib=libc++`. وتشرح صفحة [الملفات التنفيذية]({href}#archives) القواعد.',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file. The last is a whole C++ program, built for WASI.":
        'كل مثال ملف رأس صغير بلغة C++\u200e وكود JavaScript الذي يستدعيه، مع ما طبعه عند بناء الموقع. وتفعل علامة التبويب **JavaScript فقط** الشيء نفسه بملفات الرأس الخاصة بمكتبة {name} ودون ملف C++\u200e. والمثال الأخير برنامج C++\u200e كامل، مبني من أجل WASI.',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file.":
        'كل مثال ملف رأس صغير بلغة C++\u200e وكود JavaScript الذي يستدعيه، مع ما طبعه عند بناء الموقع. وتفعل علامة التبويب **JavaScript فقط** الشيء نفسه بملفات الرأس الخاصة بمكتبة {name} ودون ملف C++\u200e.',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The last is a whole C++ program, built for WASI.':
        'كل مثال ملف رأس صغير بلغة C++\u200e وكود JavaScript الذي يستدعيه، مع ما طبعه عند بناء الموقع. والمثال الأخير برنامج C++\u200e كامل، مبني من أجل WASI.',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built.':
        'كل مثال ملف رأس صغير بلغة C++\u200e وكود JavaScript الذي يستدعيه، مع ما طبعه عند بناء الموقع.',
    'Setup for the JavaScript only examples': 'إعداد أمثلة JavaScript فقط',
    'Imported straight from JavaScript, the headers need this configuration today; its comments say why.':
        'تحتاج ملفات الرأس، حين تُستورد مباشرة من JavaScript، إلى هذه الإعدادات حاليًا؛ وتشرح تعليقاتها السبب.',
    '{summary}. Prebuilt for {targets}.': '{summary}. مبنية مسبقًا من أجل {targets}.',
    'no published target yet': 'لا هدف منشورًا بعد',
    '{summary}.': '{summary}.',
    'Port recipe': 'وصفة المكتبة المنقولة',
    'Upstream source': 'مصدر المشروع الأصلي',
    'Web and Node.js': 'الويب و Node.js',
    'WASI library': 'مكتبة WASI',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {targets} and {last}.':
        'مكتبات C و C++\u200e مبنية مسبقًا، كل منها محوّلة برمجيًا من مصدر المشروع الأصلي المثبَّت الإصدار، ومطروحة من أجل {targets} و {last}.',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {last}.':
        'مكتبات C و C++\u200e مبنية مسبقًا، كل منها محوّلة برمجيًا من مصدر المشروع الأصلي المثبَّت الإصدار، ومطروحة من أجل {last}.',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source.':
        'مكتبات C و C++\u200e مبنية مسبقًا، كل منها محوّلة برمجيًا من مصدر المشروع الأصلي المثبَّت الإصدار.',
    '{libraries} C and C++ libraries prebuilt for the web, Node.js, iOS, Android and WASI, plus the command-line tools of {tools} of them as npm executables.':
        'مكتبات C و C++\u200e مبنية مسبقًا للويب و Node.js و iOS و Android و WASI، عددها {libraries}، إضافةً إلى أدوات سطر الأوامر لعدد {tools} منها كملفات تنفيذية في npm.',
    '{count} of them also ship their command-line tools as npm executables that run on wasmtime; see [Executables]({href}#tools).':
        'تطرح مكتبات منها عددها {count} أدوات سطر الأوامر الخاصة بها أيضًا كملفات تنفيذية في npm تعمل على wasmtime؛ والتفاصيل في [الملفات التنفيذية]({href}#tools).',
};
