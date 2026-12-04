// The microsoft-store extension's page, its README (extensions/microsoft-store/README.md), in Arabic, keyed by its English.
export default {
    'microsoft-store': 'microsoft-store',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API, and submits them for certification.":
        'يرسل حزم MSIX لتطبيق Windows وصفحته في المتجر إلى Microsoft Store عبر واجهة API للإرسال في Partner Center، ويقدّمها للاعتماد.',
    npm: 'npm',
    Source: 'المصدر',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'يأتي مع `@crossbind/core-app-host`: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    Use: 'الاستخدام',
    '`crossbind app store` lists what only Partner Center does: reserving the app\'s name as an "MSIX or PWA app", whose identity goes in `app.windows.msix`; the Entra ID application its API takes, whose tenant the account\'s owner associates first; and what the app\'s first submission still wants there, its age ratings first. An upload builds the MSIX packages, x64 and arm64, and leaves them with the listing in `store/microsoft-store` in a submission of the app, not submitted yet; the app\'s first goes up the same way and is finished in Partner Center. A release puts the listing into that submission again and commits it for certification, with no build, and `--rollout` gives the packages to a share of the app\'s users first. `crossbind app store microsoft-store --send` sends the listing alone, with no build, in a submission of the packages Partner Center has, and stops at one an upload left, naming the release.':
        'يسرد `crossbind app store` ما لا يفعله إلا Partner Center: حجز اسم التطبيق بنوع «MSIX or PWA app»، وتوضع هويته في `app.windows.msix`؛ وتطبيق Entra ID الذي تحتاج إليه واجهة API فيه، والذي يربط مالك الحساب مستأجره (tenant) أولًا؛ وما يتطلبه الإرسال الأول للتطبيق هناك، وأولها التصنيفات العمرية. ويبني الرفع حزم MSIX، لمعماريتي x64 و arm64، ويتركها مع صفحة المتجر في `store/microsoft-store` في إرسال للتطبيق لم يُقدَّم بعد؛ ويُرفع الإرسال الأول للتطبيق بالطريقة نفسها ويُستكمل في Partner Center. وعند طرح الإصدار تُوضع صفحة المتجر في ذلك الإرسال مرة أخرى ويُقدَّم للاعتماد، دون بناء، ويعطي `--rollout` الحزم لنسبة من مستخدمي التطبيق أولًا. ويرسل `crossbind app store microsoft-store --send` صفحة المتجر وحدها، دون بناء، في إرسال للحزم الموجودة في Partner Center، ويتوقف عند إرسال تركه رفع سابق، ذاكرًا طرح الإصدار.',
    Platforms: 'المنصات',
    'A Windows app.': 'تطبيق Windows.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "An extension named `microsoft-store` with a publisher takes its place, and `app: { without: ['microsoft-store'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "ويحل محله ملحق اسمه `microsoft-store` فيه ناشر، ويستبعده `app: { without: ['microsoft-store'] }` في `crossbind.config.js`. ويوضح [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) ما يقدمه الناشر.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) has what it needs, the listing's files and how an upload asks for what is missing.":
        'يضم [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) ما يحتاج إليه، وملفات صفحة المتجر، وكيف يطلب الرفع ما ينقصه.',
};
