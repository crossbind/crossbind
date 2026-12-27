// The snap-store extension's page, its README (extensions/snap-store/README.md), in Arabic, keyed by its English.
export default {
    'snap-store': 'snap-store',
    "Sends a Linux app's snaps to a testing channel of the Snap Store, puts what the testers have out to everyone, and sends the app's page.":
        'يرسل حزم snap لتطبيق Linux إلى قناة اختبار في Snap Store، ويطرح للجميع ما لدى المختبِرين، ويرسل صفحة التطبيق.',
    npm: 'npm',
    Source: 'المصدر',
    Install: 'التثبيت',
    "That installs both with the app's package manager and lists them in the app's `crossbind.config.js`:":
        'يثبّت ذلك الاثنين بمدير حزم التطبيق ويدرجهما في `crossbind.config.js` الخاص بالتطبيق:',
    Use: 'الاستخدام',
    'An upload builds a snap for each architecture and puts it on a testing channel: `edge` unless `--channel` names `beta` or `candidate`. A release puts the newest snaps the testing channels have on `stable`, with no build, and `--rollout` gives them to a percent of the devices first. The page in `store/snap-store` goes with a release, or alone with `crossbind store snap-store --send`.':
        'يبني الرفع حزمة snap لكل معمارية ويضعها على قناة اختبار: `edge` ما لم يحدد `--channel` القناة `beta` أو `candidate`. ويضع طرح الإصدار على `stable`، دون بناء، أحدث حزم snap لدى قنوات الاختبار، ويعطيها `--rollout` لنسبة مئوية من الأجهزة أولًا. وتذهب الصفحة في `store/snap-store` مع طرح الإصدار، أو وحدها باستخدام `crossbind store snap-store --send`.',
    Platforms: 'المنصات',
    'A Linux app, which [`snap()`](/extensions/snap/) packs.': 'تطبيق Linux يحزمه [`snap()`](/extensions/snap/).',
    "[The guide](/guide/snap-store/) has what it needs, how it signs in and the page's files.":
        'يضم [الدليل](/guide/snap-store/) ما يحتاج إليه، وكيف يسجّل الدخول، وملفات الصفحة.',
};
