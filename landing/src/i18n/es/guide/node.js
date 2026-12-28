// The guide's "Node.js" page (src/guide/pages/node.js) in Spanish, keyed by its English.
export default {
    "Bun and Deno":
        "Bun y Deno",
    "After building the addon, preload the generated hooks to import headers and Rust modules. This example uses an Apple silicon Mac. Give Deno FFI access only to the `.node` file for your machine.":
        "Tras compilar el complemento, precarga los hooks generados para importar cabeceras y módulos de Rust. Este ejemplo usa un Mac con chip de Apple. Concede a Deno acceso FFI solo al archivo `.node` de tu equipo.",
    'With an existing addon, use `prebuilt` for [Lambda](/reference/config/crossbind-config/#lambda) or [Vercel](/reference/config/crossbind-config/#vercel). Existing imports from `@crossbind/extension-node-addon/functions` still work.':
        'Si ya tienes un complemento, usa `prebuilt` para [Lambda](/reference/config/crossbind-config/#lambda) o [Vercel](/reference/config/crossbind-config/#vercel). Las importaciones de `@crossbind/extension-node-addon/functions` siguen funcionando.',
    "Run `crossbind doctor` to check the handler and its imports. Lambda also needs `zip` on `PATH`.":
        "Ejecuta `crossbind doctor` para comprobar el manejador y sus importaciones. Lambda también necesita `zip` en `PATH`.",
    'Lambda and Vercel functions':
        'Funciones de Lambda y Vercel',
    'Build a Node.js 24 function for Linux with glibc. For each architecture, `crossbind build -b release` writes a Lambda ZIP and a Vercel directory. Choose the files for the CPU that runs the function.':
        'Compila una función de Node.js 24 para Linux con glibc. Por cada arquitectura, `crossbind build -b release` genera un archivo ZIP para Lambda y un directorio para Vercel. Elige los archivos para la CPU que ejecutará la función.',
    'Export `handler` from `index.mjs` for Lambda and a default HTTP handler from `serve.mjs` for Vercel. Import local headers and Rust files as usual. Check [which dependencies the build can bundle](/reference/config/crossbind-config/#function-dependencies).':
        'Para Lambda, exporta `handler` desde `index.mjs`. Para Vercel, exporta un manejador HTTP como exportación predeterminada de `serve.mjs`. Importa los archivos de encabezado locales y los archivos de Rust como de costumbre. Consulta [qué dependencias se pueden empaquetar](/reference/config/crossbind-config/#function-dependencies).',
    'For a package that loads files at runtime, declare it as a dependency and list each required file relative to its installed directory. The build includes its `package.json` and replaces `{arch}` with `arm64` or `x64`. Supply a Linux glibc Node-API binary for each CPU. `import(name)` in the handler accepts only listed package names.':
        'Si un paquete carga archivos en tiempo de ejecución, decláralo como dependencia e indica la ruta de cada archivo necesario con respecto al directorio de instalación del paquete. La compilación incluye el archivo `package.json` del paquete y sustituye `{arch}` por `arm64` o `x64`. Proporciona un binario de Node-API para Linux con glibc por cada CPU. En el manejador, `import(name)` solo acepta los nombres de paquetes de la lista.',
    'The build creates the files locally. It does not deploy them.':
        'La compilación genera los archivos de forma local. No los despliega.',
    'Node.js': 'Node.js',
    'Run C++ in Node.js as WebAssembly or as a native Node-API addon, and import headers directly.':
        'Ejecuta C++ en Node.js como WebAssembly o como complemento nativo de Node-API, e importa archivos de encabezado directamente.',
    'Node.js runs your C++ two ways: as WebAssembly, one `.wasm` file for every operating system, or as a Node-API addon, native code built for each platform. Both keep the `initNative()` contract, so the same app code runs on either.':
        'Node.js ejecuta tu C++ de dos formas: como WebAssembly, un solo archivo `.wasm` para todos los sistemas operativos, o como complemento de Node-API, código nativo compilado para cada plataforma. Ambas mantienen el contrato de `initNative()`, así que el mismo código de la app funciona con cualquiera de las dos.',
    'Which one': 'Cuál elegir',
    WebAssembly: 'WebAssembly',
    'Node-API addon': 'Complemento de Node-API',
    'one `.wasm` and a loader, for every OS and CPU':
        'un `.wasm` y un cargador, para cualquier sistema operativo y CPU',
    'a `.node` file per platform, and a loader that picks one':
        'un archivo `.node` por plataforma, y un cargador que elige uno',
    'Built on': 'Se compila en',
    'any machine with Docker': 'cualquier equipo con Docker',
    'Linux and Windows addons in Docker on any host, macOS addons on a Mac':
        'complementos de Linux y Windows en Docker en cualquier equipo, complementos de macOS en macOS',
    '`m.FS` reads and writes the host disk': '`m.FS` lee y escribe en el disco del equipo',
    'C++ uses the OS directly; there is no `m.FS`': 'C++ usa el sistema operativo directamente; no hay `m.FS`',
    Threads: 'Hilos',
    '`-t mt` runs pthreads, with no setup': '`-t mt` ejecuta pthreads, sin configuración',
    'one Node environment per process, so no `worker_threads`':
        'un entorno de Node por proceso, así que sin `worker_threads`',
    "Take the addon for [Electron](/guide/electron/)'s main process, for native memory or system access, or to use a prebuilt library with nothing to build. It is not automatically faster: some calls are quicker as an addon and some on wasm ([measured](/guide/performance/#speed)), so measure your workload before switching.":
        'Elige el complemento para el proceso principal de [Electron](/guide/electron/), para memoria nativa o acceso al sistema, o para usar una biblioteca precompilada sin compilar nada. No es automáticamente más rápido: algunas llamadas son más rápidas como complemento y otras en wasm ([medido](/guide/performance/#speed)), así que mide tu carga de trabajo antes de cambiar.',
    'Install `crossbind`, point `outDir` at `dist` and build with `-o node`:':
        'Instala `crossbind`, apunta `outDir` a `dist` y compila con `-o node`:',
    'The loader, `dist/my-app-wasm-wasm32-st-release.node.js`, is CommonJS, so `require` and `import` both load it. Calls are synchronous: Node.js runs the module without a worker. In a module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) they return promises.':
        'El cargador, `dist/my-app-wasm-wasm32-st-release.node.js`, es CommonJS, así que tanto `require` como `import` lo cargan. Las llamadas son síncronas: Node.js ejecuta el módulo sin worker. En un módulo enlazado con [`-sJSPI`](/reference/bindings/cpp/#jspi) devuelven promesas.',
    "The same build writes `dist/node/wasm.mjs`, which exports every bound name directly: `import { initNative, Native } from '../dist/node/wasm.mjs'`.":
        "La misma compilación escribe `dist/node/wasm.mjs`, que exporta directamente todos los nombres expuestos: `import { initNative, Native } from '../dist/node/wasm.mjs'`.",
    'Import headers directly': 'Importa archivos de encabezado directamente',
    'A Node.js app can also import its native code the way a bundler app does: its own header, a library header, a `conan:` header, a `.rs` file or a `cargo:` crate.':
        'Una app de Node.js también puede importar su código nativo como lo hace una app con empaquetador: su propio archivo de encabezado, el archivo de encabezado de una biblioteca, un archivo de encabezado `conan:`, un archivo `.rs` o un crate `cargo:`.',
    'While developing, start Node through `crossbind/node/dev`: it builds before the app starts when the native sources, the config or the imports changed. The second line also restarts the app when a file in `src/native` changes:':
        'Durante el desarrollo, inicia Node a través de `crossbind/node/dev`: compila antes de que arranque la app cuando cambiaron el código fuente nativo, la configuración o las importaciones. La segunda línea también reinicia la app cuando cambia un archivo de `src/native`:',
    '`crossbind build -o node` finds these imports in your sources, binds them and writes the hooks that serve them, `dist/node/wasm.register.mjs`. A deployed app starts with those and needs no crossbind:':
        '`crossbind build -o node` encuentra estas importaciones en tu código fuente, las expone a JavaScript y escribe los hooks que las sirven, `dist/node/wasm.register.mjs`. Una app desplegada arranca con ellos y no necesita crossbind:',
    'An import the build did not see, such as a specifier computed at run time, fails until you build again. `require()` of a header works too; read its names after `initNative()` resolves.':
        'Una importación que la compilación no vio, como un especificador calculado en tiempo de ejecución, falla hasta que vuelvas a compilar. `require()` de un archivo de encabezado también funciona; lee sus nombres después de que se resuelva `initNative()`.',
    'The build reads `import`, `export … from`, `import()` and `require()` with a string literal, in your own `.js`, `.mjs`, `.cjs`, `.ts`, `.mts` and `.cts` files, outside `node_modules`, `dist`, `build`, `target`, `ios`, `android`, `Pods` and dot folders. From there:':
        'La compilación lee `import`, `export … from`, `import()` y `require()` con un literal de string, en tus propios archivos `.js`, `.mjs`, `.cjs`, `.ts`, `.mts` y `.cts`, fuera de `node_modules`, `dist`, `build`, `target`, `ios`, `android`, `Pods` y las carpetas que empiezan por punto. A partir de ahí:',
    'A name first imported since the last build, a constant or a function of a dependency, stops Node at the import with `does not provide an export named` until you build again.':
        'Un nombre importado por primera vez desde la última compilación, una constante o una función de una dependencia, detiene Node en la importación con `does not provide an export named` hasta que vuelves a compilar.',
    'A `cargo:` or `conan:` import that the config does not declare fails the build.':
        'Una importación `cargo:` o `conan:` que la configuración no declara hace fallar la compilación.',
    'A relative import needs its file on disk when the app runs, since Node checks that it exists; a package, `conan:` or `cargo:` import does not.':
        'Una importación relativa necesita su archivo en disco cuando se ejecuta la app, ya que Node comprueba que existe; una importación de paquete, `conan:` o `cargo:`, no.',
    '`require()` takes the whole module, so the header binds every constant and function it has.':
        '`require()` toma el módulo entero, así que el archivo de encabezado expone todas las constantes y funciones que tiene.',
    'A build whose sources import nothing native writes no hooks, and removes those an earlier build wrote.':
        'Una compilación cuyo código fuente no importa nada nativo no escribe hooks, y elimina los que escribió una compilación anterior.',
    '`crossbind/node/dev` writes the build\'s output to stderr, and a build that fails stops the app with its error; a start with nothing changed costs a few tens of milliseconds. A running process cannot swap the binary it loaded: a native import added while the app runs takes a restart, which `--watch` does, and a dependency rebuilt in place takes a `crossbind build`. A command that starts Node itself takes the hooks as `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"`.':
        '`crossbind/node/dev` escribe la salida de la compilación en stderr, y una compilación que falla detiene la app con su error; un arranque sin cambios cuesta unas decenas de milisegundos. Un proceso en ejecución no puede cambiar el binario que cargó: una importación nativa añadida mientras se ejecuta la app requiere un reinicio, que hace `--watch`, y una dependencia recompilada en su sitio requiere un `crossbind build`. Un comando que inicia Node por sí mismo toma los hooks como `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"`.',
    'Files and threads': 'Archivos e hilos',
    '`m.FS` is the host filesystem: C++ opens real paths, relative to `process.cwd()`, and `/memfs/` is in memory. Data files a library reads land in `dist/data`; ship them with the loader. Build with `-t mt` for a multithreaded module, which Node runs with no setup, though its first `initNative()` takes longer while the worker threads start; `dist/node/wasm.mjs` covers the single-threaded build only.':
        '`m.FS` es el sistema de archivos del equipo: C++ abre rutas reales, relativas a `process.cwd()`, y `/memfs/` está en memoria. Los archivos de datos que lee una biblioteca terminan en `dist/data`; inclúyelos con el cargador. Compila con `-t mt` para un módulo multihilo, que Node ejecuta sin configuración, aunque su primer `initNative()` tarda más mientras arrancan los hilos del worker; `dist/node/wasm.mjs` solo cubre la compilación de un solo hilo.',
    'An addon is native code inside the Node process: a `.node` file per platform and architecture, and a CommonJS loader that picks the right one (on Linux, also by C library).':
        'Un complemento es código nativo dentro del proceso de Node: un archivo `.node` por plataforma y arquitectura, y un cargador CommonJS que elige el correcto (en Linux, también según la biblioteca de C).',
    Prebuilt: 'Precompilado',
    'Each library publishes its addon prebuilt as `@crossbind/extension-<name>-standalone-napi`: no build, no Docker, no crossbind. npm installs only the addon for the machine. These packages need Node.js 22.12 or later.':
        'Cada biblioteca publica su complemento precompilado como `@crossbind/extension-<name>-standalone-napi`: sin compilación, sin Docker, sin crossbind. npm instala solo el complemento para el equipo. Estos paquetes necesitan Node.js 22.12 o posterior.',
    'Your own addon': 'Tu propio complemento',
    "Build one when the app has C++ of its own. Install the Node-API host next to `crossbind`, keep `outDir: 'dist'` in the config, and build this machine's platform with `-p host`:":
        "Compila uno cuando la app tiene C++ propio. Instala el host de Node-API junto a `crossbind`, mantén `outDir: 'dist'` en la configuración y compila para la plataforma de este equipo con `-p host`:",
    'That writes an addon per architecture (such as `dist/my-app.darwin-arm64.node`), the loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` with every bound name, and library data files in `dist/data`; a debug build (`-b debug`) writes `my-app.native.debug.cjs` and `.debug.node` addons. A library needs its desktop packages, such as `@crossbind/extension-zlib-linux`, which `crossbind add -p` installs; see [Prebuilt libraries](/guide/prebuilt-libraries/).':
        'Eso escribe un complemento por arquitectura (como `dist/my-app.darwin-arm64.node`), el cargador `dist/my-app.native.cjs`, `dist/node/napi.mjs` con cada nombre expuesto y los archivos de datos de las bibliotecas en `dist/data`; una compilación de depuración (`-b debug`) escribe `my-app.native.debug.cjs` y complementos `.debug.node`. Una biblioteca necesita sus paquetes de escritorio, como `@crossbind/extension-zlib-linux`, que instala `crossbind add -p`; consulta [Bibliotecas precompiladas](/guide/prebuilt-libraries/).',
    'The import hooks work the same way: with `@crossbind/core-embind-napi` installed, `crossbind/node/dev` builds the addon instead of the wasm, and a deployed app starts with `--import ./dist/node/napi.register.mjs`.':
        'Los hooks de importación funcionan igual: con `@crossbind/core-embind-napi` instalado, `crossbind/node/dev` compila el complemento en lugar del wasm, y una app desplegada arranca con `--import ./dist/node/napi.register.mjs`.',
    'Runs on': 'Se ejecuta en',
    "a Mac with Xcode's command line tools": 'macOS con las herramientas de línea de comandos de Xcode',
    'macOS 11 or later': 'macOS 11 o posterior',
    'any host, in Docker': 'cualquier equipo, en Docker',
    'glibc 2.28 or later': 'glibc 2.28 o posterior',
    'musl 1.2.5 or later (Alpine 3.21 and newer)': 'musl 1.2.5 o posterior (Alpine 3.21 y más recientes)',
    'Windows 10 or later': 'Windows 10 o posterior',
    "`-p host` picks this machine's platform (on Linux, `linux` or `linuxmusl` by its C library); `-p macos,linux,linuxmusl,windows` builds all four, each for arm64 and x64. A Mac builds its own addons without Docker.":
        '`-p host` elige la plataforma de este equipo (en Linux, `linux` o `linuxmusl` según su biblioteca de C); `-p macos,linux,linuxmusl,windows` compila las cuatro, cada una para arm64 y x64. Un Mac compila sus propios complementos sin Docker.',
    "A Linux or Windows addon carries its C++ runtime; a macOS addon uses the system's. A Windows addon also carries parts of the mingw-w64 runtime and winpthreads, whose licenses ask for their notices when you distribute it: `crossbind licenses --platform windows --notices` lists them.":
        'Un complemento de Linux o de Windows lleva su tiempo de ejecución de C++; un complemento de macOS usa el del sistema. Un complemento de Windows también lleva partes del tiempo de ejecución de mingw-w64 y winpthreads, cuyas licencias piden sus avisos cuando lo distribuyes: `crossbind licenses --platform windows --notices` los enumera.',
    "Rust, a `.rs` file or a `cargo:` crate, builds in Docker for Linux and Windows. A macOS addon builds it with this machine's Rust and the cargo target of each architecture, as `rustup target add x86_64-apple-darwin` on an arm64 Mac.":
        'Rust, un archivo `.rs` o un crate `cargo:`, se compila en Docker para Linux y Windows. Un complemento de macOS lo compila con el Rust de este equipo y el destino de cargo de cada arquitectura, como `rustup target add x86_64-apple-darwin` en un Mac arm64.',
    'Publish addons as packages': 'Publicar complementos como paquetes',
    'To publish a library so that npm installs only the addon a machine needs, split it as the `@crossbind/extension-<name>-standalone-napi` packages are:':
        'Para publicar una biblioteca de modo que npm instale solo el complemento que necesita cada equipo, divídela como están divididos los paquetes `@crossbind/extension-<name>-standalone-napi`:',
    'One package per platform you publish for, named `<package>-<platform>-<arch>`, as `my-lib-linux-x64`. It sets `os`, `cpu` and, on Linux, `libc`, points `main` at its addon in `dist`, and builds it itself: `crossbind build -p linux -a x64 -o node-addon -b release`. Its `crossbind.config.js` binds what the package users install binds.':
        'Un paquete por cada plataforma para la que publicas, llamado `<package>-<platform>-<arch>`, como `my-lib-linux-x64`. Define `os`, `cpu` y, en Linux, `libc`, apunta `main` a su complemento en `dist` y lo compila él mismo: `crossbind build -p linux -a x64 -o node-addon -b release`. Su `crossbind.config.js` expone lo mismo que expone el paquete que se instala.',
    'The package users install lists those in `optionalDependencies`. Its build, `crossbind build -p <platforms> -o node-addon -b release`, links no addon: it writes the loader, `dist/node/napi.mjs` with its types, and the data.':
        'El paquete que se instala los enumera en `optionalDependencies`. Su compilación, `crossbind build -p <platforms> -o node-addon -b release`, no enlaza ningún complemento: escribe el cargador, `dist/node/napi.mjs` con sus tipos, y los datos.',
    "List as many platforms as you publish for. On a machine none of them covers, `initNative()` rejects, naming the platforms the package has addons for. `crossbind licenses -o node --package`, with `--platform <platform>` for one platform, writes each package's `LICENSE`, `sbom.cdx.json` and `license` field.":
        'Enumera tantas plataformas como aquellas para las que publicas. En un equipo que ninguna cubre, `initNative()` se rechaza, nombrando las plataformas para las que el paquete tiene complementos. `crossbind licenses -o node --package`, con `--platform <platform>` para una plataforma, escribe el `LICENSE`, el `sbom.cdx.json` y el campo `license` de cada paquete.',
    Limits: 'Límites',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker; `initNative()` there rejects with an error.':
        '**Un entorno de Node por proceso.** El complemento no se puede volver a cargar en un worker de `worker_threads`; allí `initNative()` se rechaza con un error.',
    '**A Linux addon loads only on the C library it was built for.** Ship both `linux` and `linuxmusl` when the app may run on Alpine; the loader picks between them, while a glibc addon loaded by hand under musl crashes the process.':
        '**Un complemento de Linux solo se carga con la biblioteca de C para la que se compiló.** Incluye tanto `linux` como `linuxmusl` cuando la app pueda ejecutarse en Alpine; el cargador elige entre ellos, mientras que un complemento de glibc cargado a mano con musl hace fallar el proceso.',
    '**The browser build does not run in Node.** A `-o browser` loader is built for the web only; build with `-o node`.':
        '**La compilación para el navegador no se ejecuta en Node.** Un cargador `-o browser` solo está hecho para la web; compila con `-o node`.',
    'Complete apps: {wasm}, {native} and {standalone}. Each is also a template: `{create} my-app Backend Node.js WebAssembly`, with `Node-API` or `Standalone` as the last word.':
        'Apps completas: {wasm}, {native} y {standalone}. Cada una también es una plantilla: `{create} my-app Backend Node.js WebAssembly`, con `Node-API` o `Standalone` como última palabra.',
    Output: 'Salida',
    Files: 'Archivos',
    Platform: 'Plataforma',
};
