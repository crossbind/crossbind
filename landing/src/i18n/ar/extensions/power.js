// The power extension's page, its README (extensions/power/README.md), in Arabic, keyed by its English.
export default {
    power: 'power',
    'Tells a desktop page when the system sleeps and wakes.':
        'يُعلم صفحة سطح المكتب حين يدخل النظام في وضع السكون وحين يستيقظ.',
    npm: 'npm',
    Source: 'المصدر',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'يأتي مع `@crossbind/core-app-host`: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    Use: 'الاستخدام',
    Platforms: 'المنصات',
    "macOS, Linux and Windows, from the time the app's first window opens.":
        'macOS و Linux و Windows، منذ فتح أول نافذة للتطبيق.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "It holds the role `power`. An extension with `replaces: 'power'` takes it; `app: { without: ['power'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "يشغل الدور `power`. ويأخذه ملحق فيه `replaces: 'power'`؛ ويستبعده `app: { without: ['power'] }` في `crossbind.config.js`. ويوضح [الدليل](/guide/extensions/#replace) الطريقة، و [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ما يجيب عنه البديل.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#events-and-callbacks) has the app's other events.":
        'يضم [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#events-and-callbacks) أحداث التطبيق الأخرى.',
};
