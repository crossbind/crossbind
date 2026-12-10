// The page-dialogs extension's page, its README (extensions/page-dialogs/README.md), in Arabic, keyed by its English.
export default {
    'page-dialogs': 'page-dialogs',
    "A page's alert, confirm and prompt, as the system's dialogs.":
        'دوال alert و confirm و prompt في الصفحة، كمربعات حوار النظام.',
    npm: 'npm',
    Source: 'المصدر',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'يأتي مع `@crossbind/extension-app`: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    'What it does': 'ما يفعله',
    "The page's `alert()`, `confirm()` and `prompt()` show as the system's own dialogs, under the app's name, or for a page of an origin an extension serves under that origin's label, and the page waits for their answer, as in a browser.":
        'تظهر `alert()` و `confirm()` و `prompt()` في الصفحة كمربعات حوار النظام نفسه، تحت اسم التطبيق، أو تحت تسمية الأصل (origin) لصفحة من أصل يخدمه ملحق، وتنتظر الصفحة إجابتها، كما في المتصفح.',
    Platforms: 'المنصات',
    'macOS, iOS, Linux, Windows and Android.': 'macOS و iOS و Linux و Windows و Android.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "It holds the role `page-dialogs`. An extension with `replaces: 'page-dialogs'` takes it; `without: ['page-dialogs']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "يشغل الدور `page-dialogs`. ويأخذه ملحق فيه `replaces: 'page-dialogs'`؛ ويستبعده `without: ['page-dialogs']` في `crossbind.config.js`. ويوضح [الدليل](/guide/using-extensions/#replace) الطريقة، و [المرجع](/reference/extension-api/host/#the-host-s-own-extensions) ما يجيب عنه البديل.",
    '[The reference](/reference/extension-api/page/#the-page-s-requests) has the hooks a replacement answers.':
        'يضم [المرجع](/reference/extension-api/page/#the-page-s-requests) الخطافات (hooks) التي يجيب عنها البديل.',
};
