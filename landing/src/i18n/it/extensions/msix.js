// The msix extension's page, its README (extensions/msix/README.md), in Italian, keyed by its English.
export default {
    msix: 'msix',
    "A Windows app's MSIX package: for the Microsoft Store, which signs, hosts and updates it, or handed out, signed with the app's key.":
        'Il pacchetto MSIX di un’app Windows: per il Microsoft Store, che lo firma, lo ospita e lo aggiorna, o da distribuire, firmato con la chiave dell’app.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'È inclusa in `@crossbind/core-app-host`: non c’è nulla da installare né da elencare.',
    Use: 'Utilizzo',
    'For the Store, `app.windows.msix` in `crossbind.config.js` gives the identity Partner Center\'s Product identity page shows once the app\'s name is reserved as an "MSIX or PWA app":':
        'Per lo Store, `app.windows.msix` in `crossbind.config.js` fornisce l’identità che mostra la pagina «Product identity» di Partner Center una volta che il nome dell’app è riservato come «MSIX or PWA app»:',
    "A Windows build then writes an `.msix` named after the app and its architecture beside the app's folder, unsigned, which Partner Center takes and the Store signs.":
        'Una build Windows scrive poi accanto alla cartella dell’app un `.msix` con il nome dell’app e della sua architettura, non firmato, che Partner Center accetta e lo Store firma.',
    "A package to hand out instead, with `msix` in `app.installers` and no `app.windows.msix`, takes the app's id as its name and its publisher from the certificate of the app's signing key (`CROSSBIND_WINDOWS_SIGNING_*`), which signs it too. Windows installs it where that certificate is trusted.":
        'Un pacchetto da distribuire, invece, con `msix` in `app.installers` e senza `app.windows.msix`, prende come nome l’ID dell’app e come editore quello del certificato della chiave di firma dell’app (`CROSSBIND_WINDOWS_SIGNING_*`), che lo firma anche. Windows lo installa dove quel certificato è considerato attendibile.',
    "The version is `package.json`'s, as `1.2.3.0`. A prerelease such as `1.2.3-beta.1` stops the build, as the Store cannot tell it from the release.":
        'La versione è quella di `package.json`, come `1.2.3.0`. Una pre-release come `1.2.3-beta.1` ferma la build, perché lo Store non può distinguerla dalla release.',
    "The logos come from `app.icon`, and the URL schemes and file types from `app.urlSchemes` and `app.fileTypes`. The app also opens by its executable's name, as an alias.":
        'I logo vengono da `app.icon`, e gli schemi URL e i tipi di file da `app.urlSchemes` e `app.fileTypes`. L’app si apre anche con il nome del suo eseguibile, come alias.',
    'An app from its package does not update itself: `updater.check()` rejects there, and the Store, or a newer package, updates it.':
        'Un’app installata dal suo pacchetto non si aggiorna da sola: lì la Promise di `updater.check()` viene rifiutata, e la aggiorna lo Store, o un pacchetto più recente.',
    Platforms: 'Piattaforme',
    'Windows 10 1809 and later, x64 and arm64.': 'Windows 10 1809 e versioni successive, x64 e arm64.',
    'Replace or leave out': 'Sostituire o escludere',
    "An extension named `msix` with an installer takes its place, and `app: { without: ['msix'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Un’estensione chiamata `msix` con un installer ne prende il posto, e `app: { without: ['msix'] }` in `crossbind.config.js` la esclude. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) spiega cosa deve fornire.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) elenca ogni installer.',
};
