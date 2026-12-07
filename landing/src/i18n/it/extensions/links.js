// The links extension's page, its README (extensions/links/README.md), in Italian, keyed by its English.
export default {
    links: 'links',
    'URL schemes and, on a phone, the https links of your sites.':
        'Schemi URL e, su un telefono, i link https dei tuoi siti.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'È inclusa in `@crossbind/extension-app`: non c’è nulla da installare né da elencare.',
    Use: 'Utilizzo',
    'Listening first, then asking, misses no link, the one the app was launched with among them.':
        'Mettersi prima in ascolto e poi chiedere non fa perdere alcun link, compreso quello con cui è stata avviata l’app.',
    Options: 'Opzioni',
    "`app({ urlSchemes })` names the schemes whose links open the app, as `['myapp']`, and on iOS and Android `app({ links })` the https links of your sites, as `['example.com/invite']`. The app has this extension only where one of them is set.":
        "`app({ urlSchemes })` indica gli schemi i cui link aprono l’app, come `['myapp']`, e su iOS e Android `app({ links })` i link https dei tuoi siti, come `['example.com/invite']`. L’app ha questa estensione solo dove uno dei due è impostato.",
    Platforms: 'Piattaforme',
    'URL schemes on macOS, Linux, Windows, iOS and Android; https links on iOS and Android.':
        'Schemi URL su macOS, Linux, Windows, iOS e Android; link https su iOS e Android.',
    'Replace or leave out': 'Sostituire o escludere',
    "It holds the role `links`. An extension with `replaces: 'links'` takes it; `without: ['links']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ urlSchemes })` or `app({ links })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ha il ruolo `links`. Un’estensione con `replaces: 'links'` lo prende; `without: ['links']` in `crossbind.config.js` la esclude. Escluderla mentre è impostato `app({ urlSchemes })` o `app({ links })` ferma la build. [La guida](/guide/extensions/#replace) mostra come, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) a cosa risponde un’estensione sostitutiva.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links) has the rules of each.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links) riporta le regole di ciascuno.',
};
