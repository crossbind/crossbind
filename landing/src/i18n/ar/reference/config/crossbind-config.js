// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Arabic, keyed by its English.
export default {
    Configuration: 'الإعدادات',
    'Set build defaults in crossbind.config.js or crossbind.config.mjs at the project root.':
        'تُعيَّن القيم الافتراضية للبناء في crossbind.config.js أو crossbind.config.mjs في جذر المشروع.',
    'Set build defaults in `crossbind.config.js` or `crossbind.config.mjs` at the project root. The file exports one object. Runtime options belong to [initNative](/reference/js/init-native/).':
        'تُعيَّن القيم الافتراضية للبناء في `crossbind.config.js` أو `crossbind.config.mjs` في جذر المشروع. ويصدّر الملف كائنًا واحدًا. أما خيارات وقت التشغيل فمكانها [initNative](/reference/js/init-native/).',
    'A browser project': 'مشروع متصفح',
    'Project and extensions': 'المشروع والملحقات',
    'Base name for files. Defaults to the package name without its scope.':
        'الاسم الأساسي للملفات. والقيمة الافتراضية اسم الحزمة دون نطاقها.',
    'An array of extension descriptors or a function of `{ platform }` that returns one. Import the package and call its default export with its options.':
        'مصفوفة من واصفات الملحقات، أو دالة تأخذ `{ platform }` وتعيد مصفوفة كهذه. وتُستورد الحزمة ويُستدعى تصديرها الافتراضي مع خياراتها.',
    "Names of extensions to leave out, for example `['deb', 'zip']`. A required package can make that selection invalid.":
        "أسماء الملحقات المراد استبعادها، مثل `['deb', 'zip']`. وقد تجعل حزمة مطلوبة هذا الاختيار غير صالح.",
    'Change [library settings](/reference/config/overrides/) by extension name.':
        'تغيير [إعدادات المكتبات](/reference/config/overrides/) حسب اسم الملحق.',
    Directories: 'المجلدات',
    'One folder or a list of folders containing native sources. Paths are relative to the project.':
        'مجلد واحد أو قائمة مجلدات تحتوي على المصادر الأصلية. والمسارات نسبية إلى المشروع.',
    'Folder for the finished files. Defaults to `dist`. Use `release` for an app whose web tool writes to `dist`. The two directories must be separate, including through symlinks.':
        'مجلد الملفات النهائية. والقيمة الافتراضية `dist`. ويُستخدم `release` للتطبيق الذي تكتب أداة الويب فيه إلى `dist`. ويجب أن يكون المجلدان منفصلين، حتى عبر الارتباطات الرمزية.',
    'C++ sources': 'مصادر C++\u200e',
    "Give the [C++ extension](/reference/extension-options/cpp/) any additional directories, for example `cpp({ headerDir: ['include'] })`.":
        "تُعطى أي مجلدات إضافية إلى [ملحق C++\u200e](/reference/extension-options/cpp/)، مثل `cpp({ headerDir: ['include'] })`.",
    Targets: 'الأهداف',
    'A name or list. Built-in choices include `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` and `wasi-http`. Extensions can add outputs such as `app` and `react-native`.':
        'اسم أو قائمة. وتشمل الخيارات المدمجة `browser` و `edge` و `node` و `node-addon` و `executable` و `wasi-cli` و `wasi-http`. ويمكن للملحقات إضافة نواتج مثل `app` و `react-native`.',
    'List of platforms. Use `host` for this machine or choose `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` or `wasi`.':
        'قائمة المنصات. ويُستخدم `host` لهذا الجهاز، أو يُختار `macos` أو `windows` أو `linux` أو `linuxmusl` أو `ios` أو `android` أو `wasm` أو `wasi`.',
    'An architecture, an array or a function that selects architectures. A macOS app combines arm64 and x64 by default.':
        'معمارية، أو مصفوفة، أو دالة تختار المعماريات. ويجمع تطبيق macOS بين arm64 و x64 افتراضيًا.',
    'Select `st` or `mt`, or an array, for outputs that support a choice.':
        'اختيار `st` أو `mt`، أو مصفوفة، للنواتج التي تدعم الاختيار.',
    'Settings that vary by target': 'إعدادات تختلف باختلاف الهدف',
    'The following settings also accept functions of the target. Returning `null` or `undefined` leaves a setting at its default for that target. Give a literal setting a value of the declared type.':
        'تقبل الإعدادات التالية أيضًا دوالًّا تأخذ الهدف. وإعادة `null` أو `undefined` تُبقي الإعداد على قيمته الافتراضية لذلك الهدف. ويُعطى الإعداد الحرفي قيمة من النوع المعلن.',
    'List of compiler arguments for project sources.': 'قائمة وسيطات المحوّل البرمجي لمصادر المشروع.',
    'List of linker arguments.': 'قائمة وسيطات برنامج الربط.',
    'Map environment names to string values.': 'ربط أسماء متغيرات البيئة بقيم نصية.',
    'Map data files to their destinations in the build.': 'ربط ملفات البيانات بوجهاتها في البناء.',
    "Names or prefixes ending in `*` to forward to WASI programs. Only the application project can opt into every variable with `['*']`.":
        "أسماء، أو بادئات آخرها `*`، تُمرَّر إلى برامج WASI. ولا يستطيع اختيار كل المتغيرات عبر `['*']` إلا مشروع التطبيق.",
    'Apps and stores': 'التطبيقات والمتاجر',
    "Choose a tool by name when several have config files. For a custom build give a command array such as `['node', 'build.mjs']`.":
        "اختيار أداة بالاسم حين يكون لعدة أدوات ملفات إعدادات. وللبناء المخصص، تُعطى مصفوفة أمر مثل `['node', 'build.mjs']`.",
    'List of store names to use by default for upload, release and store commands.':
        'قائمة أسماء المتاجر المستخدمة افتراضيًا في أوامر الرفع والطرح والمتاجر.',
    'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).':
        'يعلن ملحق الناتج ما يصنعه. وتُعيَّن هوية التطبيق وخيارات العرض في [app()](/reference/app/window/)، وتفاصيل أرشيف المكتبة ووصفتها في [library](/reference/extension-api/libraries/).',
    'Type declarations': 'تعريفات الأنواع',
    'Use `sync` or `promise` for the generated declaration style. With `-sJSPI` in `linkFlags` it is `promise` by itself.':
        'يُستخدم `sync` أو `promise` لأسلوب التعريفات المولَّدة. ومع `-sJSPI` في `linkFlags` يصبح `promise` تلقائيًا.',
    'License metadata': 'بيانات الترخيص الوصفية',
    'Tag identifying the source revision in the license information.':
        'الوسم الذي يحدد مراجعة المصدر في معلومات الترخيص.',
    'Runtime settings': 'إعدادات وقت التشغيل',
    'A build can target several platforms at once. [Select an output at the command line](/reference/cli/build/) to narrow it. Configure workers and files when you initialize the module.':
        'يمكن أن يستهدف البناء عدة منصات في آن واحد. ويُضيَّق نطاقه [باختيار ناتج في سطر الأوامر](/reference/cli/build/). وتُضبط العوامل والملفات عند تهيئة الوحدة.',
    none: 'لا شيء',
    App: 'التطبيق',
    Export: 'التصدير',
};
