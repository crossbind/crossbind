// The dmg extension's page, its README (extensions/dmg/README.md), in German, keyed by its English.
export default {
    dmg: 'dmg',
    'A macOS disk image, which is also what Apple notarizes.': 'Ein Disk-Image für macOS, das Apple auch notarisiert.',
    npm: 'npm',
    Source: 'Quelle',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Sie kommt mit `@crossbind/core-app-host`: Es gibt nichts zu installieren oder einzutragen.',
    Use: 'Verwendung',
    'A macOS build writes a `.dmg` named after the app beside it: a window with the app and a link to Applications, which its user drags it to. With a Developer ID and an App Store Connect key, the disk image is what Apple notarizes.':
        'Ein macOS-Build schreibt neben die App ein `.dmg`, das nach ihr benannt ist: ein Fenster mit der App und einem Link auf „Applications“, auf den sie gezogen wird. Mit einer Developer ID und einem Schlüssel für App Store Connect notarisiert Apple das Disk-Image.',
    Platforms: 'Plattformen',
    'macOS.': 'macOS.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "An extension named `dmg` with an installer takes its place, and `app: { without: ['dmg'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Eine Erweiterung namens `dmg` mit einem Installer nimmt ihren Platz ein, und `app: { without: ['dmg'] }` in `crossbind.config.js` lässt sie weg. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) sagt, was ein Installer liefert.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) enthält jeden Installer, und `app.installers` nennt die, die ein Build ausführt, etwa `['dmg']`.",
};
