// The shortcuts extension's page, its README (extensions/shortcuts/README.md), in Polish, keyed by its English.
export default {
    shortcuts: 'shortcuts',
    "The quick actions of a phone app's icon.": 'Szybkie akcje ikony aplikacji na telefonie.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Jest dostarczane z pakietem `@crossbind/core-app-host`: nie trzeba niczego instalować ani dodawać do listy.',
    Use: 'Użycie',
    Options: 'Opcje',
    "`app.shortcutItems` lists the quick actions of the app's icon, as `[{ type: 'new-note', title: 'New note' }]`. The app has this extension only where one is listed.":
        "`app.shortcutItems` wymienia szybkie akcje ikony aplikacji, na przykład `[{ type: 'new-note', title: 'New note' }]`. Aplikacja ma to rozszerzenie tylko wtedy, gdy jest wymieniona jakaś akcja.",
    Platforms: 'Platformy',
    'iOS and Android.': 'iOS i Android.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "It holds the role `shortcuts`. An extension with `replaces: 'shortcuts'` takes it; `app: { without: ['shortcuts'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.shortcutItems` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Pełni rolę `shortcuts`. Rozszerzenie z `replaces: 'shortcuts'` ją przejmuje; `app: { without: ['shortcuts'] }` w `crossbind.config.js` je pomija. Pominięcie go przy ustawionym `app.shortcutItems` zatrzymuje budowanie. [Przewodnik](/guide/extensions/#replace) pokazuje, jak to zrobić, a [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) – na co musi odpowiadać zastępujące rozszerzenie.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) has what an item takes.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) opisuje, co przyjmuje element.',
};
