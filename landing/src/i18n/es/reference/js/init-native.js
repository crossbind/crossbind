// The reference's "Runtime API" page (src/reference/pages/js/init-native.js) in Spanish, keyed by its English.
export default {
    'initNative()': 'initNative()',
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
    'Without a bundler, import the built loader from the output folder (`outDir`, `dist` here) and call its default export. Node.js and edge builds also write an ES module per runtime that exports `initNative` and every bound name: `node/wasm.mjs`, `node/napi.mjs` and `edge/wasm.mjs`. On a plain page, a `<script>` tag with the browser loader defines a global `initNative`.':
        'Sin empaquetador, importa el cargador compilado desde la carpeta de salida (`outDir`, aquí `dist`) y llama a su exportación por defecto. Las compilaciones de Node.js y edge también escriben un módulo ES por entorno de ejecución que exporta `initNative` y todos los nombres expuestos: `node/wasm.mjs`, `node/napi.mjs` y `edge/wasm.mjs`. En una página simple, una etiqueta `<script>` con el cargador del navegador define un `initNative` global.',
    'A package publishes them under paths of its own, and a standalone package as its root:':
        'Un paquete los publica en rutas propias, y un paquete independiente, como su raíz:',
    Options: 'Opciones',
    'The wasm runtimes (browser, Node.js and edge) take the same options with different defaults. A runtime ignores an option it has no use for.':
        'Los entornos de ejecución wasm (navegador, Node.js y edge) admiten las mismas opciones con valores predeterminados distintos. Un entorno ignora una opción que no le sirve.',
    'Browser: runs the module in a Web Worker, so every call returns a promise ([worker mode](#worker)). OPFS needs it.':
        'Navegador: ejecuta el módulo en un Web Worker, así que cada llamada devuelve una promesa ([modo worker](#worker)). OPFS lo necesita.',
    '`true` where `Worker` exists, as in every browser': '`true` donde existe `Worker`, como en todos los navegadores',
    'Browser, worker mode: the script the worker starts from.':
        'Navegador, modo worker: el script con el que arranca el worker.',
    'the loader script': 'el script del cargador',
    'Browser: mounts the Origin Private File System at `/opfs`, inside the worker only. See [Files](/guide/files/). It works in Chrome 86, Firefox 111 and Safari 15.2 and later. An `st` build needs [`-sJSPI`](/reference/bindings/cpp/#jspi) for it.':
        'Navegador: monta el Origin Private File System en `/opfs`, solo dentro del worker. Consulta [Archivos](/guide/files/). Funciona en Chrome 86, Firefox 111 y Safari 15.2 y posteriores. Una compilación `st` necesita para ello [`-sJSPI`](/reference/bindings/cpp/#jspi).',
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
    'File names under `path`. A bundler plugin sets them itself and ignores yours. A full address, `https:` or `blob:`, or a root path is used as it is, so a file can come from another host or from `URL.createObjectURL()`.':
        'Nombres de archivo dentro de `path`. Un plugin de empaquetador los define por su cuenta e ignora los tuyos. Una dirección completa, `https:` o `blob:`, o una ruta desde la raíz se usa tal cual, así que un archivo puede venir de otro host o de `URL.createObjectURL()`.',
    "the build's file names": 'los nombres de archivo de la compilación',
    'Function options do not cross into a worker': 'Las opciones de tipo función no pasan a un worker',
    'With `useWorker: true`, `logHandler`, `errorHandler`, `onRuntimeInitialized` and `getWasmFunction` are ignored: a function cannot be sent to a worker, so the worker logs with the default prefixes. Pass `useWorker: false` when you need them.':
        'Con `useWorker: true`, se ignoran `logHandler`, `errorHandler`, `onRuntimeInitialized` y `getWasmFunction`: una función no se puede enviar a un worker, así que el worker registra con los prefijos predeterminados. Pasa `useWorker: false` cuando las necesites.',
    'A Node-API addon (`-o node-addon` on a desktop platform) takes three options:':
        'Un complemento de Node-API (`-o node-addon` en una plataforma de escritorio) admite tres opciones:',
    "Environment variables. A value passed here replaces the process's own; a value from the build never does.":
        'Variables de entorno. Un valor pasado aquí reemplaza el del propio proceso; un valor de la compilación nunca lo hace.',
    'Where the addon is.': 'Dónde está el complemento.',
    'next to the loader, or in its platform package': 'junto al cargador, o en su paquete de plataforma',
    'The data folder. It cannot change once the addon has started.':
        'La carpeta de datos. No puede cambiar una vez iniciado el complemento.',
    '`data/` next to the loader': '`data/` junto al cargador',
    'It has no Emscripten runtime: no worker, virtual file system or log redirection. Its module holds the bound classes and functions, with `toArray` and `toVector`.':
        'No tiene el entorno de ejecución de Emscripten: ni worker, ni sistema de archivos virtual, ni redirección de registros. Su módulo contiene las clases y funciones expuestas, con `toArray` y `toVector`.',
    "On React Native, `initNative()` takes no options; the build's `env` applies.":
        'En React Native, `initNative()` no admite opciones; se aplica el `env` de la compilación.',
    'The module': 'El módulo',
    'The promise resolves to the module: the bound classes, functions, enums and constants, the same values the named imports get, with the helpers of [Module](/reference/js/module/).':
        'La promesa se resuelve con el módulo: las clases, funciones, enums y constantes expuestas, los mismos valores que reciben las importaciones con nombre, con las funciones auxiliares de [Module](/reference/js/module/).',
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
    "Set `dts: 'promise'` in `crossbind.config.js` so the generated types return promises too. With [`-sJSPI`](/reference/bindings/cpp/#jspi), every call returns a promise without a worker as well, and the types say so by themselves.":
        "Define `dts: 'promise'` en `crossbind.config.js` para que los tipos generados también devuelvan promesas. Con [`-sJSPI`](/reference/bindings/cpp/#jspi), cada llamada devuelve una promesa también sin worker, y los tipos lo indican por sí solos.",
    'Stopping the module': 'Detener el módulo',
    'In browser and Node.js wasm builds, `initNative.terminate()` drops the module (and stops the worker in worker mode), so the next `initNative()` starts a new one. A Node-API addon cannot be unloaded: the next call resolves the same module, its native state intact.':
        'En las compilaciones wasm de navegador y Node.js, `initNative.terminate()` descarta el módulo (y detiene el worker en modo worker), así que el siguiente `initNative()` inicia uno nuevo. Un complemento de Node-API no se puede descargar: la siguiente llamada se resuelve con el mismo módulo, con su estado nativo intacto.',
    'In worker mode it stops the worker. Every call the worker has not answered rejects with an `AbortError`, and so does an `initNative()` that is still starting; a call made later on the old module, or on an object it handed out, rejects the same way. That is how a page stops a call that is still running. Nothing of the old worker carries over: open the data again.':
        'En el modo worker, detiene el worker. Cada llamada que el worker no ha respondido se rechaza con un `AbortError`, igual que un `initNative()` que aún está arrancando; una llamada hecha después sobre el módulo anterior, o sobre un objeto que este entregó, se rechaza de la misma forma. Así es como una página detiene una llamada que sigue en ejecución. No se conserva nada del worker anterior: vuelve a abrir los datos.',
    "The browser decides when the worker's code stops. Chromium lets the call the worker is in run for about two seconds more, so a shorter job still finishes and writes its output, although its call has rejected. What the stopped call wrote stays in the file system, a half-written output included: remove it before the job runs again.":
        'El navegador decide cuándo se detiene el código del worker. Chromium deja que la llamada en la que está el worker se ejecute unos dos segundos más, así que un trabajo más corto sigue terminando y escribe su salida, aunque su llamada se haya rechazado. Lo que escribió la llamada detenida se queda en el sistema de archivos, incluida una salida a medio escribir: elimínala antes de que el trabajo vuelva a ejecutarse.',
    'Without a worker there is nothing to stop: a call holds the thread it was made on until it returns, on the page thread and in a Node-API addon alike.':
        'Sin worker no hay nada que detener: una llamada ocupa el hilo en el que se hizo hasta que vuelve, tanto en el hilo de la página como en un complemento de Node-API.',
    'Logging and environment': 'Registro y entorno',
    'By default, stdout lines go to `console.debug` and stderr lines to `console.error`, prefixed `wasm stdout:` and `wasm stderr:`. To send them to your own logger, keep the module on the page thread:':
        'Por defecto, las líneas de stdout van a `console.debug` y las de stderr a `console.error`, con los prefijos `wasm stdout:` y `wasm stderr:`. Para enviarlas a tu propio sistema de registro, mantén el módulo en el hilo de la página:',
    'Runtime `env` values are strings, merged over the `env` the build declares in `data` ([Data files](/guide/data-files/#env)). `_CROSSBIND_DATA_PATH_` in a value becomes the data folder: `/crossbind` in the browser and on the edge, `data/` next to the loader in Node.js.':
        'Los valores de `env` en tiempo de ejecución son strings, combinados sobre el `env` que la compilación declara en `data` ([Archivos de datos](/guide/data-files/#env)). `_CROSSBIND_DATA_PATH_` en un valor se convierte en la carpeta de datos: `/crossbind` en el navegador y en el edge, `data/` junto al cargador en Node.js.',
    'Object lifetime': 'Ciclo de vida de los objetos',
    'When the objects a module hands out are freed, and when to call `.delete()`: see [Object lifetime](/guide/object-lifetime/).':
        'Cuándo se liberan los objetos que entrega un módulo, y cuándo llamar a `.delete()`: consulta [Ciclo de vida de los objetos](/guide/object-lifetime/).',
    TypeScript: 'TypeScript',
    'crossbind writes a `.d.ts` for every native import: see [TypeScript](/reference/js/typescript/).':
        'crossbind escribe un `.d.ts` para cada importación nativa: consulta [TypeScript](/reference/js/typescript/).',
    'Common pitfalls': 'Errores comunes',
    '`useWorker: true` in `crossbind.config.js` does nothing: runtime options go to `initNative()`.':
        '`useWorker: true` en `crossbind.config.js` no hace nada: las opciones de tiempo de ejecución van en `initNative()`.',
    '`x.method is not a function` in a browser usually means a `new X()` whose promise was never awaited.':
        '`x.method is not a function` en un navegador suele significar un `new X()` cuya promesa nunca se esperó con await.',
    "`m.GDALVersionInfo is not a function` (or `crossbind: GDALVersionInfo is not bound in the native module` in a worker): a function of a dependency's header you reach only through the module needs a named import too; see [What a library header binds](/guide/cpp/#imports).":
        '`m.GDALVersionInfo is not a function` (o `crossbind: GDALVersionInfo is not bound in the native module` en un worker): una función del archivo de encabezado de una dependencia a la que solo llegas a través del módulo también necesita una importación con nombre; consulta [Qué expone el archivo de encabezado de una biblioteca](/guide/cpp/#imports).',
    'Mounting `/opfs/...` from the page thread throws, and so does any `/opfs` path while `fs.opfs` is off.':
        'Montar `/opfs/...` desde el hilo de la página lanza una excepción, y también cualquier ruta `/opfs` mientras `fs.opfs` está desactivado.',
    "`threading: 'mt'` works in the dev server but fails in production when the host does not send the COOP/COEP headers; see [Threads and workers](/guide/threads/).":
        "`threading: 'mt'` funciona en el servidor de desarrollo pero falla en producción cuando el servidor no envía los encabezados COOP/COEP; consulta [Hilos y workers](/guide/threads/).",
    'Edge runtimes have no Web Workers: no `useWorker`, no OPFS and no `mt`.':
        'Los entornos de ejecución edge no tienen Web Workers: ni `useWorker`, ni OPFS, ni `mt`.',
};
