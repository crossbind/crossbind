// The guide's "Introduction" page (src/guide/pages/introduction.js) in Spanish, keyed by its English.
export default {
    Introduction: 'Introducción',
    'What crossbind does, what one import buys you, and where the output runs.':
        'Qué hace crossbind, qué te da una sola importación y dónde se ejecuta el resultado.',
    'crossbind compiles C++ and Rust into WebAssembly, Node-API addons and native iOS and Android libraries, and hands them to JavaScript as an ordinary module. You import a header; the bindings are generated from it. The same sources also build into apps around a page of yours, and into executables that need no JavaScript.':
        'crossbind compila C++ y Rust a WebAssembly, complementos de Node-API y bibliotecas nativas de iOS y Android, y se los entrega a JavaScript como un módulo más. Importas un archivo de encabezado; los bindings se generan a partir de él. El mismo código fuente también se compila en apps alrededor de una página tuya, y en ejecutables que no necesitan JavaScript.',
    'No glue code, no second build system. Whatever the header declares (functions, classes, inheritance, overloads, vectors, maps, enums) shows up in JavaScript under the same names.':
        'Sin código de unión, sin un segundo sistema de compilación. Lo que declara el archivo de encabezado (funciones, clases, herencia, sobrecargas, vectores, mapas, enums) aparece en JavaScript con los mismos nombres.',
    'One import, no glue': 'Una importación, sin código de unión',
    'Put your C++ in `src/native` and import the header from JavaScript. Call `initNative()` once; after it resolves, everything the header declares is callable. In a browser the module runs in a Web Worker by default, so calls return promises.':
        'Pon tu C++ en `src/native` e importa el archivo de encabezado desde JavaScript. Llama a `initNative()` una vez; cuando se resuelve, todo lo que declara el archivo de encabezado se puede llamar. En un navegador el módulo se ejecuta por defecto en un Web Worker, así que las llamadas devuelven promesas.',
    'Rust works the same way: import a `.rs` file of the app, or a crates.io crate with `cargo:`. See [Rust](/guide/rust/).':
        'Rust funciona igual: importa un archivo `.rs` de la app, o un crate de crates.io con `cargo:`. Consulta [Rust](/guide/rust/).',
    'Libraries you do not have to build': 'Bibliotecas que no tienes que compilar',
    '16 C and C++ libraries ship prebuilt as `@crossbind/extension-<name>`: GDAL, OpenSSL, SQLite, GEOS, PROJ and more, built from upstream sources at pinned versions. Install the variant for your platform and import its header; only your own code, the bindings and the final link are compiled.':
        'Hay 16 bibliotecas de C y C++ precompiladas como `@crossbind/extension-<name>`: GDAL, OpenSSL, SQLite, GEOS, PROJ y más, compiladas a partir de fuentes upstream en versiones fijadas. Instala la variante para tu plataforma e importa su archivo de encabezado; solo se compilan tu propio código, los bindings y el enlace final.',
    'One `initNative()` covers every header you import. More in [Prebuilt libraries](/guide/prebuilt-libraries/); every library is listed under [Libraries](/extensions/#libraries).':
        'Un solo `initNative()` cubre todos los archivos de encabezado que importas. Más en [Bibliotecas precompiladas](/guide/prebuilt-libraries/); todas las bibliotecas aparecen en [Bibliotecas](/extensions/#libraries).',
    'The same import reaches two registries: a Rust crate from [crates.io](/guide/crates-io/) with `cargo:`, and a C or C++ package from [ConanCenter](/guide/conan/) with `conan:`.':
        'La misma importación llega a dos registros: un crate de Rust de [crates.io](/guide/crates-io/) con `cargo:`, y un paquete de C o C++ de [ConanCenter](/guide/conan/) con `conan:`.',
    'Where the output runs': 'Dónde se ejecuta el resultado',
    'What is produced': 'Qué se genera',
    '[Browser](/guide/browser/)': '[Navegador](/guide/browser/)',
    'WebAssembly and a JavaScript loader, through your bundler':
        'WebAssembly y un cargador de JavaScript, a través de tu empaquetador',
    '[Node.js](/guide/node/)': '[Node.js](/guide/node/)',
    'WebAssembly, or a native Node-API addon': 'WebAssembly, o un complemento nativo de Node-API',
    '[Edge](/guide/edge/)': '[Edge](/guide/edge/)',
    'WebAssembly for Cloudflare Workers, or a `wasi:http` component':
        'WebAssembly para Cloudflare Workers, o un componente `wasi:http`',
    '[Electron](/guide/electron/)': '[Electron](/guide/electron/)',
    'The Node-API addon, loaded in the main process': 'El complemento de Node-API, cargado en el proceso principal',
    '[Apps](/guide/apps/)': '[Apps](/guide/apps/)',
    'A macOS, Linux, Windows, iOS or Android app around your page':
        'Una app de macOS, Linux, Windows, iOS o Android alrededor de tu página',
    '[React Native](/guide/react-native/)': '[React Native](/guide/react-native/)',
    'Native iOS and Android code over JSI, no wasm': 'Código nativo de iOS y Android sobre JSI, sin wasm',
    '[Executables](/guide/executables/)': '[Ejecutables](/guide/executables/)',
    'Native programs for macOS, Linux and Windows, or a WASI command':
        'Programas nativos para macOS, Linux y Windows, o un comando WASI',
    'Your JavaScript stays the same across these platforms; only the build target changes. Executables and `wasi:http` components run without a JavaScript host.':
        'Tu JavaScript sigue igual en todas estas plataformas; solo cambia el destino de compilación. Los ejecutables y los componentes `wasi:http` se ejecutan sin un host de JavaScript.',
    'What ends up in your bundle': 'Qué termina en tu bundle',
    'Only the code your imported headers reach is linked in: two functions of a large library cost those functions, not the whole library. Android is the exception: its builds link whole archives.':
        'Solo se enlaza el código al que llegan los archivos de encabezado que importas: dos funciones de una biblioteca grande cuestan esas dos funciones, no toda la biblioteca. Android es la excepción: sus compilaciones enlazan las bibliotecas estáticas completas.',
    'What you can tune: [Performance and size](/guide/performance/).':
        'Lo que puedes ajustar: [Rendimiento y tamaño](/guide/performance/).',
    'Two ways to use it': 'Dos formas de usarlo',
    '**Write C++ or Rust yourself.** Your own sources in `src/native`, imported by header. Best when the work belongs on the native side: a whole pipeline in one call.':
        '**Escribe C++ o Rust por tu cuenta.** Tu propio código fuente en `src/native`, importado por su archivo de encabezado. Lo mejor cuando el trabajo pertenece al lado nativo: todo un proceso en una sola llamada.',
    "**Call a prebuilt library from JavaScript.** Import the package's header and call it. The quickest start.":
        '**Llama a una biblioteca precompilada desde JavaScript.** Importa el archivo de encabezado del paquete y llámalo. La forma más rápida de empezar.',
    'Both use the same `initNative()` and mix freely in one project.':
        'Ambas usan el mismo `initNative()` y se combinan libremente en un proyecto.',
    'Build time and run time': 'Tiempo de compilación y tiempo de ejecución',
    'Two files and one call set crossbind up, each read at its own time:':
        'Dos archivos y una llamada configuran crossbind, cada uno leído en su propio momento:',
    "`crossbind.config.js`, read when you build, by `crossbind build` and your bundler's plugin: what to build, for which platforms, with which extensions. Every project has one: [crossbind.config.js](/reference/config/crossbind-config/).":
        '`crossbind.config.js`, que se lee al compilar, con `crossbind build` y el plugin de tu empaquetador: qué compilar, para qué plataformas y con qué extensiones. Todo proyecto tiene uno: [crossbind.config.js](/reference/config/crossbind-config/).',
    '`initNative(opts)`, called when your app runs: the worker, the files and the environment the module starts with. Every app calls it: [initNative()](/reference/js/init-native/).':
        '`initNative(opts)`, que se llama cuando se ejecuta tu app: el worker, los archivos y el entorno con los que arranca el módulo. Toda app la llama: [initNative()](/reference/js/init-native/).',
    '`library.recipe`, read when you build, only in a package that wraps a C or C++ library: [Library recipes](/reference/extension-api/libraries/).':
        '`library.recipe`, que se lee al compilar, solo en un paquete que envuelve una biblioteca de C o C++: [Recetas de bibliotecas](/reference/extension-api/libraries/).',
    "An option goes where it is read: `useWorker: true` in `crossbind.config.js` does nothing, as it is an option of `initNative()`. And `useWorker` and `threading: 'mt'` are separate choices: a worker without threads, or threads without a worker.":
        "Una opción va donde se lee: `useWorker: true` en `crossbind.config.js` no hace nada, ya que es una opción de `initNative()`. Y `useWorker` y `threading: 'mt'` son decisiones independientes: un worker sin hilos, o hilos sin worker.",
    'Why crossbind': 'Por qué crossbind',
    'Beneath the header import, crossbind distributes native libraries for JavaScript runtimes: versioned packages, binaries per target, their dependencies, build recipes and runtime adapters.':
        'Por debajo de la importación del archivo de encabezado, crossbind distribuye bibliotecas nativas para entornos de ejecución de JavaScript: paquetes con versiones, binarios por destino, sus dependencias, recetas de compilación y adaptadores de tiempo de ejecución.',
    '**Target-aware distribution.** One package family carries WebAssembly, iOS, Android, desktop and WASI variants, and each build takes only the one for its target.':
        '**Distribución según el destino.** Una familia de paquetes incluye variantes de WebAssembly, iOS, Android, escritorio y WASI, y cada compilación toma solo la de su destino.',
    '**Native dependency resolution.** Packages declare their native dependencies, so they are built and linked in the right order.':
        '**Resolución de dependencias nativas.** Los paquetes declaran sus dependencias nativas, así que se compilan y se enlazan en el orden correcto.',
    '**A reproducible package contract.** Library recipes pin upstream versions, source hashes and licenses.':
        '**Un contrato de paquete reproducible.** Las recetas de las bibliotecas fijan las versiones upstream, los hashes del código fuente y las licencias.',
    '**No hand-written binding glue.** Functions, classes, enums, containers and standard-library types bind from the header you already have.':
        '**Sin código de unión escrito a mano.** Las funciones, clases, enums, contenedores y tipos de la biblioteca estándar se exponen a JavaScript desde el archivo de encabezado que ya tienes.',
    '**C++ and Rust.** Import your own sources, a `cargo:` crate or a native package the same way.':
        '**C++ y Rust.** Importa de la misma forma tu propio código fuente, un crate `cargo:` o un paquete nativo.',
    '**First-party integrations and libraries.** Bundler plugins rebuild only what changed, and prebuilt libraries bring GDAL, SQLite, OpenSSL, GEOS, PROJ and more.':
        '**Integraciones y bibliotecas propias.** Los plugins de empaquetadores recompilan solo lo que cambió, y las bibliotecas precompiladas traen GDAL, SQLite, OpenSSL, GEOS, PROJ y más.',
    'When you may not need it': 'Cuándo puede que no lo necesites',
    'A narrower problem may have a simpler answer:': 'Un problema más acotado puede tener una respuesta más sencilla:',
    "A Node.js project whose Node-API packages already do what it needs can keep them: one of crossbind's libraries is no reason by itself to replace them.":
        'Un proyecto de Node.js cuyos paquetes de Node-API ya hacen lo que necesita puede conservarlos: una biblioteca de crossbind no es por sí sola motivo para reemplazarlos.',
    "An Electron app can stay on Electron and take its C++ through crossbind as a Node-API addon in its main process ([Electron](/guide/electron/)). A crossbind app runs its page in the system's webview, with no Node.js in it.":
        'Una app de Electron puede seguir en Electron y llevar su C++ a través de crossbind como un complemento de Node-API en su proceso principal ([Electron](/guide/electron/)). Una app de crossbind ejecuta su página en el webview del sistema, sin Node.js.',
    'A small C module for the browser alone may need only Emscripten.':
        'Un pequeño módulo de C solo para el navegador puede que solo necesite Emscripten.',
    'A service your app calls may be simpler than shipping a large native library to every client.':
        'Un servicio al que llame tu app puede ser más sencillo que distribuir una gran biblioteca nativa a cada cliente.',
    'Limits worth knowing': 'Límites que conviene conocer',
    'Browser OPFS needs `useWorker: true`: browsers give synchronous file access only in workers.':
        'OPFS en el navegador necesita `useWorker: true`: los navegadores solo dan acceso síncrono a archivos en los workers.',
    "Browser multithread builds (`runtime: 'mt'`) need COOP/COEP headers in production. The thread pool has two workers by default; its size is configurable.":
        "Las compilaciones multihilo para el navegador (`runtime: 'mt'`) necesitan los encabezados COOP/COEP en producción. El grupo de hilos tiene dos workers por defecto; su tamaño se puede configurar.",
    'Edge runtimes such as Cloudflare Workers run single-threaded with an in-memory filesystem: no workers, no OPFS.':
        'Los entornos de ejecución edge, como Cloudflare Workers, se ejecutan en un solo hilo con un sistema de archivos en memoria: sin workers ni OPFS.',
    'Android builds link whole archives: unused code is not dropped there.':
        'Las compilaciones de Android enlazan las bibliotecas estáticas completas: allí no se descarta el código sin usar.',
    'iOS and macOS builds need Xcode on a Mac, and iOS also CocoaPods. Rust for those platforms needs a local cargo. WASI commands need wasmtime on PATH.':
        'Las compilaciones de iOS y macOS necesitan Xcode en macOS, e iOS también CocoaPods. Rust para esas plataformas necesita cargo instalado localmente. Los comandos WASI necesitan wasmtime en el PATH.',
    'crossbind makes no general performance guarantee: speed depends on the workload, the runtime and the data that crosses the native boundary, and a hand-written loop in JIT JavaScript can match the same algorithm in Wasm. [Published comparisons](/compare/) include their method and raw results.':
        'crossbind no da ninguna garantía general de rendimiento: la velocidad depende de la carga de trabajo, del entorno de ejecución y de los datos que cruzan la frontera con el código nativo, y un bucle escrito a mano en JavaScript con JIT puede igualar el mismo algoritmo en Wasm. [Las comparativas publicadas](/compare/) incluyen su método y sus resultados sin procesar.',
    'crossbind 2.0 is in beta: prereleases carry no compatibility guarantee until the first stable release.':
        'crossbind 2.0 está en beta: las versiones preliminares no tienen garantía de compatibilidad hasta la primera versión estable.',
    'Every option and default is in [Configuration](/reference/config/crossbind-config/), [Runtime API](/reference/js/init-native/) and [CLI](/reference/cli/).':
        'Cada opción y cada valor predeterminado están en [Configuración](/reference/config/crossbind-config/), [Runtime API](/reference/js/init-native/) y [CLI](/reference/cli/).',
    'Where to next': 'Siguientes pasos',
    '[Quick start](/guide/quick-start/): from an empty folder to a running app.':
        '[Inicio rápido](/guide/quick-start/): de una carpeta vacía a una app en ejecución.',
    '[Tutorial](/tutorial/): short steps that run in your browser, with nothing to install.':
        '[Tutorial](/tutorial/): pasos cortos que se ejecutan en tu navegador, sin instalar nada.',
    '[C++](/guide/cpp/): the rules your headers follow, and the type table.':
        '[C++](/guide/cpp/): las reglas que siguen tus archivos de encabezado, y la tabla de tipos.',
    '[Troubleshooting](/guide/troubleshooting/): the most common errors and their fixes.':
        '[Solución de problemas](/guide/troubleshooting/): los errores más comunes y sus soluciones.',
    Guide: 'Guía',
    Platform: 'Plataforma',
};
