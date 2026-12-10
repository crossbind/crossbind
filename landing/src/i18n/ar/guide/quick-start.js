// The guide's "Quick start" page (src/guide/pages/quick-start.js) in Arabic, keyed by its English.
export default {
    'Quick start': 'البدء السريع',
    'Prerequisites, a new project or an existing one, and your first call into C++.':
        'المتطلبات المسبقة، ومشروع جديد أو قائم، وأول استدعاء لكود C++\u200e.',
    "Scaffold a new project, or add crossbind to an app you already have. Either way you end up with `crossbind()` in your bundler's config, a `crossbind.config.js` and a header you import from JavaScript.":
        'يمكنك إنشاء مشروع جديد بأداة الإنشاء، أو إضافة crossbind إلى تطبيق لديك بالفعل. وفي الحالتين تكون النتيجة `crossbind()` في إعدادات أداة التجميع لديك، وملف `crossbind.config.js`، وملف رأس يُستورد من JavaScript.',
    'Rather try it first?': 'للتجربة أولًا',
    'The [tutorial](/tutorial/) runs in your browser with nothing to install: short steps from a first function to Rust and packages.':
        'يعمل [البرنامج التعليمي](/tutorial/) في متصفحك دون أي تثبيت: خطوات قصيرة من أول دالة حتى Rust والحزم.',
    Prerequisites: 'المتطلبات المسبقة',
    'The toolchains come as Docker images, so you need little on your machine:':
        'تأتي سلاسل الأدوات كصور Docker، لذا لا يحتاج جهازك إلا إلى القليل:',
    '**Docker**, for the WebAssembly, WASI and Android toolchains. The first build pulls the images. Without Docker, [Remote builds](/guide/remote-builds/) run them on another machine.':
        '**Docker**، لسلاسل أدوات WebAssembly و WASI و Android. ويسحب البناء الأول الصور. ودون Docker، تشغّلها [عمليات البناء البعيدة](/guide/remote-builds/) على جهاز آخر.',
    '**Node.js 24.20+**.': '**Node.js \u200e24.20+\u200e**.',
    '**CMake 3.28+**, for mobile only.': '**CMake \u200e3.28+\u200e**، للأجهزة المحمولة فقط.',
    '**Xcode** and **CocoaPods**, for iOS only, on a Mac. Xcode must find Node.js; see [React Native](/guide/react-native/#ios).':
        '**Xcode** و **CocoaPods**، لنظام iOS فقط، على جهاز Mac. ويجب أن يجد Xcode بيئة Node.js؛ والتفاصيل في [React Native](/guide/react-native/#ios).',
    '**A Rust toolchain** (`cargo` and the platform targets), only for Rust on iOS or macOS, or with `RUNNER=LOCAL`. Other builds run cargo in the image. See [Rust](/guide/rust/).':
        '**سلسلة أدوات Rust** (`cargo` وأهداف المنصات)، فقط لكود Rust على iOS أو macOS، أو مع `RUNNER=LOCAL`. أما عمليات البناء الأخرى فتشغّل cargo داخل الصورة. والتفاصيل في [Rust](/guide/rust/).',
    '**wasmtime**, only to run WASI output and the prebuilt `-standalone-wasi` tools.':
        '**wasmtime**، فقط لتشغيل ناتج WASI وأدوات `-standalone-wasi` المبنية مسبقًا.',
    'Set it up with a coding agent': 'الإعداد بوكيل برمجة',
    'Using a coding agent such as Claude Code, Codex, Cursor or Copilot? Paste this line into it. The agent installs the crossbind skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        'هل لديك وكيل برمجة مثل Claude Code أو Codex أو Cursor أو Copilot؟ يمكنك لصق هذا السطر فيه. فيثبّت الوكيل مهارة crossbind، ويضيف crossbind إلى المشروع، ويتحقق من استدعاء واحد من JavaScript، باتباع [هذه التعليمات](/agent/prompt.md).',
    'Prefer to do it yourself? Keep going.': 'وللإعداد يدويًا، يمكنك المتابعة.',
    'A new project': 'مشروع جديد',
    'The scaffolder sets up the bundler with `crossbind()` and a starter `crossbind.config.js`. Answer the prompts; if unsure, pick Web, React and Vite. For a desktop or mobile app, pick Desktop and App, then follow [Apps](/guide/apps/).':
        'تُعدّ أداة الإنشاء أداة التجميع مع `crossbind()` وملف `crossbind.config.js` أوليًا. يمكنك الإجابة عن الأسئلة؛ وعند التردد، يُنصح باختيار Web ثم React ثم Vite. ولتطبيق سطح مكتب أو هاتف، يُختار Desktop ثم App، ثم تُتبع صفحة [التطبيقات](/guide/apps/).',
    'Arguments answer the prompts in order, for CI and scripts:':
        'تجيب الوسائط عن الأسئلة بالترتيب، لأنظمة CI والنصوص البرمجية:',
    'Then install, start the dev server, and skip to [your first call](#first-call).':
        'ثم يمكنك التثبيت، وتشغيل خادم التطوير، والانتقال إلى [أول استدعاء](#first-call).',
    'An existing project': 'مشروع قائم',
    "Install crossbind and add `crossbind()` to your bundler's plugins. Vite is shown here; Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js are on [Bundler plugins](/reference/extension-options/tools/), Metro on [React Native](/guide/react-native/#metro).":
        'يمكنك تثبيت crossbind وإضافة `crossbind()` إلى المكوّنات الإضافية لأداة التجميع. ويظهر Vite هنا؛ أما Webpack و Rspack و Rsbuild و Rollup و esbuild و Bun و Next.js ففي [المكوّنات الإضافية لأدوات التجميع](/reference/extension-options/tools/)، و Metro في [React Native](/guide/react-native/#metro).',
    'Versions on this page': 'الإصدارات في هذه الصفحة',
    'Install commands here follow the npm `{tag}` tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        'تتبع أوامر التثبيت هنا الوسم `{tag}` في npm. وحين بُنيت هذه الصفحة، كان ذلك يعني `{brand}@{release}` ([سجل التغييرات]({changelog})) و `create-crossbind@{creator}`. ولإعداد الإصدارات نفسها لاحقًا، يمكنك تثبيتها بأرقامها:',
    '`crossbind()` reads `crossbind.config.js` from your project root. The minimal one sets `paths.config`, which every other path resolves from:':
        'يقرأ `crossbind()` الملف `crossbind.config.js` من جذر مشروعك. وأبسط ملف يعيّن `paths.config`، الذي تُحل منه كل المسارات الأخرى:',
    'Everything else it takes: [Configuration](/reference/config/crossbind-config/).':
        'وكل ما يقبله غير ذلك: [الإعدادات](/reference/config/crossbind-config/).',
    'Your first call': 'أول استدعاء',
    'C++ lives in `src/native`. Declare the class in a header: the binder reads only headers.':
        'يوجد كود C++\u200e في `src/native`. ويُعلن عن الفئة في ملف رأس: فأداة الربط لا تقرأ إلا ملفات الرأس.',
    'Import the header from your app and call it. The header module exports `initNative()`; one call starts every native module you imported. In a browser the module runs in a Web Worker by default, so each call returns a promise.':
        'يمكنك استيراد ملف الرأس من تطبيقك واستدعاؤه. وتصدّر وحدة ملف الرأس `initNative()`؛ واستدعاء واحد يبدأ كل وحدة أصلية استوردتها. وفي المتصفح تعمل الوحدة في Web Worker افتراضيًا، لذا يعيد كل استدعاء وعدًا (promise).',
    'First build': 'البناء الأول',
    'The first `npm run dev` compiles in Docker and takes a while. Later builds reuse the cache, and editing the header reloads the page.':
        'يجري أول `npm run dev` التحويل البرمجي داخل Docker ويستغرق بعض الوقت. وتعيد عمليات البناء اللاحقة استخدام ذاكرة التخزين المؤقت، وتعديل ملف الرأس يعيد تحميل الصفحة.',
    'Build for production': 'البناء لبيئة الإنتاج',
    "Your bundler's build compiles a release build through `crossbind()`.":
        'ينتج بناء أداة التجميع لديك بناء إصدار (release build) عبر `crossbind()`.',
    'Building for another platform? Each one has its own page: [Node.js](/guide/node/), [Edge](/guide/edge/), [Electron](/guide/electron/), [Apps](/guide/apps/), [React Native](/guide/react-native/) and [Executables](/guide/executables/).':
        'البناء لمنصة أخرى؟ لكل منصة صفحتها: [Node.js](/guide/node/)، و [الحافة](/guide/edge/)، و [Electron](/guide/electron/)، و [التطبيقات](/guide/apps/)، و [React Native](/guide/react-native/)، و [الملفات التنفيذية](/guide/executables/).',
    'Where to next': 'ما التالي',
    '[C++](/guide/cpp/): what binds, and the C++ and JavaScript types.':
        '[C++\u200e](/guide/cpp/): ما يُتاح في JavaScript، وأنواع C++\u200e و JavaScript.',
    '[Prebuilt libraries](/guide/prebuilt-libraries/): use a prebuilt library instead of compiling one.':
        '[المكتبات المبنية مسبقًا](/guide/prebuilt-libraries/): استخدام مكتبة مبنية مسبقًا بدلًا من تحويلها برمجيًا.',
    '[Files](/guide/files/): where files live in the browser, in Node.js and on the edge.':
        '[الملفات](/guide/files/): أين توجد الملفات في المتصفح وفي Node.js وعلى الحافة.',
    '[Troubleshooting](/guide/troubleshooting/): when the first build fails.':
        '[استكشاف الأخطاء وإصلاحها](/guide/troubleshooting/): حين يفشل البناء الأول.',
    'Install commands here follow the default npm tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        'تتبع أوامر التثبيت هنا الوسم الافتراضي في npm. وحين بُنيت هذه الصفحة، كان ذلك يعني `{brand}@{release}` ([سجل التغييرات]({changelog})) و `create-crossbind@{creator}`. ولإعداد الإصدارات نفسها لاحقًا، يمكنك تثبيتها بأرقامها:',
};
