// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in Arabic, keyed by its English.
export default {
    'Targets and build state': 'الأهداف وحالة البناء',
    'A platform defines the machines available to a build.': 'تحدد المنصة الأجهزة المتاحة للبناء.',
    'A platform defines the machines available to a build. An output specifies which of those machines it can use. Crossbind selects their compatible combinations before invoking a tool.':
        'تحدد المنصة الأجهزة المتاحة للبناء. ويحدد الناتج أيّ تلك الأجهزة يمكنه استخدامه. ويختار crossbind تركيباتها المتوافقة قبل استدعاء أي أداة.',
    'One target': 'هدف واحد',
    'The public platform name, such as `macos`.': 'اسم المنصة العام، مثل `macos`.',
    'The architecture or device choice for the platform.': 'المعمارية أو اختيار الجهاز للمنصة.',
    '`st` or `mt`.': '`st` أو `mt`.',
    '`release` by default, or `debug`.': '`release` افتراضيًا، أو `debug`.',
    'The selected output. A compiler can share an archive across outputs, so `compileFlags` is evaluated without an output.':
        'الناتج المختار. وقد يتشارك المحوّل البرمجي أرشيفًا عبر النواتج، لذا يُقيَّم `compileFlags` دون ناتج.',
    'Machine information provided by the platform.': 'معلومات الجهاز التي تقدّمها المنصة.',
    'Choosing targets': 'اختيار الأهداف',
    'A project can choose several outputs and platforms. Use `crossbind build -p host` to select the current machine’s platform. Request a single architecture with `-a`.':
        'يمكن للمشروع اختيار عدة نواتج ومنصات. ويُستخدم `crossbind build -p host` لاختيار منصة الجهاز الحالي. وتُطلب معمارية واحدة عبر `-a`.',
    'Browser, edge and Node outputs use `wasm`. The default is wasm32 and single-threaded. A multithreaded browser build needs cross-origin isolation.':
        'تستخدم نواتج المتصفح و edge و Node المنصة `wasm`. والافتراضي wasm32 أحادي سلسلة التنفيذ. ويحتاج بناء المتصفح متعدد سلاسل التنفيذ إلى العزل عبر الأصول (cross-origin isolation).',
    Memory64: 'Memory64',
    'Choose `-a wasm64` explicitly when supported by the output and runtime.':
        'يُختار `-a wasm64` صراحةً حين يدعمه الناتج ووقت التشغيل.',
    WASI: 'WASI',
    'Choose `wasi-cli` for a command or `wasi-http` for an HTTP component on `wasi`.':
        'على `wasi`، يُختار `wasi-cli` للأمر أو `wasi-http` لمكوّن HTTP.',
    Android: 'Android',
    'The machines are `arm64`, `x64` and the 32-bit `arm`, which a TV may run alone. A library’s own package builds all three. An app builds `arm` in its package for TVs, and no other output does unless you name it. React Native requests its native module from Gradle.':
        'الأجهزة هي `arm64` و `x64` و `arm` بنظام 32 بت، وقد لا يشغّل التلفاز سواها. وتبني حزمة المكتبة نفسها الثلاثة كلها. أما التطبيق فيبني `arm` في حزمته الخاصة بالتلفاز، ولا يفعل ذلك أي مخرج آخر ما لم يُذكر اسمها صراحةً. ويطلب React Native وحدته الأصلية من Gradle.',
    'Extension context': 'سياق الملحق',
    'Read the arguments of your extension callback. The [descriptor](/reference/extension-api/descriptor/) determines which callbacks crossbind calls.':
        'تُقرأ وسيطات دالة رد النداء في الملحق. ويحدد [الواصف](/reference/extension-api/descriptor/) دوال رد النداء التي يستدعيها crossbind.',
    '[Project settings](/reference/config/crossbind-config/) apply to the selected target. Extensions receive their own options.':
        'تنطبق [إعدادات المشروع](/reference/config/crossbind-config/) على الهدف المختار. وتتلقى الملحقات خياراتها الخاصة.',
    Reuse: 'إعادة الاستخدام',
    'The project’s `.crossbind` folder holds intermediate files. New lists of bound headers can create separate bridge directories. An unchanged header list reuses the same directory.':
        'يحمل مجلد `.crossbind` في المشروع الملفات الوسيطة. وقد تُنشئ القوائم الجديدة لملفات الرأس المربوطة مجلدات جسور منفصلة. أما قائمة ملفات الرأس التي لم تتغير فتعيد استخدام المجلد نفسه.',
    'Machine settings': 'إعدادات الجهاز',
    '[Machine settings](/reference/cli/config/) belong to the extensions that declare them.':
        'تعود [إعدادات الجهاز](/reference/cli/config/) إلى الملحقات التي تعلنها.',
    'Target-specific settings': 'الإعدادات الخاصة بالهدف',
    'Use [functions of the target](/reference/config/crossbind-config/#target-specs) for flags, environment and data.':
        'تُستخدم [دوال تأخذ الهدف](/reference/config/crossbind-config/#target-specs) للعلامات والبيئة والبيانات.',
    'Build tools': 'أدوات البناء',
    'Use [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) for recipe helpers.':
        'يُستخدم [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) لأدوات الوصفات المساعدة.',
    iOS: 'iOS',
    'Use `device` or `simulator` to distinguish the SDKs.': 'يُستخدم `device` أو `simulator` للتمييز بين حزم SDK.',
};
