// The page-files extension's page, its README (extensions/page-files/README.md), in Arabic, keyed by its English.
export default {
    'page-files': 'page-files',
    "The system's picker for a page's file input, on macOS and Android.":
        'منتقي الملفات في النظام لحقل إدخال الملفات في الصفحة، على macOS و Android.',
    npm: 'npm',
    Source: 'المصدر',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'يأتي مع `@crossbind/core-app-host`: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    'What it does': 'ما يفعله',
    "A page's file input opens the system's picker, with the types and the multiple choice the input asks for. The picker closes as its page goes before its user picks: as another page replaces it, its origin ends or its window closes.":
        'يفتح حقل إدخال الملفات في الصفحة منتقي النظام، بالأنواع وبإمكانية الاختيار المتعدد التي يطلبها الحقل. ويُغلق المنتقي إذا غادرت صفحته قبل أن يختار المستخدم: كأن تحل محلها صفحة أخرى، أو ينتهي أصلها، أو تُغلق نافذتها.',
    Platforms: 'المنصات',
    'macOS and Android; the other webviews show their own picker.':
        'macOS و Android؛ وتعرض طرق العرض الأخرى (webviews) منتقيها الخاص.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "It holds the role `page-files`. An extension with `replaces: 'page-files'` takes it; `app: { without: ['page-files'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "يشغل الدور `page-files`. ويأخذه ملحق فيه `replaces: 'page-files'`؛ ويستبعده `app: { without: ['page-files'] }` في `crossbind.config.js`. ويوضح [الدليل](/guide/extensions/#replace) الطريقة، و [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ما يجيب عنه البديل.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        'يضم [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) الخطافات (hooks) التي يجيب عنها البديل.',
};
