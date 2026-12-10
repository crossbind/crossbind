// The nsis extension's page, its README (extensions/nsis/README.md), in German, keyed by its English.
export default {
    nsis: 'nsis',
    'A Windows setup program, which a Windows app updates itself from.':
        'Ein Setup-Programm für Windows, über das sich eine Windows-App selbst aktualisiert.',
    npm: 'npm',
    Source: 'Quelle',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Sie kommt mit `@crossbind/extension-app`: Es gibt nichts zu installieren oder einzutragen.',
    Use: 'Verwendung',
    "A Windows build writes a `-setup.exe` named after the app beside its folder. It installs the app for the current user, with a Start menu shortcut, its URL schemes and file types, and an uninstaller; Settings lists the app with `package.json`'s `author` as its publisher. With a signing key in the environment, the setup program and its uninstaller are signed. A Windows app that lists `updater()` updates itself from it.":
        'Ein Windows-Build schreibt neben ihren Ordner eine nach der App benannte `-setup.exe`. Sie installiert die App für den aktuellen Benutzer, mit einer Verknüpfung im Startmenü, ihren URL-Schemas und Dateitypen und einem Deinstallationsprogramm; die Einstellungen listen die App mit dem `author` aus `package.json` als Herausgeber. Mit einem Signaturschlüssel in der Umgebung werden das Setup-Programm und sein Deinstallationsprogramm signiert. Eine Windows-App, die `updater()` listet, aktualisiert sich daraus.',
    Platforms: 'Plattformen',
    'Windows.': 'Windows.',
    "It carries NSIS 3.11's license (zlib, and MIT for its System plugin), whose stub and plugins the setup program holds, in `third_party/nsis/`; provenance in its README.":
        'Sie enthält die Lizenz von NSIS 3.11 (zlib sowie MIT für sein System-Plugin), dessen Stub und Plugins das Setup-Programm enthält, in `third_party/nsis/`; der Herkunftsnachweis steht in dessen README.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "An extension named `nsis` with an installer takes its place, and `without: ['nsis']` in `crossbind.config.js` leaves it out. [The reference](/reference/extension-api/publishers/#installers) says what one gives.":
        "Eine Erweiterung namens `nsis` mit einem Installer nimmt ihren Platz ein, und `without: ['nsis']` in `crossbind.config.js` lässt sie weg. [Die Referenz](/reference/extension-api/publishers/#installers) sagt, was ein Installer liefert.",
    "[The reference](/reference/app/installers/#installers) has every installer, and `app({ installers })` names those a build runs, as `['dmg']`.":
        "[Die Referenz](/reference/app/installers/#installers) enthält jeden Installer, und `app({ installers })` nennt die, die ein Build ausführt, etwa `['dmg']`.",
};
