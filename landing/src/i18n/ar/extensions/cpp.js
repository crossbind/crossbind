// The cpp extension's page, its README (extensions/cpp/README.md), in Arabic, keyed by its English.
export default {
    cpp: 'cpp',
    'C and C++ headers, as crossbind binds them through SWIG, with the settings a library gives its own.':
        'ملفات رأس C و C++ كما يتيحها crossbind لـ JavaScript عبر SWIG، مع الإعدادات التي تعطيها مكتبة لملفاتها.',
    npm: 'npm',
    Source: 'المصدر',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes where the project's headers are and what it binds:":
        'يثبّته ذلك بمدير حزم المشروع ويدرجه في `crossbind.config.js`، حيث يأخذ مكان ملفات رأس المشروع وما يتيحه:',
    "A library that ships headers brings it from its own `crossbind.extension.js`, with what SWIG needs to read them, which reaches that library's headers alone: a project that imports only its libraries' headers installs nothing.":
        'المكتبة التي تضم ملفات رأس تجلبه من `crossbind.extension.js` الخاص بها، مع ما يحتاجه SWIG لقراءتها، ولا يسري ذلك إلا على ملفات رأس تلك المكتبة: فالمشروع الذي يستورد ملفات رأس مكتباته وحدها لا يثبّت شيئًا.',
    Use: 'الاستخدام',
    "The project's own headers bind every function and class, a library's header what the app imports of it, and a SWIG module (`.i`) beside a header what it says. [crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers) lists every setting, and [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md) what binds.":
        'تتيح ملفات رأس المشروع الخاصة كل دالة وصنف، ويتيح ملف رأس المكتبة ما يستورده التطبيق منه، وتتيح وحدة SWIG (`.i`) بجانب ملف رأس ما تنص عليه. ويسرد [crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers) كل إعداد، و [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md) ما يُتاح.',
    Platforms: 'المنصات',
    "Every platform crossbind builds. On a Mac, `@crossbind/bridge-tools` runs SWIG and the preprocessor for every bridge but Android's, and the toolchain images run them for the rest. `crossbind doctor` checks that the bridge tools load.":
        'كل منصة يبني لها crossbind. على جهاز Mac، يشغّل `@crossbind/bridge-tools` أداة SWIG والمعالج المسبق لكل جسر عدا جسر Android، وتشغّلهما صور سلسلة الأدوات للباقي. ويتحقق `crossbind doctor` من تحميل أدوات الجسور.',
};
