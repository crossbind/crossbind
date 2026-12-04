// The page-downloads extension's page, its README (extensions/page-downloads/README.md), in Arabic, keyed by its English.
export default {
    'page-downloads': 'page-downloads',
    "Where a page's downloads go, asking on macOS, iOS and Android and saving to Downloads on Linux.":
        'وجهة تنزيلات الصفحة، بالسؤال على macOS و iOS و Android وبالحفظ في Downloads على Linux.',
    npm: 'npm',
    Source: 'المصدر',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'يأتي مع `@crossbind/core-app-host`: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    'What it does': 'ما يفعله',
    "A download the page starts, as a link with the `download` attribute, asks where to save: in a save panel on macOS, in the system's export sheet on iOS and in its save picker on Android. On Linux it goes to the user's Downloads folder.":
        'التنزيل الذي تبدؤه الصفحة، كرابط فيه السمة `download`، يسأل عن مكان الحفظ: في لوحة حفظ على macOS، وفي ورقة التصدير في النظام على iOS، وفي منتقي الحفظ على Android. وعلى Linux يذهب إلى مجلد Downloads لدى المستخدم.',
    Platforms: 'المنصات',
    'macOS, iOS, Android and Linux; on Windows, WebView2 shows its own downloads.':
        'macOS و iOS و Android و Linux؛ وعلى Windows يعرض WebView2 تنزيلاته الخاصة.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "It holds the role `page-downloads`. An extension with `replaces: 'page-downloads'` takes it; `app: { without: ['page-downloads'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "يشغل الدور `page-downloads`. ويأخذه ملحق فيه `replaces: 'page-downloads'`؛ ويستبعده `app: { without: ['page-downloads'] }` في `crossbind.config.js`. ويوضح [الدليل](/guide/extensions/#replace) الطريقة، و [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ما يجيب عنه البديل.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        'يضم [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) الخطافات (hooks) التي يجيب عنها البديل.',
};
