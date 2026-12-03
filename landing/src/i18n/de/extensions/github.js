// The github extension's page, its README (extensions/github/README.md), in German, keyed by its English.
export default {
    github: 'github',
    "Puts a desktop app's installers and update on a GitHub release.":
        'Legt die Installer und das Update einer Desktop-App in einem GitHub-Release ab.',
    npm: 'npm',
    Source: 'Quelle',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Sie kommt mit `@crossbind/core-app-host`: Es gibt nichts zu installieren oder einzutragen.',
    Use: 'Verwendung',
    "An upload builds the desktop app and puts its installers, and with `app.updater` its update and the update's manifest, on the draft GitHub release of the version `package.json` gives. A release puts the draft out, with no build.":
        'Ein Upload baut die Desktop-App und legt ihre Installer und mit `app.updater` ihr Update und dessen Manifest im GitHub-Release-Entwurf der Version ab, die `package.json` angibt. Eine Freigabe veröffentlicht den Entwurf, ohne Build.',
    Platforms: 'Plattformen',
    'macOS, Linux and Windows apps.': 'Apps für macOS, Linux und Windows.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "An extension named `github` with a publisher takes its place, and `app: { without: ['github'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Eine Erweiterung namens `github` mit einem Publisher nimmt ihren Platz ein, und `app: { without: ['github'] }` in `crossbind.config.js` lässt sie weg. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) sagt, was ein Publisher liefert.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) has the token it takes and the address `app.updater.url` points at.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) enthält das Token, das sie braucht, und die Adresse, auf die `app.updater.url` zeigt.',
};
