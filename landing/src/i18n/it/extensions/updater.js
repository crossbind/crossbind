// The updater extension's page, its README (extensions/updater/README.md), in Italian, keyed by its English.
export default {
    updater: 'updater',
    "A desktop app's own updates, each checked against its Ed25519 signature.":
        'Gli aggiornamenti propri di un’app desktop, ciascuno verificato con la sua firma Ed25519.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'È inclusa in `@crossbind/core-app-host`: non c’è nulla da installare né da elencare.',
    Use: 'Utilizzo',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install` scarica la versione trovata da `updater.check`, la installa quando la sua firma è valida, poi chiude l’app e apre quella nuova.',
    Options: 'Opzioni',
    "`app.updater` turns it on: `{ url, publicKey }`, the address of the manifest an update is listed in and the Ed25519 public key that checks it. `npx crossbind app key updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        '`app.updater` la attiva: `{ url, publicKey }`, l’indirizzo del manifest in cui è elencato un aggiornamento e la chiave pubblica Ed25519 che lo verifica. `npx crossbind app key updater` crea la coppia di chiavi; una build con la chiave privata in `CROSSBIND_UPDATER_PRIVATE_KEY` scrive accanto all’app l’aggiornamento di ogni piattaforma e il suo manifest firmato.',
    Platforms: 'Piattaforme',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'macOS, Linux e Windows. Un’app Linux si aggiorna da ciò che crea `tar-gz`, e un’app Windows da ciò che crea `nsis`. Un’app iOS o Android si aggiorna tramite il suo store, e un’app Windows installata dal suo pacchetto MSIX tramite Windows: lì la Promise di `updater.check()` viene rifiutata.',
    'Replace or leave out': 'Sostituire o escludere',
    "It holds the role `updater`. An extension with `replaces: 'updater'` takes it; `app: { without: ['updater'] }` in `crossbind.config.js` leaves it out. Its update goes with it. Leaving it out while `app.updater` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ha il ruolo `updater`. Un’estensione con `replaces: 'updater'` lo prende; `app: { without: ['updater'] }` in `crossbind.config.js` la esclude. Con lei se ne va il suo aggiornamento. Escluderla mentre `app.updater` è impostato ferma la build. [La guida](/guide/extensions/#replace) mostra come, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) a cosa risponde un’estensione sostitutiva.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) has the manifest and where to put it.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) riporta il manifest e dove metterlo.',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        'Include Monocypher 4.0.3 (BSD-2-Clause o CC0-1.0), le cui funzioni Ed25519 e SHA-512 verificano un aggiornamento, in `native/monocypher/`; la provenienza è nel suo README.',
};
