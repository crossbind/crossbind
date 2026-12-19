// The guide's "Data files" page (src/guide/pages/data-files.js) in Arabic, keyed by its English.
export default {
    'Data files': 'ملفات البيانات',
    'Ship the data files a native library needs, and point it at them on every platform.':
        'تضمين ملفات البيانات التي تحتاج إليها مكتبة أصلية، وتوجيهها إليها على كل منصة.',
    'Many C++ libraries need data files: PROJ its coordinate database, GDAL its format tables, OpenSSL a CA bundle. Declare them once in `data`, and they are copied to the right place on every platform, with matching environment variables.':
        'تحتاج مكتبات C++\u200e كثيرة إلى ملفات بيانات: PROJ إلى قاعدة بيانات الإحداثيات، و GDAL إلى جداول الصيغ، و OpenSSL إلى حزمة شهادات CA. وتُعلن مرة واحدة في `data`، فتُنسخ إلى المكان الصحيح على كل منصة، مع متغيرات البيئة المطابقة.',
    'The shape': 'البنية',
    'Use `data` for the files to copy and `env` for the names your native code reads. Both can be functions of the target.':
        'يُستخدم `data` للملفات المراد نسخها، و `env` للأسماء التي يقرؤها الكود الأصلي. ويمكن أن يكون كلاهما دالةً تأخذ الهدف.',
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
    '`env` values reach the running module, with `_CROSSBIND_DATA_PATH_` replaced by the data folder.':
        'تصل قيم `env` إلى الوحدة قيد التشغيل، مع استبدال `_CROSSBIND_DATA_PATH_` بمجلد البيانات.',
    '`initNative()` takes `env` as well, for values not known at build time ([Runtime API](/reference/js/init-native/#logging)).':
        'ويقبل `initNative()` الخيار `env` أيضًا، للقيم التي لا تُعرف وقت البناء ([Runtime API](/reference/js/init-native/#logging)).',
    'Assets that come with a package': 'الملفات التي تأتي مع الحزمة',
    "A prebuilt package declares its own data, so installing `@crossbind/extension-proj` brings the coordinate database and its `PROJ_LIB` setting along. Write `data` only for data of your own, or to change where a dependency's data goes.":
        'تعلن الحزمة المبنية مسبقًا بياناتها بنفسها، لذا يجلب تثبيت `@crossbind/extension-proj` قاعدة بيانات الإحداثيات وإعداد `PROJ_LIB` الخاص بها معه. ولا يُكتب `data` إلا لبيانات خاصة بك، أو لتغيير مكان بيانات تبعية ما.',
    WASI: 'WASI',
    'A WASI command of your own gets a `data/` folder beside it: pass `--dir` and `--env` to `wasmtime run` yourself ([Executables](/guide/executables/#wasi)). The prebuilt command-line tools set both up for you.':
        'يحصل أمر WASI الخاص بك على مجلد `data/` بجواره: ويُمرَّر `--dir` و `--env` إلى `wasmtime run` يدويًا ([الملفات التنفيذية](/guide/executables/#wasi)). أما أدوات سطر الأوامر المبنية مسبقًا فتُعدّ الاثنين تلقائيًا.',
    'Other target settings': 'إعدادات الأهداف الأخرى',
    'The same entries hold the build settings of each target:': 'تحمل الإدخالات نفسها إعدادات البناء لكل هدف:',
    Key: 'المفتاح',
    Effect: 'الأثر',
    'extra compiler flags for the sources crossbind compiles itself':
        'علامات (flags) إضافية للمحوّل البرمجي للمصادر التي يحوّلها crossbind بنفسه',
    'extra flags for the linker on the selected targets': 'علامات إضافية لبرنامج الربط في الأهداف المختارة',
    'environment variables for the build and the running module': 'متغيرات البيئة للبناء وللوحدة العاملة',
    'data files to ship, as described above': 'ملفات البيانات المطلوب تضمينها، كما ورد أعلاه',
    'leave out named extensions': 'استبعاد ملحقات بأسمائها',
    'More in [Configuration](/reference/config/crossbind-config/#target-specs).':
        'والمزيد في [الإعدادات](/reference/config/crossbind-config/#target-specs).',
};
