// The google-play extension's page, its README (extensions/google-play/README.md), in Arabic, keyed by its English.
export default {
    'google-play': 'google-play',
    "Sends an Android bundle to a Google Play testing track, puts what the testers have out on production, at a staged rollout's share, and sends the app's listing alone.":
        'يرسل الحزمة المجمّعة لتطبيق Android إلى مسار اختبار في Google Play، ويطرح ما لدى المختبِرين في مسار الإنتاج، بنسبة طرح مرحلي، ويرسل صفحة التطبيق في المتجر وحدها.',
    npm: 'npm',
    Source: 'المصدر',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'يأتي مع `@crossbind/core-app-host`: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    Use: 'الاستخدام',
    "An upload builds the Android app with the next versionCode Google Play takes and puts its bundle out to the testers of a testing track: `internal` unless `--track` names another. `crossbind app upload -p android` with no store name uses it. A release puts the newest release the testing tracks have out on production, with no build, and `--rollout` gives it to a percent of the users first. The listing in `store/google-play`, its texts, images and settings, goes with a release, or alone with `crossbind app store google-play --send`; an upload sends the release's notes.":
        'يبني الرفع تطبيق Android برقم versionCode التالي الذي يقبله Google Play، ويطرح حزمته المجمّعة لمن يختبرون التطبيق في مسار اختبار: `internal` ما لم يحدد `--track` مسارًا آخر. ويستخدمه `crossbind app upload -p android` دون اسم متجر. وعند طرح الإصدار يُنقل أحدث إصدار في مسارات الاختبار إلى مسار الإنتاج، دون بناء، ويعطيه `--rollout` لنسبة مئوية من المستخدمين أولًا. وتذهب صفحة المتجر في `store/google-play`، بنصوصها وصورها وإعداداتها، مع طرح الإصدار، أو وحدها باستخدام `crossbind app store google-play --send`؛ ويرسل الرفع ملاحظات الإصدار.',
    Platforms: 'المنصات',
    'An Android app.': 'تطبيق Android.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "An extension named `google-play` with a publisher takes its place, and `app: { without: ['google-play'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "ويحل محله ملحق اسمه `google-play` فيه ناشر، ويستبعده `app: { without: ['google-play'] }` في `crossbind.config.js`. ويوضح [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) ما يقدمه الناشر.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) has what it needs before the build, and how it asks for what is missing.':
        'يضم [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) ما يحتاج إليه قبل البناء، وكيف يطلب ما ينقصه.',
};
