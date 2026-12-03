// The msix extension's page, its README (extensions/msix/README.md), in German, keyed by its English.
export default {
    msix: 'msix',
    "A Windows app's MSIX package: for the Microsoft Store, which signs, hosts and updates it, or handed out, signed with the app's key.":
        'Das MSIX-Paket einer Windows-App: für den Microsoft Store, der es signiert, hostet und aktualisiert, oder zum Weitergeben, mit dem Schlüssel der App signiert.',
    npm: 'npm',
    Source: 'Quelle',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Sie kommt mit `@crossbind/core-app-host`: Es gibt nichts zu installieren oder einzutragen.',
    Use: 'Verwendung',
    'For the Store, `app.windows.msix` in `crossbind.config.js` gives the identity Partner Center\'s Product identity page shows once the app\'s name is reserved as an "MSIX or PWA app":':
        'Für den Store gibt `app.windows.msix` in `crossbind.config.js` die Identität an, die die Seite „Product identity“ von Partner Center zeigt, sobald der Name der App als „MSIX or PWA app“ reserviert ist:',
    "A Windows build then writes an `.msix` named after the app and its architecture beside the app's folder, unsigned, which Partner Center takes and the Store signs.":
        'Ein Windows-Build schreibt dann neben den Ordner der App ein unsigniertes `.msix`, benannt nach der App und ihrer Architektur, das Partner Center annimmt und der Store signiert.',
    "A package to hand out instead, with `msix` in `app.installers` and no `app.windows.msix`, takes the app's id as its name and its publisher from the certificate of the app's signing key (`CROSSBIND_WINDOWS_SIGNING_*`), which signs it too. Windows installs it where that certificate is trusted.":
        'Ein Paket zum Weitergeben, mit `msix` in `app.installers` und ohne `app.windows.msix`, nimmt stattdessen die ID der App als Namen und seinen Herausgeber aus dem Zertifikat des Signaturschlüssels der App (`CROSSBIND_WINDOWS_SIGNING_*`), der es auch signiert. Windows installiert es, wo diesem Zertifikat vertraut wird.',
    "The version is `package.json`'s, as `1.2.3.0`. A prerelease such as `1.2.3-beta.1` stops the build, as the Store cannot tell it from the release.":
        'Die Version ist die aus `package.json`, als `1.2.3.0`. Eine Vorabversion wie `1.2.3-beta.1` stoppt den Build, da der Store sie nicht von der endgültigen Version unterscheiden kann.',
    "The logos come from `app.icon`, and the URL schemes and file types from `app.urlSchemes` and `app.fileTypes`. The app also opens by its executable's name, as an alias.":
        'Die Logos kommen aus `app.icon`, die URL-Schemas und Dateitypen aus `app.urlSchemes` und `app.fileTypes`. Die App öffnet sich auch über den Namen ihrer ausführbaren Datei, als Alias.',
    'An app from its package does not update itself: `updater.check()` rejects there, and the Store, or a newer package, updates it.':
        'Eine App aus ihrem Paket aktualisiert sich nicht selbst: `updater.check()` lehnt dort ab, und der Store oder ein neueres Paket aktualisiert sie.',
    Platforms: 'Plattformen',
    'Windows 10 1809 and later, x64 and arm64.': 'Windows 10 1809 oder neuer, x64 und arm64.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "An extension named `msix` with an installer takes its place, and `app: { without: ['msix'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Eine Erweiterung namens `msix` mit einem Installer nimmt ihren Platz ein, und `app: { without: ['msix'] }` in `crossbind.config.js` lässt sie weg. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) sagt, was ein Installer liefert.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) enthält jeden Installer.',
};
