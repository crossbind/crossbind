// The updater extension's page, its README (extensions/updater/README.md), in Italian, keyed by its English.
export default {
    updater: 'updater',
    "An app's own updates, whole or of its page alone, each checked against its Ed25519 signature.":
        'Gli aggiornamenti propri di un’app, intera o della sola pagina, ciascuno verificato con la sua firma Ed25519.',
    npm: 'npm',
    Source: 'Codice sorgente',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the address of the manifest an update is listed in and the Ed25519 public key that checks it:":
        'Questo la installa con il gestore di pacchetti dell’app e la elenca nel `crossbind.config.js` dell’app, con l’indirizzo del manifest in cui è elencato un aggiornamento e la chiave pubblica Ed25519 che lo verifica:',
    Use: 'Utilizzo',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install` scarica la versione trovata da `updater.check`, la installa quando la sua firma è valida, poi chiude l’app e apre quella nuova.',
    'With `pageUrl` beside `publicKey`, an app from a store takes a new page without a new version there. `npx crossbind updater build` makes that update, `npx crossbind updater upload` puts it into the Cloudflare R2 bucket `uploadTo` names, and the page keeps it with `updater.ready()`. [The guide](/guide/updates/#page-updates) has the steps.':
        'Con `pageUrl` accanto a `publicKey`, un’app installata da uno store riceve una nuova pagina senza una nuova versione nello store. `npx crossbind updater build` crea quell’aggiornamento, `npx crossbind updater upload` lo carica nel bucket di Cloudflare R2 indicato da `uploadTo`, e la pagina lo mantiene con `updater.ready()`. [La guida](/guide/updates/#page-updates) riporta i passaggi.',
    "`npx crossbind key create updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        '`npx crossbind key create updater` crea la coppia di chiavi; una build con la chiave privata in `CROSSBIND_UPDATER_PRIVATE_KEY` scrive accanto all’app l’aggiornamento di ogni piattaforma e il suo manifest firmato.',
    Platforms: 'Piattaforme',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there, unless the app takes updates of its page.':
        'macOS, Linux e Windows. Un’app Linux si aggiorna da ciò che crea `tar-gz`, e un’app Windows da ciò che crea `nsis`. Un’app iOS o Android si aggiorna tramite il suo store, e un’app Windows installata dal suo pacchetto MSIX tramite Windows: lì la Promise di `updater.check()` viene rifiutata, a meno che l’app non accetti aggiornamenti della sua pagina.',
    'The Mac App Store, the Microsoft Store and the Snap Store update their apps themselves: in the builds they get, updater takes updates of the page alone. GitHub Releases reads its url to warn where the app would not update from the newest release.':
        'Il Mac App Store, il Microsoft Store e lo Snap Store aggiornano da sé le proprie app: nelle build che ricevono, l’updater accetta solo aggiornamenti della pagina. GitHub Releases ne legge l’url per avvisare dove l’app non si aggiornerebbe dalla release più recente.',
    '[The reference](/reference/app/updates/) has the manifest and where to put it.':
        '[Il riferimento](/reference/app/updates/) riporta il manifest e dove metterlo.',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        'Include Monocypher 4.0.3 (BSD-2-Clause o CC0-1.0), le cui funzioni Ed25519 e SHA-512 verificano un aggiornamento, in `native/monocypher/`; la provenienza è nel suo README.',
};
