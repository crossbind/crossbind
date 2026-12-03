// The updater extension's page, its README (extensions/updater/README.md), in German, keyed by its English.
export default {
    updater: 'updater',
    "A desktop app's own updates, each checked against its Ed25519 signature.":
        'Die eigenen Updates einer Desktop-App, jedes gegen seine Ed25519-Signatur geprüft.',
    npm: 'npm',
    Source: 'Quelle',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Sie kommt mit `@crossbind/core-app-host`: Es gibt nichts zu installieren oder einzutragen.',
    Use: 'Verwendung',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install` lädt die Version herunter, die `updater.check` gefunden hat, installiert sie, sobald ihre Signatur gültig ist, beendet dann die App und öffnet die neue.',
    Options: 'Optionen',
    "`app.updater` turns it on: `{ url, publicKey }`, the address of the manifest an update is listed in and the Ed25519 public key that checks it. `npx crossbind app key updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        '`app.updater` schaltet sie ein: `{ url, publicKey }`, die Adresse des Manifests, in dem ein Update aufgeführt ist, und der öffentliche Ed25519-Schlüssel, der es prüft. `npx crossbind app key updater` erzeugt das Schlüsselpaar; ein Build mit dem privaten Schlüssel in `CROSSBIND_UPDATER_PRIVATE_KEY` schreibt das Update jeder Plattform und sein signiertes Manifest neben die App.',
    Platforms: 'Plattformen',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'macOS, Linux und Windows. Eine Linux-App aktualisiert sich über das, was `tar-gz` erzeugt, und eine Windows-App über das, was `nsis` erzeugt. Eine iOS- oder Android-App wird über ihren Store aktualisiert und eine aus ihrem MSIX-Paket installierte Windows-App über Windows: Dort lehnt `updater.check()` ab.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "It holds the role `updater`. An extension with `replaces: 'updater'` takes it; `app: { without: ['updater'] }` in `crossbind.config.js` leaves it out. Its update goes with it. Leaving it out while `app.updater` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Sie hat die Rolle `updater`. Eine Erweiterung mit `replaces: 'updater'` übernimmt sie; `app: { without: ['updater'] }` in `crossbind.config.js` lässt sie weg. Mit ihr entfällt auch ihr Update. Sie wegzulassen, während `app.updater` gesetzt ist, stoppt den Build. [Der Leitfaden](/guide/extensions/#replace) zeigt, wie, und [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), was ein Ersatz beantwortet.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) has the manifest and where to put it.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) enthält das Manifest und wo es abgelegt wird.',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        'Sie enthält Monocypher 4.0.3 (BSD-2-Clause oder CC0-1.0), dessen Ed25519 und SHA-512 ein Update prüfen, in `native/monocypher/`; der Herkunftsnachweis steht in dessen README.',
};
