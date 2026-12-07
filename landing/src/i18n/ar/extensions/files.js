// The files extension's page, its README (extensions/files/README.md), in Arabic, keyed by its English.
export default {
    files: 'files',
    'The files the system opens the app with.': 'الملفات التي يفتح النظام التطبيق بها.',
    npm: 'npm',
    Source: 'المصدر',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'يأتي مع `@crossbind/extension-app`: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    Use: 'الاستخدام',
    Options: 'الخيارات',
    "`app({ fileTypes })` lists the types of files the app opens, as `[{ name: 'GeoJSON', extensions: ['geojson'] }]`. The page gets those no extension's type takes. The app has this extension only where a type is listed.":
        "يسرد `app({ fileTypes })` أنواع الملفات التي يفتحها التطبيق، مثل `[{ name: 'GeoJSON', extensions: ['geojson'] }]`. وتتلقى الصفحة الملفات التي لا يأخذها نوع أي ملحق. ولا يحتوي التطبيق على هذا الملحق إلا إذا أُدرج نوع.",
    Platforms: 'المنصات',
    'macOS, Linux, Windows, iOS and Android.': 'macOS و Linux و Windows و iOS و Android.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "It holds the role `files`. An extension with `replaces: 'files'` takes it; `without: ['files']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ fileTypes })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "يشغل الدور `files`. ويأخذه ملحق فيه `replaces: 'files'`؛ ويستبعده `without: ['files']` في `crossbind.config.js`. واستبعاده مع تعيين `app({ fileTypes })` يوقف البناء. ويوضح [الدليل](/guide/extensions/#replace) الطريقة، و [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ما يجيب عنه البديل.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#files) has each platform's rules.":
        'يضم [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#files) قواعد كل منصة.',
};
