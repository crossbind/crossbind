// The reference's "crossbind app" page (src/reference/pages/cli/app.js) in Italian, keyed by its English.
export default {
    "VR previews in crossbind Lab":
        "Anteprime VR in crossbind Lab",
    "In hybrid builds, **Open in window** blocks `openxr.*` calls. **Open with VR** allows only the verified project to make those calls while its preview is open. After `session.end()` the project can start another session. After pressing Back in VR, reopen the project from Lab to grant access again.":
        "Nelle build ibride, **Apri in una finestra** blocca le chiamate a `openxr.*`. Con **Apri con VR**, solo il progetto verificato può effettuare queste chiamate mentre la sua anteprima è aperta. Dopo `session.end()`, il progetto può avviare un’altra sessione. Se premi Indietro in VR, riapri il progetto da Lab per concedere di nuovo l’accesso.",
    "Override Lab detection with `window`, `vr` or `hybrid`.":
        "Imposta `window`, `vr` o `hybrid` per ignorare il rilevamento di Lab.",
    'Add this option to `app preview --web --snapshot <id>` to print a private browser link. The recipient needs their own project key with `snapshots:read` permission. The browser displays the offline web build in a sandbox. For the local simulator, omit `--link`.':
        'Aggiungi questa opzione a `app preview --web --snapshot <id>` per ottenere un link privato. Chi lo apre deve avere una propria chiave di progetto con il permesso `snapshots:read`. Il browser mostra la build web offline in un ambiente isolato. Per il simulatore locale, ometti `--link`.',
    'Use `crossbind app preview --web` or `crossbind app dev --web` to simulate native controls in a browser without signing in. It uses the web build on 127.0.0.1 and excludes `--cloud` and `--remove`. Check appearance and system features with `app dev`.':
        'Usa `crossbind app preview --web` o `crossbind app dev --web` per simulare i controlli nativi in un browser senza accedere. Il comando serve la build web su 127.0.0.1 e non accetta `--cloud` né `--remove`. Verifica l’aspetto e le funzioni di sistema con `app dev`.',
    'With `app preview --web`, open a trusted build from `crossbind cloud previews`. You need `snapshots:read` access. The build must work offline with `index.html` at the root. The CLI serves it from memory on a fresh local port. Omit `--host` and `--port`.':
        'Con `app preview --web`, apri una build attendibile tra quelle elencate da `crossbind cloud previews`. Ti serve il permesso `snapshots:read`. La build deve funzionare offline e contenere `index.html` nella directory principale. La CLI la serve dalla memoria su una nuova porta locale. Ometti `--host` e `--port`.',
    'For `--snapshot`, supply both IDs or set `CROSSBIND_WORKSPACE` and `CROSSBIND_PROJECT`.':
        'Per `--snapshot`, indica entrambi gli ID o imposta `CROSSBIND_WORKSPACE` e `CROSSBIND_PROJECT`.',
    'Upload the directory saved by `--stage-package` without rebuilding. Specify one store and platform.':
        'Carica la cartella salvata con `--stage-package` senza ricompilare. Indica un solo store e una sola piattaforma.',
    'Stop `release` if the latest tested build has a different number. Send Google Play listing changes separately with `store --send`.':
        'Se l’ultima build testata ha un numero diverso, `release` si ferma. Invia separatamente le modifiche alla scheda Google Play con `store --send`.',
    'Use `store` to check this build in Google Play production or App Store review.':
        'Usa `store` per verificare lo stato della build in produzione su Google Play o in revisione su App Store.',
    'crossbind app': 'crossbind app',
    app: 'app',
    'Run an app during development or share a preview.': 'Esegui un’app durante lo sviluppo o condividi un’anteprima.',
    "Run an app during development or share a preview. Install [the app extension](/guide/apps/) and select `output: 'app'`. Linux, Windows and Android builds use Docker by default. Build a distributable app with [crossbind build](/reference/cli/build/).":
        "Esegui un’app durante lo sviluppo o condividi un’anteprima. Installa [l’estensione per app](/guide/apps/) e seleziona `output: 'app'`. Le build per Linux, Windows e Android usano Docker per impostazione predefinita. Compila un’app distribuibile con [crossbind build](/reference/cli/build/).",
    Commands: 'Comandi',
    'Serve the page, open the app and watch for changes. A failed rebuild keeps the last working version open.':
        'Serve la pagina, apre l’app e osserva le modifiche. Una ricompilazione fallita lascia aperta l’ultima versione funzionante.',
    'Build the project that `crossbind build -p ios` or `-p android` wrote and open the app in the iOS Simulator, on an iPhone or iPad with `-a device`, or on the attached Android device, on its own page with no dev server. The page console appears in the terminal, and the command ends when the app ends.':
        'Compila il progetto scritto da `crossbind build -p ios` o `-p android` e apre l’app nel Simulator iOS, su un iPhone o un iPad con `-a device` o sul dispositivo Android collegato, con la sua pagina e senza server di sviluppo. La console della pagina viene mostrata nel terminale e il comando termina quando termina l’app.',
    'Run `crossbind app preview` to open a preview in the crossbind app. Use `--cloud` for a cloud preview.':
        'Esegui `crossbind app preview` per aprire un’anteprima nell’app crossbind. Usa `--cloud` per un’anteprima nel cloud.',
    'List the key types. Use `crossbind key create <name>` to generate a key.':
        'Elenca i tipi di chiave. Usa `crossbind key create <name>` per generare una chiave.',
    'Build, package and send files to the selected stores. List store names separated by commas. A store receives each group of files in one call with a single version.':
        'Compila, impacchetta e invia i file agli store selezionati. Elenca i nomi degli store separati da virgole. Uno store riceve ogni gruppo di file in una sola chiamata con un’unica versione.',
    'Release the pending version in the selected stores. A store must provide a release action. `crossbind release app-store` sends the newest TestFlight build to App Review. `crossbind release microsoft-store` sends the submission to certification.':
        'Rilascia la versione in sospeso negli store selezionati. Lo store deve offrire un’azione di rilascio. `crossbind release app-store` invia la build TestFlight più recente ad App Review. `crossbind release microsoft-store` invia l’invio alla certificazione.',
    "Build and sign an update of the app's page for one platform. Installed apps get it from the `pageUrl` of `updater()`.":
        "Compila e firma un aggiornamento della pagina dell'app per una piattaforma. Le app installate lo ricevono dalla `pageUrl` di `updater()`.",
    'Upload the updates that `updater build` made to the bucket that `uploadTo` of `updater()` names.':
        'Carica gli aggiornamenti creati da `updater build` nel bucket indicato da `uploadTo` in `updater()`.',
    'Prepare a store page. Use `--send` to submit it.': 'Prepara la pagina di uno store. Usa `--send` per inviarla.',
    Options: 'Opzioni',
    'Choose platforms, separated by commas. `host` selects this machine.':
        'Scegli le piattaforme, separate da virgole. `host` seleziona questa macchina.',
    'Choose one or more outputs. Use `-o app` to select the app when another output produces the same form.':
        'Scegli uno o più output. Usa `-o app` per selezionare l’app quando un altro output produce la stessa forma.',
    'Choose architectures, such as `arm64` or `x64`.': 'Scegli le architetture, come `arm64` o `x64`.',
    'Choose `st` for single-threaded or `mt` for multithreaded code where the output supports both.':
        'Scegli `st` per codice a thread singolo o `mt` per codice multithread quando l’output supporta entrambi.',
    'Choose a connected iPhone or iPad by name when several are connected. Use `-a device` for a physical iOS device.':
        'Scegli per nome un iPhone o un iPad collegato quando ne sono collegati diversi. Usa `-a device` per un dispositivo iOS fisico.',
    'Choose the host for the development or preview server.': 'Scegli l’host del server di sviluppo o di anteprima.',
    'Choose its port.': 'Scegli la sua porta.',
    'Remove a preview.': 'Rimuovi un’anteprima.',
    'Use crossbind cloud for a preview.': 'Usa crossbind cloud per un’anteprima.',
    'Select the Google Play track on upload, for example `internal`.':
        'Seleziona il canale di Google Play al caricamento, per esempio `internal`.',
    'Select the testing channel on upload: `edge`, `beta` or `candidate` in the Snap Store, `alpha`, `beta`, `rc` or one of your own in the Meta Horizon Store.':
        'Seleziona il canale di test al caricamento: `edge`, `beta` o `candidate` nello Snap Store, `alpha`, `beta`, `rc` o uno tuo nel Meta Horizon Store.',
    'Limit the release where the store supports a staged rollout. For example, `--rollout 10%` requests ten percent.':
        'Limita il rilascio dove lo store supporta un’implementazione graduale. Per esempio, `--rollout 10%` richiede il dieci per cento.',
    'Send the store page.': 'Invia la pagina dello store.',
    'Open an app that `app open` built earlier instead of building it again.':
        'Apri un’app che `app open` ha compilato in precedenza, senza ricompilarla.',
    'Require this app id. If the app has another, nothing is installed or removed.':
        'Richiedi che l’app abbia questo ID. Se ne ha un altro, non viene installato né rimosso nulla.',
    'Remove the app and its data before installing it.':
        'Rimuovi l’app e i suoi dati prima di installarla.',
    "Write the app's id, the device and the app's path to this file once the app is open.":
        'Scrivi l’ID dell’app, il dispositivo e il percorso dell’app in questo file una volta aperta l’app.',
    'Page tool': 'Strumento della pagina',
    "crossbind chooses the page tool from the config files in the project root. If it finds more than one, set `page` to the tool name, for example `page: 'webpack'`. To select Rspack or Rolldown, include its config file.":
        "crossbind sceglie lo strumento della pagina in base ai file di configurazione nella radice del progetto. Se ne trova più di uno, imposta `page` sul nome dello strumento, per esempio `page: 'webpack'`. Per selezionare Rspack o Rolldown, includi il suo file di configurazione.",
    Tool: 'Strumento',
    Rolldown: 'Rolldown',
    "For a custom script, set `page` to the command and its arguments, for example `page: ['node', 'build.mjs']` for esbuild or `page: ['bun', 'build.ts']` for Bun. For scripts, Rollup and Rolldown, crossbind serves the page itself and reruns the command on edits.":
        "Per uno script personalizzato, imposta `page` sul comando e sui suoi argomenti, per esempio `page: ['node', 'build.mjs']` per esbuild o `page: ['bun', 'build.ts']` per Bun. Per gli script, Rollup e Rolldown, crossbind serve la pagina da sé e riesegue il comando a ogni modifica.",
    "Pass page arguments after `--`. If the page and app folders overlap, set `outDir: 'release'` in crossbind.config.js and keep the page in `dist`.":
        "Passa gli argomenti della pagina dopo `--`. Se le cartelle della pagina e dell’app si sovrappongono, imposta `outDir: 'release'` in crossbind.config.js e tieni la pagina in `dist`.",
};
