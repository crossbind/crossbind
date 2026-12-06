// The microsoft-store extension's page, its README (extensions/microsoft-store/README.md), in Arabic, keyed by its English.
export default {
    'microsoft-store': 'microsoft-store',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API, and submits them for certification.":
        'يرسل حزم MSIX لتطبيق Windows وصفحته في المتجر إلى Microsoft Store عبر واجهة API للإرسال في Partner Center، ويقدّمها للاعتماد.',
    npm: 'npm',
    Source: 'المصدر',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        'يثبّته ذلك بمدير حزم التطبيق ويدرجه في `crossbind.config.js` الخاص بالتطبيق:',
    Use: 'الاستخدام',
    '`crossbind app store` lists what only Partner Center does: reserving the app\'s name as an "MSIX or PWA app", whose identity goes in `msix({ name, publisher, publisherDisplayName })`; the Entra ID application its API takes, whose tenant the account\'s owner associates first; and what the app\'s first submission still wants there, its age ratings first. An upload builds the MSIX packages, x64 and arm64, and leaves them with the listing in `store/microsoft-store` in a submission of the app, not submitted yet; the app\'s first goes up the same way and is finished in Partner Center. A release puts the listing into that submission again and commits it for certification, with no build, and `--rollout` gives the packages to a share of the app\'s users first. `crossbind app store microsoft-store --send` sends the listing alone, with no build, in a submission of the packages Partner Center has, and stops at one an upload left, naming the release.':
        'يسرد `crossbind app store` ما لا يفعله إلا Partner Center: حجز اسم التطبيق بنوع «MSIX or PWA app»، وتوضع هويته في `msix({ name, publisher, publisherDisplayName })`؛ وتطبيق Entra ID الذي تحتاج إليه واجهة API فيه، والذي يربط مالك الحساب مستأجره (tenant) أولًا؛ وما يتطلبه الإرسال الأول للتطبيق هناك، وأولها التصنيفات العمرية. ويبني الرفع حزم MSIX، لمعماريتي x64 و arm64، ويتركها مع صفحة المتجر في `store/microsoft-store` في إرسال للتطبيق لم يُقدَّم بعد؛ ويُرفع الإرسال الأول للتطبيق بالطريقة نفسها ويُستكمل في Partner Center. وعند طرح الإصدار تُوضع صفحة المتجر في ذلك الإرسال مرة أخرى ويُقدَّم للاعتماد، دون بناء، ويعطي `--rollout` الحزم لنسبة من مستخدمي التطبيق أولًا. ويرسل `crossbind app store microsoft-store --send` صفحة المتجر وحدها، دون بناء، في إرسال للحزم الموجودة في Partner Center، ويتوقف عند إرسال تركه رفع سابق، ذاكرًا طرح الإصدار.',
    Platforms: 'المنصات',
    'A Windows app.': 'تطبيق Windows.',
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) has what it needs, the listing's files and how an upload asks for what is missing.":
        'يضم [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) ما يحتاج إليه، وملفات صفحة المتجر، وكيف يطلب الرفع ما ينقصه.',
};
