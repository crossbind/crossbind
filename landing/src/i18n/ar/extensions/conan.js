// The conan extension's page, its README (extensions/conan/README.md), in Arabic, keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        'حزم C و C++\u200e من ConanCenter، تُبنى كل منها بسلسلة أدوات الهدف الذي تُربط به.',
    npm: 'npm',
    Source: 'المصدر',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'هو من تبعيات crossbind: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    Use: 'الاستخدام',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        'يثبّت البناء الحزم لكل هدف من أهدافه بالمحوّلات البرمجية والعلامات التي يستخدمها crossbind، ويكتب الإصدارات التي أخذها في `conan.lock`. ويضم [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) الخيارات التي تقبلها الحزمة، وما يفعله البناء، وصفوف التراخيص.',
    Platforms: 'المنصات',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes.':
        'عمليات بناء الويب و Android و iOS، وإضافات Node.js لأنظمة Linux و macOS و Windows. وتحمل صور سلسلة الأدوات Conan؛ أما حزم iOS و macOS فتُبنى على جهاز Mac لديك، باستخدام Conan الموجود في `PATH`. ويوضح [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) إصدار Conan المطلوب لذلك.',
    Replace: 'الاستبدال',
    'An extension named `conan` that `crossbind.config.js` lists with a package source of its own takes its place. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources) says what one gives.':
        'ويحل محله ملحق اسمه `conan` يدرجه `crossbind.config.js` وله مصدر حزم خاص به. ويوضح [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources) ما يقدمه مصدر الحزم.',
};
