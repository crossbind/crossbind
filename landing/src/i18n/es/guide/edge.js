// The guide's "Edge" page (src/guide/pages/edge.js) in Spanish, keyed by its English.
export default {
    Edge: 'Edge',
    'Run C++ in Cloudflare Workers, or as a WASI HTTP component under wasmtime serve, Spin or wasmCloud.':
        'Ejecuta C++ en Cloudflare Workers, o como componente WASI HTTP con wasmtime serve, Spin o wasmCloud.',
    'Two builds reach the edge. `-e edge` makes a single-threaded WebAssembly module and loader for a Cloudflare Worker. `-e http` makes a WASI HTTP component, a C++ request handler with no JavaScript, for `wasmtime serve`, Spin and wasmCloud.':
        'Dos compilaciones llegan al edge. `-e edge` genera un módulo WebAssembly de un solo hilo y un cargador para un Cloudflare Worker. `-e http` genera un componente WASI HTTP, un manejador de solicitudes en C++ sin JavaScript, para `wasmtime serve`, Spin y wasmCloud.',
    'Cloudflare Workers': 'Cloudflare Workers',
    'Workers run JavaScript in V8 isolates, with no Web Workers and no `SharedArrayBuffer`, and there is no bundler plugin: the Worker imports the build output itself. Install the CLI and name the project, which names the output files:':
        'Workers ejecuta JavaScript en isolates de V8, sin Web Workers ni `SharedArrayBuffer`, y no hay plugin de empaquetador: el Worker importa directamente la salida de la compilación. Instala la CLI y ponle nombre al proyecto, que da nombre a los archivos de salida:',
    'Without a bundler, the build binds every `.h` file in `src/native`, so a library is reached through a header of your own. Build; the loader and its wasm land in `dist`:':
        'Sin empaquetador, la compilación expone todos los archivos `.h` de `src/native`, así que a una biblioteca se llega a través de un archivo de encabezado propio. Compila; el cargador y su wasm terminan en `dist`:',
    '`Native` is a class in `src/native/native.h`. Workers cannot compile WebAssembly from bytes, so the Worker imports the `.wasm` as a module and `getWasmFunction` ([Runtime API](/guide/runtime-api/#options)) hands it to the loader. `initNative()` starts once per isolate.':
        '`Native` es una clase de `src/native/native.h`. Workers no puede compilar WebAssembly a partir de bytes, así que el Worker importa el `.wasm` como módulo y `getWasmFunction` ([Runtime API](/guide/runtime-api/#options)) se lo entrega al cargador. `initNative()` se inicia una vez por isolate.',
    "Start it in the handler, not with a top-level `await`: Workers forbid random numbers in global scope, and Rust's standard library asks for some as the module starts. The build also writes `dist/edge/wasm.mjs`, which does both imports and exports `initNative` and every bound name; a package publishes it as its edge entry ([Publishing packages](/guide/publishing/#package-types)).":
        'Inícialo en el manejador, no con un `await` de nivel superior: Workers prohíbe los números aleatorios en el ámbito global, y la biblioteca estándar de Rust pide algunos al iniciarse el módulo. La compilación también escribe `dist/edge/wasm.mjs`, que hace ambas importaciones y exporta `initNative` y todos los nombres expuestos; un paquete lo publica como su punto de entrada edge ([Publicar paquetes](/guide/publishing/#package-types)).',
    'Wrangler bundles the `.wasm` import with no extra rules:':
        'Wrangler empaqueta la importación del `.wasm` sin reglas adicionales:',
    'To start from a working Worker instead, `{create} -- {worker} Cloud "Cloudflare Worker"` scaffolds one.':
        'Para empezar desde un Worker que ya funciona, `{create} -- {worker} Cloud "Cloudflare Worker"` crea uno.',
    Limits: 'Límites',
    '**Single-threaded only.** `-r mt` and `useWorker` need Web Workers, which an isolate does not have.':
        '**Solo un hilo.** `-r mt` y `useWorker` necesitan Web Workers, que un isolate no tiene.',
    '**Files live in memory.** `m.FS` keeps them only as long as the isolate, and there is no OPFS. Keep durable data in a store such as R2 or KV and pass it in from JavaScript.':
        '**Los archivos viven en memoria.** `m.FS` solo los conserva mientras dura el isolate, y no hay OPFS. Guarda los datos duraderos en un almacenamiento como R2 o KV y pásalos desde JavaScript.',
    '**No header constants.** `#define` and `const` values bind only for names an app imports, and a Worker imports no header.':
        '**Sin constantes del archivo de encabezado.** Los valores de `#define` y `const` solo se exponen para los nombres que importa una app, y un Worker no importa ningún archivo de encabezado.',
    "**Platform caps.** A free Worker gets 10 ms of CPU per request, and every plan caps a Worker's size; check your `.wasm` against yours.":
        '**Límites de la plataforma.** Un Worker gratuito tiene 10 ms de CPU por solicitud, y todos los planes limitan el tamaño de un Worker; compara tu `.wasm` con el límite de tu plan.',
    'WASI HTTP components': 'Componentes WASI HTTP',
    '`-e http` links your C++ into a component that exports `wasi:http/handler@0.3.0` (the `wasi:http/service` world). There is no `main()` and no JavaScript: `src/native` defines the one function `<crossbind/http.h>` declares, and the host calls it for each request.':
        '`-e http` enlaza tu C++ en un componente que exporta `wasi:http/handler@0.3.0` (el mundo `wasi:http/service`). No hay `main()` ni JavaScript: `src/native` define la única función que declara `<crossbind/http.h>`, y el host la llama para cada solicitud.',
    'Spin 4 serves the same file from a manifest, with `spin up`:':
        'Spin 4 sirve el mismo archivo desde un manifiesto, con `spin up`:',
    "wasmCloud's `wash dev` takes it as `build.component_path` in `.wash/config.yaml`. The build compiles like a [WASI command](/guide/executables/#wasi), and libraries link from their `-wasi` packages.":
        '`wash dev` de wasmCloud lo recibe como `build.component_path` en `.wash/config.yaml`. La compilación se hace como la de un [comando WASI](/guide/executables/#wasi), y las bibliotecas se enlazan desde sus paquetes `-wasi`.',
    '`Request` carries `method`, `authority`, `path` and `query` as the client sent them, `headers` with lowercase names, and `body`, read whole before `handle` runs. `Response` is `status` (200 unless set), `headers` and `body`.':
        '`Request` lleva `method`, `authority`, `path` y `query` tal como los envió el cliente, `headers` con los nombres en minúsculas, y `body`, leído entero antes de que se ejecute `handle`. `Response` es `status` (200 si no se define), `headers` y `body`.',
    'An exception out of `handle` answers 500 and logs `crossbind: <method> <path> threw: <what>` to stderr.':
        'Una excepción que sale de `handle` responde 500 y registra `crossbind: <method> <path> threw: <what>` en stderr.',
    'A host can reuse one instance for many requests, so static state outlives a request. Calls of `handle` never overlap, but one can run while an earlier response body is still being written.':
        'Un host puede reutilizar una instancia para muchas solicitudes, así que el estado estático sobrevive a una solicitud. Las llamadas a `handle` nunca se solapan, pero una puede ejecutarse mientras todavía se escribe el cuerpo de una respuesta anterior.',
    'Each request runs on a 1 MiB stack of its own; `-Wl,-z,stack-size=<bytes>` in `binary.wasiFlags` changes it.':
        'Cada solicitud se ejecuta en una pila propia de 1 MiB; `-Wl,-z,stack-size=<bytes>` en `binary.wasiFlags` la cambia.',
    'Not there yet: outgoing requests (`wasi:http/client`), streamed request and response bodies, trailers, threads, Rust, and the data files and environment of dependencies such as PROJ, GDAL and OpenSSL, which no host passes to a component. The component also imports the `wasi:cli` environment, exit and terminal interfaces, so a host that offers only the `wasi:http/service` imports rejects it.':
        'Todavía no disponible: solicitudes salientes (`wasi:http/client`), cuerpos de solicitud y respuesta en streaming, trailers, hilos, Rust, y los archivos de datos y el entorno de dependencias como PROJ, GDAL y OpenSSL, que ningún host pasa a un componente. El componente también importa las interfaces `wasi:cli` de entorno, salida y terminal, así que un host que solo ofrece las importaciones de `wasi:http/service` lo rechaza.',
    '[examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker) is a complete Worker; [e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http) builds a component and tests it under `wasmtime serve` and Spin.':
        '[examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker) es un Worker completo; [e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http) compila un componente y lo prueba con `wasmtime serve` y Spin.',
};
