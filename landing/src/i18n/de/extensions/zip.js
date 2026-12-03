// The zip extension's page, its README (extensions/zip/README.md), in German, keyed by its English.
export default {
    zip: 'zip',
    'A Windows zip, for those who take no setup program.':
        'Ein zip für Windows, für alle, die kein Setup-Programm wollen.',
    npm: 'npm',
    Source: 'Quelle',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Sie kommt mit `@crossbind/core-app-host`: Es gibt nichts zu installieren oder einzutragen.',
    Use: 'Verwendung',
    'A Windows build writes a `.zip` of the signed app beside its folder. It registers nothing on the system.':
        'Ein Windows-Build schreibt neben ihren Ordner ein `.zip` der signierten App. Es registriert nichts im System.',
    Platforms: 'Plattformen',
    'Windows, x64 and arm64.': 'Windows, x64 und arm64.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "An extension named `zip` with an installer takes its place, and `app: { without: ['zip'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Eine Erweiterung namens `zip` mit einem Installer nimmt ihren Platz ein, und `app: { without: ['zip'] }` in `crossbind.config.js` lässt sie weg. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) sagt, was ein Installer liefert.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) enthält jeden Installer, und `app.installers` nennt die, die ein Build ausführt, etwa `['dmg']`.",
};
