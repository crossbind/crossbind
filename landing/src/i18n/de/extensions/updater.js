// The updater extension's page, its README (extensions/updater/README.md), in German, keyed by its English.
export default {
    updater: 'updater',
    "An app's own updates, whole or of its page alone, each checked against its Ed25519 signature.":
        'Die eigenen Updates einer App, ganz oder nur ihrer Seite, jedes gegen seine Ed25519-Signatur geprüft.',
    npm: 'npm',
    Source: 'Quelle',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the address of the manifest an update is listed in and the Ed25519 public key that checks it:":
        'Das installiert sie mit dem Paketmanager der App und listet sie in der `crossbind.config.js` der App, mit der Adresse des Manifests, in dem ein Update gelistet ist, und dem öffentlichen Ed25519-Schlüssel, der es prüft:',
    Use: 'Verwendung',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install` lädt die Version herunter, die `updater.check` gefunden hat, installiert sie, sobald ihre Signatur gültig ist, beendet dann die App und öffnet die neue.',
    'With `pageUrl` beside `publicKey`, an app from a store takes a new page without a new version there. `npx crossbind updater build` makes that update, `npx crossbind updater upload` puts it into the Cloudflare R2 bucket `uploadTo` names, and the page keeps it with `updater.ready()`. [The guide](/guide/updates/#page-updates) has the steps.':
        'Mit `pageUrl` neben `publicKey` übernimmt eine App aus einem Store eine neue Seite, ohne dass es dort eine neue Version gibt. `npx crossbind updater build` erstellt dieses Update, `npx crossbind updater upload` lädt es in den Cloudflare-R2-Bucket hoch, den `uploadTo` nennt, und die Seite behält es mit `updater.ready()`. [Der Leitfaden](/guide/updates/#page-updates) zeigt die Schritte.',
    "`npx crossbind key create updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        '`npx crossbind key create updater` erzeugt das Schlüsselpaar; ein Build mit dem privaten Schlüssel in `CROSSBIND_UPDATER_PRIVATE_KEY` schreibt das Update jeder Plattform und sein signiertes Manifest neben die App.',
    Platforms: 'Plattformen',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there, unless the app takes updates of its page.':
        'macOS, Linux und Windows. Eine Linux-App aktualisiert sich über das, was `tar-gz` erzeugt, und eine Windows-App über das, was `nsis` erzeugt. Eine iOS- oder Android-App wird über ihren Store aktualisiert und eine aus ihrem MSIX-Paket installierte Windows-App über Windows: Dort lehnt `updater.check()` ab, außer die App übernimmt Updates ihrer Seite.',
    'The Mac App Store, the Microsoft Store and the Snap Store update their apps themselves: in the builds they get, updater takes updates of the page alone. GitHub Releases reads its url to warn where the app would not update from the newest release.':
        'Der Mac App Store, der Microsoft Store und der Snap Store aktualisieren ihre Apps selbst: In den Builds, die sie bekommen, übernimmt der Updater nur Updates der Seite. GitHub Releases liest seine url, um zu warnen, wo die App sich nicht vom neuesten Release aktualisieren würde.',
    '[The reference](/reference/app/updates/) has the manifest and where to put it.':
        '[Die Referenz](/reference/app/updates/) enthält das Manifest und wo es abgelegt wird.',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        'Sie enthält Monocypher 4.0.3 (BSD-2-Clause oder CC0-1.0), dessen Ed25519 und SHA-512 ein Update prüfen, in `native/monocypher/`; der Herkunftsnachweis steht in dessen README.',
};
