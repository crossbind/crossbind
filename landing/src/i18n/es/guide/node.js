// The guide's "Node.js" page (src/guide/pages/node.js) in Spanish, keyed by its English.
export default {
    'Node.js': 'Node.js',
    'Run C++ in Node.js as WebAssembly or as a native Node-API addon, and import headers directly.':
        'Ejecuta C++ en Node.js como WebAssembly o como complemento nativo de Node-API, e importa archivos de encabezado directamente.',
    'Node.js runs your C++ two ways: as WebAssembly, one `.wasm` file for every operating system, or as a Node-API addon, native code built for each platform. Both keep the `initNative()` contract, so the same app code runs on either.':
        'Node.js ejecuta tu C++ de dos formas: como WebAssembly, un solo archivo `.wasm` para todos los sistemas operativos, o como complemento de Node-API, código nativo compilado para cada plataforma. Ambas mantienen el contrato de `initNative()`, así que el mismo código de la app funciona con cualquiera de las dos.',
    'Which one': 'Cuál elegir',
    WebAssembly: 'WebAssembly',
    'Node-API addon': 'Complemento de Node-API',
    Output: 'Salida',
    'one `.wasm` and a loader, for every OS and CPU':
        'un `.wasm` y un cargador, para cualquier sistema operativo y CPU',
    'a `.node` file per platform, and a loader that picks one':
        'un archivo `.node` por plataforma, y un cargador que elige uno',
    'Built on': 'Se compila en',
    'any machine with Docker': 'cualquier equipo con Docker',
    'Linux and Windows addons in Docker on any host, macOS addons on a Mac':
        'complementos de Linux y Windows en Docker en cualquier equipo, complementos de macOS en macOS',
    Files: 'Archivos',
    '`m.FS` reads and writes the host disk': '`m.FS` lee y escribe en el disco del equipo',
    'C++ uses the OS directly; there is no `m.FS`': 'C++ usa el sistema operativo directamente; no hay `m.FS`',
    Threads: 'Hilos',
    '`-r mt` runs pthreads, with no setup': '`-r mt` ejecuta pthreads, sin configuración',
    'one Node environment per process, so no `worker_threads`':
        'un entorno de Node por proceso, así que sin `worker_threads`',
    "Take the addon for [Electron](/guide/electron/)'s main process, for native memory or system access, or to use a prebuilt library with nothing to build. It is not automatically faster: some calls are quicker as an addon and some on wasm ([measured](/guide/performance/#speed)), so measure your workload before switching.":
        'Elige el complemento para el proceso principal de [Electron](/guide/electron/), para memoria nativa o acceso al sistema, o para usar una biblioteca precompilada sin compilar nada. No es automáticamente más rápido: algunas llamadas son más rápidas como complemento y otras en wasm ([medido](/guide/performance/#speed)), así que mide tu carga de trabajo antes de cambiar.',
    'Install `crossbind`, point `paths.output` at `dist` and build with `-e node`:':
        'Instala `crossbind`, apunta `paths.output` a `dist` y compila con `-e node`:',
    'The loader, `dist/my-app-wasm-wasm32-st-release.node.js`, is CommonJS, so `require` and `import` both load it. Calls are synchronous: Node.js runs the module without a worker.':
        'El cargador, `dist/my-app-wasm-wasm32-st-release.node.js`, es CommonJS, así que tanto `require` como `import` lo cargan. Las llamadas son síncronas: Node.js ejecuta el módulo sin worker.',
    "The same build writes `dist/node/wasm.mjs`, which exports every bound name directly: `import { initNative, Native } from '../dist/node/wasm.mjs'`.":
        "La misma compilación escribe `dist/node/wasm.mjs`, que exporta directamente todos los nombres expuestos: `import { initNative, Native } from '../dist/node/wasm.mjs'`.",
    'Import headers directly': 'Importa archivos de encabezado directamente',
    'A Node.js app can also import its native code the way a bundler app does: its own header, a library header, a `conan:` header, a `.rs` file or a `cargo:` crate.':
        'Una app de Node.js también puede importar su código nativo como lo hace una app con empaquetador: su propio archivo de encabezado, el archivo de encabezado de una biblioteca, un archivo de encabezado `conan:`, un archivo `.rs` o un crate `cargo:`.',
    'While developing, start Node through `crossbind/node/dev`: it builds before the app starts when the native sources, the config or the imports changed. The second line also restarts the app when a file in `src/native` changes:':
        'Durante el desarrollo, inicia Node a través de `crossbind/node/dev`: compila antes de que arranque la app cuando cambiaron el código fuente nativo, la configuración o las importaciones. La segunda línea también reinicia la app cuando cambia un archivo de `src/native`:',
    '`crossbind build -e node` finds these imports in your sources, binds them and writes the hooks that serve them, `dist/node/wasm.register.mjs`. A deployed app starts with those and needs no crossbind:':
        '`crossbind build -e node` encuentra estas importaciones en tu código fuente, las expone a JavaScript y escribe los hooks que las sirven, `dist/node/wasm.register.mjs`. Una app desplegada arranca con ellos y no necesita crossbind:',
    'An import the build did not see, such as a specifier computed at run time, fails until you build again. `require()` of a header works too; read its names after `initNative()` resolves.':
        'Una importación que la compilación no vio, como un especificador calculado en tiempo de ejecución, falla hasta que vuelvas a compilar. `require()` de un archivo de encabezado también funciona; lee sus nombres después de que se resuelva `initNative()`.',
    'Files and threads': 'Archivos e hilos',
    '`m.FS` is the host filesystem: C++ opens real paths, relative to `process.cwd()`, and `/memfs/` is in memory. Data files a library reads land in `dist/data`; ship them with the loader. Build with `-r mt` for a multithreaded module, which Node runs with no setup; `dist/node/wasm.mjs` covers the single-threaded build only.':
        '`m.FS` es el sistema de archivos del equipo: C++ abre rutas reales, relativas a `process.cwd()`, y `/memfs/` está en memoria. Los archivos de datos que lee una biblioteca terminan en `dist/data`; inclúyelos con el cargador. Compila con `-r mt` para un módulo multihilo, que Node ejecuta sin configuración; `dist/node/wasm.mjs` solo cubre la compilación de un solo hilo.',
    'An addon is native code inside the Node process: a `.node` file per platform and architecture, and a CommonJS loader that picks the right one (on Linux, also by C library).':
        'Un complemento es código nativo dentro del proceso de Node: un archivo `.node` por plataforma y arquitectura, y un cargador CommonJS que elige el correcto (en Linux, también según la biblioteca de C).',
    Prebuilt: 'Precompilado',
    'Each library publishes its addon prebuilt as `@crossbind/extension-<name>-standalone-napi`: no build, no Docker, no crossbind. npm installs only the addon for the machine. These packages need Node.js 22.12 or later.':
        'Cada biblioteca publica su complemento precompilado como `@crossbind/extension-<name>-standalone-napi`: sin compilación, sin Docker, sin crossbind. npm instala solo el complemento para el equipo. Estos paquetes necesitan Node.js 22.12 o posterior.',
    'Your own addon': 'Tu propio complemento',
    "Build one when the app has C++ of its own. Install the Node-API host next to `crossbind`, keep `output: 'dist'` in the config, and build this machine's platform with `-p host`:":
        "Compila uno cuando la app tiene C++ propio. Instala el host de Node-API junto a `crossbind`, mantén `output: 'dist'` en la configuración y compila para la plataforma de este equipo con `-p host`:",
    'That writes an addon per architecture (such as `dist/my-app.darwin-arm64.node`), the loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` with every bound name, and library data files in `dist/data`. A library needs its desktop packages, such as `@crossbind/extension-zlib-linux`, which `crossbind add -p` installs; see [Prebuilt libraries](/guide/libraries/).':
        'Eso escribe un complemento por arquitectura (como `dist/my-app.darwin-arm64.node`), el cargador `dist/my-app.native.cjs`, `dist/node/napi.mjs` con cada nombre expuesto y los archivos de datos de las bibliotecas en `dist/data`. Una biblioteca necesita sus paquetes de escritorio, como `@crossbind/extension-zlib-linux`, que instala `crossbind add -p`; consulta [Bibliotecas precompiladas](/guide/libraries/).',
    'The import hooks work the same way: with `@crossbind/core-embind-napi` installed, `crossbind/node/dev` builds the addon instead of the wasm, and a deployed app starts with `--import ./dist/node/napi.register.mjs`.':
        'Los hooks de importación funcionan igual: con `@crossbind/core-embind-napi` instalado, `crossbind/node/dev` compila el complemento en lugar del wasm, y una app desplegada arranca con `--import ./dist/node/napi.register.mjs`.',
    Platform: 'Plataforma',
    'Runs on': 'Se ejecuta en',
    "a Mac with Xcode's command line tools": 'macOS con las herramientas de línea de comandos de Xcode',
    'macOS 11 or later': 'macOS 11 o posterior',
    'any host, in Docker': 'cualquier equipo, en Docker',
    'glibc 2.28 or later': 'glibc 2.28 o posterior',
    'musl 1.2.5 or later (Alpine 3.21 and newer)': 'musl 1.2.5 o posterior (Alpine 3.21 y más recientes)',
    'Windows 10 or later': 'Windows 10 o posterior',
    "`-p host` picks this machine's platform (on Linux, `linux` or `linuxmusl` by its C library); `-p darwin,linux,linuxmusl,win32` builds all four, each for arm64 and x64. A Mac builds its own addons without Docker. To publish addons so npm installs only the one a machine needs, see [Publishing packages](/guide/publishing/#package-types).":
        '`-p host` elige la plataforma de este equipo (en Linux, `linux` o `linuxmusl` según su biblioteca de C); `-p darwin,linux,linuxmusl,win32` compila las cuatro, cada una para arm64 y x64. En macOS, los complementos de macOS se compilan sin Docker. Para publicar complementos de modo que npm instale solo el que necesita cada equipo, consulta [Publicar paquetes](/guide/publishing/#package-types).',
    Limits: 'Límites',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker; `initNative()` there rejects with an error.':
        '**Un entorno de Node por proceso.** El complemento no se puede volver a cargar en un worker de `worker_threads`; allí `initNative()` se rechaza con un error.',
    '**A Linux addon loads only on the C library it was built for.** Ship both `linux` and `linuxmusl` when the app may run on Alpine; the loader picks between them.':
        '**Un complemento de Linux solo se carga con la biblioteca de C para la que se compiló.** Incluye tanto `linux` como `linuxmusl` cuando la app pueda ejecutarse en Alpine; el cargador elige entre ellos.',
    '**The browser build does not run in Node.** A `-e browser` loader is built for the web only; build with `-e node`.':
        '**La compilación para el navegador no se ejecuta en Node.** Un cargador `-e browser` solo está hecho para la web; compila con `-e node`.',
    'Complete apps: {wasm}, {native} and {standalone}. Each is also a template: `{create} my-app Backend Node.js WebAssembly`, with `Node-API` or `Standalone` as the last word.':
        'Apps completas: {wasm}, {native} y {standalone}. Cada una también es una plantilla: `{create} my-app Backend Node.js WebAssembly`, con `Node-API` o `Standalone` como última palabra.',
};
