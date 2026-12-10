// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Spanish, keyed by its English.
export default {
    Configuration: 'Configuración',
    'Everything crossbind.config.js can declare, and how its paths resolve.':
        'Todo lo que puede declarar crossbind.config.js, y cómo se resuelven sus rutas.',
    '`crossbind.config.js` sits at your project root and configures the build. Runtime options go to `initNative(opts)` instead. Most projects need only the lines below.':
        '`crossbind.config.js` está en la raíz de tu proyecto y configura la compilación. Las opciones de tiempo de ejecución van en `initNative(opts)`. La mayoría de los proyectos solo necesitan las líneas de abajo.',
    'The minimum': 'Lo mínimo',
    'Always set paths.config': 'Define siempre paths.config',
    'Relative paths resolve from this file. Without it, a build started from another folder looks for your sources in the wrong place.':
        'Las rutas relativas se resuelven a partir de este archivo. Sin él, una compilación iniciada desde otra carpeta busca tu código fuente en el lugar equivocado.',
    'Identity and extensions': 'Identidad y extensiones',
    'Names the output, `lib<name>.a` and `<name>.xcframework`, and the browser folders `/opfs/<name>/` and `/memfs/<name>/`.':
        'Da nombre a la salida, `lib<name>.a` y `<name>.xcframework`, y a las carpetas del navegador `/opfs/<name>/` y `/memfs/<name>/`.',
    'your package name, else `crossbindsample`': 'el nombre de tu paquete; si no, `crossbindsample`',
    "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threads/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/). An extension may also be written in the config itself, as an object of the shape a package's `crossbind.extension.js` gives ([Descriptor and roles](/reference/extension-api/descriptor/)).":
        'Bibliotecas, fuentes de paquetes, lenguajes y las extensiones de una app, cada una el `crossbind.extension.js` de su paquete llamado con sus opciones, que `crossbind add` instala e incluye. Las bibliotecas propias de una biblioteca llegan con ella, y una multihilo hace que tu compilación sea `mt` ([Hilos y workers](/guide/threads/#mt)). `cpp({ … })` expone a JavaScript tus propios archivos de encabezado de C y C++ ([más abajo](#cpp)), `cargo({ … })` contiene los crates que importa `cargo:` y `conan({ … })` los paquetes que importa `conan:`: consulta [Rust](/guide/rust/) y [Conan](/guide/conan/). Una extensión también puede escribirse en la propia configuración, como un objeto con la forma que da el `crossbind.extension.js` de un paquete ([Descriptor y roles](/reference/extension-api/descriptor/)).',
    "The libraries and extensions the project leaves out, by name: a library its graph would link, an extension the graph brings, or one of crossbind's own an app has, as `menu`, with what the page calls of it, its commands, stores and installers. An app option one of them reads stops the build. Read in the project being built alone.":
        'Las bibliotecas y extensiones que el proyecto deja fuera, por su nombre: una biblioteca que su grafo enlazaría, una extensión que trae el grafo, o una de las propias de crossbind que tiene una app, como `menu`, con lo que la página llama de ella, sus comandos, tiendas e instaladores. Una opción de app que lea una de ellas detiene la compilación. Solo se lee en el proyecto que se compila.',
    none: 'ninguno',
    "The libraries the project builds from source otherwise than their recipes say, by name, with the recipe's keys, as `zlib: { rebuild: true }` or `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }`: see [Rebuilding from source](/guide/prebuilt-libraries/#rebuild) and [Customizing a build](/guide/customizing-a-build/). A library's feature its author left out goes here too, as `gdal: { features: { gpsbabel: { getBuildParams } } }`, which the project turns on in gdal's call. Read in the project being built alone: in a library's own build, one that changes a dependency is reported, and stops the build npm runs before publishing.":
        "Las bibliotecas que el proyecto compila desde el código fuente de forma distinta a como dicen sus recetas, por su nombre, con las claves de la receta, como `zlib: { rebuild: true }` o `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }`: consulta [Recompilar desde el código fuente](/guide/prebuilt-libraries/#rebuild) y [Personalizar una compilación](/guide/customizing-a-build/). Aquí va también una feature de una biblioteca que su autor dejó fuera, como `gdal: { features: { gpsbabel: { getBuildParams } } }`, que el proyecto activa en la llamada de gdal. Solo se lee en el proyecto que se compila: en la compilación propia de una biblioteca, una que cambia una dependencia se notifica, y detiene la compilación que ejecuta npm antes de publicar.",
    "`crossbind add <package>` installs an extension and lists it in `extensions`; for a library it also installs the platform packages of the project's targets. The extensions an extension brings come with it, in one graph from this list, whose rules are in [The graph](/reference/extension-api/libraries/#the-graph).":
        '`crossbind add <package>` instala una extensión y la incluye en `extensions`; para una biblioteca, también instala los paquetes de plataforma de los destinos del proyecto. Las extensiones que trae una extensión llegan con ella, en un solo grafo a partir de esta lista, cuyas reglas están en [El grafo](/reference/extension-api/libraries/#the-graph).',
    "A library's features are its optional parts: a list turns them on, as `gdal({ features: ['jpeg2000'] })`, and `{ curl: false }` turns one off. A prebuilt that lacks what the graph asks for builds from source once, with what every declarer asked for.":
        "Las features de una biblioteca son sus partes opcionales: una lista las activa, como `gdal({ features: ['jpeg2000'] })`, y `{ curl: false }` desactiva una. Un precompilado al que le falta lo que pide el grafo se compila desde el código fuente una vez, con lo que pidió cada declarante.",
    "A package source takes its packages as its call's parameters: `conan` a version, a Conan range such as `'[>=1.3 <2]'` or `{ version, options }`, and `cargo` a version or `{ version, features, defaultFeatures }`, bringing `rust` with it. A library or an extension declares its own packages the same way, each source merges what it is handed, and the project decides where two disagree. An undeclared `conan:` or `cargo:` import stops the build. Their options: [conan()](/reference/extension-options/conan/) and [rust() and cargo()](/reference/extension-options/rust/).":
        "Una fuente de paquetes recibe sus paquetes como parámetros de su llamada: `conan`, una versión, un rango de Conan como `'[>=1.3 <2]'` o `{ version, options }`, y `cargo`, una versión o `{ version, features, defaultFeatures }`, que trae `rust` consigo. Una biblioteca o una extensión declara sus propios paquetes de la misma forma, cada fuente combina lo que recibe, y el proyecto decide cuando dos no coinciden. Una importación `conan:` o `cargo:` no declarada detiene la compilación. Sus opciones: [conan()](/reference/extension-options/conan/) y [rust() y cargo()](/reference/extension-options/rust/).",
    Paths: 'Rutas',
    'Always `import.meta.url`.': 'Siempre `import.meta.url`.',
    'The project root.': 'La raíz del proyecto.',
    'the folder of `config`, else the current folder': 'la carpeta de `config`; si no, la carpeta actual',
    'A root above the project, for a monorepo (see below).':
        'Una raíz por encima del proyecto, para un monorepo (ver más abajo).',
    'The C++ source roots, **an array**. Their order sets include precedence. `cpp()` finds headers and SWIG modules here unless its `paths` say otherwise.':
        'Las raíces del código fuente C++, **un array**. Su orden fija la precedencia de los includes. `cpp()` busca aquí los archivos de encabezado y los módulos de SWIG, salvo que sus `paths` digan otra cosa.',
    'The build cache.': 'La caché de compilación.',
    'The staging folder.': 'La carpeta de preparación.',
    'Where the built files go.': 'Adónde van los archivos compilados.',
    'the same as `build`': 'la misma que `build`',
    'The path of `CMakeLists.txt`. Set it only when your layout differs.':
        'La ruta de `CMakeLists.txt`. Defínela solo cuando tu estructura sea distinta.',
    'They resolve in this order:': 'Se resuelven en este orden:',
    'With `paths.config`, `paths.project` defaults to its folder.':
        'Con `paths.config`, `paths.project` es de forma predeterminada su carpeta.',
    'A `paths.project` given resolves to an absolute path.':
        'Un `paths.project` indicado se resuelve en una ruta absoluta.',
    'With neither, the project is the current folder.': 'Sin ninguno de los dos, el proyecto es la carpeta actual.',
    'Every other path, `base`, `cache`, `build`, `output`, `native` and `cmake`, then resolves against `paths.project`.':
        'Todas las demás rutas, `base`, `cache`, `build`, `output`, `native` y `cmake`, se resuelven después respecto a `paths.project`.',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker no ve nada por encima de la carpeta del proyecto. En un monorepo, apunta `base` a la raíz del repositorio:',
    'C and C++ headers': 'Archivos de encabezado de C y C++',
    "Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries' headers lists nothing more. Its settings are its call's:":
        'Tus propios archivos de encabezado se exponen a JavaScript mediante `cpp`, de `@crossbind/extension-cpp`, que `crossbind add @crossbind/extension-cpp` instala e incluye. Una biblioteca que incluye archivos de encabezado lo trae consigo, así que un proyecto que solo importa los archivos de encabezado de sus bibliotecas no incluye nada más. Sus ajustes son las opciones de su llamada:',
    '[cpp()](/reference/extension-options/cpp/) lists every option, with its default.':
        '[cpp()](/reference/extension-options/cpp/) enumera todas las opciones, con su valor predeterminado.',
    Target: 'Destino',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threads/).":
        "`target` limita lo que se compila. La mayoría de los proyectos solo definen `runtime`: `'st'` (el predeterminado) o `'mt'`. `mt` exige más del entorno; consulta [Hilos y workers](/guide/threads/).",
    "`'st'`, single-threaded, or `'mt'`, multithreaded wasm, which needs `SharedArrayBuffer`, and so COOP/COEP headers, in a browser's production ([Threads and workers](/guide/threads/)). A library of `extensions` that is `'mt'` makes it `'mt'`.":
        "`'st'`, de un solo hilo, o `'mt'`, wasm multihilo, que necesita `SharedArrayBuffer` y, por tanto, encabezados HTTP COOP/COEP en la producción de un navegador ([Hilos y workers](/guide/threads/)). Una biblioteca de `extensions` que es `'mt'` lo convierte en `'mt'`.",
    "The binary a build makes: `'browser'`, `'edge'`, `'node'`, `'native'`, `'wasi'`, `'http'` or `'app'`. Usually unset: the bundler plugins pick their own, and on the command line `-e` picks one or more and wins over this. With neither, `crossbind build` makes only the static archives in `<paths.output>/prebuilt/<target>/`. `'node'` is a wasm module under `-p wasm` and a Node-API addon under `-p darwin`, `linux`, `linuxmusl` or `win32`, and `'native'` an executable on those four. Under `-p wasi`, `'wasi'` is a command and `'http'` a wasi:http service component ([Executables and WASI](/guide/executables/)). `'app'` is an app's host under `-p darwin` or `linux`, an Xcode project under `-p ios` and a Gradle project under `-p android`; set here, it also makes the Vite plugin's build the app's ([Apps](/guide/apps/)).":
        "El binario que crea una compilación: `'browser'`, `'edge'`, `'node'`, `'native'`, `'wasi'`, `'http'` o `'app'`. Normalmente no se define: los plugins de empaquetadores eligen el suyo, y en la línea de comandos `-e` elige uno o varios y tiene prioridad sobre esto. Sin ninguno de los dos, `crossbind build` crea solo las bibliotecas estáticas de `<paths.output>/prebuilt/<target>/`. `'node'` es un módulo wasm con `-p wasm` y un complemento de Node-API con `-p darwin`, `linux`, `linuxmusl` o `win32`, y `'native'`, un ejecutable en esos cuatro. Con `-p wasi`, `'wasi'` es un comando y `'http'`, un componente de servicio wasi:http ([Ejecutables y WASI](/guide/executables/)). `'app'` es el host de una app con `-p darwin` o `linux`, un proyecto de Xcode con `-p ios` y un proyecto de Gradle con `-p android`; definido aquí, también hace que la compilación del plugin de Vite sea la de la app ([Apps](/guide/apps/)).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'Ajustes solo para algunos destinos. Una entrada se aplica cuando cada campo que define (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) coincide con el destino.',
    'An entry applies where each of these it sets matches:':
        'Una entrada se aplica donde coincide cada uno de estos que define:',
    "`'wasm'`, `'wasi'`, `'android'`, `'ios'`, `'darwin'`, `'linux'`, `'linuxmusl'` or `'win32'`":
        "`'wasm'`, `'wasi'`, `'android'`, `'ios'`, `'darwin'`, `'linux'`, `'linuxmusl'` o `'win32'`",
    "`'wasm32'`, `'wasm64'`, `'arm64-v8a'`, `'x86_64'`, `'iphoneos'`, `'iphonesimulator'`, `'arm64'` or `'x64'`":
        "`'wasm32'`, `'wasm64'`, `'arm64-v8a'`, `'x86_64'`, `'iphoneos'`, `'iphonesimulator'`, `'arm64'` o `'x64'`",
    "`'st'` or `'mt'`": "`'st'` o `'mt'`",
    "`'release'` or `'debug'`": "`'release'` o `'debug'`",
    "`'browser'`, `'node'` or `'edge'`": "`'browser'`, `'node'` o `'edge'`",
    'And its `specs`:': 'Y sus `specs`:',
    'Compiler flags for the sources crossbind compiles itself ([Override points](/reference/config/overrides/)).':
        'Flags del compilador para el código fuente que crossbind compila por su cuenta ([Puntos de sobrescritura](/reference/config/overrides/)).',
    '`-s` and `-O` flags for emcc, on wasm alone. They follow the default `-O3`, so `-Oz` or `-Os` wins.':
        'Flags `-s` y `-O` para emcc, solo en wasm. Van después del `-O3` predeterminado, así que `-Oz` o `-Os` tiene prioridad.',
    "Flags added to the link of a wasi command, on platform `'wasi'` alone ([Executables and WASI](/guide/executables/)).":
        "Flags añadidos al enlazado de un comando wasi, solo en la plataforma `'wasi'` ([Ejecutables y WASI](/guide/executables/)).",
    "The system libraries the native link of an addon, an executable or an app needs, on every platform but `'wasm'` and `'wasi'`. Dependencies' flags add up.":
        "Las bibliotecas del sistema que necesita el enlazado nativo de un complemento, un ejecutable o una app, en todas las plataformas salvo `'wasm'` y `'wasi'`. Los flags de las dependencias se suman.",
    "Environment variables of the running module. A value may be a function of `(state, target)`, and the app's value wins over a dependency's.":
        'Variables de entorno del módulo en ejecución. Un valor puede ser una función de `(state, target)`, y el valor de la app tiene prioridad sobre el de una dependencia.',
    "Data files bundled into the `.data` preload, as `{ 'src-dir': 'dest-dir' }`.":
        "Archivos de datos incluidos en la precarga `.data`, como `{ 'src-dir': 'dest-dir' }`.",
    '`.a` names left off the link line.': 'Nombres de `.a` que se dejan fuera de la línea de enlazado.',
    "On platform `'wasi'`, `env` and `data` are also the runtime contract of a `-bin` command's runner: data folders become `--dir` preopens, and `env` the guest's environment, where `_CROSSBIND_DATA_PATH_` stands for the mounted `/data`.":
        "En la plataforma `'wasi'`, `env` y `data` son también el contrato de tiempo de ejecución del ejecutor de un comando `-bin`: las carpetas de datos se convierten en directorios preabiertos con `--dir`, y `env`, en el entorno del invitado, donde `_CROSSBIND_DATA_PATH_` representa el `/data` montado.",
    'Its most common use, shipping data files, has its own page: [Data files](/guide/data-files/).':
        'Su uso más común, incluir archivos de datos, tiene su propia página: [Archivos de datos](/guide/data-files/).',
    App: 'App',
    "`app()` in `extensions` describes an app (`target: { runtimeEnv: 'app' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [App settings](/reference/app/window/) lists every option. `extensions` lists the app's other extensions as well, each called with its options, as `updater({ url, publicKey })`.":
        "`app()` en `extensions` describe una app (`target: { runtimeEnv: 'app' }`) con sus opciones: su nombre, id, icono y ventana, los enlaces que la abren y los motivos que da para los dispositivos. [Ajustes de la app](/reference/app/window/) enumera cada opción. `extensions` enumera también las demás extensiones de la app, cada una llamada con sus opciones, como `updater({ url, publicKey })`.",
    'An option given to `app()` that neither crossbind nor an extension the config lists reads stops the build.':
        'Una opción pasada a `app()` que no lee ni crossbind ni ninguna extensión que incluya la configuración detiene la compilación.',
    Export: 'Exportación',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` solo importa cuando publicas un paquete: describe lo que reciben quienes lo usan.',
    "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing-a-library/#rust)).":
        "`'cmake'` para C y C++. Un crate de Rust incluye en su lugar `rust({ crate: '.' })` en sus `extensions` ([Publicar paquetes](/guide/publishing-a-library/#rust)).",
    'The `.a` basenames the build makes, one per entry.':
        'Los nombres base de los `.a` que genera la compilación, uno por entrada.',
    'The include and library folder names inside `dist`.':
        'Los nombres de las carpetas de includes y de bibliotecas dentro de `dist`.',
    "By default only the generated bridge archive links whole, and every other archive is cut down to what the bridge reaches. `true` links every archive whole: on an app, the older layout; in a package's own config, for members that register themselves from static initializers and must never be dropped.":
        'De forma predeterminada, solo la biblioteca estática del puente generado se enlaza entera, y cualquier otra biblioteca estática se reduce a lo que alcanza el puente. `true` enlaza enteras todas las bibliotecas estáticas: en una app, la disposición antigua; en la configuración propia de un paquete, para miembros que se registran desde inicializadores estáticos y nunca deben descartarse.',
    'A library of its own C++:': 'Una biblioteca con su propio C++:',
    'TypeScript output': 'Salida de TypeScript',
    "`'sync'` types the bindings as they are. `'promise'` wraps every generated return type in `Promise<...>`, for an app that runs with `initNative({ useWorker: true })`, or another async bridge, where every call resolves later. Constructors stay typed as sync either way: write `await new X(...)`, which does nothing on a sync runtime and is needed under a worker ([TypeScript](/reference/js/typescript/)).":
        "`'sync'` tipa los bindings tal como son. `'promise'` envuelve cada tipo de retorno generado en `Promise<...>`, para una app que se ejecuta con `initNative({ useWorker: true })`, u otro puente asíncrono, donde cada llamada se resuelve más tarde. Los constructores siguen tipados como síncronos en ambos casos: escribe `await new X(...)`, que no hace nada en un entorno de ejecución síncrono y es necesario detrás de un worker ([TypeScript](/reference/js/typescript/)).",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'Para quienes crean paquetes: escribe un `.d.ts` sobre los archivos de encabezado públicos y configura `package.json`, para que las importaciones de `<pkg>/<any>.h` tengan tipos.',
    'The rest': 'El resto',
    "The endings of C and C++ sources; those of headers and SWIG modules are cpp's ([above](#cpp)).":
        'Las extensiones de los archivos de código fuente de C y C++; las de los archivos de encabezado y los módulos de SWIG son las de cpp ([más arriba](#cpp)).',
    'Do not set it here: build hooks live in [crossbind.build.js](/reference/config/crossbind-build/), which is merged in.':
        'No lo definas aquí: los hooks de compilación viven en [crossbind.build.js](/reference/config/crossbind-build/), que se combina con este archivo.',
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        'Sustituye la comprobación de si un destino está habilitado, que por defecto pregunta si existe su salida.',
    "The git tag a published package's source is at, which the relinking steps of an LGPL library link to, as `{repository}/tree/{tag}`. `{name}` and `{version}` are the package's own; a project that tags each release once writes `'v{version}'`. The tag must exist where the repository is public.":
        "La etiqueta de git en la que está el código fuente de un paquete publicado, a la que enlazan los pasos de reenlazado de una biblioteca LGPL, como `{repository}/tree/{tag}`. `{name}` y `{version}` son los del propio paquete; un proyecto que etiqueta cada versión una vez escribe `'v{version}'`. La etiqueta tiene que existir donde el repositorio es público.",
    'The project\'s own WASI command as an npm command: `bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }` makes the `main()` of `src/native`, which `crossbind build -p wasi -e wasi` builds, the npm command `wordfreq-wasi`. It needs `paths: { output: \'dist\' }` and, in `package.json`, `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }` ([Executables and WASI](/guide/executables/)).':
        'El propio comando WASI del proyecto como comando de npm: `bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }` convierte el `main()` de `src/native`, que compila `crossbind build -p wasi -e wasi`, en el comando de npm `wordfreq-wasi`. Necesita `paths: { output: \'dist\' }` y, en `package.json`, `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }` ([Ejecutables y WASI](/guide/executables/)).',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see [Override points](/reference/config/overrides/).':
        'Los ajustes del equipo (ejecutor, equipo de desarrollo de Xcode, wasi-sdk local) viven en `~/.crossbind/config.json`, nunca en la configuración del proyecto. Cuando más de una capa puede cambiar un ajuste, usa la más alta: consulta [Puntos de sobrescritura](/reference/config/overrides/).',
    'Not in this file: runtime options': 'No va en este archivo: las opciones de tiempo de ejecución',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        '`useWorker: true` en `crossbind.config.js` no hace nada. Las opciones de tiempo de ejecución van en `initNative`:',
    'Every option is in [Runtime API](/reference/js/init-native/#options). The ones that change behavior most: [Threads and workers](/guide/threads/) and [Files](/guide/files/).':
        'Todas las opciones están en [Runtime API](/reference/js/init-native/#options). Las que más cambian el comportamiento: [Hilos y workers](/guide/threads/) y [Archivos](/guide/files/).',
};
