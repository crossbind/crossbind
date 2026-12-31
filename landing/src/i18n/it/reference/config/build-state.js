// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in Italian, keyed by its English.
export default {
    'Targets and build state': 'Target e stato della build',
    'A platform defines the machines available to a build.':
        'Una piattaforma definisce le macchine disponibili per una build.',
    'A platform defines the machines available to a build. An output specifies which of those machines it can use. Crossbind selects their compatible combinations before invoking a tool.':
        'Una piattaforma definisce le macchine disponibili per una build. Un output specifica quali di quelle macchine può usare. crossbind seleziona le loro combinazioni compatibili prima di invocare uno strumento.',
    'One target': 'Un target',
    'The public platform name, such as `macos`.': 'Il nome pubblico della piattaforma, come `macos`.',
    'The architecture or device choice for the platform.': 'L’architettura o il dispositivo scelto per la piattaforma.',
    '`st` or `mt`.': '`st` o `mt`.',
    '`release` by default, or `debug`.': '`release` per impostazione predefinita, oppure `debug`.',
    'The selected output. A compiler can share an archive across outputs, so `compileFlags` is evaluated without an output.':
        'L’output selezionato. Un compilatore può condividere un archivio tra output diversi, quindi `compileFlags` viene valutato senza output.',
    'Machine information provided by the platform.': 'Informazioni sulla macchina fornite dalla piattaforma.',
    'Choosing targets': 'Scegliere i target',
    'A project can choose several outputs and platforms. Use `crossbind build -p host` to select the current machine’s platform. Request a single architecture with `-a`.':
        'Un progetto può scegliere più output e piattaforme. Usa `crossbind build -p host` per selezionare la piattaforma della macchina attuale. Richiedi una sola architettura con `-a`.',
    'Browser, edge and Node outputs use `wasm`. The default is wasm32 and single-threaded. A multithreaded browser build needs cross-origin isolation.':
        'Gli output per browser, edge e Node usano `wasm`. Il valore predefinito è wasm32 a thread singolo. Una build multithread per browser richiede l’isolamento cross-origin.',
    Memory64: 'Memory64',
    'Choose `-a wasm64` explicitly when supported by the output and runtime.':
        'Scegli `-a wasm64` in modo esplicito quando l’output e il runtime lo supportano.',
    WASI: 'WASI',
    'Choose `wasi-cli` for a command or `wasi-http` for an HTTP component on `wasi`.':
        'Scegli `wasi-cli` per un comando o `wasi-http` per un componente HTTP su `wasi`.',
    Android: 'Android',
    'The machines are `arm64`, `x64` and the 32-bit `arm`, which a TV may run alone. A library’s own package builds all three. An app builds `arm` in its package for TVs, and no other output does unless you name it. React Native requests its native module from Gradle.':
        'Le macchine sono `arm64`, `x64` e `arm` a 32 bit, che può essere l’unica eseguita da una TV. Il pacchetto proprio di una libreria le compila tutte e tre. Un’app compila `arm` nel suo pacchetto per le TV, e nessun altro output lo fa se non lo indichi. React Native richiede il suo modulo nativo da Gradle.',
    'Extension context': 'Contesto dell’estensione',
    'Read the arguments of your extension callback. The [descriptor](/reference/extension-api/descriptor/) determines which callbacks crossbind calls.':
        'Leggi gli argomenti della callback della tua estensione. Il [descrittore](/reference/extension-api/descriptor/) determina quali callback chiama crossbind.',
    '[Project settings](/reference/config/crossbind-config/) apply to the selected target. Extensions receive their own options.':
        'Le [impostazioni del progetto](/reference/config/crossbind-config/) si applicano al target selezionato. Le estensioni ricevono le proprie opzioni.',
    Reuse: 'Riutilizzo',
    'The project’s `.crossbind` folder holds intermediate files. New lists of bound headers can create separate bridge directories. An unchanged header list reuses the same directory.':
        'La cartella `.crossbind` del progetto contiene i file intermedi. Nuovi elenchi di file di intestazione esposti possono creare directory di bridge separate. Un elenco invariato riutilizza la stessa directory.',
    'Machine settings': 'Impostazioni della macchina',
    '[Machine settings](/reference/cli/config/) belong to the extensions that declare them.':
        'Le [impostazioni della macchina](/reference/cli/config/) appartengono alle estensioni che le dichiarano.',
    'Target-specific settings': 'Impostazioni specifiche del target',
    'Use [functions of the target](/reference/config/crossbind-config/#target-specs) for flags, environment and data.':
        'Usa [funzioni del target](/reference/config/crossbind-config/#target-specs) per flag, ambiente e dati.',
    'Build tools': 'Strumenti di build',
    'Use [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) for recipe helpers.':
        'Usa [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) per le funzioni di supporto delle ricette.',
    iOS: 'iOS',
    'Use `device` or `simulator` to distinguish the SDKs.': 'Usa `device` o `simulator` per distinguere gli SDK.',
};
