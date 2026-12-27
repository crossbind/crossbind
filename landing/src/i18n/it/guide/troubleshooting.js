// The guide's "Troubleshooting" page (src/guide/pages/troubleshooting.js) in Italian, keyed by its English.
export default {
    Troubleshooting: 'Risoluzione dei problemi',
    'The errors people actually hit, and the standard fix for each.':
        'Gli errori che si incontrano davvero e la soluzione standard per ciascuno.',
    'Most failures have a standard fix that does not touch generated files. Read the error, find its layer (build, link, binding, runtime or hosting) and apply the smallest fix that layer offers.':
        'La maggior parte dei fallimenti ha una soluzione standard che non tocca i file generati. Leggi l’errore, trova il suo livello (build, linking, binding, runtime o hosting) e applica la soluzione più piccola che quel livello offre.',
    'Build errors': 'Errori di build',
    'ENOENT: no such file or directory … /dist/…': 'ENOENT: no such file or directory … /dist/…',
    'A dependency is not built yet. Build the whole graph (`npm install && npm run build`), or that dependency first: a filtered build of one package skips its dependencies.':
        'Una dipendenza non è ancora stata compilata. Compila l’intero grafo (`npm install && npm run build`), o prima quella dipendenza: una build filtrata di un solo pacchetto salta le sue dipendenze.',
    'undefined symbol: <name>': 'undefined symbol: <name>',
    '**A missing library.** No library in `extensions` provides the symbol, or its package for this platform is not installed: `crossbind add` it, with `-p` for a platform the project does not build by default.':
        '**Una libreria mancante.** Nessuna libreria in `extensions` fornisce il simbolo, oppure il suo pacchetto per questa piattaforma non è installato: aggiungila con `crossbind add`, con `-p` per una piattaforma che il progetto non compila di default.',
    '**A symbol clash.** When two libraries export the same name, use an `edits` entry in the recipe to rename one set, or change the libraries selected for that platform.':
        '**Un conflitto di simboli.** Quando due librerie esportano lo stesso nome, usa una voce `edits` nella ricetta per rinominare i simboli di una delle due, oppure cambia le librerie selezionate per quella piattaforma.',
    'cannot find -l<libname>': 'cannot find -l<libname>',
    'The dependency built, but produced a different `.a` name than expected. Check `export.libName` in that package and confirm the file exists under its `dist/.../lib/`.':
        'La dipendenza è stata compilata, ma ha prodotto un nome `.a` diverso da quello previsto. Controlla `export.libName` in quel pacchetto e verifica che il file esista nella sua cartella `dist/.../lib/`.',
    'CPU intrinsics that will not compile': 'Funzioni intrinseche della CPU che non si compilano',
    'Upstream code using `__asm__`, `CPL_CPUID` or `<immintrin.h>` has no wasm equivalent. Gate it behind `#ifdef __wasm__` through a `edits` entry:':
        'Il codice upstream che usa `__asm__`, `CPL_CPUID` o `<immintrin.h>` non ha un equivalente wasm. Escludilo con `#ifdef __wasm__` tramite una voce `edits`:',
    'shared-memory is disallowed … not compiled with atomics':
        'shared-memory is disallowed … not compiled with atomics',
    "A multithreaded link pulled in a Rust archive built without atomics, almost always an old prebuilt of a Rust package. Rebuild that package's wasm output (after `rustup toolchain install nightly --component rust-src`), or update to a version whose `mt` prebuilt has them.":
        'Un linking multithread ha incluso un archivio Rust compilato senza il supporto alle operazioni atomiche, quasi sempre una vecchia versione precompilata di un pacchetto Rust. Ricompila l’output wasm di quel pacchetto (dopo `rustup toolchain install nightly --component rust-src`), oppure aggiorna a una versione la cui build `mt` precompilata lo include.',
    'RuntimeError: index out of bounds during the build': 'RuntimeError: index out of bounds durante la build',
    "Emscripten itself ran out of memory while linking. Raise it with `linkFlags: ['-sINITIAL_MEMORY=512MB']`.":
        "Emscripten stesso ha esaurito la memoria durante il linking. Aumentala con `linkFlags: ['-sINITIAL_MEMORY=512MB']`.",
    'configure: error: cannot find … (an autotools library)':
        'configure: error: cannot find … (una libreria autotools)',
    "A `configure` build of a package cannot find a dependency's header or library. List the dependency, and pass its folders from `getBuildParams`, as `--with-x=${depPaths.x.header}`. Check that the key is the dependency's short name: with a wrong one CMake and configure fall back to the system's headers without a word.":
        'Una build `configure` di un pacchetto non trova il file di intestazione o la libreria di una dipendenza. Elenca la dipendenza e passa le sue cartelle da `getBuildParams`, come `--with-x=${depPaths.x.header}`. Verifica che la chiave sia il nome breve della dipendenza: con una sbagliata CMake e configure ripiegano sui file di intestazione del sistema senza dire nulla.',
    'Code signing fails on a build utility (iOS)': 'La firma del codice non riesce su un’utilità di build (iOS)',
    "An upstream project builds and signs a tool of its own, and there is no developer certificate. For iOS targets, return `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO` and `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO` from the recipe's `getBuildParams`, as libjpeg-turbo's does for its SIMD coverage tool.":
        'Un progetto upstream compila e firma un proprio strumento, e non c’è alcun certificato da sviluppatore. Per i target iOS, restituisci `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO` e `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO` da `getBuildParams` della ricetta, come fa quella di libjpeg-turbo per il suo strumento di copertura SIMD.',
    'Binding errors': 'Errori di binding',
    'Cannot call … due to unbound types': 'Cannot call … due to unbound types',
    'The function binds, but its signature names a type the bridge does not know, so the call throws. The [binding rules](/guide/cpp/#rules) have the details:':
        'La funzione viene esposta, ma la sua firma nomina un tipo che il bridge non conosce, quindi la chiamata lancia un errore. Le [regole dei binding](/guide/cpp/#rules) riportano i dettagli:',
    'A template instantiation such as `Buffer<int>`: put a plain class over it.':
        'Un’istanziazione di template come `Buffer<int>`: mettici sopra una semplice classe.',
    '`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map` or `std::variant`: return a struct, or one of the [vectors and maps](/guide/cpp/#containers) that bind.':
        '`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map` o `std::variant`: restituisci una struct, o uno dei [vettori e mappe](/guide/cpp/#containers) che vengono esposti.',
    'A vector of a class by value: return `std::vector<std::shared_ptr<MyClass>>`.':
        'Un vettore di una classe per valore: restituisci `std::vector<std::shared_ptr<MyClass>>`.',
    '… is not a function': '… is not a function',
    'The name is missing from the object or from the module:': 'Il nome manca dall’oggetto o dal modulo:',
    'A method of a second base class: a class binds with its first base only.':
        'Un metodo di una seconda classe base: una classe viene esposta solo con la sua prima classe base.',
    'A template, or a method inherited from one.': 'Un template, o un metodo ereditato da un template.',
    'A private member or an operator.': 'Un membro privato o un operatore.',
    'A function or class declared only in the `.cpp` or in an anonymous namespace: the public surface has to be in the header.':
        'Una funzione o una classe dichiarata solo nel `.cpp` o in uno spazio dei nomi anonimo: l’interfaccia pubblica deve stare nel file di intestazione (header).',
    'A function of a library header that the app does not import by name: see [what a library header binds](/guide/cpp/#imports).':
        'Una funzione del file di intestazione di una libreria che l’app non importa per nome: vedi [cosa espone il file di intestazione di una libreria](/guide/cpp/#imports).',
    'An overload answers with an argument error': 'Un overload risponde con un errore sugli argomenti',
    'Overloads are told apart by their number of arguments, so of two with the same number only the first one declared binds, and a call meant for the other throws a `TypeError` such as `int takes a number, got "…"`. The build names each overload it left out: give it another name.':
        'Gli overload si distinguono per numero di argomenti, quindi di due con lo stesso numero viene esposto solo il primo dichiarato, e una chiamata destinata all’altro lancia un `TypeError` come `int takes a number, got "…"`. La build nomina ogni overload che ha escluso: dagli un altro nome.',
    "BindingError: Cannot register public name '<Name>' twice":
        "BindingError: Cannot register public name '<Name>' twice",
    'Two registrations share one name in JavaScript. Every language registers into one namespace, so a C++ `class Counter` in one header and a Rust `pub struct Counter` in a `.rs` import collide, and the page stops as it starts. Rename one side. The other registration is often not where you expect: search every imported header, `.rs` file and `cargo:` crate for the name in the message.':
        'Due registrazioni condividono un nome in JavaScript. Ogni linguaggio registra in un unico spazio dei nomi, quindi una `class Counter` C++ in un file di intestazione e una `pub struct Counter` Rust in un import `.rs` entrano in conflitto, e la pagina si ferma all’avvio. Rinomina uno dei due lati. L’altra registrazione spesso non è dove te l’aspetti: cerca il nome del messaggio in ogni file di intestazione importato, file `.rs` e crate `cargo:`.',
    'SWIG fails to generate a binding': 'SWIG non riesce a generare un binding',
    'A `%feature` error or `Unable to find …` means the generated interface does not fit the header: write the `.i` file yourself, as [Custom bindings](/guide/custom-bindings/) shows.':
        'Un errore `%feature` o `Unable to find …` significa che l’interfaccia generata non si adatta al file di intestazione: scrivi tu il file `.i`, come mostra [Binding personalizzati](/guide/custom-bindings/).',
    'Runtime errors': 'Errori di runtime',
    'A multithreaded build on a host that does not send the isolation headers. Add COOP/COEP; see [Threads and workers](/guide/threads/#coop-coep).':
        'Una build multithread su un server che non invia le intestazioni di isolamento. Aggiungi COOP/COEP; vedi [Thread e worker](/guide/threads/#coop-coep).',
    'Mounting `/opfs/...` on the page thread. Use `initNative({ useWorker: true })`.':
        'Montare `/opfs/...` sul thread della pagina. Usa `initNative({ useWorker: true })`.',
    'OPFS is off: the default in `st` builds, or `fs: { opfs: false }`. Turn it on with `fs: { opfs: true }`, or write under `/memfs/...`.':
        'OPFS è disattivato: il valore predefinito nelle build `st`, o `fs: { opfs: false }`. Attivalo con `fs: { opfs: true }`, o scrivi in `/memfs/...`.',
    'The C++ needed the network, a file under `/opfs`, a timer or a promise where it cannot wait: in a property, in `m.FS`, or in C++ that other C++ calls through JavaScript. Move that work into a function or a method that you `await`; see [C++ that waits](/reference/bindings/cpp/#jspi).':
        'Il C++ aveva bisogno della rete, di un file in `/opfs`, di un timer o di una Promise dove non può attendere: in una proprietà, in `m.FS` o in C++ che altro C++ chiama tramite JavaScript. Sposta quel lavoro in una funzione o in un metodo che chiami con `await`; vedi [C++ che attende](/reference/bindings/cpp/#jspi).',
    'They were written under `/memfs/`, which lasts for the session. Write them under `/opfs/<app>/` to keep them, in a worker with OPFS on; see [Files](/guide/files/).':
        'Sono stati scritti sotto `/memfs/`, che dura per la sessione. Scrivili sotto `/opfs/<app>/` per conservarli, in un worker con OPFS attivo; vedi [File](/guide/files/).',
    'The wasm heap hit its ceiling. Raise `-sINITIAL_MEMORY` or `-sMAXIMUM_MEMORY`, or stream the input instead of holding it all. Memory grows by default, so this usually means the design holds too much at once.':
        'L’heap wasm ha raggiunto il suo limite. Aumenta `-sINITIAL_MEMORY` o `-sMAXIMUM_MEMORY`, oppure elabora l’input in streaming invece di tenerlo tutto in memoria. La memoria cresce per impostazione predefinita, quindi di solito significa che il codice tiene troppi dati in memoria contemporaneamente.',
    'A [binding rule](/guide/cpp/#rules) is broken, or the call came before `initNative()` resolved. Check the rules first, then the order.':
        'Una [regola dei binding](/guide/cpp/#rules) non è rispettata, o la chiamata è arrivata prima che `initNative()` si risolvesse. Controlla prima le regole, poi l’ordine.',
    "In worker mode, construction returned a promise. Write `const c = await new X(...)`, and set `dts: 'promise'`. A module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) needs the `await` everywhere.":
        "In modalità worker, la costruzione ha restituito una Promise. Scrivi `const c = await new X(...)` e imposta `dts: 'promise'`. Un modulo collegato con [`-sJSPI`](/reference/bindings/cpp/#jspi) ha bisogno di `await` ovunque.",
    'Calls hang forever with useWorker: true': 'Le chiamate restano in attesa per sempre con useWorker: true',
    'Either the worker never started (check the Network tab for the worker script), or the C++ in it is stuck in a loop (the Sources tab shows the worker).':
        'O il worker non è mai partito (controlla nella scheda «Network» lo script del worker), o il C++ al suo interno è bloccato in un ciclo (la scheda «Sources» mostra il worker).',
    'Cross-cutting symptoms': 'Sintomi trasversali',
    '**The streaming compile fails.** `wasm streaming compile failed` means either the host serves `.wasm` as `application/octet-stream` instead of `application/wasm`, or `mt` and `st` builds got mixed: clean and rebuild after switching.':
        '**La compilazione in streaming fallisce.** `wasm streaming compile failed` significa che il server serve `.wasm` come `application/octet-stream` invece di `application/wasm`, oppure che sono state mescolate build `mt` e `st`: dopo il cambio, pulisci e ricompila.',
    '**The build succeeds but produces nothing.** Check that `platforms` and `output` select a compatible target and that the command line selects it too.':
        '**La build riesce ma non produce nulla.** Controlla che `platforms` e `output` selezionino un target compatibile e che anche la riga di comando lo selezioni.',
    '**Hot reload ignores a C++ change.** Restart the dev server, then check where `nativeDir` points: the plugins watch exactly those files.':
        '**Il ricaricamento rapido (hot reload) ignora una modifica al C++.** Riavvia il server di sviluppo, poi controlla dove punta `nativeDir`: i plugin osservano esattamente quei file.',
    'When nothing above matches': 'Quando nulla di quanto sopra corrisponde',
    'Check the [prerequisites](/guide/quick-start/#prerequisites): most odd build failures are a missing tool.':
        'Controlla i [prerequisiti](/guide/quick-start/#prerequisites): la maggior parte dei fallimenti strani della build è dovuta a uno strumento mancante.',
    'Rerun the `crossbind` command with `DEBUG=1`: a failure prints its full error, stack and cause chain, which usually names the failing step.':
        'Riesegui il comando `crossbind` con `DEBUG=1`: un fallimento stampa l’errore completo, lo stack e la catena delle cause, che di solito nomina il passaggio che fallisce.',
    'Reduce to the smallest reproducer: a fresh project with only the failing dependency.':
        'Riduci il problema al caso minimo riproducibile: un progetto nuovo con solo la dipendenza che fallisce.',
    'Search the error text in the source - error messages are unique enough to find where they are thrown.':
        'Cerca il testo dell’errore nel sorgente: i messaggi di errore sono abbastanza unici da trovare dove vengono lanciati.',
    'File an issue when the error comes from the toolchain itself rather than from your configuration or the upstream library.':
        'Apri una issue quando l’errore viene dalla toolchain stessa e non dalla tua configurazione o dalla libreria upstream.',
};
