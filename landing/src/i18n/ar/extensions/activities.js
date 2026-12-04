// The activities extension's page, its README (extensions/activities/README.md), in Arabic, keyed by its English.
export default {
    activities: 'activities',
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        'ميزة Handoff على iOS و macOS، لأنشطة المستخدم التي تعيّنها الصفحة وتواصلها.',
    npm: 'npm',
    Source: 'المصدر',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'يأتي مع `@crossbind/core-app-host`: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    Use: 'الاستخدام',
    Options: 'الخيارات',
    "`app.activityTypes` lists the types of user activities the app sets and continues, as `['com.example.notes.edit']`. The app has this extension only where a type is listed.":
        "يسرد `app.activityTypes` أنواع أنشطة المستخدم التي يعيّنها التطبيق ويواصلها، مثل `['com.example.notes.edit']`. ولا يحتوي التطبيق على هذا الملحق إلا إذا أُدرج نوع.",
    Platforms: 'المنصات',
    'iOS and macOS. Elsewhere `app.setUserActivity` rejects.': 'iOS و macOS. وفي غيرهما يفشل `app.setUserActivity`.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "It holds the role `activities`. An extension with `replaces: 'activities'` takes it; `app: { without: ['activities'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.activityTypes` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "يشغل الدور `activities`. ويأخذه ملحق فيه `replaces: 'activities'`؛ ويستبعده `app: { without: ['activities'] }` في `crossbind.config.js`. واستبعاده مع تعيين `app.activityTypes` يوقف البناء. ويوضح [الدليل](/guide/extensions/#replace) الطريقة، و [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ما يجيب عنه البديل.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) has the rules of a type.':
        'يضم [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) قواعد كل نوع.',
};
