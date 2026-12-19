// The guide's "How it works" page (src/guide/pages/how-it-works.js) in Arabic, keyed by its English.
export default {
    'How it works': 'آلية العمل',
    'What runs when you build: targets, bridges, the toolchain boundary, and the cache.':
        'ما يجري أثناء البناء: الأهداف، والجسور، وحدود سلسلة الأدوات، وذاكرة التخزين المؤقت.',
    'You never call the compiler yourself, so it helps to know what a crossbind build does, from `crossbind build` to the files your bundler picks up.':
        'لا يُستدعى المحوّل البرمجي يدويًا أبدًا، لذا من المفيد معرفة ما يفعله بناء crossbind، من `crossbind build` حتى الملفات التي تلتقطها أداة التجميع لديك.',
    'The pipeline': 'مسار البناء',
    '**Config.** `crossbind.config.js` is read and merged with the extensions listed by the project and the machine settings in `~/.crossbind/config.json`. Dependencies of dependencies come along; if any is multithreaded, the project builds `mt`.':
        '**الإعدادات.** يُقرأ `crossbind.config.js` ويُدمج مع الملحقات التي يدرجها المشروع ومع إعدادات الجهاز في `~/.crossbind/config.json`. وتأتي تبعيات التبعيات معها؛ وإذا كانت أي منها متعددة سلاسل التنفيذ، يُبنى المشروع `mt`.',
    '**Targets.** CLI options narrow the target matrix to the `{platform, arch, threading, output, buildType}` combinations this machine can build.':
        '**الأهداف.** تضيّق خيارات CLI مصفوفة الأهداف إلى تركيبات `{platform, arch, threading, output, buildType}` التي يستطيع هذا الجهاز بناءها.',
    '**Library.** Per target, your C++ compiles to a static library with CMake or configure: in Docker for wasm, Android and WASI, through Xcode for iOS.':
        '**المكتبة.** لكل هدف، يُحوَّل كود C++\u200e لديك برمجيًا إلى مكتبة ثابتة باستخدام CMake أو configure: داخل Docker لأهداف wasm و Android و WASI، وعبر Xcode لنظام iOS.',
    '**Bridges.** Each imported header becomes a bridge source that registers its bindings; that is what makes classes and functions appear in JavaScript.':
        '**الجسور.** يصبح كل ملف رأس مستورد مصدر جسر يسجّل طبقات الربط الخاصة به؛ وهذا ما يجعل الفئات والدوال تظهر في JavaScript.',
    "**Link.** The archives link into the wasm module or the WASI command, a Rust crate's archive is staged, and for iOS, Xcode links the archives the build lists.":
        '**الربط.** تُربط الأرشيفات في وحدة wasm أو أمر WASI، ويُجهَّز أرشيف حزمة crate بلغة Rust، وفي iOS يربط Xcode الأرشيفات التي يسردها البناء.',
    '**Loader.** The JavaScript loader for the runtime environment is written next to the binary.':
        '**أداة التحميل.** تُكتب أداة تحميل JavaScript الخاصة ببيئة التشغيل بجوار الملف الثنائي.',
    'Targets are the unit of work': 'الأهداف وحدة العمل',
    'Everything after the config is per target, and the target is in every file name: `myapp-wasm-wasm32-st-release.browser.js` is platform, arch, runtime, build type and runtime environment. So `st` and `mt` builds cannot be confused, and mixing them in one bundle fails loudly.':
        'كل ما بعد الإعدادات يجري لكل هدف، والهدف موجود في كل اسم ملف: فالاسم `myapp-wasm-wasm32-st-release.browser.js` يتكون من المنصة والمعمارية ووقت التشغيل ونوع البناء وبيئة التشغيل. لذا لا يمكن الخلط بين عمليات بناء `st` و `mt`، وخلطها في حزمة مجمّعة واحدة يفشل بخطأ واضح.',
    'The JavaScript runtime layer': 'طبقة وقت التشغيل في JavaScript',
    'The loader is one core with a small adapter per environment: how files are found (URLs in the browser, the filesystem in Node.js and on the edge), OPFS and file mounting in the browser, and the bridge to a worker. So `initNative()` behaves the same everywhere.':
        'أداة التحميل نواة واحدة مع مهايئ صغير لكل بيئة: يحدد طريقة العثور على الملفات (عناوين URL في المتصفح، ونظام الملفات في Node.js وعلى الحافة)، و OPFS وتركيب الملفات في المتصفح، والجسر إلى العامل. لذا يتصرف `initNative()` بالطريقة نفسها في كل مكان.',
    'Where the toolchain lives': 'مكان سلسلة الأدوات',
    Target: 'الهدف',
    'Runs in': 'تعمل في',
    Needs: 'تحتاج إلى',
    'wasm, Android': 'wasm و Android',
    'the digest-pinned Docker image': 'صورة Docker المثبَّتة بقيمة التجزئة (digest)',
    Docker: 'Docker',
    WASI: 'WASI',
    'Docker, or a local wasi-sdk when configured': 'Docker، أو wasi-sdk محلي عند إعداده',
    'Docker or wasi-sdk 34+': 'Docker أو wasi-sdk \u200e34+\u200e',
    iOS: 'iOS',
    'the host': 'المضيف',
    'macOS, Xcode, CocoaPods': 'macOS و Xcode و CocoaPods',
    Rust: 'Rust',
    "Rust's tool image beside the platform's; the host for iOS and macOS":
        'صورة أدوات Rust بجانب صورة المنصة؛ والمضيف لنظامي iOS و macOS',
    'Docker; on a Mac, the cargo toolchain': 'Docker؛ وعلى جهاز Mac، سلسلة أدوات cargo',
    "Docker sees the project's workspace root, the nearest folder up with a `pnpm-workspace.yaml` or a `package.json` that has `workspaces`, else the project folder, and each package linked in from outside it, read-only.":
        'يرى Docker جذر مساحة العمل الخاصة بالمشروع، وهو أقرب مجلد في المستويات الأعلى فيه `pnpm-workspace.yaml` أو `package.json` يحتوي على `workspaces`، وإلا فمجلد المشروع، ويرى كل حزمة مربوطة من خارجه، للقراءة فقط.',
    'Cache and rebuilds': 'ذاكرة التخزين المؤقت وإعادة البناء',
    Path: 'المسار',
    'What it holds': 'ما يحتويه',
    'Safe to delete': 'آمن الحذف',
    "build cache: CMake output, the project's own archive, generated bridges, generated types":
        'ذاكرة التخزين المؤقت للبناء: ناتج CMake، وأرشيف المشروع الخاص به، والجسور المولَّدة، والأنواع المولَّدة',
    'yes; the next build remakes it': 'نعم؛ ويعيد البناء التالي إنشاءه',
    "a library's static archive and headers, which other packages link against":
        'الأرشيف الثابت للمكتبة وملفات الرأس الخاصة بها، التي تُربط بها الحزم الأخرى',
    'yes, but dependents must rebuild': 'نعم، لكن يجب إعادة بناء ما يعتمد عليها',
    'what your app loads': 'ما يحمّله تطبيقك',
    yes: 'نعم',
    'A build is skipped when its output is newer than the sources. In dev, the bundler plugins rebuild when a `.h` or `.cpp` changes.':
        'يُتخطى البناء حين يكون ناتجه أحدث من المصادر. وأثناء التطوير، تعيد المكوّنات الإضافية لأدوات التجميع البناء حين يتغير ملف `.h` أو `.cpp`.',
    'When a change is not picked up': 'حين لا يُلتقط تغيير ما',
    'Restart the dev server first. A stale artifact almost always means the source is older than the output, or `nativeDir` does not point where you think it does.':
        'يُعاد تشغيل خادم التطوير أولًا. فالناتج القديم يعني في أغلب الأحيان أن المصدر أقدم من الناتج، أو أن `nativeDir` لا يشير إلى المكان المقصود.',
    'The override hierarchy': 'تسلسل التجاوز',
    'To change what the build does, use the **highest** layer that works: the higher the layer, the less of the build you own.':
        'لتغيير ما يفعله البناء، تُستخدم **أعلى** طبقة تفي بالغرض: فكلما علت الطبقة، قلّ ما تتحمل مسؤوليته من البناء.',
    'Narrow which targets build: `target.{platform, arch, runtime, buildType}`.':
        'تضييق الأهداف التي تُبنى: `target.{platform, arch, runtime, buildType}`.',
    'Compiler and linker options: `compileFlags` and `linkFlags` take lists or functions of the target.':
        'خيارات المحوّل البرمجي وبرنامج الربط: يقبل `compileFlags` و `linkFlags` قوائم أو دوالًّا تأخذ الهدف.',
    'Project-wide: `extensions`, `overrides`, `without`, `platforms`, `output`.':
        'على مستوى المشروع: `extensions` و `overrides` و `without` و `platforms` و `output`.',
    'Package authoring: `library.recipe` hooks - source fetch, patches, build parameters, extra libs.':
        'تأليف الحزم: خطافات `library.recipe`، أي جلب المصدر، والتصحيحات، ومُعامِلات البناء، والمكتبات الإضافية.',
    'Machine-wide: `~/.crossbind/config.json` (runner, Xcode team, local wasi-sdk).':
        'على مستوى الجهاز: `~/.crossbind/config.json` (المشغّل، وفريق Xcode، و wasi-sdk المحلي).',
    'Layers one to three are in [Configuration](/reference/config/crossbind-config/), the fourth in [Publishing packages](/guide/publishing-a-library/#build-hooks). Every layer in full: [Override points](/reference/config/overrides/).':
        'الطبقات من الأولى إلى الثالثة في [الإعدادات](/reference/config/crossbind-config/)، والرابعة في [نشر الحزم](/guide/publishing-a-library/#build-hooks). وكل طبقة بالتفصيل: [نقاط التجاوز](/reference/config/overrides/).',
};
