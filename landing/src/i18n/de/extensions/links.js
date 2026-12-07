// The links extension's page, its README (extensions/links/README.md), in German, keyed by its English.
export default {
    links: 'links',
    'URL schemes and, on a phone, the https links of your sites.':
        'URL-Schemas und auf einem Smartphone die https-Links deiner Websites.',
    npm: 'npm',
    Source: 'Quelle',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Sie kommt mit `@crossbind/extension-app`: Es gibt nichts zu installieren oder einzutragen.',
    Use: 'Verwendung',
    'Listening first, then asking, misses no link, the one the app was launched with among them.':
        'Erst zuhören, dann fragen: So geht kein Link verloren, auch nicht der, mit dem die App gestartet wurde.',
    Options: 'Optionen',
    "`app({ urlSchemes })` names the schemes whose links open the app, as `['myapp']`, and on iOS and Android `app({ links })` the https links of your sites, as `['example.com/invite']`. The app has this extension only where one of them is set.":
        "`app({ urlSchemes })` nennt die Schemas, deren Links die App öffnen, etwa `['myapp']`, und unter iOS und Android `app({ links })` die https-Links deiner Websites, etwa `['example.com/invite']`. Die App hat diese Erweiterung nur, wenn eines davon gesetzt ist.",
    Platforms: 'Plattformen',
    'URL schemes on macOS, Linux, Windows, iOS and Android; https links on iOS and Android.':
        'URL-Schemas unter macOS, Linux, Windows, iOS und Android; https-Links unter iOS und Android.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "It holds the role `links`. An extension with `replaces: 'links'` takes it; `without: ['links']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ urlSchemes })` or `app({ links })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Sie hat die Rolle `links`. Eine Erweiterung mit `replaces: 'links'` übernimmt sie; `without: ['links']` in `crossbind.config.js` lässt sie weg. Sie wegzulassen, während `app({ urlSchemes })` oder `app({ links })` gesetzt ist, stoppt den Build. [Der Leitfaden](/guide/extensions/#replace) zeigt, wie, und [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), was ein Ersatz beantwortet.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links) has the rules of each.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links) enthält die Regeln für beide.',
};
