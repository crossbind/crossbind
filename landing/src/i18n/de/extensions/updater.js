// The updater extension's page, its README (extensions/updater/README.md), in German, keyed by its English.
export default {
    updater: 'updater',
    "A desktop app's own updates, each checked against its Ed25519 signature.":
        'Die eigenen Updates einer Desktop-App, jedes gegen seine Ed25519-Signatur geprüft.',
    npm: 'npm',
    Source: 'Quelle',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the address of the manifest an update is listed in and the Ed25519 public key that checks it:":
        'Das installiert sie mit dem Paketmanager der App und listet sie in der `crossbind.config.js` der App, mit der Adresse des Manifests, in dem ein Update gelistet ist, und dem öffentlichen Ed25519-Schlüssel, der es prüft:',
    Use: 'Verwendung',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install` lädt die Version herunter, die `updater.check` gefunden hat, installiert sie, sobald ihre Signatur gültig ist, beendet dann die App und öffnet die neue.',
    "`npx crossbind app key updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        '`npx crossbind app key updater` erzeugt das Schlüsselpaar; ein Build mit dem privaten Schlüssel in `CROSSBIND_UPDATER_PRIVATE_KEY` schreibt das Update jeder Plattform und sein signiertes Manifest neben die App.',
    Platforms: 'Plattformen',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'macOS, Linux und Windows. Eine Linux-App aktualisiert sich über das, was `tar-gz` erzeugt, und eine Windows-App über das, was `nsis` erzeugt. Eine iOS- oder Android-App wird über ihren Store aktualisiert und eine aus ihrem MSIX-Paket installierte Windows-App über Windows: Dort lehnt `updater.check()` ab.',
    "A store whose build takes no update of the app's own, as the Microsoft Store and the Mac App Store, leaves updater out of the build it publishes. GitHub Releases reads its url to warn where the app would not update from the newest release.":
        'Ein Store, dessen Build kein eigenes Update der App annimmt, wie der Microsoft Store und der Mac App Store, lässt den Updater aus dem Build weg, den er veröffentlicht. GitHub Releases liest seine url, um zu warnen, wo die App sich nicht vom neuesten Release aktualisieren würde.',
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) has the manifest and where to put it.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) enthält das Manifest und wo es abgelegt wird.',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        'Sie enthält Monocypher 4.0.3 (BSD-2-Clause oder CC0-1.0), dessen Ed25519 und SHA-512 ein Update prüfen, in `native/monocypher/`; der Herkunftsnachweis steht in dessen README.',
};
