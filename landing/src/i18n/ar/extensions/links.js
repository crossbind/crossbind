// The links extension's page, its README (extensions/links/README.md), in Arabic, keyed by its English.
export default {
    links: 'links',
    'URL schemes and, on a phone, the https links of your sites.': 'مخططات URL، وعلى الهاتف روابط https لمواقعك.',
    npm: 'npm',
    Source: 'المصدر',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'يأتي مع `@crossbind/extension-app`: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    Use: 'الاستخدام',
    'Listening first, then asking, misses no link, the one the app was launched with among them.':
        'الاستماع أولًا ثم السؤال لا يفوّت أي رابط، ومنها الرابط الذي شُغّل به التطبيق.',
    Options: 'الخيارات',
    "`app({ urlSchemes })` names the schemes whose links open the app, as `['myapp']`, and on iOS and Android `app({ links })` the https links of your sites, as `['example.com/invite']`. The app has this extension only where one of them is set.":
        "يسمّي `app({ urlSchemes })` المخططات التي تفتح روابطها التطبيق، مثل `['myapp']`، ويسمّي `app({ links })` على iOS و Android روابط https لمواقعك، مثل `['example.com/invite']`. ولا يحتوي التطبيق على هذا الملحق إلا إذا عُيّن أحدهما.",
    Platforms: 'المنصات',
    'URL schemes on macOS, Linux, Windows, iOS and Android; https links on iOS and Android.':
        'مخططات URL على macOS و Linux و Windows و iOS و Android؛ وروابط https على iOS و Android.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "It holds the role `links`. An extension with `replaces: 'links'` takes it; `without: ['links']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ urlSchemes })` or `app({ links })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "يشغل الدور `links`. ويأخذه ملحق فيه `replaces: 'links'`؛ ويستبعده `without: ['links']` في `crossbind.config.js`. واستبعاده مع تعيين `app({ urlSchemes })` أو `app({ links })` يوقف البناء. ويوضح [الدليل](/guide/extensions/#replace) الطريقة، و [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ما يجيب عنه البديل.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links) has the rules of each.':
        'يضم [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links) قواعد كل منهما.',
};
