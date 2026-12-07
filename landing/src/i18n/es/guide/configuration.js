// The guide's "Configuration" page (src/guide/pages/configuration.js) in Spanish, keyed by its English.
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
    'Names the output (`lib<name>.a`) and the browser folder `/opfs/<name>/`.':
        'Da nombre a la salida (`lib<name>.a`) y a la carpeta del navegador `/opfs/<name>/`.',
    'your package name': 'el nombre de tu paquete',
    "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threading/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/).":
        'Bibliotecas, fuentes de paquetes, lenguajes y las extensiones de una app, cada una el `crossbind.extension.js` de su paquete llamado con sus opciones, que `crossbind add` instala e incluye. Las bibliotecas propias de una biblioteca llegan con ella, y una multihilo hace que tu compilación sea `mt` ([Hilos y workers](/guide/threading/#mt)). `cpp({ … })` expone a JavaScript tus propios archivos de encabezado de C y C++ ([más abajo](#cpp)), `cargo({ … })` contiene los crates que importa `cargo:` y `conan({ … })` los paquetes que importa `conan:`: consulta [Rust](/guide/rust/) y [Conan](/guide/conan/).',
    'A library rebuilt from source with other flags, and the libraries and extensions left out, read in the project being built alone: see [Rebuilding from source](/guide/libraries/#rebuild).':
        'Una biblioteca recompilada desde el código fuente con otros flags, y las bibliotecas y extensiones que se dejan fuera, leídas solo en el proyecto que se compila: consulta [Recompilar desde el código fuente](/guide/libraries/#rebuild).',
    Paths: 'Rutas',
    'Always `import.meta.url`.': 'Siempre `import.meta.url`.',
    'The project root.': 'La raíz del proyecto.',
    'the folder of `config`': 'la carpeta de `config`',
    'A root above the project, for a monorepo (see below).':
        'Una raíz por encima del proyecto, para un monorepo (ver más abajo).',
    'The C++ source roots, **an array**. Their order sets include precedence.':
        'Las raíces del código fuente C++, **un array**. Su orden fija la precedencia de los includes.',
    'The build cache.': 'La caché de compilación.',
    'The staging folder.': 'La carpeta de preparación.',
    'Where the built files go.': 'Adónde van los archivos compilados.',
    'the same as `build`': 'la misma que `build`',
    'Set it only when your layout differs.': 'Defínelo solo cuando tu estructura sea distinta.',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker no ve nada por encima de la carpeta del proyecto. En un monorepo, apunta `base` a la raíz del repositorio:',
    'C and C++ headers': 'Archivos de encabezado de C y C++',
    "Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries' headers lists nothing more. Its settings are its call's:":
        'Tus propios archivos de encabezado se exponen a JavaScript mediante `cpp`, de `@crossbind/extension-cpp`, que `crossbind add @crossbind/extension-cpp` instala e incluye. Una biblioteca que incluye archivos de encabezado lo trae consigo, así que un proyecto que solo importa los archivos de encabezado de sus bibliotecas no incluye nada más. Sus ajustes son las opciones de su llamada:',
    'The folders of your headers and of your SWIG modules (`.i`), relative to this file.':
        'Las carpetas de tus archivos de encabezado y de tus módulos SWIG (`.i`), relativas a este archivo.',
    'The endings of headers and of SWIG modules.': 'Las extensiones de los archivos de encabezado y de los módulos SWIG.',
    "Your libraries' headers a package binds whole into its Node.js addons, by path or by package name.":
        'Archivos de encabezado de tus bibliotecas que un paquete expone completos en sus addons de Node.js, por ruta o por nombre de paquete.',
    "What SWIG needs to read a library's headers, which the library gives cpp in its own `crossbind.extension.js` and which reach its headers alone: see [Publishing](/guide/publishing/#family).":
        'Lo que SWIG necesita para leer los archivos de encabezado de una biblioteca, que la biblioteca da a cpp en su propio `crossbind.extension.js` y que solo afecta a sus archivos de encabezado: consulta [Publicar paquetes](/guide/publishing/#family).',
    Target: 'Destino',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threading/).":
        "`target` limita lo que se compila. La mayoría de los proyectos solo definen `runtime`: `'st'` (el predeterminado) o `'mt'`. `mt` exige más del entorno; consulta [Hilos y workers](/guide/threading/).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'Ajustes solo para algunos destinos. Una entrada se aplica cuando cada campo que define (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) coincide con el destino.',
    'Its most common use, shipping data files, has its own page: [Data files](/guide/assets/).':
        'Su uso más común, incluir archivos de datos, tiene su propia página: [Archivos de datos](/guide/assets/).',
    App: 'App',
    "`app()` in `extensions` describes an app (`target: { runtimeEnv: 'app' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [Apps](/guide/apps/#config) lists every option. `extensions` lists the app's other extensions as well, each called with its options, as `updater({ url, publicKey })`.":
        "`app()` en `extensions` describe una app (`target: { runtimeEnv: 'app' }`) con sus opciones: su nombre, id, icono y ventana, los enlaces que la abren y los motivos que da para los dispositivos. [Apps](/guide/apps/#config) enumera cada opción. `extensions` enumera también las demás extensiones de la app, cada una llamada con sus opciones, como `updater({ url, publicKey })`.",
    Export: 'Exportación',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` solo importa cuando publicas un paquete: describe lo que reciben quienes lo usan.',
    "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing/#rust)).":
        "`'cmake'` para C y C++. Un crate de Rust incluye en su lugar `rust({ crate: '.' })` en sus `extensions` ([Publicar paquetes](/guide/publishing/#rust)).",
    'The `.a` basenames the build makes, one per entry.':
        'Los nombres base de los `.a` que genera la compilación, uno por entrada.',
    'The include and library folder names inside `dist`.':
        'Los nombres de las carpetas de includes y de bibliotecas dentro de `dist`.',
    'Links every archive whole instead of dropping unused code. Use it only when members register themselves from static initializers.':
        'Enlaza cada biblioteca estática completa en lugar de descartar el código sin usar. Úsalo solo cuando los miembros se registran a sí mismos desde inicializadores estáticos.',
    'TypeScript output': 'Salida de TypeScript',
    "`'promise'` wraps every generated return type in `Promise<...>`, for worker runtimes.":
        "`'promise'` envuelve cada tipo de retorno generado en `Promise<...>`, para los entornos de ejecución con workers.",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'Para quienes crean paquetes: escribe un `.d.ts` sobre los archivos de encabezado públicos y configura `package.json`, para que las importaciones de `<pkg>/<any>.h` tengan tipos.',
    'The rest': 'El resto',
    "Which file extensions count as C and C++ sources; those of headers and SWIG modules are cpp's ([above](#cpp)).":
        'Qué extensiones de archivo cuentan como código fuente de C y C++; las de los archivos de encabezado y los módulos SWIG son de cpp ([más arriba](#cpp)).',
    'Do not set it here: build hooks live in `crossbind.build.js`, which is merged in.':
        'No lo definas aquí: los hooks de compilación viven en `crossbind.build.js`, que se combina con este archivo.',
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        'Sustituye la comprobación de si un destino está habilitado, que por defecto pregunta si existe su salida.',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see the [override hierarchy](/guide/architecture/#overrides).':
        'Los ajustes locales (ejecutor, equipo de desarrollo de Apple, wasi-sdk local) viven en `~/.crossbind/config.json`, nunca en la configuración del proyecto. Cuando más de una capa puede cambiar un ajuste, usa la más alta: consulta la [jerarquía de sobrescritura](/guide/architecture/#overrides).',
    'Not in this file: runtime options': 'No va en este archivo: las opciones de tiempo de ejecución',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        '`useWorker: true` en `crossbind.config.js` no hace nada. Las opciones de tiempo de ejecución van en `initNative`:',
    'Every option is in [Runtime API](/guide/runtime-api/#options). The ones that change behavior most: [Threads and workers](/guide/threading/) and [Files](/guide/filesystem/).':
        'Todas las opciones están en [Runtime API](/guide/runtime-api/#options). Las que más cambian el comportamiento: [Hilos y workers](/guide/threading/) y [Archivos](/guide/filesystem/).',
};
