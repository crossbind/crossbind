// The links extension's page, its README (extensions/links/README.md), in Polish, keyed by its English.
export default {
    links: 'links',
    'URL schemes and, on a phone, the https links of your sites.':
        'Schematy URL oraz, na telefonie, linki https Twoich witryn.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Jest dostarczane z pakietem `@crossbind/extension-app`: nie trzeba niczego instalować ani dodawać do listy.',
    Use: 'Użycie',
    'Listening first, then asking, misses no link, the one the app was launched with among them.':
        'Najpierw nasłuchiwanie, a potem pytanie: w ten sposób nie umyka żaden link, łącznie z tym, którym uruchomiono aplikację.',
    Options: 'Opcje',
    "`app({ urlSchemes })` names the schemes whose links open the app, as `['myapp']`, and on iOS and Android `app({ links })` the https links of your sites, as `['example.com/invite']`. The app has this extension only where one of them is set.":
        "`app({ urlSchemes })` wskazuje schematy, których linki otwierają aplikację, na przykład `['myapp']`, a w systemach iOS i Android `app({ links })` – linki https Twoich witryn, na przykład `['example.com/invite']`. Aplikacja ma to rozszerzenie tylko wtedy, gdy ustawiono któreś z nich.",
    Platforms: 'Platformy',
    'URL schemes on macOS, Linux, Windows, iOS and Android; https links on iOS and Android.':
        'Schematy URL w systemach macOS, Linux, Windows, iOS i Android; linki https w systemach iOS i Android.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "It holds the role `links`. An extension with `replaces: 'links'` takes it; `without: ['links']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ urlSchemes })` or `app({ links })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Pełni rolę `links`. Rozszerzenie z `replaces: 'links'` ją przejmuje; `without: ['links']` w `crossbind.config.js` je pomija. Pominięcie go przy ustawionym `app({ urlSchemes })` lub `app({ links })` zatrzymuje budowanie. [Przewodnik](/guide/extensions/#replace) pokazuje, jak to zrobić, a [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) – na co musi odpowiadać zastępujące rozszerzenie.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links) has the rules of each.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links) opisuje reguły dla każdego z nich.',
};
