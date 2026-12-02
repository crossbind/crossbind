// The guide's "Runtime API" page (src/guide/pages/runtime-api.js) in Spanish, keyed by its English.
export default {
    'Runtime API': 'Runtime API',
    'initNative(opts) in full: where it comes from, every option it takes, and the module it resolves to.':
        'initNative(opts) al completo: de dónde viene, cada opción que admite y el módulo con el que se resuelve.',
    "`initNative()` starts the native runtime and resolves to the module. Every generated module exports it, and one call serves every native import of the app. Its options are runtime choices: `crossbind.config.js` does not reach it, apart from the build's `env`.":
        '`initNative()` inicia el tiempo de ejecución nativo y se resuelve con el módulo. Todos los módulos generados lo exportan, y una sola llamada sirve para todas las importaciones nativas de la app. Sus opciones son decisiones de tiempo de ejecución: `crossbind.config.js` no llega a ellas, salvo el `env` de la compilación.',
    'The 30-second model': 'El modelo en 30 segundos',
    'At build time, `crossbind build` (or your bundler plugin) compiles the native code as `crossbind.config.js` says. At run time, your app calls `initNative()` once; when it resolves, every binding is ready.':
        'En tiempo de compilación, `crossbind build` (o el plugin de tu empaquetador) compila el código nativo como indica `crossbind.config.js`. En tiempo de ejecución, tu app llama a `initNative()` una vez; cuando se resuelve, todos los bindings están listos.',
    'Named imports are `null` until the promise resolves. A module imported after the runtime started is bound as soon as it loads.':
        'Las importaciones con nombre son `null` hasta que se resuelve la promesa. Un módulo importado después de que se inicie el tiempo de ejecución se expone a JavaScript en cuanto se carga.',
    'Where it comes from': 'De dónde viene',
    'With a bundler plugin, import it from any header, `.rs` file, `cargo:` crate or `conan:` header you already import: they all export the same function. The first call starts the runtime and binds every imported module. Later calls resolve to the same module and ignore their options.':
        'Con un plugin de empaquetador, impórtalo desde cualquier archivo de encabezado, archivo `.rs`, crate `cargo:` o archivo de encabezado `conan:` que ya importes: todos exportan la misma función. La primera llamada inicia el tiempo de ejecución y expone todos los módulos importados. Las llamadas siguientes se resuelven con el mismo módulo e ignoran sus opciones.',
    'Without a bundler, import the built loader from the output folder (`paths.output`, `dist` here) and call its default export. Node.js and edge builds also write an ES module per runtime that exports `initNative` and every bound name: `node/wasm.mjs`, `node/napi.mjs` and `edge/wasm.mjs`. On a plain page, a `<script>` tag with the browser loader defines a global `initNative`.':
        'Sin empaquetador, importa el cargador compilado desde la carpeta de salida (`paths.output`, aquí `dist`) y llama a su exportación por defecto. Las compilaciones de Node.js y edge también escriben un módulo ES por entorno de ejecución que exporta `initNative` y todos los nombres expuestos: `node/wasm.mjs`, `node/napi.mjs` y `edge/wasm.mjs`. En una página simple, una etiqueta `<script>` con el cargador del navegador define un `initNative` global.',
    Options: 'Opciones',
    'The wasm runtimes (browser, Node.js and edge) take the same options with different defaults. A runtime ignores an option it has no use for.':
        'Los entornos de ejecución wasm (navegador, Node.js y edge) admiten las mismas opciones con valores predeterminados distintos. Un entorno ignora una opción que no le sirve.',
    'Browser: runs the module in a Web Worker, so every call returns a promise ([worker mode](#worker)). OPFS needs it.':
        'Navegador: ejecuta el módulo en un Web Worker, así que cada llamada devuelve una promesa ([modo worker](#worker)). OPFS lo necesita.',
    '`true` where `Worker` exists, as in every browser': '`true` donde existe `Worker`, como en todos los navegadores',
    'Browser, worker mode: the script the worker starts from.':
        'Navegador, modo worker: el script con el que arranca el worker.',
    'the loader script': 'el script del cargador',
    'Browser: mounts the Origin Private File System at `/opfs`, inside the worker only. See [Files](/guide/filesystem/).':
        'Navegador: monta el Origin Private File System en `/opfs`, solo dentro del worker. Consulta [Archivos](/guide/filesystem/).',
    '`true` in an `mt` browser build, `false` in an `st` one':
        '`true` en una compilación `mt` para el navegador, `false` en una `st`',
    "Environment variables of the native process, merged over the build's. `_CROSSBIND_DATA_PATH_` in a value becomes the data folder.":
        'Variables de entorno del proceso nativo, combinadas sobre las de la compilación. `_CROSSBIND_DATA_PATH_` en un valor se convierte en la carpeta de datos.',
    "the build's `env`": 'el `env` de la compilación',
    'Receives each line the C++ writes to stdout.': 'Recibe cada línea que el C++ escribe en stdout.',
    '`console.debug` with a `wasm stdout:` prefix': '`console.debug` con el prefijo `wasm stdout:`',
    'Receives each line written to stderr.': 'Recibe cada línea escrita en stderr.',
    '`console.error` with a `wasm stderr:` prefix': '`console.error` con el prefijo `wasm stderr:`',
    'Runs once the runtime is ready, before the promise resolves.':
        'Se ejecuta una vez que el tiempo de ejecución está listo, antes de que se resuelva la promesa.',
    'Instantiates a module you already hold instead of fetching the `.wasm`. Edge runtimes need it; `dist/edge/wasm.mjs` passes it for you.':
        'Instancia un módulo que ya tienes en lugar de descargar el `.wasm`. Los entornos edge lo necesitan; `dist/edge/wasm.mjs` lo pasa por ti.',
    'Where the loader finds its `.wasm`, data and worker files: a URL, a root path or a path relative to the page.':
        'Dónde encuentra el cargador sus archivos `.wasm`, de datos y del worker: una URL, una ruta raíz o una ruta relativa a la página.',
    "the bundler's base; `/` on a plain page; the loader's folder in Node.js":
        'la base del empaquetador; `/` en una página simple; la carpeta del cargador en Node.js',
    'File names under `path`. A bundler plugin sets them itself and ignores yours.':
        'Nombres de archivo dentro de `path`. Un plugin de empaquetador los define por su cuenta e ignora los tuyos.',
    "the build's file names": 'los nombres de archivo de la compilación',
    'Function options do not cross into a worker': 'Las opciones de tipo función no pasan a un worker',
    'With `useWorker: true`, `logHandler`, `errorHandler`, `onRuntimeInitialized` and `getWasmFunction` are ignored: a function cannot be sent to a worker, so the worker logs with the default prefixes. Pass `useWorker: false` when you need them.':
        'Con `useWorker: true`, se ignoran `logHandler`, `errorHandler`, `onRuntimeInitialized` y `getWasmFunction`: una función no se puede enviar a un worker, así que el worker registra con los prefijos predeterminados. Pasa `useWorker: false` cuando las necesites.',
    'A Node-API addon (`-e node` on a desktop platform) takes three options:':
        'Un complemento de Node-API (`-e node` en una plataforma de escritorio) admite tres opciones:',
    "Environment variables. A value passed here replaces the process's own; a value from the build never does.":
        'Variables de entorno. Un valor pasado aquí reemplaza el del propio proceso; un valor de la compilación nunca lo hace.',
    'Where the addon is.': 'Dónde está el complemento.',
    'next to the loader, or in its platform package': 'junto al cargador, o en su paquete de plataforma',
    'The data folder. It cannot change once the addon has started.':
        'La carpeta de datos. No puede cambiar una vez iniciado el complemento.',
    '`data/` next to the loader': '`data/` junto al cargador',
    "On React Native, `initNative()` takes no options; the build's `env` applies.":
        'En React Native, `initNative()` no admite opciones; se aplica el `env` de la compilación.',
    'The module': 'El módulo',
    'The promise resolves to the module: the bound classes, functions, enums and constants (the same values the named imports get), plus these helpers:':
        'La promesa se resuelve con el módulo: las clases, funciones, enums y constantes expuestas (los mismos valores que reciben las importaciones con nombre), más estas funciones auxiliares:',
    'Returns a bound `std::vector` as an array. Every runtime.':
        'Devuelve un `std::vector` expuesto como array. En todos los entornos.',
    'Returns an array as a bound vector; takes the class or its name. Every runtime.':
        'Devuelve un array como vector expuesto; admite la clase o su nombre. En todos los entornos.',
    'The Emscripten virtual filesystem, in memory on the edge. Wasm builds only: browser, Node.js and edge.':
        'El sistema de archivos virtual de Emscripten, en memoria en el edge. Solo compilaciones wasm: navegador, Node.js y edge.',
    'A file as a `Uint8Array`; a recursive `[{ path, size }]` listing. Browser and Node.js wasm builds.':
        'Un archivo como `Uint8Array`; una lista recursiva `[{ path, size }]`. Compilaciones wasm de navegador y Node.js.',
    'OPFS and in-memory mounts, and files the user picked; see [Files](/guide/filesystem/). Browser only.':
        'Montajes de OPFS y en memoria, y archivos que eligió quien usa la app; consulta [Archivos](/guide/filesystem/). Solo navegador.',
    'Where C++ takes a `std::vector`, a plain array converts on every call in worker mode. Elsewhere it converts only for functions and constructors, so pass `toVector(...)` to a method.':
        'Donde C++ recibe un `std::vector`, un array simple se convierte en cada llamada en modo worker. En los demás casos solo se convierte para funciones y constructores, así que pasa `toVector(...)` a un método.',
    'A module that binds a pointer also exports the pointer helpers (`cstring`, `allocBuffer`, `readBuffer` and the rest); see [C++](/guide/bindings/#pointers). Every header module also exports `AllSymbols`, the started module itself; importing it binds every function of that header.':
        'Un módulo que expone un puntero también exporta las funciones auxiliares de punteros (`cstring`, `allocBuffer`, `readBuffer` y las demás); consulta [C++](/guide/bindings/#pointers). Cada módulo de archivo de encabezado también exporta `AllSymbols`, el propio módulo iniciado; importarlo expone todas las funciones de ese archivo de encabezado.',
    'A C++ exception thrown by a call reaches JavaScript as an `Error`; see [Exceptions](/guide/bindings/#exceptions).':
        'Una excepción de C++ lanzada por una llamada llega a JavaScript como un `Error`; consulta [Excepciones](/guide/bindings/#exceptions).',
    'Worker mode': 'Modo worker',
    'In a browser the module runs in a Web Worker unless you pass `useWorker: false`. Every call, every `new` and every value you read, constants and fields included, then returns a promise:':
        'En un navegador el módulo se ejecuta en un Web Worker a menos que pases `useWorker: false`. Entonces cada llamada, cada `new` y cada valor que lees, constantes y campos incluidos, devuelve una promesa:',
    'useWorker: false': 'useWorker: false',
    'useWorker: true': 'useWorker: true',
    'A call returns': 'Una llamada devuelve',
    'the value': 'el valor',
    'a promise of it': 'una promesa del valor',
    '`new X(...)` returns': '`new X(...)` devuelve',
    'the instance': 'la instancia',
    'a promise: write `await new X(...)`': 'una promesa: escribe `await new X(...)`',
    'A returned `std::vector`': 'Un `std::vector` devuelto',
    'a vector object': 'un objeto vector',
    'a plain array': 'un array simple',
    'A JavaScript function passed to C++': 'Una función de JavaScript pasada a C++',
    works: 'funciona',
    'cannot cross into the worker': 'no puede pasar al worker',
    'Function options of `initNative`': 'Las opciones de tipo función de `initNative`',
    apply: 'se aplican',
    ignored: 'se ignoran',
    'A path under `/opfs`': 'Una ruta dentro de `/opfs`',
    throws: 'lanza una excepción',
    'works while `fs.opfs` is on and the browser supports OPFS':
        'funciona mientras `fs.opfs` esté activado y el navegador admita OPFS',
    "Set `dts: 'promise'` in `crossbind.config.js` so the generated types return promises too.":
        "Define `dts: 'promise'` en `crossbind.config.js` para que los tipos generados también devuelvan promesas.",
    '`initNative.terminate()` stops the worker, and the calls it has not answered reject with an `AbortError`: that is how a page stops a call that is still running. The next `initNative()` starts a fresh one.':
        '`initNative.terminate()` detiene el worker, y las llamadas que no ha respondido se rechazan con un `AbortError`: así detiene una página una llamada que sigue en curso. El siguiente `initNative()` inicia uno nuevo.',
    'Logging and environment': 'Registro y entorno',
    'By default, stdout lines go to `console.debug` and stderr lines to `console.error`, prefixed `wasm stdout:` and `wasm stderr:`. To send them to your own logger, keep the module on the page thread:':
        'Por defecto, las líneas de stdout van a `console.debug` y las de stderr a `console.error`, con los prefijos `wasm stdout:` y `wasm stderr:`. Para enviarlas a tu propio sistema de registro, mantén el módulo en el hilo de la página:',
    'Runtime `env` values are strings, merged over the `env` the build declares in `targetSpecs` ([Data files](/guide/assets/#env)). `_CROSSBIND_DATA_PATH_` in a value becomes the data folder: `/crossbind` in the browser and on the edge, `data/` next to the loader in Node.js.':
        'Los valores de `env` en tiempo de ejecución son strings, combinados sobre el `env` que la compilación declara en `targetSpecs` ([Archivos de datos](/guide/assets/#env)). `_CROSSBIND_DATA_PATH_` en un valor se convierte en la carpeta de datos: `/crossbind` en el navegador y en el edge, `data/` junto al cargador en Node.js.',
    'Object lifetime': 'Ciclo de vida de los objetos',
    'A C++ object is freed when the garbage collector reclaims its handle, at a time you do not control. That holds in the browser, in Node.js and in React Native 0.88 and later. `.delete()` frees it at once: call it when an object holds a file, a socket or a lot of memory, and on objects made in a loop. On React Native before 0.88, `.delete()` is the only way.':
        'Un objeto de C++ se libera cuando el recolector de basura recupera su handle, en un momento que no controlas. Eso se cumple en el navegador, en Node.js y en React Native 0.88 y posteriores. `.delete()` lo libera al instante: llámalo cuando un objeto tiene un archivo, un socket o mucha memoria, y en los objetos creados en un bucle. En React Native anterior a 0.88, `.delete()` es la única forma.',
    "An object or memory a library returns through a raw pointer stays the library's: free it with the library's own function.":
        'Un objeto o memoria que una biblioteca devuelve mediante un puntero crudo sigue siendo de la biblioteca: libéralo con la función de la propia biblioteca.',
    'In browser and Node.js wasm builds, `initNative.terminate()` drops the module (and stops the worker in worker mode), so the next `initNative()` starts a new one. A Node-API addon cannot be unloaded: the next call resolves the same module, its native state intact.':
        'En las compilaciones wasm de navegador y Node.js, `initNative.terminate()` descarta el módulo (y detiene el worker en modo worker), así que el siguiente `initNative()` inicia uno nuevo. Un complemento de Node-API no se puede descargar: la siguiente llamada se resuelve con el mismo módulo, con su estado nativo intacto.',
    TypeScript: 'TypeScript',
    'crossbind writes declarations for every native import under `.crossbind/types/`, `.crossbind/rust-crates/types/` and `.crossbind/conan/types/`. Install the shared config and extend it once (TypeScript 5.5 or later):':
        'crossbind escribe declaraciones para cada importación nativa en `.crossbind/types/`, `.crossbind/rust-crates/types/` y `.crossbind/conan/types/`. Instala la configuración compartida y extiéndela una vez (TypeScript 5.5 o posterior):',
    "From a C++ header, classes get typed constructors, fields and methods; other names are `any`, and `initNative` returns `Promise<unknown>`. In worker mode, set `dts: 'promise'` so every generated return type is a `Promise`. Constructors stay typed as synchronous, since TypeScript has no async constructor: write `await new X()` anyway.":
        "Desde un archivo de encabezado de C++, las clases reciben constructores, campos y métodos con tipos; los demás nombres son `any`, e `initNative` devuelve `Promise<unknown>`. En modo worker, define `dts: 'promise'` para que cada tipo de retorno generado sea una `Promise`. Los constructores siguen tipados como síncronos, ya que TypeScript no tiene constructores asíncronos: escribe `await new X()` de todos modos.",
    'Common pitfalls': 'Errores comunes',
    '`useWorker: true` in `crossbind.config.js` does nothing: runtime options go to `initNative()`.':
        '`useWorker: true` en `crossbind.config.js` no hace nada: las opciones de tiempo de ejecución van en `initNative()`.',
    '`x.method is not a function` in a browser usually means a `new X()` whose promise was never awaited.':
        '`x.method is not a function` en un navegador suele significar un `new X()` cuya promesa nunca se esperó con await.',
    "`m.GDALVersionInfo is not a function` (or `crossbind: GDALVersionInfo is not bound in the native module` in a worker): a function of a dependency's header you reach only through the module needs a named import too; see [What a library header binds](/guide/bindings/#imports).":
        '`m.GDALVersionInfo is not a function` (o `crossbind: GDALVersionInfo is not bound in the native module` en un worker): una función del archivo de encabezado de una dependencia a la que solo llegas a través del módulo también necesita una importación con nombre; consulta [Qué expone el archivo de encabezado de una biblioteca](/guide/bindings/#imports).',
    'Mounting `/opfs/...` from the page thread throws, and so does any `/opfs` path while `fs.opfs` is off.':
        'Montar `/opfs/...` desde el hilo de la página lanza una excepción, y también cualquier ruta `/opfs` mientras `fs.opfs` está desactivado.',
    "`runtime: 'mt'` works in the dev server but fails in production when the host does not send the COOP/COEP headers; see [Threads and workers](/guide/threading/).":
        "`runtime: 'mt'` funciona en el servidor de desarrollo pero falla en producción cuando el servidor no envía los encabezados COOP/COEP; consulta [Hilos y workers](/guide/threading/).",
    'Edge runtimes have no Web Workers: no `useWorker`, no OPFS and no `mt`.':
        'Los entornos de ejecución edge no tienen Web Workers: ni `useWorker`, ni OPFS, ni `mt`.',
    'Full reference: [init.md](https://github.com/crossbind/crossbind/blob/main/docs/api/init.md) and [lifecycle-and-types.md](https://github.com/crossbind/crossbind/blob/main/docs/api/lifecycle-and-types.md).':
        'Referencia completa: [init.md](https://github.com/crossbind/crossbind/blob/main/docs/api/init.md) y [lifecycle-and-types.md](https://github.com/crossbind/crossbind/blob/main/docs/api/lifecycle-and-types.md).',
};
