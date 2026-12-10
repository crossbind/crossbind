// The page-permissions extension's page, its README (extensions/page-permissions/README.md), in Arabic, keyed by its English.
export default {
    'page-permissions': 'page-permissions',
    'What a page may use, such as the camera and the microphone.': 'ما يمكن للصفحة استخدامه، مثل الكاميرا والميكروفون.',
    npm: 'npm',
    Source: 'المصدر',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'يأتي مع `@crossbind/extension-app`: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    'What it does': 'ما يفعله',
    "The page gets the devices `app({ permissions })` lists, such as the camera and the microphone, and the clipboard's text on a user gesture, and nothing else, so the webview never asks the app's user anything itself. The system still asks for each device.":
        'تحصل الصفحة على الأجهزة التي يسردها `app({ permissions })`، مثل الكاميرا والميكروفون، وعلى نص الحافظة عند إيماءة من المستخدم، ولا شيء غير ذلك، فلا تسأل طريقة العرض (webview) مستخدم التطبيق أي شيء بنفسها أبدًا. ويظل النظام يسأل عن كل جهاز.',
    Options: 'الخيارات',
    "`app({ permissions })` lists each device with the reason the system shows, as `{ camera: 'To scan barcodes' }`.":
        "يسرد `app({ permissions })` كل جهاز مع السبب الذي يعرضه النظام، مثل `{ camera: 'To scan barcodes' }`.",
    Platforms: 'المنصات',
    'macOS, iOS, Linux, Windows and Android.': 'macOS و iOS و Linux و Windows و Android.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "It holds the role `page-permissions`. An extension with `replaces: 'page-permissions'` takes it; `without: ['page-permissions']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions })` is set stops the build. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "يشغل الدور `page-permissions`. ويأخذه ملحق فيه `replaces: 'page-permissions'`؛ ويستبعده `without: ['page-permissions']` في `crossbind.config.js`. واستبعاده مع تعيين `app({ permissions })` يوقف البناء. ويوضح [الدليل](/guide/using-extensions/#replace) الطريقة، و [المرجع](/reference/extension-api/host/#the-host-s-own-extensions) ما يجيب عنه البديل.",
    '[The reference](/reference/extension-api/page/#the-page-s-requests) has the hooks a replacement answers.':
        'يضم [المرجع](/reference/extension-api/page/#the-page-s-requests) الخطافات (hooks) التي يجيب عنها البديل.',
};
