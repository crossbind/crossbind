// The shell extension's page, its README (extensions/shell/README.md), in Arabic, keyed by its English.
export default {
    shell: 'shell',
    'Opens addresses and files outside the app, shows them in the file manager, moves them to the trash.':
        'يفتح العناوين والملفات خارج التطبيق، ويعرضها في مدير الملفات، وينقلها إلى سلة المحذوفات.',
    npm: 'npm',
    Source: 'المصدر',
    'It comes with `@crossbind/core-app-host`, which has it in every app. An app that sets its options installs it and lists it with them in `crossbind.config.js`:':
        'يأتي مع `@crossbind/core-app-host` الذي يضمّه في كل تطبيق. والتطبيق الذي يضبط خياراته يثبّته ويدرجه مع هذه الخيارات في `crossbind.config.js`:',
    Use: 'الاستخدام',
    Options: 'الخيارات',
    "`openPath` lists where `shell.openPath` may open files: `data`, `cache`, `logs` and `picked`. Without it, nowhere, since opening a program runs it. `shell.revealInFolder` and `shell.trash` reach the app's own folders and what a dialog picked during this run. The app's native code, calling these by name with `invoke()`, reaches any path. A page of the role `project`, of an origin an extension serves, reaches `shell.openExternal` alone, for an http, https or mailto address as any page.":
        'يسرد `openPath` المواضع التي يمكن أن يفتح فيها `shell.openPath` الملفات: `data` و `cache` و `logs` و `picked`. ودونه لا يفتح في أي موضع، لأن فتح برنامج يعني تشغيله. ويصل `shell.revealInFolder` و `shell.trash` إلى مجلدات التطبيق نفسه وإلى ما اختير في مربع حوار خلال هذا التشغيل. أما الكود الأصلي للتطبيق، الذي يستدعي هذه الدوال بأسمائها عبر `invoke()`، فيصل إلى أي مسار. والصفحة ذات الدور `project`، من أصل يخدمه ملحق، لا تصل إلا إلى `shell.openExternal`، لعنوان http أو https أو mailto كأي صفحة.',
    Platforms: 'المنصات',
    '`shell.openExternal` on macOS, Linux, Windows and iOS; the others on the desktop alone.':
        '`shell.openExternal` على macOS و Linux و Windows و iOS؛ والبقية على سطح المكتب وحده.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "It holds the role `shell`. An extension with `replaces: 'shell'` takes it; `without: ['shell']` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "يشغل الدور `shell`. ويأخذه ملحق فيه `replaces: 'shell'`؛ ويستبعده `without: ['shell']` في `crossbind.config.js`. ويوضح [الدليل](/guide/extensions/#replace) الطريقة، و [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ما يجيب عنه البديل.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has each function.':
        'يضم [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) كل دالة.',
};
