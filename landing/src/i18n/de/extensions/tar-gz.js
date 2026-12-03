// The tar-gz extension's page, its README (extensions/tar-gz/README.md), in German, keyed by its English.
export default {
    'tar-gz': 'tar-gz',
    'A Linux archive, which a Linux app updates itself from.':
        'Ein Linux-Archiv, über das sich eine Linux-App selbst aktualisiert.',
    npm: 'npm',
    Source: 'Quelle',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Sie kommt mit `@crossbind/core-app-host`: Es gibt nichts zu installieren oder einzutragen.',
    Use: 'Verwendung',
    'A Linux build writes a `.tar.gz` named after the app beside its folder: the app, which unpacks anywhere its user can write and registers nothing. A Linux app with `app.updater` updates itself from it.':
        'Ein Linux-Build schreibt neben ihren Ordner ein `.tar.gz`, das nach der App benannt ist: die App selbst, die sich überall entpacken lässt, wo Schreibrechte bestehen, und nichts registriert. Eine Linux-App mit `app.updater` aktualisiert sich selbst darüber.',
    Platforms: 'Plattformen',
    'Linux, x64 and arm64.': 'Linux, x64 und arm64.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "An extension named `tar-gz` with an installer takes its place, and `app: { without: ['tar-gz'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Eine Erweiterung namens `tar-gz` mit einem Installer nimmt ihren Platz ein, und `app: { without: ['tar-gz'] }` in `crossbind.config.js` lässt sie weg. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) sagt, was ein Installer liefert.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) enthält jeden Installer, und `app.installers` nennt die, die ein Build ausführt, etwa `['dmg']`.",
};
