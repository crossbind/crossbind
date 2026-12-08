// The guide's "Edge" page (src/guide/pages/edge.js) in Italian, keyed by its English.
export default {
    Edge: 'Edge',
    'Run C++ in Cloudflare Workers, or as a WASI HTTP component under wasmtime serve, Spin or wasmCloud.':
        'Esegui C++ in Cloudflare Workers, o come componente HTTP WASI con wasmtime serve, Spin o wasmCloud.',
    'Two builds reach the edge. `-e edge` makes a single-threaded WebAssembly module and loader for a Cloudflare Worker. `-e http` makes a WASI HTTP component, a C++ request handler with no JavaScript, for `wasmtime serve`, Spin and wasmCloud.':
        'Due build raggiungono l’edge. `-e edge` crea un modulo WebAssembly single-thread e un loader per un Cloudflare Worker. `-e http` crea un componente HTTP WASI, un gestore di richieste C++ senza JavaScript, per `wasmtime serve`, Spin e wasmCloud.',
    'Cloudflare Workers': 'Cloudflare Workers',
    'Workers run JavaScript in V8 isolates, with no Web Workers and no `SharedArrayBuffer`, and there is no bundler plugin: the Worker imports the build output itself. Install the CLI and name the project, which names the output files:':
        'I Worker eseguono JavaScript in isolate V8, senza Web Worker e senza `SharedArrayBuffer`, e non c’è un plugin per bundler: è il Worker stesso a importare l’output della build. Installa la CLI e dai un nome al progetto, da cui prendono il nome i file di output:',
    'Without a bundler, the build binds every `.h` file in `src/native`, so a library is reached through a header of your own. Build; the loader and its wasm land in `dist`:':
        'Senza un bundler, la build espone ogni file `.h` in `src/native`, quindi una libreria si raggiunge tramite un tuo file di intestazione (header). Compila; il loader e il suo wasm finiscono in `dist`:',
    '`Native` is a class in `src/native/native.h`. Workers cannot compile WebAssembly from bytes, so the Worker imports the `.wasm` as a module and `getWasmFunction` ([Runtime API](/guide/runtime-api/#options)) hands it to the loader. `initNative()` starts once per isolate.':
        '`Native` è una classe in `src/native/native.h`. I Worker non possono compilare WebAssembly da byte, quindi il Worker importa il `.wasm` come modulo e `getWasmFunction` ([API runtime](/guide/runtime-api/#options)) lo passa al loader. `initNative()` si avvia una volta per isolate.',
    "Start it in the handler, not with a top-level `await`: Workers forbid random numbers in global scope, and Rust's standard library asks for some as the module starts. The build also writes `dist/edge/wasm.mjs`, which does both imports and exports `initNative` and every bound name; a package publishes it as its edge entry ([Publishing packages](/guide/publishing/#package-types)).":
        'Avvia il modulo nel gestore, non con un `await` di primo livello: i Worker vietano i numeri casuali nell’ambito globale, e la libreria standard di Rust ne chiede alcuni all’avvio del modulo. La build scrive anche `dist/edge/wasm.mjs`, che esegue entrambi gli import ed esporta `initNative` e ogni nome esposto; un pacchetto lo pubblica come suo punto di ingresso per l’edge ([Pubblicazione dei pacchetti](/guide/publishing/#package-types)).',
    'Wrangler bundles the `.wasm` import with no extra rules:':
        'Wrangler include nel bundle l’import del `.wasm` senza regole aggiuntive:',
    'To start from a working Worker instead, `{create} -- {worker} Cloud "Cloudflare Worker"` scaffolds one.':
        'Per partire invece da un Worker funzionante, `{create} -- {worker} Cloud "Cloudflare Worker"` ne crea uno da zero.',
    Limits: 'Limiti',
    '**Single-threaded only.** `-r mt` and `useWorker` need Web Workers, which an isolate does not have.':
        '**Solo single-thread.** `-r mt` e `useWorker` richiedono i Web Worker, che un isolate non ha.',
    '**Files live in memory.** `m.FS` keeps them only as long as the isolate, and there is no OPFS. Keep durable data in a store such as R2 or KV and pass it in from JavaScript.':
        '**I file stanno in memoria.** `m.FS` li conserva solo per la durata dell’isolate, e non c’è OPFS. Tieni i dati persistenti in un archivio come R2 o KV e passali da JavaScript.',
    '**No header constants.** `#define` and `const` values bind only for names an app imports, and a Worker imports no header.':
        '**Nessuna costante dai file di intestazione.** I valori `#define` e `const` vengono esposti solo per i nomi che un’app importa, e un Worker non importa alcun file di intestazione.',
    "**Platform caps.** A free Worker gets 10 ms of CPU per request, and every plan caps a Worker's size; check your `.wasm` against yours.":
        '**Limiti della piattaforma.** Un Worker gratuito ha 10 ms di CPU per richiesta, e ogni piano limita la dimensione di un Worker; confronta il tuo `.wasm` con il limite del tuo piano.',
    'WASI HTTP components': 'Componenti HTTP WASI',
    '`-e http` links your C++ into a component that exports `wasi:http/handler@0.3.0` (the `wasi:http/service` world). There is no `main()` and no JavaScript: `src/native` defines the one function `<crossbind/http.h>` declares, and the host calls it for each request.':
        '`-e http` collega il tuo C++ in un componente che esporta `wasi:http/handler@0.3.0` (il world `wasi:http/service`). Non c’è `main()` né JavaScript: `src/native` definisce l’unica funzione che `<crossbind/http.h>` dichiara, e l’host la chiama per ogni richiesta.',
    'Spin 4 serves the same file from a manifest, with `spin up`:':
        'Spin 4 serve lo stesso file da un manifest, con `spin up`:',
    "wasmCloud's `wash dev` takes it as `build.component_path` in `.wash/config.yaml`. The build compiles like a [WASI command](/guide/executables/#wasi), and libraries link from their `-wasi` packages.":
        '`wash dev` di wasmCloud lo accetta come `build.component_path` in `.wash/config.yaml`. La build compila come un [comando WASI](/guide/executables/#wasi), e le librerie vengono collegate dai loro pacchetti `-wasi`.',
    '`Request` carries `method`, `authority`, `path` and `query` as the client sent them, `headers` with lowercase names, and `body`, read whole before `handle` runs. `Response` is `status` (200 unless set), `headers` and `body`.':
        '`Request` contiene `method`, `authority`, `path` e `query` come li ha inviati il client, `headers` con i nomi in minuscolo, e `body`, letto per intero prima che `handle` venga eseguito. `Response` è composto da `status` (200 se non impostato), `headers` e `body`.',
    'An exception out of `handle` answers 500 and logs `crossbind: <method> <path> threw: <what>` to stderr.':
        'Un’eccezione che esce da `handle` risponde 500 e scrive `crossbind: <method> <path> threw: <what>` su stderr.',
    'A host can reuse one instance for many requests, so static state outlives a request. Calls of `handle` never overlap, but one can run while an earlier response body is still being written.':
        'Un host può riusare un’istanza per molte richieste, quindi lo stato statico sopravvive a una richiesta. Le chiamate di `handle` non si sovrappongono mai, ma una può essere eseguita mentre il corpo di una risposta precedente è ancora in scrittura.',
    'Each request runs on a 1 MiB stack of its own; `-Wl,-z,stack-size=<bytes>` in `binary.wasiFlags` changes it.':
        'Ogni richiesta gira su un proprio stack di 1 MiB; `-Wl,-z,stack-size=<bytes>` in `binary.wasiFlags` lo cambia.',
    'Not there yet: outgoing requests (`wasi:http/client`), streamed request and response bodies, trailers, threads, Rust, and the data files and environment of dependencies such as PROJ, GDAL and OpenSSL, which no host passes to a component. The component also imports the `wasi:cli` environment, exit and terminal interfaces, so a host that offers only the `wasi:http/service` imports rejects it.':
        'Non ancora disponibili: richieste in uscita (`wasi:http/client`), corpi di richieste e risposte in streaming, trailer, thread, Rust, e i file di dati e l’ambiente di dipendenze come PROJ, GDAL e OpenSSL, che nessun host passa a un componente. Il componente importa anche le interfacce environment, exit e terminal di `wasi:cli`, quindi un host che offre solo gli import di `wasi:http/service` lo rifiuta.',
    '[examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker) is a complete Worker; [e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http) builds a component and tests it under `wasmtime serve` and Spin.':
        '[examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker) è un Worker completo; [e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http) compila un componente e lo testa con `wasmtime serve` e Spin.',
};
