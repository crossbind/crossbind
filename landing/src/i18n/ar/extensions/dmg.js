// The dmg extension's page, its README (extensions/dmg/README.md), in Arabic, keyed by its English.
export default {
    dmg: 'dmg',
    'A macOS disk image, which is also what Apple notarizes.': 'صورة قرص لنظام macOS، وهي أيضًا ما تصدّق عليه Apple.',
    npm: 'npm',
    Source: 'المصدر',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'يأتي مع `@crossbind/core-app-host`: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    Use: 'الاستخدام',
    'A macOS build writes a `.dmg` named after the app beside it: a window with the app and a link to Applications, which its user drags it to. With a Developer ID and an App Store Connect key, the disk image is what Apple notarizes.':
        'يكتب بناء macOS ملف `.dmg` يحمل اسم التطبيق بجواره: نافذة فيها التطبيق ورابط إلى مجلد Applications، يسحب المستخدم التطبيق إليه. ومع Developer ID ومفتاح App Store Connect، تكون صورة القرص هي ما تصدّق عليه Apple.',
    Platforms: 'المنصات',
    'macOS.': 'macOS.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "An extension named `dmg` with an installer takes its place, and `app: { without: ['dmg'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "ويحل محله ملحق اسمه `dmg` فيه مثبِّت، ويستبعده `app: { without: ['dmg'] }` في `crossbind.config.js`. ويوضح [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) ما يقدمه المثبِّت.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "يضم [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) كل المثبِّتات، ويسمّي `app.installers` المثبِّتات التي يشغّلها البناء، مثل `['dmg']`.",
};
