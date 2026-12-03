// The deb extension's page, its README (extensions/deb/README.md), in German, keyed by its English.
export default {
    deb: 'deb',
    'A Debian package for Linux, whose dependencies bring WebKitGTK.':
        'Ein Debian-Paket für Linux, dessen Abhängigkeiten WebKitGTK mitbringen.',
    npm: 'npm',
    Source: 'Quelle',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Sie kommt mit `@crossbind/core-app-host`: Es gibt nichts zu installieren oder einzutragen.',
    Use: 'Verwendung',
    'A Linux build writes a `.deb` named after the app beside its folder. Its dependencies bring the WebKitGTK and GTK the app runs on, and whatever its extensions list.':
        'Ein Linux-Build schreibt neben ihren Ordner ein `.deb`, das nach der App benannt ist. Seine Abhängigkeiten bringen das WebKitGTK und das GTK mit, auf denen die App läuft, sowie alles, was ihre Erweiterungen auflisten.',
    Platforms: 'Plattformen',
    'Linux, x64 and arm64.': 'Linux, x64 und arm64.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "An extension named `deb` with an installer takes its place, and `app: { without: ['deb'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Eine Erweiterung namens `deb` mit einem Installer nimmt ihren Platz ein, und `app: { without: ['deb'] }` in `crossbind.config.js` lässt sie weg. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) sagt, was ein Installer liefert.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) enthält jeden Installer, und `app.installers` nennt die, die ein Build ausführt, etwa `['dmg']`.",
};
