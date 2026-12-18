// The guide's "Publishing packages" page (src/guide/pages/publishing-a-library.js) in Italian, keyed by its English.
export default {
    'Publishing packages': 'Pubblicazione dei pacchetti',
    'A library package exports its descriptor from the package root.':
        'Un pacchetto di libreria esporta il suo descrittore dalla radice del pacchetto.',
    'A library package exports its descriptor from the package root. A project installs it for the build and lists the extension in its config.':
        'Un pacchetto di libreria esporta il suo descrittore dalla radice del pacchetto. Un progetto lo installa per la build ed elenca l’estensione nella sua configurazione.',
    'Choose the package layout': 'Scegliere la struttura del pacchetto',
    'Start with `npm create crossbind@beta -- my-lib Library Prebuilt` for a prebuilt library. Use one package if the source and supported architectures fit together. For large archives, put the descriptor in a base package and list [platform packages](/reference/extension-api/libraries/#libraries) in `library.packages`.':
        'Inizia con `npm create crossbind@beta -- my-lib Library Prebuilt` per una libreria precompilata. Usa un solo pacchetto se i sorgenti e gli archivi delle architetture supportate ci stanno insieme. Per archivi grandi, metti il descrittore in un pacchetto base ed elenca i [pacchetti di piattaforma](/reference/extension-api/libraries/#libraries) in `library.packages`.',
    'Write the descriptor': 'Scrivere il descrittore',
    'Declare the packages the descriptor imports as dependencies. Set `type` to `module`, export `./index.js` and include the `crossbind-extension` keyword. Include the headers and archives in the published files. Install build tools as development dependencies.':
        'Dichiara come dipendenze i pacchetti che il descrittore importa. Imposta `type` su `module`, esporta `./index.js` e includi la parola chiave `crossbind-extension`. Includi i file di intestazione e gli archivi nei file pubblicati. Installa gli strumenti di build come dipendenze di sviluppo.',
    'Build and try it': 'Compilare e provare',
    'Use `npm pack` to make a tarball. In a clean consumer, run `crossbind add ./paper-1.0.0.tgz` and call one of its functions. Check every architecture you intend to publish.':
        'Usa `npm pack` per creare un tarball. In un progetto pulito che usa la libreria, esegui `crossbind add ./paper-1.0.0.tgz` e chiama una delle sue funzioni. Verifica ogni architettura che intendi pubblicare.',
    'Platform packages': 'Pacchetti di piattaforma',
    'The base package tells crossbind where each platform’s archives are available. Build each platform package before packing it. The iOS build links the archives for the requested SDK through the React Native module.':
        'Il pacchetto base indica a crossbind dove si trovano gli archivi di ogni piattaforma. Compila ogni pacchetto di piattaforma prima di impacchettarlo. La build iOS collega gli archivi dell’SDK richiesto tramite il modulo React Native.',
    'Building upstream sources': 'Compilare sorgenti upstream',
    'A [recipe](/reference/config/crossbind-build/) can download, verify and patch a source archive. Pin the upstream version with `nativeVersion` and the download with `sha256`.':
        'Una [ricetta](/reference/config/crossbind-build/) può scaricare, verificare e modificare con patch un archivio di sorgenti. Fissa la versione upstream con `nativeVersion` e il download con `sha256`.',
    'Native dependencies': 'Dipendenze native',
    'Declare the extension dependencies and their npm packages together. The resolved dependency graph determines build order and which archives a consumer links.':
        'Dichiara insieme le dipendenze delle estensioni e i loro pacchetti npm. Il grafo delle dipendenze risolto determina l’ordine di build e quali archivi collega un progetto che li usa.',
    Licenses: 'Licenze',
    'Ship the upstream license, identify the source revision and include notices for bundled code. [Check the licenses](/reference/cli/licenses/) in a consumer build before publishing.':
        'Distribuisci la licenza upstream, identifica la revisione dei sorgenti e includi gli avvisi per il codice incluso. [Controlla le licenze](/reference/cli/licenses/) nella build di un progetto che usa il pacchetto prima di pubblicare.',
    'Rust crates': 'Crate Rust',
    "A package that ships a Rust crate lists `rust({ crate: '.' })` in the descriptor. Include its sources and Cargo.toml so consumers can generate bindings.":
        "Un pacchetto che distribuisce un crate Rust elenca `rust({ crate: '.' })` nel descrittore. Includi i suoi sorgenti e il Cargo.toml, così i progetti che lo usano possono generare i binding.",
};
