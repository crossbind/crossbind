// The page-drops extension's page, its README (extensions/page-drops/README.md), in Arabic, keyed by its English.
export default {
    'page-drops': 'page-drops',
    'The paths of files dropped on a desktop page, which a web page never gets.':
        'مسارات الملفات التي تُسقط على صفحة سطح المكتب، والتي لا تحصل عليها صفحة الويب أبدًا.',
    npm: 'npm',
    Source: 'المصدر',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'يأتي مع `@crossbind/core-app-host`: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    'What it does': 'ما يفعله',
    "When its user drops files on a desktop page, the page gets the event `drop`, `{ paths, x, y }`: their absolute paths, which a web page never gets, and where they were dropped. The page's own `drop` event still fires, with its `File`s.":
        'حين يُسقط المستخدم ملفات على صفحة سطح المكتب، تتلقى الصفحة الحدث `drop`، أي `{ paths, x, y }`: مساراتها المطلقة، التي لا تحصل عليها صفحة الويب أبدًا، والموضع الذي أُسقطت فيه. ويظل حدث `drop` الخاص بالصفحة يُطلق، مع كائنات `File` الخاصة به.',
    Platforms: 'المنصات',
    'macOS, Linux and Windows.': 'macOS و Linux و Windows.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "It holds the role `page-drops`. An extension with `replaces: 'page-drops'` takes it; `app: { without: ['page-drops'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "يشغل الدور `page-drops`. ويأخذه ملحق فيه `replaces: 'page-drops'`؛ ويستبعده `app: { without: ['page-drops'] }` في `crossbind.config.js`. ويوضح [الدليل](/guide/extensions/#replace) الطريقة، و [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ما يجيب عنه البديل.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        'يضم [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) الخطافات (hooks) التي يجيب عنها البديل.',
};
