// The back extension's page, its README (extensions/back/README.md), in Arabic, keyed by its English.
export default {
    back: 'back',
    "Android's Back, which a page takes while it shows what Back closes.":
        'زر «رجوع» في Android، تتولاه الصفحة ما دامت تعرض ما يغلقه زر الرجوع.',
    npm: 'npm',
    Source: 'المصدر',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'يأتي مع `@crossbind/core-app-host`: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    Use: 'الاستخدام',
    "`back.take(listener)` resolves once the app holds Back for the page, with the function that lets go of it. While it is taken, each Back calls `listener` and does nothing else: the page's history stays where it is, and the app stays in front. Of several takers the newest alone hears a Back, and once it lets go, the one before it hears the next. While the keyboard shows, Back is the keyboard's, as it is with none taken: it takes the keyboard down, and no listener hears it; the next Back is the newest taker's. With none, Back is the app's own: back in the page's history first, and out of the app with none, by the system's own back, whose animation of leaving shows.":
        'يعيد `back.take(listener)`، حين يتولى التطبيق زر الرجوع لصالح الصفحة، الدالة التي تتخلى عنه. وما دام متولًّى، يستدعي كل ضغط على زر الرجوع `listener` ولا يفعل شيئًا آخر: يبقى سجل الصفحة حيث هو، ويبقى التطبيق في الواجهة. ومن بين عدة متولّين لا يسمع ضغطة الرجوع إلا أحدثهم، وحين يتخلى عنه، يسمع الذي قبله الضغطة التالية. وما دامت لوحة المفاتيح ظاهرة، فزر الرجوع للوحة المفاتيح، كما هو الحال حين لا يتولاه أحد: يُخفي لوحة المفاتيح، ولا يسمعه أي مستمع؛ والضغطة التالية لأحدث متولٍّ. وحين لا يتولاه أحد، يكون زر الرجوع للتطبيق نفسه: يعود في سجل الصفحة أولًا، ويخرج من التطبيق إذا لم يبقَ فيه شيء، عبر رجوع النظام نفسه، الذي تظهر حركة مغادرته.',
    "The function that lets go returns nothing and may be called again. A page that goes, by a reload or another page, lets go of all it took. A `listener` that throws leaves Back taken, and its error is the page's, as any uncaught one.":
        'لا تعيد دالة التخلي شيئًا، ويمكن استدعاؤها مرة أخرى. والصفحة التي تغادر، بإعادة تحميل أو بصفحة أخرى، تتخلى عن كل ما تولّته. والمستمع `listener` الذي يرمي استثناءً يُبقي زر الرجوع متولًّى، ويكون خطؤه خطأ الصفحة، مثل أي خطأ لم يُلتقط.',
    Platforms: 'المنصات',
    "Android, for pages of the role `app`: a page of another role, as a project's in the crossbind app, is refused in the host's words for a role. macOS, iOS, Linux and Windows have no Back: there `back.take` resolves with a function that does nothing, asks the app for nothing, and never calls `listener`.":
        'Android، لصفحات الدور `app`: والصفحة ذات الدور الآخر، كصفحة مشروع في تطبيق crossbind، تُرفض بعبارة المضيف الخاصة بالدور. وليس في macOS و iOS و Linux و Windows زر رجوع: فهناك يعيد `back.take` دالة لا تفعل شيئًا، ولا تطلب من التطبيق شيئًا، ولا تستدعي `listener` أبدًا.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "It holds the role `back`. An extension with `replaces: 'back'` takes it; `app: { without: ['back'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "يشغل الدور `back`. ويأخذه ملحق فيه `replaces: 'back'`؛ ويستبعده `app: { without: ['back'] }` في `crossbind.config.js`. ويوضح [الدليل](/guide/extensions/#replace) الطريقة، و [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ما يجيب عنه البديل.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has the app's other functions.":
        'يضم [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) دوال التطبيق الأخرى.',
};
