// The instance extension's page, its README (extensions/instance/README.md), in Arabic, keyed by its English.
export default {
    instance: 'instance',
    'Keeps a desktop app to one instance, handing later launches to the one running.':
        'يُبقي تطبيق سطح المكتب في مثيل واحد، ويسلّم عمليات التشغيل اللاحقة إلى المثيل العامل.',
    npm: 'npm',
    Source: 'المصدر',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'يأتي مع `@crossbind/core-app-host`: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    Use: 'الاستخدام',
    "A later launch brings the running app's window to the front and hands it its arguments.":
        'يُحضر التشغيل اللاحق نافذة التطبيق العامل إلى الواجهة ويسلّمه وسائطه.',
    Options: 'الخيارات',
    '`app.singleInstance: true` keeps the app to one instance. On Windows and Linux an app with URL schemes or file types has it without asking, as a link or a file starts the app again there; `false` turns that off.':
        'يُبقي `app.singleInstance: true` التطبيق في مثيل واحد. وعلى Windows و Linux يحصل عليه التطبيق الذي له مخططات URL أو أنواع ملفات دون طلب، لأن الرابط أو الملف يشغّل التطبيق مرة أخرى هناك؛ ويوقف `false` ذلك.',
    Platforms: 'المنصات',
    'macOS, Linux and Windows. A phone keeps every app to one instance itself.':
        'macOS و Linux و Windows. أما الهاتف فيُبقي كل تطبيق في مثيل واحد بنفسه.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "It holds the role `instance`. An extension with `replaces: 'instance'` takes it; `app: { without: ['instance'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.singleInstance` is true stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "يشغل الدور `instance`. ويأخذه ملحق فيه `replaces: 'instance'`؛ ويستبعده `app: { without: ['instance'] }` في `crossbind.config.js`. واستبعاده مع ضبط `app.singleInstance` على true يوقف البناء. ويوضح [الدليل](/guide/extensions/#replace) الطريقة، و [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ما يجيب عنه البديل.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) has how a launch is handed over.':
        'يوضح [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) كيف يُسلَّم التشغيل.',
};
