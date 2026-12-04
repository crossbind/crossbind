// The shortcuts extension's page, its README (extensions/shortcuts/README.md), in Arabic, keyed by its English.
export default {
    shortcuts: 'shortcuts',
    "The quick actions of a phone app's icon.": 'الإجراءات السريعة لأيقونة تطبيق الهاتف.',
    npm: 'npm',
    Source: 'المصدر',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'يأتي مع `@crossbind/core-app-host`: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    Use: 'الاستخدام',
    Options: 'الخيارات',
    "`app.shortcutItems` lists the quick actions of the app's icon, as `[{ type: 'new-note', title: 'New note' }]`. The app has this extension only where one is listed.":
        "يسرد `app.shortcutItems` الإجراءات السريعة لأيقونة التطبيق، مثل `[{ type: 'new-note', title: 'New note' }]`. ولا يحتوي التطبيق على هذا الملحق إلا إذا أُدرج إجراء.",
    Platforms: 'المنصات',
    'iOS and Android.': 'iOS و Android.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "It holds the role `shortcuts`. An extension with `replaces: 'shortcuts'` takes it; `app: { without: ['shortcuts'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.shortcutItems` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "يشغل الدور `shortcuts`. ويأخذه ملحق فيه `replaces: 'shortcuts'`؛ ويستبعده `app: { without: ['shortcuts'] }` في `crossbind.config.js`. واستبعاده مع تعيين `app.shortcutItems` يوقف البناء. ويوضح [الدليل](/guide/extensions/#replace) الطريقة، و [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ما يجيب عنه البديل.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) has what an item takes.':
        'يوضح [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) ما يقبله العنصر.',
};
