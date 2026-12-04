// The nsis extension's page, its README (extensions/nsis/README.md), in Arabic, keyed by its English.
export default {
    nsis: 'nsis',
    'A Windows setup program, which a Windows app updates itself from.':
        'برنامج إعداد لنظام Windows، يحدّث تطبيق Windows نفسه منه.',
    npm: 'npm',
    Source: 'المصدر',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'يأتي مع `@crossbind/core-app-host`: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    Use: 'الاستخدام',
    "A Windows build writes a `-setup.exe` named after the app beside its folder. It installs the app for the current user, with a Start menu shortcut, its URL schemes and file types, and an uninstaller; Settings lists the app with `package.json`'s `author` as its publisher. With a signing key in the environment, the setup program and its uninstaller are signed. A Windows app with `app.updater` updates itself from it.":
        'يكتب بناء Windows ملف `-setup.exe` يحمل اسم التطبيق بجوار مجلده. ويثبّت التطبيق للمستخدم الحالي، مع اختصار في قائمة ابدأ، ومخططات URL وأنواع الملفات الخاصة به، وبرنامج إلغاء تثبيت؛ ويعرض تطبيق الإعدادات التطبيقَ مع `author` من `package.json` ناشرًا له. ومع وجود مفتاح توقيع في البيئة، يُوقَّع برنامج الإعداد وبرنامج إلغاء التثبيت. ويحدّث تطبيق Windows الذي فيه `app.updater` نفسه منه.',
    Platforms: 'المنصات',
    'Windows.': 'Windows.',
    "It carries NSIS 3.11's license (zlib, and MIT for its System plugin), whose stub and plugins the setup program holds, in `third_party/nsis/`; provenance in its README.":
        'يحمل ترخيص NSIS 3.11 (وهو zlib، و MIT لمكوّنه الإضافي System)، الذي يحمل برنامج الإعداد الجزء الأساسي (stub) منه ومكوّناته الإضافية، في `third_party/nsis/`؛ والمصدر موضح في ملف README الخاص به.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "An extension named `nsis` with an installer takes its place, and `app: { without: ['nsis'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "ويحل محله ملحق اسمه `nsis` فيه مثبِّت، ويستبعده `app: { without: ['nsis'] }` في `crossbind.config.js`. ويوضح [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) ما يقدمه المثبِّت.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "يضم [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) كل المثبِّتات، ويسمّي `app.installers` المثبِّتات التي يشغّلها البناء، مثل `['dmg']`.",
};
