// The nsis extension's page, its README (extensions/nsis/README.md), in German, keyed by its English.
export default {
    nsis: 'nsis',
    'A Windows setup program, which a Windows app updates itself from.':
        'Ein Setup-Programm für Windows, über das sich eine Windows-App selbst aktualisiert.',
    npm: 'npm',
    Source: 'Quelle',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Sie kommt mit `@crossbind/core-app-host`: Es gibt nichts zu installieren oder einzutragen.',
    Use: 'Verwendung',
    "A Windows build writes a `-setup.exe` named after the app beside its folder. It installs the app for the current user, with a Start menu shortcut, its URL schemes and file types, and an uninstaller; Settings lists the app with `package.json`'s `author` as its publisher. With a signing key in the environment, the setup program and its uninstaller are signed. A Windows app with `app.updater` updates itself from it.":
        'Ein Windows-Build schreibt neben ihren Ordner eine `-setup.exe`, die nach der App benannt ist. Sie installiert die App für das aktuelle Benutzerkonto, mit einer Verknüpfung im Startmenü, ihren URL-Schemas und Dateitypen sowie einem Deinstallationsprogramm; in den Einstellungen erscheint die App mit `author` aus `package.json` als Herausgeber. Mit einem Signaturschlüssel in der Umgebung werden das Setup-Programm und sein Deinstallationsprogramm signiert. Eine Windows-App mit `app.updater` aktualisiert sich selbst darüber.',
    Platforms: 'Plattformen',
    'Windows.': 'Windows.',
    "It carries NSIS 3.11's license (zlib, and MIT for its System plugin), whose stub and plugins the setup program holds, in `third_party/nsis/`; provenance in its README.":
        'Sie enthält die Lizenz von NSIS 3.11 (zlib sowie MIT für sein System-Plugin), dessen Stub und Plugins das Setup-Programm enthält, in `third_party/nsis/`; der Herkunftsnachweis steht in dessen README.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "An extension named `nsis` with an installer takes its place, and `app: { without: ['nsis'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Eine Erweiterung namens `nsis` mit einem Installer nimmt ihren Platz ein, und `app: { without: ['nsis'] }` in `crossbind.config.js` lässt sie weg. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) sagt, was ein Installer liefert.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) enthält jeden Installer, und `app.installers` nennt die, die ein Build ausführt, etwa `['dmg']`.",
};
