// The files extension's page, its README (extensions/files/README.md), in German, keyed by its English.
export default {
    files: 'files',
    'The files the system opens the app with.': 'Die Dateien, mit denen das System die App öffnet.',
    npm: 'npm',
    Source: 'Quelle',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Sie kommt mit `@crossbind/extension-app`: Es gibt nichts zu installieren oder einzutragen.',
    Use: 'Verwendung',
    Options: 'Optionen',
    "`app({ fileTypes })` lists the types of files the app opens, as `[{ name: 'GeoJSON', extensions: ['geojson'] }]`. The page gets those no extension's type takes. The app has this extension only where a type is listed.":
        "`app({ fileTypes })` listet die Dateitypen auf, die die App öffnet, etwa `[{ name: 'GeoJSON', extensions: ['geojson'] }]`. Die Seite bekommt die Dateien, deren Typ keine Erweiterung übernimmt. Die App hat diese Erweiterung nur, wenn ein Typ aufgelistet ist.",
    Platforms: 'Plattformen',
    'macOS, Linux, Windows, iOS and Android.': 'macOS, Linux, Windows, iOS und Android.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "It holds the role `files`. An extension with `replaces: 'files'` takes it; `without: ['files']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ fileTypes })` is set stops the build. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Sie hat die Rolle `files`. Eine Erweiterung mit `replaces: 'files'` übernimmt sie; `without: ['files']` in `crossbind.config.js` lässt sie weg. Sie wegzulassen, während `app({ fileTypes })` gesetzt ist, stoppt den Build. [Der Leitfaden](/guide/using-extensions/#replace) zeigt, wie, und [die Referenz](/reference/extension-api/host/#the-host-s-own-extensions), was ein Ersatz beantwortet.",
    "[The reference](/reference/app/links/#files) has each platform's rules.":
        '[Die Referenz](/reference/app/links/#files) enthält die Regeln jeder Plattform.',
};
