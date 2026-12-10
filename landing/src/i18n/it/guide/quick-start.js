// The guide's "Quick start" page (src/guide/pages/quick-start.js) in Italian, keyed by its English.
export default {
    'Quick start': 'Avvio rapido',
    'Prerequisites, a new project or an existing one, and your first call into C++.':
        'Prerequisiti, un progetto nuovo o uno esistente, e la tua prima chiamata al C++.',
    "Scaffold a new project, or add crossbind to an app you already have. Either way you end up with `crossbind()` in your bundler's config, a `crossbind.config.js` and a header you import from JavaScript.":
        'Crea un nuovo progetto da zero oppure aggiungi crossbind a un’app che hai già. In entrambi i casi ottieni `crossbind()` nella configurazione del tuo bundler, un file `crossbind.config.js` e un file di intestazione (header) da importare da JavaScript.',
    'Rather try it first?': 'Preferisci provarlo prima?',
    'The [tutorial](/tutorial/) runs in your browser with nothing to install: short steps from a first function to Rust and packages.':
        'Il [tutorial](/tutorial/) gira nel tuo browser senza installare nulla: brevi passaggi da una prima funzione fino a Rust e ai pacchetti.',
    Prerequisites: 'Prerequisiti',
    'The toolchains come as Docker images, so you need little on your machine:':
        'Le toolchain arrivano come immagini Docker, quindi sulla tua macchina serve poco:',
    '**Docker**, for the WebAssembly, WASI and Android toolchains. The first build pulls the images. Without Docker, [Remote builds](/guide/remote-builds/) run them on another machine.':
        '**Docker**, per le toolchain WebAssembly, WASI e Android. La prima build scarica le immagini. Senza Docker, le [Build remote](/guide/remote-builds/) le eseguono su un’altra macchina.',
    '**Node.js 24.20+**.': '**Node.js 24.20+**.',
    '**CMake 3.28+**, for mobile only.': '**CMake 3.28+**, solo per il mobile.',
    '**Xcode** and **CocoaPods**, for iOS only, on a Mac. Xcode must find Node.js; see [React Native](/guide/react-native/#ios).':
        '**Xcode** e **CocoaPods**, solo per iOS, su un Mac. Xcode deve trovare Node.js; vedi [React Native](/guide/react-native/#ios).',
    '**A Rust toolchain** (`cargo` and the platform targets), only for Rust on iOS or macOS, or with `RUNNER=LOCAL`. Other builds run cargo in the image. See [Rust](/guide/rust/).':
        '**Una toolchain Rust** (`cargo` e i target delle piattaforme), solo per Rust su iOS o macOS, oppure con `RUNNER=LOCAL`. Le altre build eseguono cargo nell’immagine. Vedi [Rust](/guide/rust/).',
    '**wasmtime**, only to run WASI output and the prebuilt `-standalone-wasi` tools.':
        '**wasmtime**, solo per eseguire l’output WASI e gli strumenti precompilati `-standalone-wasi`.',
    'Set it up with a coding agent': 'Configurarlo con un agente di programmazione',
    'Using a coding agent such as Claude Code, Codex, Cursor or Copilot? Paste this line into it. The agent installs the crossbind skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        'Usi un agente di programmazione come Claude Code, Codex, Cursor o Copilot? Incollagli questa riga. L’agente installa la skill di crossbind, aggiunge crossbind al progetto e verifica una chiamata da JavaScript, seguendo [queste istruzioni](/agent/prompt.md).',
    'Prefer to do it yourself? Keep going.': 'Preferisci fare da te? Continua a leggere.',
    'A new project': 'Un nuovo progetto',
    'The scaffolder sets up the bundler with `crossbind()` and a starter `crossbind.config.js`. Answer the prompts; if unsure, pick Web, React and Vite. For a desktop or mobile app, pick Desktop and App, then follow [Apps](/guide/apps/).':
        'Il generatore di progetti configura il bundler con `crossbind()` e un `crossbind.config.js` iniziale. Rispondi alle domande; se hai dubbi, scegli Web, React e Vite. Per un’app desktop o mobile, scegli Desktop e App, poi segui [App](/guide/apps/).',
    'Arguments answer the prompts in order, for CI and scripts:':
        'Gli argomenti rispondono alle domande nell’ordine, per CI e script:',
    'Then install, start the dev server, and skip to [your first call](#first-call).':
        'Poi installa, avvia il server di sviluppo e passa alla [tua prima chiamata](#first-call).',
    'An existing project': 'Un progetto esistente',
    "Install crossbind and add `crossbind()` to your bundler's plugins. Vite is shown here; Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js are on [Bundler plugins](/reference/extension-options/tools/), Metro on [React Native](/guide/react-native/#metro).":
        'Installa crossbind e aggiungi `crossbind()` ai plugin del tuo bundler. Qui è mostrato Vite; Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun e Next.js sono in [Plugin per bundler](/reference/extension-options/tools/), Metro in [React Native](/guide/react-native/#metro).',
    'Versions on this page': 'Versioni in questa pagina',
    'Install commands here follow the npm `{tag}` tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        'I comandi di installazione qui seguono il tag npm `{tag}`. Quando questa pagina è stata generata, corrispondeva a `{brand}@{release}` ([note di rilascio]({changelog})) e `create-crossbind@{creator}`. Per installare le stesse versioni in futuro, fissale:',
    '`crossbind()` reads `crossbind.config.js` from your project root. The minimal one sets `paths.config`, which every other path resolves from:':
        '`crossbind()` legge `crossbind.config.js` dalla radice del progetto. Quello minimo imposta `paths.config`, da cui vengono risolti tutti gli altri percorsi:',
    'Everything else it takes: [Configuration](/reference/config/crossbind-config/).':
        'Tutto il resto che accetta: [Configurazione](/reference/config/crossbind-config/).',
    'Your first call': 'La tua prima chiamata',
    'C++ lives in `src/native`. Declare the class in a header: the binder reads only headers.':
        'Il C++ sta in `src/native`. Dichiara la classe in un file di intestazione: il generatore dei binding legge solo i file di intestazione.',
    'Import the header from your app and call it. The header module exports `initNative()`; one call starts every native module you imported. In a browser the module runs in a Web Worker by default, so each call returns a promise.':
        'Importa il file di intestazione dalla tua app e chiamalo. Il modulo del file di intestazione esporta `initNative()`; una sola chiamata avvia tutti i moduli nativi che hai importato. In un browser il modulo gira per impostazione predefinita in un Web Worker, quindi ogni chiamata restituisce una Promise.',
    'First build': 'Prima build',
    'The first `npm run dev` compiles in Docker and takes a while. Later builds reuse the cache, and editing the header reloads the page.':
        'Il primo `npm run dev` compila in Docker e richiede un po’ di tempo. Le build successive riusano la cache, e modificare il file di intestazione ricarica la pagina.',
    'Build for production': 'Compilare per la produzione',
    "Your bundler's build compiles a release build through `crossbind()`.":
        'La build del tuo bundler compila una build di produzione tramite `crossbind()`.',
    'Building for another platform? Each one has its own page: [Node.js](/guide/node/), [Edge](/guide/edge/), [Electron](/guide/electron/), [Apps](/guide/apps/), [React Native](/guide/react-native/) and [Executables](/guide/executables/).':
        'Compili per un’altra piattaforma? Ognuna ha la sua pagina: [Node.js](/guide/node/), [Edge](/guide/edge/), [Electron](/guide/electron/), [App](/guide/apps/), [React Native](/guide/react-native/) ed [Eseguibili](/guide/executables/).',
    'Where to next': 'Prossimi passi',
    '[C++](/guide/cpp/): what binds, and the C++ and JavaScript types.':
        '[C++](/guide/cpp/): cosa viene esposto e i tipi C++ e JavaScript.',
    '[Prebuilt libraries](/guide/prebuilt-libraries/): use a prebuilt library instead of compiling one.':
        '[Librerie precompilate](/guide/prebuilt-libraries/): usa una libreria precompilata invece di compilarne una.',
    '[Files](/guide/files/): where files live in the browser, in Node.js and on the edge.':
        '[File](/guide/files/): dove si trovano i file nel browser, in Node.js e sull’edge.',
    '[Troubleshooting](/guide/troubleshooting/): when the first build fails.':
        '[Risoluzione dei problemi](/guide/troubleshooting/): quando la prima build non riesce.',
    'Install commands here follow the default npm tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        'I comandi di installazione qui seguono il tag npm predefinito. Quando questa pagina è stata generata, corrispondeva a `{brand}@{release}` ([note di rilascio]({changelog})) e `create-crossbind@{creator}`. Per installare le stesse versioni in futuro, fissale:',
};
