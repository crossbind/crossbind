// The msix extension's page, its README (extensions/msix/README.md), in Arabic, keyed by its English.
export default {
    msix: 'msix',
    "A Windows app's MSIX package: for the Microsoft Store, which signs, hosts and updates it, or handed out, signed with the app's key.":
        'حزمة MSIX لتطبيق Windows: لمتجر Microsoft Store، الذي يوقّعها ويستضيفها ويحدّثها، أو للتوزيع، موقّعةً بمفتاح التطبيق.',
    npm: 'npm',
    Source: 'المصدر',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'يأتي مع `@crossbind/core-app-host`: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    Use: 'الاستخدام',
    'For the Store, `app.windows.msix` in `crossbind.config.js` gives the identity Partner Center\'s Product identity page shows once the app\'s name is reserved as an "MSIX or PWA app":':
        'للمتجر، يعطي `app.windows.msix` في `crossbind.config.js` الهوية التي تعرضها صفحة «Product identity» في Partner Center بعد حجز اسم التطبيق بنوع «MSIX or PWA app»:',
    "A Windows build then writes an `.msix` named after the app and its architecture beside the app's folder, unsigned, which Partner Center takes and the Store signs.":
        'ثم يكتب بناء Windows ملف `.msix` يحمل اسم التطبيق ومعماريته بجوار مجلد التطبيق، دون توقيع، يقبله Partner Center ويوقّعه المتجر.',
    "A package to hand out instead, with `msix` in `app.installers` and no `app.windows.msix`, takes the app's id as its name and its publisher from the certificate of the app's signing key (`CROSSBIND_WINDOWS_SIGNING_*`), which signs it too. Windows installs it where that certificate is trusted.":
        'أما الحزمة المخصصة للتوزيع، مع `msix` في `app.installers` ودون `app.windows.msix`، فتأخذ معرّف التطبيق اسمًا لها، وناشرها من شهادة مفتاح توقيع التطبيق (`CROSSBIND_WINDOWS_SIGNING_*`)، الذي يوقّعها أيضًا. ويثبّتها Windows حيث تكون تلك الشهادة موثوقة.',
    "The version is `package.json`'s, as `1.2.3.0`. A prerelease such as `1.2.3-beta.1` stops the build, as the Store cannot tell it from the release.":
        'الإصدار هو إصدار `package.json`، بصيغة `1.2.3.0`. والإصدار التمهيدي مثل `1.2.3-beta.1` يوقف البناء، لأن المتجر لا يستطيع تمييزه عن الإصدار النهائي.',
    "The logos come from `app.icon`, and the URL schemes and file types from `app.urlSchemes` and `app.fileTypes`. The app also opens by its executable's name, as an alias.":
        'تأتي الشعارات من `app.icon`، ومخططات URL وأنواع الملفات من `app.urlSchemes` و `app.fileTypes`. ويُفتح التطبيق أيضًا باسم ملفه التنفيذي، كاسم مستعار.',
    'An app from its package does not update itself: `updater.check()` rejects there, and the Store, or a newer package, updates it.':
        'التطبيق المثبَّت من حزمته لا يحدّث نفسه: يفشل `updater.check()` هناك، ويحدّثه المتجر أو حزمة أحدث.',
    Platforms: 'المنصات',
    'Windows 10 1809 and later, x64 and arm64.': 'Windows 10 1809 وما بعده، على x64 و arm64.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "An extension named `msix` with an installer takes its place, and `app: { without: ['msix'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "ويحل محله ملحق اسمه `msix` فيه مثبِّت، ويستبعده `app: { without: ['msix'] }` في `crossbind.config.js`. ويوضح [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) ما يقدمه المثبِّت.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer.':
        'يضم [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) كل المثبِّتات.',
};
