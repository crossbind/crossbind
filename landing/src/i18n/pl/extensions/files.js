// The files extension's page, its README (extensions/files/README.md), in Polish, keyed by its English.
export default {
    files: 'files',
    'The files the system opens the app with.': 'Pliki, z którymi system otwiera aplikację.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Jest dostarczane z pakietem `@crossbind/extension-app`: nie trzeba niczego instalować ani dodawać do listy.',
    Use: 'Użycie',
    Options: 'Opcje',
    "`app({ fileTypes })` lists the types of files the app opens, as `[{ name: 'GeoJSON', extensions: ['geojson'] }]`. The page gets those no extension's type takes. The app has this extension only where a type is listed.":
        "`app({ fileTypes })` wymienia typy plików, które otwiera aplikacja, na przykład `[{ name: 'GeoJSON', extensions: ['geojson'] }]`. Strona dostaje pliki, których typu nie obsługuje żadne rozszerzenie. Aplikacja ma to rozszerzenie tylko wtedy, gdy jest wymieniony jakiś typ.",
    Platforms: 'Platformy',
    'macOS, Linux, Windows, iOS and Android.': 'macOS, Linux, Windows, iOS i Android.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "It holds the role `files`. An extension with `replaces: 'files'` takes it; `without: ['files']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ fileTypes })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Pełni rolę `files`. Rozszerzenie z `replaces: 'files'` ją przejmuje; `without: ['files']` w `crossbind.config.js` je pomija. Pominięcie go przy ustawionym `app({ fileTypes })` zatrzymuje budowanie. [Przewodnik](/guide/extensions/#replace) pokazuje, jak to zrobić, a [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) – na co musi odpowiadać zastępujące rozszerzenie.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#files) has each platform's rules.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#files) opisuje reguły każdej platformy.',
};
