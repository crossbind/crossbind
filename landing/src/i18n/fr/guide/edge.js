// The guide's "Edge" page (src/guide/pages/edge.js) in French, keyed by its English.
export default {
    Edge: 'Edge',
    'Run C++ in Cloudflare Workers, or as a WASI HTTP component under wasmtime serve, Spin or wasmCloud.':
        'Exécutez du C++ dans Cloudflare Workers, ou en tant que composant WASI HTTP sous wasmtime serve, Spin ou wasmCloud.',
    'Two builds reach the edge. `-e edge` makes a single-threaded WebAssembly module and loader for a Cloudflare Worker. `-e http` makes a WASI HTTP component, a C++ request handler with no JavaScript, for `wasmtime serve`, Spin and wasmCloud.':
        'Deux builds ciblent les environnements edge. `-e edge` produit un module WebAssembly monothread et son loader pour un Cloudflare Worker. `-e http` produit un composant WASI HTTP, un gestionnaire de requêtes en C++ sans JavaScript, pour `wasmtime serve`, Spin et wasmCloud.',
    'Cloudflare Workers': 'Cloudflare Workers',
    'Workers run JavaScript in V8 isolates, with no Web Workers and no `SharedArrayBuffer`, and there is no bundler plugin: the Worker imports the build output itself. Install the CLI and name the project, which names the output files:':
        'Les Workers exécutent JavaScript dans des isolates V8, sans Web Workers ni `SharedArrayBuffer`, et il n’y a pas de plugin de bundler\u00a0: le Worker importe lui-même la sortie du build. Installez la CLI et donnez un nom au projet, qui sera aussi celui des fichiers de sortie\u00a0:',
    'Without a bundler, the build binds every `.h` file in `src/native`, so a library is reached through a header of your own. Build; the loader and its wasm land in `dist`:':
        'Sans bundler, le build expose à JavaScript chaque fichier `.h` de `src/native`\u00a0: vous accédez donc à une bibliothèque par votre propre fichier d’en-tête. Lancez le build\u202f; le loader et son wasm arrivent dans `dist`\u00a0:',
    '`Native` is a class in `src/native/native.h`. Workers cannot compile WebAssembly from bytes, so the Worker imports the `.wasm` as a module and `getWasmFunction` ([Runtime API](/guide/runtime-api/#options)) hands it to the loader. `initNative()` starts once per isolate.':
        '`Native` est une classe de `src/native/native.h`. Les Workers ne peuvent pas compiler du WebAssembly à partir d’octets\u00a0: le Worker importe donc le fichier `.wasm` comme module, et `getWasmFunction` ([API d’exécution](/guide/runtime-api/#options)) le transmet au loader. `initNative()` démarre une fois par isolate.',
    "Start it in the handler, not with a top-level `await`: Workers forbid random numbers in global scope, and Rust's standard library asks for some as the module starts. The build also writes `dist/edge/wasm.mjs`, which does both imports and exports `initNative` and every bound name; a package publishes it as its edge entry ([Publishing packages](/guide/publishing/#package-types)).":
        'Faites ce démarrage dans le gestionnaire de requêtes, pas avec un `await` au niveau supérieur du module\u00a0: les Workers interdisent les nombres aléatoires dans la portée globale, et la bibliothèque standard de Rust en demande au démarrage du module. Le build écrit aussi `dist/edge/wasm.mjs`, qui fait les deux imports et exporte `initNative` et chaque nom exposé\u202f; un paquet le publie comme point d’entrée edge ([Publication de paquets](/guide/publishing/#package-types)).',
    'Wrangler bundles the `.wasm` import with no extra rules:':
        'Wrangler intègre l’import du fichier `.wasm` à son bundle sans règle supplémentaire\u00a0:',
    'To start from a working Worker instead, `{create} -- {worker} Cloud "Cloudflare Worker"` scaffolds one.':
        'Pour partir plutôt d’un Worker fonctionnel, `{create} -- {worker} Cloud "Cloudflare Worker"` en génère un.',
    Limits: 'Limites',
    '**Single-threaded only.** `-r mt` and `useWorker` need Web Workers, which an isolate does not have.':
        '**Monothread uniquement.** `-r mt` et `useWorker` ont besoin de Web Workers, dont un isolate ne dispose pas.',
    '**Files live in memory.** `m.FS` keeps them only as long as the isolate, and there is no OPFS. Keep durable data in a store such as R2 or KV and pass it in from JavaScript.':
        '**Les fichiers vivent en mémoire.** `m.FS` ne les conserve que le temps de l’isolate, et il n’y a pas d’OPFS. Gardez les données durables dans un stockage comme R2 ou KV, et transmettez-les depuis JavaScript.',
    '**No header constants.** `#define` and `const` values bind only for names an app imports, and a Worker imports no header.':
        '**Pas de constantes des fichiers d’en-tête.** Les valeurs `#define` et `const` ne sont exposées que pour les noms qu’une app importe, et un Worker n’importe aucun fichier d’en-tête.',
    "**Platform caps.** A free Worker gets 10 ms of CPU per request, and every plan caps a Worker's size; check your `.wasm` against yours.":
        '**Plafonds de la plateforme.** Un Worker gratuit dispose de 10\u00a0ms de CPU par requête, et chaque offre plafonne la taille d’un Worker\u202f; vérifiez que votre fichier `.wasm` respecte celui de votre offre.',
    'WASI HTTP components': 'Composants WASI HTTP',
    '`-e http` links your C++ into a component that exports `wasi:http/handler@0.3.0` (the `wasi:http/service` world). There is no `main()` and no JavaScript: `src/native` defines the one function `<crossbind/http.h>` declares, and the host calls it for each request.':
        '`-e http` lie votre C++ dans un composant qui exporte `wasi:http/handler@0.3.0` (le world `wasi:http/service`). Il n’y a ni `main()` ni JavaScript\u00a0: `src/native` définit l’unique fonction que déclare `<crossbind/http.h>`, et l’hôte l’appelle pour chaque requête.',
    'Spin 4 serves the same file from a manifest, with `spin up`:':
        'Spin 4 sert le même fichier à partir d’un manifeste, avec `spin up`\u00a0:',
    "wasmCloud's `wash dev` takes it as `build.component_path` in `.wash/config.yaml`. The build compiles like a [WASI command](/guide/executables/#wasi), and libraries link from their `-wasi` packages.":
        'La commande `wash dev` de wasmCloud le prend comme `build.component_path` dans `.wash/config.yaml`. Le build compile comme pour une [commande WASI](/guide/executables/#wasi), et les bibliothèques sont liées depuis leurs paquets `-wasi`.',
    '`Request` carries `method`, `authority`, `path` and `query` as the client sent them, `headers` with lowercase names, and `body`, read whole before `handle` runs. `Response` is `status` (200 unless set), `headers` and `body`.':
        '`Request` contient `method`, `authority`, `path` et `query` tels que le client les a envoyés, `headers` avec des noms en minuscules, et `body`, lu en entier avant l’exécution de `handle`. `Response` se compose de `status` (200 s’il n’est pas défini), `headers` et `body`.',
    'An exception out of `handle` answers 500 and logs `crossbind: <method> <path> threw: <what>` to stderr.':
        'Une exception qui sort de `handle` produit une réponse 500 et écrit `crossbind: <method> <path> threw: <what>` dans stderr.',
    'A host can reuse one instance for many requests, so static state outlives a request. Calls of `handle` never overlap, but one can run while an earlier response body is still being written.':
        'Un hôte peut réutiliser une instance pour de nombreuses requêtes\u00a0: l’état statique survit donc à une requête. Les appels de `handle` ne se chevauchent jamais, mais l’un d’eux peut s’exécuter pendant que le corps d’une réponse précédente est encore en cours d’écriture.',
    'Each request runs on a 1 MiB stack of its own; `-Wl,-z,stack-size=<bytes>` in `binary.wasiFlags` changes it.':
        'Chaque requête s’exécute sur sa propre pile de 1\u00a0MiB\u202f; `-Wl,-z,stack-size=<bytes>` dans `binary.wasiFlags` en change la taille.',
    'Not there yet: outgoing requests (`wasi:http/client`), streamed request and response bodies, trailers, threads, Rust, and the data files and environment of dependencies such as PROJ, GDAL and OpenSSL, which no host passes to a component. The component also imports the `wasi:cli` environment, exit and terminal interfaces, so a host that offers only the `wasi:http/service` imports rejects it.':
        'Pas encore pris en charge\u00a0: les requêtes sortantes (`wasi:http/client`), les corps de requête et de réponse en flux, les en-têtes de fin (trailers), les threads, Rust, ainsi que les fichiers de données et l’environnement de dépendances comme PROJ, GDAL et OpenSSL, qu’aucun hôte ne transmet à un composant. Le composant importe aussi les interfaces `wasi:cli` d’environnement, de sortie et de terminal\u00a0: un hôte qui ne propose que les imports de `wasi:http/service` le rejette donc.',
    '[examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker) is a complete Worker; [e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http) builds a component and tests it under `wasmtime serve` and Spin.':
        '[examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker) est un Worker complet\u202f; [e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http) compile un composant et le teste sous `wasmtime serve` et Spin.',
};
