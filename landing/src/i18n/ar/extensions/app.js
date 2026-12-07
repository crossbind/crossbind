// The app extension's page, its README (extensions/app/README.md), in Arabic, keyed by its English.
export default {
    app: 'app',
    "The app host: a project's page in the system webview and its bindings native in Hermes, as an app for macOS, Linux, Windows, iOS and Android.":
        'مضيف التطبيق: صفحة المشروع في عارض الويب الخاص بالنظام وارتباطاته تعمل أصليًا في Hermes، كتطبيق لأنظمة macOS وLinux وWindows وiOS وAndroid.',
    npm: 'npm',
    Source: 'المصدر',
    "That installs it with the app's package manager and lists `app()` in the app's `crossbind.config.js`, whose options are the app's settings; `target: { runtimeEnv: 'app' }` makes the project an app:":
        "يثبّته هذا بمدير حزم التطبيق ويُدرج `app()` في `crossbind.config.js` الخاص بالتطبيق، وخياراته هي إعدادات التطبيق؛ ويجعل `target: { runtimeEnv: 'app' }` المشروع تطبيقًا:",
    Use: 'الاستخدام',
    "`crossbind app dev` opens the app on the tool's dev server, and `crossbind app build` makes it for this machine or the platform `-p` names: a macOS, Linux or Windows app, an Xcode project for iOS, or an Android APK. The page imports `crossbind/app` for the app's own functions and events.":
        'يفتح `crossbind app dev` التطبيق على خادم التطوير الخاص بالأداة، ويبنيه `crossbind app build` لهذا الجهاز أو للمنصة التي يسمّيها `-p`: تطبيق لـ macOS أو Linux أو Windows، أو مشروع Xcode لـ iOS، أو ملف APK لـ Android. وتستورد الصفحة `crossbind/app` لدوال التطبيق وأحداثه الخاصة.',
    Options: 'الخيارات',
    "`app({ … })` takes the app's settings, each optional: its name, id, icon and window, the links and files that open it, the reasons it gives for devices, its installers and its stores. [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) has each.":
        'يأخذ `app({ … })` إعدادات التطبيق، وكلها اختيارية: اسمه ومعرّفه وأيقونته ونافذته، والروابط والملفات التي تفتحه، والأسباب التي يقدّمها للأجهزة، ومثبّتاته ومتاجره. ويشرح [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) كلًّا منها.',
    Platforms: 'المنصات',
    'macOS, Linux, Windows, iOS and Android. Its own extensions, as `links` and `files`, come with it.':
        'macOS وLinux وWindows وiOS وAndroid. وتأتي معه ملحقاته الخاصة، مثل `links` و`files`.',
    "It carries webview/webview (MIT), JSI's `jsi.cpp` (MIT) and the WebView2 SDK's license (BSD-3-Clause) in `third_party/`; an app links Hermes (MIT), the release React Native publishes, built from its pinned source on Linux and Windows.":
        'يحمل webview/webview (MIT) و`jsi.cpp` من JSI (MIT) وترخيص WebView2 SDK (BSD-3-Clause) في `third_party/`؛ ويرتبط التطبيق بـ Hermes (MIT)، الإصدار الذي ينشره React Native، مبنيًا من مصدره المثبَّت على Linux وWindows.',
};
