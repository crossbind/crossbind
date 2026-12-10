// The reference's "crossbind build" page (src/reference/pages/cli/build.js) in Arabic, keyed by its English.
export default {
    'crossbind build': 'crossbind build',
    build: 'build',
    "Compiles the project's native code for each platform, architecture and runtime.":
        'يحوّل الكود الأصلي للمشروع برمجيًا لكل منصة ومعمارية وبيئة تشغيل.',
    "`crossbind build` compiles the project's native code. Bundler plugins and React Native run it for you.":
        'يحوّل `crossbind build` الكود الأصلي للمشروع برمجيًا. وتشغّله المكوّنات الإضافية لأدوات التجميع و React Native نيابةً عنك.',
    "`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, or `host` for this machine's desktop platform.":
        '`wasm` أو `wasi` أو `android` أو `ios` أو `darwin` أو `linux` أو `linuxmusl` أو `win32`، أو `host` لمنصة سطح المكتب في هذا الجهاز.',
    '`wasm`, `wasi`, `android` and `ios`; desktop platforms build only when named':
        '`wasm` و `wasi` و `android` و `ios`؛ ولا تُبنى منصات سطح المكتب إلا إذا ذُكرت',
    '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` or `x64`.':
        '`wasm32` أو `wasm64` أو `arm64-v8a` أو `x86_64` أو `iphoneos` أو `iphonesimulator` أو `arm64` أو `x64`.',
    'every arch but `wasm64`': 'كل المعماريات عدا `wasm64`',
    '`st` (single-threaded) or `mt` (multithreaded).': '`st` (أحادي سلسلة التنفيذ) أو `mt` (متعدد سلاسل التنفيذ).',
    both: 'كلاهما',
    '`release` or `debug`.': '`release` أو `debug`.',
    'The binaries to make: `browser`, `edge`, `node`, `native`, `wasi`, `http` or `app`. See below.':
        'الملفات الثنائية المطلوب صنعها: `browser` أو `edge` أو `node` أو `native` أو `wasi` أو `http` أو `app`. والتفاصيل أدناه.',
    '`target.runtimeEnv` from `crossbind.config.js`; without it, only the archives':
        '`target.runtimeEnv` من `crossbind.config.js`؛ ودونه، الأرشيفات فقط',
    'Builds `all` dependencies, or the ones named (comma-separated), from source into `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` does the same.':
        'يبني كل التبعيات (`all`)، أو المذكورة منها (مفصولة بفواصل)، من المصدر في `.crossbind/deps/`. ويفعل `CROSSBIND_REBUILD_DEPS` الشيء نفسه.',
    'the prebuilt dependencies': 'التبعيات المبنية مسبقًا',
    "Also binds what the app's JavaScript imports into a `browser` module and writes `browser/imports.json`, for a page that resolves its imports itself, as the playground does. With a bundler, the plugin does this.":
        'ويتيح أيضًا في JavaScript ما يستورده كود JavaScript في التطبيق ضمن وحدة `browser` ويكتب `browser/imports.json`، لصفحة تحل استيراداتها بنفسها، كما يفعل الـ playground. ومع أداة التجميع، تتولى الإضافة (plugin) ذلك.',
    'a `browser` module binds only the headers in `paths.native`':
        'لا تتيح وحدة `browser` إلا ملفات الرأس في `paths.native`',
    'A list option takes commas or repeats: `-p darwin,linux` or `-p darwin -p linux`. Not every combination exists: `android`, `ios` and the desktop platforms build `mt` only, `wasi` and `edge` are single-threaded, and `ios` and `darwin` build only on a Mac (elsewhere they are skipped).':
        'يقبل الخيار الذي يأخذ قائمة فواصل أو تكرارًا: `-p darwin,linux` أو `-p darwin -p linux`. وليست كل التركيبات موجودة: فلا تُبنى `android` و `ios` ومنصات سطح المكتب إلا `mt`، و `wasi` و `edge` أحادية سلسلة التنفيذ، ولا تُبنى `ios` و `darwin` إلا على جهاز Mac (وفي غيره تُتخطى).',
    'What `-e` makes on each platform:': 'ما يصنعه `-e` على كل منصة:',
    'On `wasm`: `browser`, `edge` and `node` each make a module and its loader.':
        'على `wasm`: يصنع كل من `browser` و `edge` و `node` وحدة وأداة تحميلها.',
    'On a desktop platform: `node` makes a Node-API addon, `native` an executable.':
        'على منصة سطح مكتب: يصنع `node` إضافة Node-API، ويصنع `native` ملفًا تنفيذيًا.',
    'On `wasi`: `wasi` makes a command, `http` a wasi:http component.':
        'على `wasi`: يصنع `wasi` أمرًا، ويصنع `http` مكوّن wasi:http.',
    'On any app platform: `app` makes the app without its page, which `app build` adds. That is the app itself on `darwin`, `linux` and `win32`, and an Xcode or Gradle project on `ios` and `android`.':
        'على أي منصة تطبيقات: يصنع `app` التطبيق دون صفحته، التي يضيفها `app build`. وهذا هو التطبيق نفسه على `darwin` و `linux` و `win32`، ومشروع Xcode أو Gradle على `ios` و `android`.',
    'Android and iOS take no other value: React Native links their archives.':
        'لا يقبل Android و iOS أي قيمة أخرى: إذ يربط React Native أرشيفاتهما.',
    'More in [Browser](/guide/browser/), [Node.js](/guide/node/) and [Executables](/guide/executables/).':
        'والمزيد في [المتصفح](/guide/browser/) و [Node.js](/guide/node/) و [الملفات التنفيذية](/guide/executables/).',
    '**What it touches:**': '**ما يمسّه:**',
    'Each step runs in a container of the pinned toolchain image, or where [Remote builds](/guide/remote-builds/) sends it. `ios` and `darwin` compile with Xcode on the Mac.':
        'تعمل كل خطوة في حاوية من صورة سلسلة الأدوات المثبَّتة الإصدار، أو حيث ترسلها [عمليات البناء البعيدة](/guide/remote-builds/). وتُحوَّل `ios` و `darwin` برمجيًا باستخدام Xcode على جهاز Mac.',
    'It writes the cache in `.crossbind/`, the output folder (`paths.output`, by default `.crossbind/build`) and shared caches in `~/.crossbind/cache/`, which can be deleted whenever no build runs; a `DOCKER_EXEC` container is made again after.':
        'يكتب ذاكرة التخزين المؤقت في `.crossbind/`، ومجلد الناتج (`paths.output`، وافتراضيًا `.crossbind/build`)، وذاكرات التخزين المؤقت المشتركة في `~/.crossbind/cache/`، التي يمكن حذفها متى لم يكن هناك بناء قيد التشغيل؛ وتُنشأ حاوية `DOCKER_EXEC` من جديد بعد ذلك.',
    'A project with Conan packages or crates gets `conan.lock` and `crossbind.cargo.lock` next to its config.':
        'ويحصل المشروع الذي يستخدم حزم Conan أو حزم crate على `conan.lock` و `crossbind.cargo.lock` بجوار إعداداته.',
    'It downloads the crates, Conan packages and sources a build needs.':
        'وينزّل حزم crate وحزم Conan والمصادر التي يحتاج إليها البناء.',
};
