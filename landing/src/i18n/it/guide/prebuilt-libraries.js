// The guide's "Prebuilt libraries" page (src/guide/pages/prebuilt-libraries.js) in Italian, keyed by its English.
export default {
    'Prebuilt libraries': 'Librerie precompilate',
    'Use a prebuilt C or C++ library from npm: add it, import its headers.':
        'Usa una libreria C o C++ precompilata da npm: aggiungila, importa i suoi file di intestazione.',
    "18 native libraries are published as prebuilt npm packages: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF and more. `crossbind add` installs one with its package for each platform you build and lists it in `crossbind.config.js`; then import the library's own headers.":
        '18 librerie native sono pubblicate come pacchetti npm precompilati: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF e altre. `crossbind add` ne installa una con il suo pacchetto per ogni piattaforma che compili e la elenca in `crossbind.config.js`; poi importa i file di intestazione propri della libreria.',
    'Add, import': 'Aggiungere, importare',
    '`crossbind add` installs the library with its packages for the platforms the project builds, the web, Android and iOS unless `-p` names others, and lists it in `extensions`. Your build compiles only the bindings for the headers you import, and links the prebuilt library.':
        '`crossbind add` installa la libreria con i suoi pacchetti per le piattaforme che il progetto compila, web, Android e iOS a meno che `-p` non ne nomini altre, e la elenca in `extensions`. La tua build compila solo i binding dei file di intestazione che importi e collega la libreria precompilata.',
    "The path after `@crossbind/extension-gdal/` is relative to the library's include folder: `@crossbind/extension-gdal/gdal.h` is GDAL's own `gdal.h`. Only what you import binds; see [what a library header binds](/guide/cpp/#imports).":
        'Il percorso dopo `@crossbind/extension-gdal/` è relativo alla cartella include della libreria: `@crossbind/extension-gdal/gdal.h` è il `gdal.h` di GDAL stesso. Viene esposto solo ciò che importi; vedi [cosa espone il file di intestazione di una libreria](/guide/cpp/#imports).',
    'Meta package and platform variants': 'Meta-pacchetto e varianti per piattaforma',
    'Each library is a family. The meta package, `@crossbind/extension-gdal`, holds the recipe and the license metadata, gives the name you import headers by and is what your config lists; every platform package depends on it. Each build links the platform package of its target: `-p` installs those of other platforms, and a build for a platform whose package is missing stops, naming it.':
        'Ogni libreria è una famiglia. Il metapacchetto, `@crossbind/extension-gdal`, contiene la ricetta e i metadati di licenza, fornisce il nome con cui importi i file di intestazione ed è ciò che la tua configurazione elenca; ogni pacchetto di piattaforma dipende da esso. Ogni build collega il pacchetto di piattaforma del suo target: `-p` installa quelli di altre piattaforme, e una build per una piattaforma il cui pacchetto manca si ferma, nominandolo.',
    'The recipe, the license metadata, the header name and what your config lists. Installed with every variant.':
        'La ricetta, i metadati di licenza, il nome dei file di intestazione e ciò che la tua configurazione elenca. Installato con ogni variante.',
    'wasm32 libraries, `st` and `mt`, for the browser, Node.js and edge.':
        'Librerie wasm32, `st` e `mt`, per il browser, Node.js e l’edge.',
    'arm64-v8a and x86_64 libraries, and armeabi-v7a ones for TVs, for [Apps](/guide/apps/) and [React Native](/guide/react-native/).':
        'Librerie arm64-v8a e x86_64, e armeabi-v7a per le TV, per [App](/guide/apps/) e [React Native](/guide/react-native/).',
    'Device and simulator libraries, for [Apps](/guide/apps/) and [React Native](/guide/react-native/).':
        'Librerie per dispositivo e simulatore, per [App](/guide/apps/) e [React Native](/guide/react-native/).',
    'arm64 and x64 libraries, for [Apps](/guide/apps/) (all but `-linuxmusl`), [Node.js addons](/guide/node/#addon), [Electron](/guide/electron/) and [native executables](/guide/executables/#native).':
        'Librerie arm64 e x64, per [App](/guide/apps/) (tranne `-linuxmusl`), [addon Node.js](/guide/node/#addon), [Electron](/guide/electron/) ed [eseguibili nativi](/guide/executables/#native).',
    '`wasm32-wasip3` libraries, for [WASI](/guide/executables/#wasi) commands and components.':
        'Librerie `wasm32-wasip3`, per comandi e componenti [WASI](/guide/executables/#wasi).',
    'Prebuilt Node-API addons: Node.js with nothing to build.':
        'Addon Node-API precompilati: Node.js senza nulla da compilare.',
    'The upstream command-line tools, as npm commands that run on wasmtime.':
        'Gli strumenti da riga di comando upstream, come comandi npm che girano su wasmtime.',
    Licenses: 'Licenze',
    "A library's npm `license` field is its upstream license, and each platform package ships its license text as `LICENSE` (GDAL's also those of the libraries it compiles in, in `dist/licenses/`). Packages carry no notices file or SBOM: write them for what your build links with `crossbind licenses --notices --sbom`, which also flags copyleft licenses such as the LGPL of GEOS and libiconv ([CLI](/reference/cli/licenses/)).":
        'Il campo npm `license` di una libreria è la sua licenza upstream, e ogni pacchetto di piattaforma include il testo della licenza come `LICENSE` (quello di GDAL anche i testi delle librerie che incorpora, in `dist/licenses/`). I pacchetti non contengono un file di avvisi né un SBOM: generali per ciò che la tua build collega con `crossbind licenses --notices --sbom`, che segnala anche le licenze copyleft come la LGPL di GEOS e libiconv ([CLI](/reference/cli/licenses/)).',
    'Your own library can ship the same way: see [Publishing packages](/guide/publishing-a-library/).':
        'Anche una tua libreria può essere distribuita allo stesso modo: vedi [Pubblicazione dei pacchetti](/guide/publishing-a-library/).',
    'The catalog': 'Il catalogo',
    "[The catalog](/extensions/#libraries) lists every library with its upstream version and license. Each library's page has the install commands for every platform and, where it has them, live apps that run in the browser, worked examples and command-line tools.":
        '[Il catalogo](/extensions/#libraries) elenca ogni libreria con la sua versione upstream e la licenza. La pagina di ogni libreria riporta i comandi di installazione per ogni piattaforma e, dove ci sono, app dal vivo che girano nel browser, esempi completi e strumenti da riga di comando.',
    'Nothing to build': 'Niente da compilare',
    'Two kinds of package need no crossbind build. Every library but Apache Arrow has a `-standalone-napi` package for Node.js: npm installs the prebuilt addon for your machine, and the package exports every function, class and constant of the public headers ([Node.js](/guide/node/#addon)). For {count} libraries, a `-standalone-wasi` package publishes the upstream command-line tools as npm commands (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) that run on wasmtime ([Executables](/guide/executables/#tools)). Both ship an SBOM and a `license` field covering everything linked in.':
        'Due tipi di pacchetto non richiedono alcuna build di crossbind. Ogni libreria tranne Apache Arrow ha un pacchetto `-standalone-napi` per Node.js: npm installa l’addon precompilato per la tua macchina e il pacchetto esporta ogni funzione, classe e costante dei file di intestazione pubblici ([Node.js](/guide/node/#addon)). Per {count} librerie, un pacchetto `-standalone-wasi` pubblica gli strumenti da riga di comando upstream come comandi npm (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) che girano su wasmtime ([Eseguibili](/guide/executables/#tools)). Entrambi includono un SBOM e un campo `license` che copre tutto ciò che viene collegato.',
    'Rebuilding from source': 'Ricompilare dai sorgenti',
    "A library's features turn on what its prebuilt leaves out, or off what it has: `gdal({ features: { jpeg2000: true, curl: false } })`. A library asked for features other than its prebuilt's, or named in `overrides` to change its version, a flag or a patch, is rebuilt from source into `.crossbind/deps/` for each platform you build, and linked instead.":
        'Le feature di una libreria attivano ciò che il suo precompilato esclude, o disattivano ciò che ha: `gdal({ features: { jpeg2000: true, curl: false } })`. Una libreria a cui si chiedono feature diverse da quelle del suo precompilato, o nominata in `overrides` per cambiarne la versione, un flag o una patch, viene ricompilata dai sorgenti in `.crossbind/deps/` per ogni piattaforma che compili, e collegata al suo posto.',
    "A feature can bring a library of its own, whose platform packages your project installs: GDAL's `parquet` takes `@crossbind/extension-arrow-wasm` on the web. A build that misses one stops and names it.":
        'Una feature può portare con sé una libreria, di cui il tuo progetto installa i pacchetti di piattaforma: `parquet` di GDAL richiede `@crossbind/extension-arrow-wasm` sul web. Una build a cui ne manca uno si ferma e lo nomina.',
    '`without` leaves a library out wherever the graph links it. `overrides` and `without` are read in the project being built alone, and stop the publish of a library that has them. `crossbind build --rebuild-deps <names>` rebuilds once without an override. iOS picks overrides up at `pod install`, so run it again after you change them.':
        '`without` esclude una libreria ovunque il grafo la colleghi. `overrides` e `without` vengono letti solo nel progetto in build, e fermano la pubblicazione di una libreria che li contiene. `crossbind build --rebuild-deps <names>` ricompila una volta senza override. iOS recepisce gli override al `pod install`, quindi eseguilo di nuovo dopo averli cambiati.',
};
