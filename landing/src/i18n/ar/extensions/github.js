// The github extension's page, its README (extensions/github/README.md), in Arabic, keyed by its English.
export default {
    github: 'github',
    "Puts a desktop app's installers and update on a GitHub release.":
        'يضع مثبِّتات تطبيق سطح المكتب وتحديثه في إصدار GitHub.',
    npm: 'npm',
    Source: 'المصدر',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'يأتي مع `@crossbind/core-app-host`: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    Use: 'الاستخدام',
    "An upload builds the desktop app and puts its installers, and with `app.updater` its update and the update's manifest, on the draft GitHub release of the version `package.json` gives. A release puts the draft out, with no build.":
        'يبني الرفع تطبيق سطح المكتب ويضع مثبِّتاته، ومع `app.updater` تحديثه وبيان التحديث (manifest)، في مسودة إصدار GitHub للنسخة التي يحددها `package.json`. أما طرح الإصدار فينشر المسودة، دون بناء.',
    Platforms: 'المنصات',
    'macOS, Linux and Windows apps.': 'تطبيقات macOS و Linux و Windows.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "An extension named `github` with a publisher takes its place, and `app: { without: ['github'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "ويحل محله ملحق اسمه `github` فيه ناشر، ويستبعده `app: { without: ['github'] }` في `crossbind.config.js`. ويوضح [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) ما يقدمه الناشر.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) has the token it takes and the address `app.updater.url` points at.':
        'يضم [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) الرمز المميز الذي يحتاج إليه والعنوان الذي يشير إليه `app.updater.url`.',
};
