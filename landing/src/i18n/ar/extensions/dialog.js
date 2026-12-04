// The dialog extension's page, its README (extensions/dialog/README.md), in Arabic, keyed by its English.
export default {
    dialog: 'dialog',
    'Open and message dialogs everywhere, save dialogs on the desktop.':
        'مربعات حوار الفتح والرسائل في كل مكان، ومربعات حوار الحفظ على سطح المكتب.',
    npm: 'npm',
    Source: 'المصدر',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'يأتي مع `@crossbind/core-app-host`: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    Use: 'الاستخدام',
    "`dialog.open` and `dialog.save` resolve with what the user picked, or `null` when they cancel; `dialog.message` with the index of the button clicked. A file a dialog picked is one the page's `shell` functions may reach during this run. One dialog shows at a time, and another rejects while it does, but one asked while a message dialog whose call was cancelled is still closing waits for it, then shows.":
        'يعيد `dialog.open` و `dialog.save` ما اختاره المستخدم، أو `null` عند الإلغاء؛ ويعيد `dialog.message` رقم الزر الذي نُقر عليه. والملف الذي اختير في مربع حوار تستطيع دوال `shell` في الصفحة الوصول إليه خلال هذا التشغيل. ولا يظهر إلا مربع حوار واحد في كل مرة، ويفشل أي مربع آخر يُطلب أثناء ظهوره، لكن المربع الذي يُطلب بينما لا يزال مربع رسالة أُلغي استدعاؤه يُغلق ينتظره، ثم يظهر.',
    Platforms: 'المنصات',
    '`dialog.open` and `dialog.message` on macOS, Linux, Windows, iOS and Android; `dialog.save` on macOS, Linux and Windows.':
        '`dialog.open` و `dialog.message` على macOS و Linux و Windows و iOS و Android؛ و `dialog.save` على macOS و Linux و Windows.',
    "On a phone, `dialog.open` shows the system's document picker, without a title, and gives copies of the picked files in a temporary folder the system may empty. With `directory: true` an iOS app gets the folder itself, which it reaches while it runs; Android picks files only. Android filters by type where it knows an extension's type, and offers any file otherwise. A phone saves the page's files as downloads: the export sheet on iOS, the save picker on Android.":
        'على الهاتف، يعرض `dialog.open` منتقي المستندات في النظام، دون عنوان، ويعطي نسخًا من الملفات المختارة في مجلد مؤقت قد يفرغه النظام. ومع `directory: true` يحصل تطبيق iOS على المجلد نفسه، ويصل إليه أثناء تشغيله؛ أما Android فيختار الملفات فقط. ويرشّح Android حسب النوع حين يعرف نوع الامتداد، ويعرض أي ملف في غير ذلك. ويحفظ الهاتف ملفات الصفحة كتنزيلات: ورقة التصدير على iOS، ومنتقي الحفظ على Android.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "It holds the role `dialog`. An extension with `replaces: 'dialog'` takes it; `app: { without: ['dialog'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "يشغل الدور `dialog`. ويأخذه ملحق فيه `replaces: 'dialog'`؛ ويستبعده `app: { without: ['dialog'] }` في `crossbind.config.js`. ويوضح [الدليل](/guide/extensions/#replace) الطريقة، و [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ما يجيب عنه البديل.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has every option.':
        'يضم [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) كل الخيارات.',
};
