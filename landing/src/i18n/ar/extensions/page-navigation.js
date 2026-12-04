// The page-navigation extension's page, its README (extensions/page-navigation/README.md), in Arabic, keyed by its English.
export default {
    'page-navigation': 'page-navigation',
    "Loads the app's pages and the origins it lists, and opens other links the user follows in the browser.":
        'يحمّل صفحات التطبيق والأصول (origins) التي يسردها، ويفتح الروابط الأخرى التي يتبعها المستخدم في المتصفح.',
    npm: 'npm',
    Source: 'المصدر',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'يأتي مع `@crossbind/core-app-host`: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    'What it does': 'ما يفعله',
    "The app's own pages load, and so do those of the origins `app.navigation.load` lists. A link to another origin that the user follows opens in the default browser; any other navigation loads nothing. It also holds `page-authentication` and answers nothing there, so the host cancels HTTP sign-ins and certificate errors; an extension that takes `page-authentication` can answer them.":
        'تُحمَّل صفحات التطبيق نفسه، وكذلك صفحات الأصول التي يسردها `app.navigation.load`. والرابط إلى أصل آخر يتبعه المستخدم يُفتح في المتصفح الافتراضي؛ وأي تنقل آخر لا يحمّل شيئًا. ويشغل أيضًا الدور `page-authentication` ولا يجيب عن شيء فيه، فيُلغي المضيف عمليات تسجيل الدخول عبر HTTP وأخطاء الشهادات؛ ويستطيع الملحق الذي يأخذ `page-authentication` الإجابة عنها.',
    Options: 'الخيارات',
    "`app.navigation.load` lists the origins that load in the app, as `['https://login.example.com']`.":
        "يسرد `app.navigation.load` الأصول التي تُحمَّل في التطبيق، مثل `['https://login.example.com']`.",
    Platforms: 'المنصات',
    'macOS, iOS, Linux, Windows and Android.': 'macOS و iOS و Linux و Windows و Android.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "It holds the roles `page-authentication` and `page-navigation`. An extension with `replaces: 'page-authentication'` takes that role alone, and this one keeps the rest; `app: { without: ['page-navigation'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.navigation` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "يشغل الدورين `page-authentication` و `page-navigation`. ويأخذ ملحق فيه `replaces: 'page-authentication'` ذلك الدور وحده، ويحتفظ هذا الملحق بالبقية؛ ويستبعده `app: { without: ['page-navigation'] }` في `crossbind.config.js`. واستبعاده مع تعيين `app.navigation` يوقف البناء. ويوضح [الدليل](/guide/extensions/#replace) الطريقة، و [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ما يجيب عنه البديل.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        'يضم [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) الخطافات (hooks) التي يجيب عنها البديل.',
};
