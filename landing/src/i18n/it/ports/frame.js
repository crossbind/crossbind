// The Libraries page (src/ports/pages.js) and the frame every library's page shares, its install tabs
// (src/ports/platforms.js) and target labels (src/ports/catalog.js), in Italian, keyed by the English.
export default {
    '`wasm32`, single-threaded and multi-threaded': '`wasm32`, single-thread e multithread',
    '`arm64-v8a` devices and the `x86_64` emulator': 'dispositivi `arm64-v8a` ed emulatore `x86_64`',
    '`arm64` devices and simulators': 'dispositivi e simulatori `arm64`',
    macOS: 'macOS',
    '`arm64` and `x64`, macOS 11 or later': '`arm64` e `x64`, macOS 11 o versioni successive',
    Linux: 'Linux',
    '`x64` and `arm64`, glibc 2.28 or later': '`x64` e `arm64`, glibc 2.28 o versioni successive',
    'Linux (musl)': 'Linux (musl)',
    '`x64` and `arm64`, musl 1.2.5 or later': '`x64` e `arm64`, musl 1.2.5 o versioni successive',
    Windows: 'Windows',
    '`x64` and `arm64`, Windows 10 or later': '`x64` e `arm64`, Windows 10 o versioni successive',
    '`wasm32-wasip3`, single-threaded': '`wasm32-wasip3`, single-thread',
    'Built for': 'Compilato per',
    'Runs in browsers; Node.js and edge runtimes use the same package. Built for {builds}.':
        'Gira nei browser; Node.js e gli ambienti edge usano lo stesso pacchetto. Compilato per {builds}.',
    'crossbind itself comes with your bundler plugin; [Bundler plugins]({href}) has Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js.':
        'crossbind stesso arriva con il plugin del tuo bundler; [Plugin per bundler]({href}) copre Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun e Next.js.',
    'Prebuilt addon': 'Addon precompilato',
    'The prebuilt package needs no build: npm installs the addon of the machine, and every binding is an export.':
        'Il pacchetto precompilato non richiede alcuna build: npm installa l’addon della macchina e ogni binding è un export.',
    'The `-wasm` package runs in Node.js too, as one file for every platform and with no native build. Start Node through crossbind, and it builds whenever the native imports change.':
        'Il pacchetto `-wasm` gira anche in Node.js, come un unico file per ogni piattaforma e senza build nativa. Avvia Node tramite crossbind e compila ogni volta che cambiano gli import nativi.',
    '[Node.js]({href}#wasm) has the build a deployed app starts with.':
        '[Node.js]({href}#wasm) mostra la build con cui parte un’app distribuita.',
    'With C++ of your own': 'Con il tuo C++',
    'Build the addon': 'Compilare l’addon',
    'Your own headers and the library build into one addon. Install the platform packages you ship; the addon and its loader, `dist/<name>.native.cjs`, land in `dist`.':
        'I tuoi file di intestazione e la libreria vengono compilati in un unico addon. Installa i pacchetti delle piattaforme che distribuisci; l’addon e il suo loader, `dist/<name>.native.cjs`, finiscono in `dist`.',
    "`-p host` builds this machine's platform. [Node.js]({href}#addon) has the whole flow.":
        '`-p host` compila per la piattaforma di questa macchina. [Node.js]({href}#addon) mostra l’intero flusso.',
    'Cloudflare Workers, and the edge runtimes that follow their model, run the `-wasm` package single-threaded, with no Worker and no OPFS. A Worker has no bundler plugin, so it reaches {name} through a header of your own in `src/native`.':
        'Cloudflare Workers, e gli ambienti edge che ne seguono il modello, eseguono il pacchetto `-wasm` in single-thread, senza Worker e senza OPFS. Un Worker non ha un plugin del bundler, quindi raggiunge {name} tramite un tuo file di intestazione in `src/native`.',
    "A free Worker gets 10 ms of CPU a request, and every plan caps a Worker's size: check the library's `.wasm` against yours. [Edge]({href}#cloudflare-workers) has the rest.":
        'Un Worker gratuito ha 10 ms di CPU per richiesta, e ogni piano limita la dimensione di un Worker: confronta il `.wasm` della libreria con il tuo limite. [Edge]({href}#cloudflare-workers) spiega il resto.',
    'WASI 0.3': 'WASI 0.3',
    'Spin, wasmCloud and `wasmtime serve` run an HTTP component, one that exports `wasi:http/handler`: a handler of your own in `src/native`, with {name} from the `-wasi` package linked in.':
        'Spin, wasmCloud e `wasmtime serve` eseguono un componente HTTP, uno che esporta `wasi:http/handler`: un tuo gestore in `src/native`, con la libreria {name} collegata dal pacchetto `-wasi`.',
    'The handler gets each request with its whole body. [Edge]({href}#http) has what it does and does not do yet.':
        'Il gestore riceve ogni richiesta con il corpo intero. [Edge]({href}#http) spiega cosa fa e cosa non fa ancora.',
    "Electron's main process loads the same Node-API addon as Node.js, with no rebuild for each Electron version. Load it there and hand the window its results over IPC; the window has no Node.js.":
        'Il processo principale di Electron carica lo stesso addon Node-API di Node.js, senza ricompilarlo per ogni versione di Electron. Caricalo lì e passa i risultati alla finestra tramite IPC; la finestra non ha Node.js.',
    "A packaged app keeps the addon and its data outside the asar archive, where native code can read them: `asarUnpack: ['node_modules/@crossbind/**']` in electron-builder. [Electron]({href}) has the whole setup.":
        "Un’app pacchettizzata tiene l’addon e i suoi dati fuori dall’archivio asar, dove il codice nativo può leggerli: `asarUnpack: ['node_modules/@crossbind/**']` in electron-builder. [Electron]({href}) mostra la configurazione completa.",
    'Built for {platform} {builds}.': 'Compilato per {platform} {builds}.',
    'Built for {platform} {builds}, and {other} {otherBuilds}.':
        'Compilato per {platform} {builds} e per {other} {otherBuilds}.',
    'The whole flow, Expo included, is on the [React Native]({href}) page.':
        'L’intero flusso, Expo incluso, è nella pagina [React Native]({href}).',
    "Run {name}'s own command-line tools as they are, or build a program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.":
        'Esegui così come sono gli strumenti da riga di comando di {name}, oppure crea un tuo programma: `main(int, char**)` in `src/native`, {name} come dipendenza, compilato come eseguibile nativo o comando WASI.',
    'A program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.':
        'Un tuo programma: `main(int, char**)` in `src/native`, {name} come dipendenza, compilato come eseguibile nativo o comando WASI.',
    'Prebuilt tools': 'Strumenti precompilati',
    'One upstream command ships as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        'Un comando upstream viene distribuito come eseguibili npm compilati per `wasm32-wasip3`. Richiedono `wasmtime` nel `PATH` e nessun compilatore: vedi [Eseguibili]({href}#tools).',
    '{count} upstream commands ship as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        '{count} comandi upstream vengono distribuiti come eseguibili npm compilati per `wasm32-wasip3`. Richiedono `wasmtime` nel `PATH` e nessun compilatore: vedi [Eseguibili]({href}#tools).',
    'All {count} commands': 'Tutti i {count} comandi',
    "`-p host` builds this machine's platform, `-p linux,linuxmusl,darwin,win32` all four; the musl executable is fully static.":
        '`-p host` compila per la piattaforma di questa macchina, `-p linux,linuxmusl,darwin,win32` per tutte e quattro; l’eseguibile musl è completamente statico.',
    '[The command-line tool under Examples](#{id}) is a whole program built this way.':
        '[Lo strumento da riga di comando negli Esempi](#{id}) è un programma completo compilato così.',
    'With your own build system': 'Con il tuo sistema di build',
    'Each platform package ships headers, static archives and pkg-config files under `dist/prebuilt/<platform>-<arch>-mt-release`: put its `lib/pkgconfig` on `PKG_CONFIG_PATH`, or the tree on `CMAKE_PREFIX_PATH` where upstream installs CMake configs. A C++ library, and anything that links one, needs clang with `-stdlib=libc++`. [Executables]({href}#archives) has the rules.':
        'Ogni pacchetto di piattaforma include file di intestazione, archivi statici e file pkg-config in `dist/prebuilt/<platform>-<arch>-mt-release`: aggiungi il suo `lib/pkgconfig` a `PKG_CONFIG_PATH`, oppure l’albero a `CMAKE_PREFIX_PATH` dove upstream installa le configurazioni CMake. Una libreria C++, e tutto ciò che la collega, richiede clang con `-stdlib=libc++`. [Eseguibili]({href}#archives) riporta le regole.',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file. The last is a whole C++ program, built for WASI.":
        'Ognuno è un piccolo file di intestazione C++ con il JavaScript che lo chiama, insieme a ciò che ha stampato quando il sito è stato compilato. La scheda **Solo JavaScript** fa lo stesso con i file di intestazione di {name} e nessun file C++. L’ultimo è un programma C++ completo, compilato per WASI.',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file.":
        'Ognuno è un piccolo file di intestazione C++ con il JavaScript che lo chiama, insieme a ciò che ha stampato quando il sito è stato compilato. La scheda **Solo JavaScript** fa lo stesso con i file di intestazione di {name} e nessun file C++.',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The last is a whole C++ program, built for WASI.':
        'Ognuno è un piccolo file di intestazione C++ con il JavaScript che lo chiama, insieme a ciò che ha stampato quando il sito è stato compilato. L’ultimo è un programma C++ completo, compilato per WASI.',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built.':
        'Ognuno è un piccolo file di intestazione C++ con il JavaScript che lo chiama, insieme a ciò che ha stampato quando il sito è stato compilato.',
    'Setup for the JavaScript only examples': 'Configurazione per gli esempi Solo JavaScript',
    'Imported straight from JavaScript, the headers need this configuration today; its comments say why.':
        'Importati direttamente da JavaScript, i file di intestazione oggi richiedono questa configurazione; i suoi commenti spiegano perché.',
    '{summary}. Prebuilt for {targets}.': '{summary}. Pacchetti precompilati per {targets}.',
    'no published target yet': 'nessun target ancora pubblicato',
    '{summary}.': '{summary}.',
    'Port recipe': 'Ricetta del port',
    'Upstream source': 'Sorgente upstream',
    'Web and Node.js': 'Web e Node.js',
    'WASI library': 'Libreria WASI',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {targets} and {last}.':
        'Librerie C e C++ precompilate, ciascuna compilata dal suo sorgente upstream con versione fissata e distribuita per {targets} e {last}.',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {last}.':
        'Librerie C e C++ precompilate, ciascuna compilata dal suo sorgente upstream con versione fissata e distribuita per {last}.',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source.':
        'Librerie C e C++ precompilate, ciascuna compilata dal suo sorgente upstream con versione fissata.',
    '{libraries} C and C++ libraries prebuilt for the web, Node.js, iOS, Android and WASI, plus the command-line tools of {tools} of them as npm executables.':
        '{libraries} librerie C e C++ precompilate per il web, Node.js, iOS, Android e WASI, più gli strumenti da riga di comando di {tools} di esse come eseguibili npm.',
    '{count} of them also ship their command-line tools as npm executables that run on wasmtime; see [Executables]({href}#tools).':
        '{count} di esse distribuiscono anche i loro strumenti da riga di comando come eseguibili npm che girano su wasmtime; vedi [Eseguibili]({href}#tools).',
};
