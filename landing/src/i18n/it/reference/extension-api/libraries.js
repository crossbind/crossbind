// The reference's "Libraries and package sources" page (src/reference/pages/extension-api/libraries.js) in Italian, keyed by its English.
export default {
    'Libraries and package sources': 'Librerie e sorgenti di pacchetti',
    'A library extension describes the native archive, the files consumed with it and how to build it.':
        'Un’estensione di libreria descrive l’archivio nativo, i file usati con esso e come compilarlo.',
    'A library extension describes the native archive, the files consumed with it and how to build it. A project lists the library once in `extensions`.':
        'Un’estensione di libreria descrive l’archivio nativo, i file usati con esso e come compilarlo. Un progetto elenca la libreria una sola volta in `extensions`.',
    'Map platform names to the packages that supply their archives. A single package can serve all of its own platforms.':
        'Associa i nomi delle piattaforme ai pacchetti che forniscono i loro archivi. Un solo pacchetto può servire tutte le proprie piattaforme.',
    'Use `false` to compile from source in the consuming project.':
        'Usa `false` per compilare dai sorgenti nel progetto che la usa.',
    'A source directory or list of directories. Mutually exclusive with `recipe`.':
        'Una directory di sorgenti o un elenco di directory. Esclude `recipe`.',
    '[Prepare and build a source tree](/reference/config/crossbind-build/).':
        '[Preparare e compilare un albero di sorgenti](/reference/config/crossbind-build/).',
    'The library’s output folder, relative to its package.':
        'La cartella di output della libreria, relativa al suo pacchetto.',
    'Library name or names in link order. A function can choose them per target.':
        'Nome o nomi della libreria nell’ordine di linking. Una funzione può sceglierli per target.',
    'Choose `static` or `shared` where supported.': 'Scegli `static` o `shared` dove supportato.',
    'Require a threading mode, for example `mt`.': 'Richiede una modalità di threading, per esempio `mt`.',
    'Compiler arguments required by consumers.': 'Argomenti del compilatore richiesti dai progetti che la usano.',
    'Linker arguments required by consumers.': 'Argomenti del linker richiesti dai progetti che la usano.',
    'Default environment for consumers.': 'Ambiente predefinito per i progetti che la usano.',
    'Data files from the library’s built files.': 'File di dati presi dai file compilati della libreria.',
    'The library’s own environment names or prefixes. A library cannot request every variable with `*`.':
        'I nomi o i prefissi di ambiente propri della libreria. Una libreria non può richiedere ogni variabile con `*`.',
    'Commands the recipe can build from the library’s source.':
        'Comandi che la ricetta può compilare dai sorgenti della libreria.',
    'License information for code bundled with the library.':
        'Informazioni di licenza per il codice incluso nella libreria.',
    'Dependency graph': 'Grafo delle dipendenze',
    'List other libraries in `extensions` and declare their packages in package.json. Use `features` for optional components. The recipe’s `deps` includes the dependencies it uses. A project can [override fields](/reference/config/overrides/) without editing an installed library.':
        'Elenca le altre librerie in `extensions` e dichiara i loro pacchetti in package.json. Usa `features` per i componenti facoltativi. Il `deps` della ricetta include le dipendenze che usa. Un progetto può [sostituire i campi](/reference/config/overrides/) senza modificare una libreria installata.',
    "A Rust library declares `rust({ crate: '.' })` in its descriptor’s `extensions`. A consumer then sees the crate’s bindings while retaining its own language and build options.":
        "Una libreria Rust dichiara `rust({ crate: '.' })` nelle `extensions` del suo descrittore. Un progetto che la usa vede quindi i binding del crate e mantiene il proprio linguaggio e le proprie opzioni di build.",
    'Package sources': 'Sorgenti di pacchetti',
    'Choose one source for each library in a link. The rule includes indirect dependencies. For example, `gdal()` brings the expat port. Conan’s `libkml` also brings expat, even when you omit `expat` from `conan({ … })`. zlib is the exception: Conan’s packages [use the port](/reference/extension-options/conan/#options).':
        'Scegli un’unica sorgente per ogni libreria di un linking. La regola include le dipendenze indirette. Per esempio, `gdal()` porta il port di expat. Anche il `libkml` di Conan porta expat, pur se ometti `expat` da `conan({ … })`. zlib è l’eccezione: i pacchetti di Conan [usano il port](/reference/extension-options/conan/#options).',
    'Crossbind checks declared names first. After resolving packages, it checks the package and library names for each target before compiling your code. For example, `tiff()` and Conan’s `libtiff` both provide `tiff`. The error names both sources. Keep the port or get the libraries that need to share a dependency from the same package manager. Changing their order cannot select a version.':
        'crossbind controlla prima i nomi dichiarati. Dopo aver risolto i pacchetti, controlla i nomi dei pacchetti e delle librerie di ogni target prima di compilare il tuo codice. Per esempio, `tiff()` e il `libtiff` di Conan forniscono entrambi `tiff`. L’errore indica entrambe le sorgenti. Mantieni il port o prendi dallo stesso gestore di pacchetti le librerie che devono condividere una dipendenza. Cambiare il loro ordine non permette di selezionare una versione.',
    'A package source resolves named packages from another package manager. For example, [Conan](/reference/extension-options/conan/) supplies C and C++ libraries. List the source in `extensions` where it is needed. Its package names also appear in the recipe’s `deps`.':
        'Una sorgente di pacchetti risolve pacchetti con nome da un altro gestore di pacchetti. Per esempio, [Conan](/reference/extension-options/conan/) fornisce librerie C e C++. Elenca la sorgente in `extensions` dove serve. I suoi nomi di pacchetto compaiono anche nel `deps` della ricetta.',
};
