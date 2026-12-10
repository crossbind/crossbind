// The guide's "Data files" page (src/guide/pages/data-files.js) in Arabic, keyed by its English.
export default {
    'Data files': 'ملفات البيانات',
    'Ship the data files a native library needs, and point it at them on every platform.':
        'تضمين ملفات البيانات التي تحتاج إليها مكتبة أصلية، وتوجيهها إليها على كل منصة.',
    'Many C++ libraries need data files: PROJ its coordinate database, GDAL its format tables, OpenSSL a CA bundle. Declare them once in `targetSpecs`, and they are copied to the right place on every platform, with matching environment variables.':
        'تحتاج مكتبات C++\u200e كثيرة إلى ملفات بيانات: PROJ إلى قاعدة بيانات الإحداثيات، و GDAL إلى جداول الصيغ، و OpenSSL إلى حزمة شهادات CA. وتُعلن مرة واحدة في `targetSpecs`، فتُنسخ إلى المكان الصحيح على كل منصة، مع متغيرات البيئة المطابقة.',
    'The shape': 'البنية',
    'In a `targetSpecs` entry ([how entries match](/reference/config/crossbind-config/#target-specs)), `specs.data` copies files and `specs.env` sets environment variables in the running module:':
        'في إدخال `targetSpecs` ([كيف تتطابق الإدخالات](/reference/config/crossbind-config/#target-specs))، ينسخ `specs.data` الملفات، ويعيّن `specs.env` متغيرات البيئة في الوحدة العاملة:',
    'How data paths resolve': 'كيف تُحل مسارات البيانات',
    'In `data`, the **key** is where the files are in the build (`share/proj`), and the **value** is where they land on the target platform.':
        'في `data`، **المفتاح** هو مكان الملفات في البناء (`share/proj`)، أما **القيمة** فهي المكان الذي توضع فيه على المنصة المستهدفة.',
    "A value starting with `/` is an absolute path in the module's virtual filesystem, as `/usr/share/proj` in the browser entry.":
        'القيمة التي أولها `/` مسار مطلق في نظام الملفات الافتراضي للوحدة، مثل `/usr/share/proj` في إدخال المتصفح.',
    "A value without a leading slash is relative to the platform's data folder, which `_CROSSBIND_DATA_PATH_` expands to.":
        'والقيمة التي لا تبدأ بفاصلة مائلة نسبية إلى مجلد بيانات المنصة، الذي يُستبدل به `_CROSSBIND_DATA_PATH_`.',
    'So the browser entry differs: in the browser everything lives in the virtual filesystem, while Node.js and mobile apps have a real data folder on disk.':
        'لذا يختلف إدخال المتصفح: ففي المتصفح يوجد كل شيء في نظام الملفات الافتراضي، بينما لدى Node.js وتطبيقات الأجهزة المحمولة مجلد بيانات حقيقي على القرص.',
    'Environment variables': 'متغيرات البيئة',
    '`specs.env` values reach the running module, with `_CROSSBIND_DATA_PATH_` replaced by the data folder. A value can also be a function of `(state, target)` that returns a string, for a path known only at build time.':
        'تصل قيم `specs.env` إلى الوحدة العاملة، ويحل مجلد البيانات محل `_CROSSBIND_DATA_PATH_` فيها. ويمكن أن تكون القيمة أيضًا دالة تأخذ `(state, target)` وتعيد سلسلة نصية، لمسار لا يُعرف إلا وقت البناء.',
    '`initNative()` takes `env` as well, for values not known at build time ([Runtime API](/reference/js/init-native/#logging)).':
        'ويقبل `initNative()` الخيار `env` أيضًا، للقيم التي لا تُعرف وقت البناء ([Runtime API](/reference/js/init-native/#logging)).',
    'Assets that come with a package': 'الملفات التي تأتي مع الحزمة',
    "A prebuilt package declares its own data, so installing `@crossbind/extension-proj` brings the coordinate database and its `PROJ_LIB` setting along. Write `targetSpecs` only for data of your own, or to change where a dependency's data goes.":
        'تعلن الحزمة المبنية مسبقًا بياناتها بنفسها، لذا يجلب تثبيت `@crossbind/extension-proj` قاعدة بيانات الإحداثيات وإعداد `PROJ_LIB` الخاص بها معه. ولا يُكتب `targetSpecs` إلا لبيانات خاصة بك، أو لتغيير مكان بيانات تبعية ما.',
    WASI: 'WASI',
    'A WASI command of your own gets a `data/` folder beside it: pass `--dir` and `--env` to `wasmtime run` yourself ([Executables](/guide/executables/#wasi)). The prebuilt command-line tools set both up for you.':
        'يحصل أمر WASI الخاص بك على مجلد `data/` بجواره: ويُمرَّر `--dir` و `--env` إلى `wasmtime run` يدويًا ([الملفات التنفيذية](/guide/executables/#wasi)). أما أدوات سطر الأوامر المبنية مسبقًا فتُعدّ الاثنين تلقائيًا.',
    'What else targetSpecs carries': 'ما يحمله targetSpecs أيضًا',
    'The same entries hold the build settings of each target:': 'تحمل الإدخالات نفسها إعدادات البناء لكل هدف:',
    Key: 'المفتاح',
    Effect: 'الأثر',
    'extra compiler flags for the sources crossbind compiles itself':
        'علامات (flags) إضافية للمحوّل البرمجي للمصادر التي يحوّلها crossbind بنفسه',
    'extra flags for the emscripten link (wasm only)': 'علامات إضافية لربط emscripten (في wasm فقط)',
    'extra flags for the wasi command link': 'علامات إضافية لربط أمر wasi',
    'environment variables for the build and the running module': 'متغيرات البيئة للبناء وللوحدة العاملة',
    'data files to ship, as described above': 'ملفات البيانات المطلوب تضمينها، كما ورد أعلاه',
    'drop a specific `.a` from the link line': 'استبعاد ملف `.a` معيّن من سطر الربط',
    'More in [Configuration](/reference/config/crossbind-config/#target-specs).':
        'والمزيد في [الإعدادات](/reference/config/crossbind-config/#target-specs).',
};
