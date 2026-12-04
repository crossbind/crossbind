// The deb extension's page, its README (extensions/deb/README.md), in Arabic, keyed by its English.
export default {
    deb: 'deb',
    'A Debian package for Linux, whose dependencies bring WebKitGTK.':
        'حزمة Debian لنظام Linux، تجلب تبعياتها WebKitGTK.',
    npm: 'npm',
    Source: 'المصدر',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'يأتي مع `@crossbind/core-app-host`: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    Use: 'الاستخدام',
    'A Linux build writes a `.deb` named after the app beside its folder. Its dependencies bring the WebKitGTK and GTK the app runs on, and whatever its extensions list.':
        'يكتب بناء Linux ملف `.deb` يحمل اسم التطبيق بجوار مجلده. وتجلب تبعياته WebKitGTK و GTK اللذين يعمل عليهما التطبيق، وكل ما تسرده ملحقاته.',
    Platforms: 'المنصات',
    'Linux, x64 and arm64.': 'Linux، على x64 و arm64.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "An extension named `deb` with an installer takes its place, and `app: { without: ['deb'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "ويحل محله ملحق اسمه `deb` فيه مثبِّت، ويستبعده `app: { without: ['deb'] }` في `crossbind.config.js`. ويوضح [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) ما يقدمه المثبِّت.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "يضم [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) كل المثبِّتات، ويسمّي `app.installers` المثبِّتات التي يشغّلها البناء، مثل `['dmg']`.",
};
