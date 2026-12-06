// The conan extension's page, its README (extensions/conan/README.md), in Arabic, keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        'حزم C و C++\u200e من ConanCenter، تُبنى كل منها بسلسلة أدوات الهدف الذي تُربط به.',
    npm: 'npm',
    Source: 'المصدر',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the packages the project uses:":
        'يثبّته ذلك بمدير حزم المشروع ويدرجه في `crossbind.config.js`، حيث يأخذ الحزم التي يستخدمها المشروع:',
    Use: 'الاستخدام',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        'يثبّت البناء الحزم لكل هدف من أهدافه بالمحوّلات البرمجية والعلامات التي يستخدمها crossbind، ويكتب الإصدارات التي أخذها في `conan.lock`. ويضم [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) الخيارات التي تقبلها الحزمة، وما يفعله البناء، وصفوف التراخيص.',
    Platforms: 'المنصات',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes. No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        'عمليات بناء الويب و Android و iOS، وإضافات Node.js لأنظمة Linux و macOS و Windows. وتحمل صور سلسلة الأدوات Conan؛ أما حزم iOS و macOS فتُبنى على جهاز Mac لديك، باستخدام Conan الموجود في `PATH`. ويوضح [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) إصدار Conan المطلوب لذلك. لا دعم لـ WASI: ليس لدى Conan هدف WASI، لذا يتوقف `crossbind build -p wasi` ما دام conan مدرجًا.',
    'A library may declare Conan packages too. The build takes each package once: at the version the project declares, else at the highest one declared, while their options agree.':
        'يمكن للمكتبة أيضًا أن تعلن حزم Conan. ويأخذ البناء كل حزمة مرة واحدة: بالإصدار الذي يعلنه المشروع، وإلا فبأعلى إصدار معلَن، ما دامت خياراتها متوافقة.',
};
