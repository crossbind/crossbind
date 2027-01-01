// The reference's "Descriptor and roles" page (src/reference/pages/extension-api/descriptor.js) in Italian, keyed by its English.
export default {
    'Extension descriptors': 'Descrittori di estensione',
    'Import the package root in the build config and call its default export.':
        'Importa la radice del pacchetto nella configurazione di build e chiama la sua esportazione predefinita.',
    'Import the package root in the build config and call its default export. The returned descriptor states what this extension supplies and which extensions it needs.':
        'Importa la radice del pacchetto nella configurazione di build e chiama la sua esportazione predefinita. Il descrittore restituito indica ciò che questa estensione fornisce e di quali estensioni ha bisogno.',
    'A native app part': 'Una parte nativa dell’app',
    'Stable extension name used in diagnostics, `without` and extension commands.':
        'Nome stabile dell’estensione, usato nella diagnostica, in `without` e nei comandi dell’estensione.',
    'Absolute package folder for the extension’s files.': 'Cartella assoluta del pacchetto per i file dell’estensione.',
    'Other extensions this one brings. Declare the packages it imports as dependencies.':
        'Altre estensioni che questa porta con sé. Dichiara come dipendenze i pacchetti che importa.',
    'Platforms where the extension works.': 'Piattaforme su cui l’estensione funziona.',
    'Options received from the project.': 'Opzioni ricevute dal progetto.',
    'Contributions to a channel opened by another extension. An app opens `app:part`.':
        'Contributi a un canale aperto da un’altra estensione. Un’app apre `app:part`.',
    '`contract` names the version of this API the extension is written for. This crossbind takes versions `13` to `15`. Name the oldest one that has everything the extension uses, so it builds with as many crossbind versions as it can.':
        '`contract` indica la versione di questa API per cui è scritta l’estensione. Questo crossbind accetta le versioni da `13` a `15`. Indica la più vecchia che contiene tutto ciò che l’estensione usa, così si compila con il maggior numero possibile di versioni di crossbind.',
    'The oldest version this crossbind takes.': 'La versione più vecchia che questo crossbind accetta.',
    'Adds `usePage()` and `nativePart()` to the [native code](/reference/extension-api/native/), `assets`, `hybridManifests` and `window.hybrid` to the [Android part](/reference/extension-api/mobile/), `inStore` to [a part](/reference/extension-api/descriptor/#parts) and `output()` to [a command](/reference/extension-api/publishers/#commands).':
        'Aggiunge `usePage()` e `nativePart()` al [codice nativo](/reference/extension-api/native/), `assets`, `hybridManifests` e `window.hybrid` alla [parte Android](/reference/extension-api/mobile/), `inStore` a [una parte](/reference/extension-api/descriptor/#parts) e `output()` a [un comando](/reference/extension-api/publishers/#commands).',
    'Adds `tv` and the Java class `BackHolder` to the [Android part](/reference/extension-api/mobile/), and `optIn: false` to [an output](/reference/extension-api/api/#the-api). The `install` of a [package source](/reference/extension-api/libraries/#package-sources) receives `libraries`, those the project links.':
        'Aggiunge `tv` e la classe Java `BackHolder` alla [parte Android](/reference/extension-api/mobile/), e `optIn: false` a [un output](/reference/extension-api/api/#the-api). L’`install` di una [sorgente di pacchetti](/reference/extension-api/libraries/#package-sources) riceve `libraries`, le librerie che il progetto collega.',
    'On any other version the build stops and says what to update: the extension or crossbind. An extension that also works with versions from before a breaking change lists them, as in `contract: [12, 13]`. To use a newer function only where the host has it, check `#if CROSSBIND_EXTENSION_CONTRACT >= 15` in C++ and `Extension.CONTRACT` in Java. [The contract](/guide/using-extensions/#contract) says which changes raise the version.':
        'Con qualsiasi altra versione la build si ferma e dice che cosa aggiornare: l’estensione o crossbind. Un’estensione che funziona anche con versioni precedenti a una modifica incompatibile le elenca, come in `contract: [12, 13]`. Per usare una funzione più recente solo dove l’host ce l’ha, controlla `#if CROSSBIND_EXTENSION_CONTRACT >= 15` in C++ e `Extension.CONTRACT` in Java. [Il contratto](/guide/using-extensions/#contract) spiega quali modifiche alzano la versione.',
    'Parts and roles': 'Parti e ruoli',
    'Set `roles` to the roles a part implements. If a part takes `tray` only on macOS, other platforms keep the host’s tray. Set `app:part.options` to a JSON value or return one from a function of `{ platform, app, project }`. The native entry reads it through `registry.options()`. A part that updates the app provides `update`. List third-party code in `bundled` so `crossbind licenses` can include it.':
        'Imposta `roles` sui ruoli che una parte implementa. Se una parte assume `tray` solo su macOS, le altre piattaforme mantengono l’area di notifica dell’host. Imposta `app:part.options` su un valore JSON o restituiscilo da una funzione di `{ platform, app, project }`. Il punto di ingresso nativo lo legge tramite `registry.options()`. Una parte che aggiorna l’app fornisce `update`. Elenca il codice di terze parti in `bundled`, così `crossbind licenses` può includerlo.',
    'A build for a store that updates its apps itself leaves out an extension whose part has `update`. To have another part there instead, give it as `inStore` beside `update`.':
        'Una build per uno store che aggiorna da sé le proprie app esclude un’estensione la cui parte ha `update`. Per avere lì un’altra parte al suo posto, indicala come `inStore` accanto a `update`.',
    'Put shared files under `sources` and platform-specific files under `macos`, `linux`, `windows`, `ios` or `android`. A platform may add `frameworks`, `libraries`, `plist`, `entitlements`, `manifest` and `maven` as appropriate. See [mobile parts](/reference/extension-api/mobile/), [native code](/reference/extension-api/native/) and [page requests](/reference/extension-api/page/).':
        'Metti i file condivisi in `sources` e quelli specifici di ogni piattaforma in `macos`, `linux`, `windows`, `ios` o `android`. Una piattaforma può aggiungere `frameworks`, `libraries`, `plist`, `entitlements`, `manifest` e `maven` secondo necessità. Vedi [parti mobili](/reference/extension-api/mobile/), [codice nativo](/reference/extension-api/native/) e [richieste della pagina](/reference/extension-api/page/).',
    "On macOS and iOS, `localizedPlist` gives a text of the `plist` in the app’s other languages, as `{ tr: { NSLocalNetworkUsageDescription: '…' } }`. The build writes those of the languages `app({ languages })` lists.":
        "Su macOS e iOS, `localizedPlist` dà un testo del `plist` nelle altre lingue dell’app, come `{ tr: { NSLocalNetworkUsageDescription: '…' } }`. La build scrive quelli delle lingue elencate da `app({ languages })`.",
    'In `app:part`, use `ios.swiftPackages` for Swift products pinned to an exact version, `ios.xcodeSources` for Swift files compiled in the app target and `android.strings` for public identifiers in Android resources.':
        'In `app:part`, usa `ios.swiftPackages` per i prodotti Swift con versione esatta, `ios.xcodeSources` per i file Swift compilati nel target dell’app e `android.strings` per gli identificatori pubblici nelle risorse Android.',
    'Other contributions': 'Altri contributi',
    '[Archives, recipes and package sources](/reference/extension-api/libraries/).':
        '[Archivi, ricette e sorgenti di pacchetti](/reference/extension-api/libraries/).',
    '[Source files and bindings](/reference/extension-api/languages/).':
        '[File sorgente e binding](/reference/extension-api/languages/).',
    '[Build and serve a page](/reference/extension-api/languages/#integrations).':
        '[Compilare e servire una pagina](/reference/extension-api/languages/#integrations).',
    'Describe a platform’s machines and toolchain.': 'Descrivi le macchine e la toolchain di una piattaforma.',
    'Return one command as an array of strings for each step. The step supplies `image`, `argv`, `cwd`, `env`, `mounts`, `tools`, `secrets` (names only), `hasNetwork` and `isHeavy`. For package sources, `step.sourceRoot` gives a stable `{ host, container }` mount that covers the store and the work directory. A persistent runner can use it in place of the separate mounts. The runner decides how to mount tools and whether heavy jobs must take turns. The app extension requires `runner.usesDocker = true` for its local Docker image builds. It can read its own `settings`. These are omitted when serializing the step. A runner that transfers files sets `runner.transfersFiles = true` so package sources must declare the store folders to return. A runner that handles `step.cache` (the local directory and sccache variable names) sets `runner.supportsSccache = true`. An optional `runner.describe(settings, { exec, hasImage })` returns lines for `crossbind doctor`.':
        'Restituisci un comando come array di stringhe per ogni passaggio. Il passaggio fornisce `image`, `argv`, `cwd`, `env`, `mounts`, `tools`, `secrets` (solo i nomi), `hasNetwork` e `isHeavy`. Per le sorgenti di pacchetti, `step.sourceRoot` fornisce un mount stabile `{ host, container }` che copre la cartella dei pacchetti compilati e la cartella di lavoro. Un runner persistente può usarlo al posto dei mount separati. Il runner decide come montare gli strumenti e se i job pesanti devono procedere a turno. L’estensione per app richiede `runner.usesDocker = true` per le sue build di immagini Docker locali. Il runner può leggere i propri `settings`. Questi vengono omessi quando il passaggio viene serializzato. Un runner che trasferisce file imposta `runner.transfersFiles = true`, così le sorgenti di pacchetti devono dichiarare le cartelle dei pacchetti compilati da restituire. Un runner che gestisce `step.cache` (la directory locale e i nomi delle variabili di sccache) imposta `runner.supportsSccache = true`. Un `runner.describe(settings, { exec, hasImage })` facoltativo restituisce righe per `crossbind doctor`.',
    '[Build files for selected targets](/reference/extension-api/api/).':
        '[Compilare file per i target selezionati](/reference/extension-api/api/).',
    '[Make a distribution file](/reference/extension-api/publishers/#installers).':
        '[Creare un file di distribuzione](/reference/extension-api/publishers/#installers).',
    '[Send files or a project](/reference/extension-api/publishers/).':
        '[Inviare file o un progetto](/reference/extension-api/publishers/).',
    '[Add commands](/reference/extension-api/publishers/#commands) under the extension name.':
        '[Aggiungere comandi](/reference/extension-api/publishers/#commands) sotto il nome dell’estensione.',
    'Declare settings the extension reads on this machine.':
        'Dichiara le impostazioni che l’estensione legge su questa macchina.',
    'Describe keys the project can manage with `crossbind key`.':
        'Descrivi le chiavi che il progetto può gestire con `crossbind key`.',
};
