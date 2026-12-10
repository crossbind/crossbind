// The dmg extension's page, its README (extensions/dmg/README.md), in Arabic, keyed by its English.
export default {
    dmg: 'dmg',
    'A macOS disk image, which is also what Apple notarizes.': 'صورة قرص لنظام macOS، وهي أيضًا ما تصدّق عليه Apple.',
    npm: 'npm',
    Source: 'المصدر',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'يأتي مع `@crossbind/extension-app`: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    Use: 'الاستخدام',
    'A macOS build writes a `.dmg` named after the app beside it: a window with the app and a link to Applications, which its user drags it to. With a Developer ID and an App Store Connect key, the disk image is what Apple notarizes.':
        'يكتب بناء macOS ملف `.dmg` يحمل اسم التطبيق بجواره: نافذة فيها التطبيق ورابط إلى مجلد Applications، يسحب المستخدم التطبيق إليه. ومع Developer ID ومفتاح App Store Connect، تكون صورة القرص هي ما تصدّق عليه Apple.',
    Platforms: 'المنصات',
    'macOS.': 'macOS.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "An extension named `dmg` with an installer takes its place, and `without: ['dmg']` in `crossbind.config.js` leaves it out. [The reference](/reference/extension-api/publishers/#installers) says what one gives.":
        "ويحل محله ملحق اسمه `dmg` فيه مثبِّت، ويستبعده `without: ['dmg']` في `crossbind.config.js`. ويوضح [المرجع](/reference/extension-api/publishers/#installers) ما يقدمه المثبِّت.",
    "[The reference](/reference/app/installers/#installers) has every installer, and `app({ installers })` names those a build runs, as `['dmg']`.":
        "يضم [المرجع](/reference/app/installers/#installers) كل المثبِّتات، ويسمّي `app({ installers })` المثبِّتات التي يشغّلها البناء، مثل `['dmg']`.",
};
