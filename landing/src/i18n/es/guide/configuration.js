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
    'Identity and dependencies': 'Identidad y dependencias',
    'Names the output (`lib<name>.a`) and the browser folder `/opfs/<name>/`.':
        'Da nombre a la salida (`lib<name>.a`) y a la carpeta del navegador `/opfs/<name>/`.',
    'your package name': 'el nombre de tu paquete',
    "Other packages' configs, each imported from a platform variant such as `@crossbind/port-*-wasm/crossbind.config.js`, one per platform you build. Their own dependencies come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threading/#mt)).":
        'Las configuraciones de otros paquetes, cada una importada de una variante de plataforma como `@crossbind/port-*-wasm/crossbind.config.js`, una por cada plataforma para la que compilas. Sus propias dependencias se incluyen, y una multihilo hace que tu compilación sea `mt` ([Hilos y workers](/guide/threading/#mt)).',
    'What the project takes from outside npm: `packages.cargo` holds the crates `cargo:` imports (crate name and Cargo dependency spec), `packages.conan` the packages `conan:` imports. See [Rust](/guide/rust/) and [Conan](/guide/conan/).':
        'Lo que el proyecto toma de fuera de npm: `packages.cargo` contiene los crates que importa `cargo:` (nombre del crate y especificación de dependencia de Cargo), y `packages.conan`, los paquetes que importa `conan:`. Consulta [Rust](/guide/rust/) y [Conan](/guide/conan/).',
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
    'Set them only when your layout differs.': 'Defínelas solo cuando tu estructura sea distinta.',
    'derived from `native`': 'derivada de `native`',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker no ve nada por encima de la carpeta del proyecto. En un monorepo, apunta `base` a la raíz del repositorio:',
    Target: 'Destino',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threading/).":
        "`target` limita lo que se compila. La mayoría de los proyectos solo definen `runtime`: `'st'` (el predeterminado) o `'mt'`. `mt` exige más del entorno; consulta [Hilos y workers](/guide/threading/).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'Ajustes solo para algunos destinos. Una entrada se aplica cuando cada campo que define (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) coincide con el destino.',
    'Its most common use, shipping data files, has its own page: [Data files](/guide/assets/).':
        'Su uso más común, incluir archivos de datos, tiene su propia página: [Archivos de datos](/guide/assets/).',
    App: 'App',
    "`app` describes an app (`target: { runtimeEnv: 'app' }`): its name, id, icon and window, the links that open it, the reasons it gives for devices, and its updates. [Apps](/guide/apps/#config) lists every key. `extensions` lists the app's extensions, each from its package's `crossbind.extension.js`.":
        "`app` describe una app (`target: { runtimeEnv: 'app' }`): su nombre, su ID, su icono y su ventana, los enlaces que la abren, los motivos que da para acceder a los dispositivos y sus actualizaciones. [Apps](/guide/apps/#config) enumera todas las claves. `extensions` enumera las extensiones de la app, cada una desde el `crossbind.extension.js` de su paquete.",
    Export: 'Exportación',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` solo importa cuando publicas un paquete: describe lo que reciben quienes lo usan.',
    "`'cmake'` for C and C++, or `'cargo'` for a Rust crate built per platform.":
        "`'cmake'` para C y C++, o `'cargo'` para un crate de Rust compilado por plataforma.",
    '`cargo` only: the folder that holds `Cargo.toml`.': 'Solo `cargo`: la carpeta que contiene `Cargo.toml`.',
    'The `.a` basenames the build makes, one per entry.':
        'Los nombres base de los `.a` que genera la compilación, uno por entrada.',
    'The include and library folder names inside `dist`.':
        'Los nombres de las carpetas de includes y de bibliotecas dentro de `dist`.',
    'Extra `Vec<T>` classes to expose without touching the Rust source.':
        'Clases `Vec<T>` adicionales que exponer sin tocar el código fuente de Rust.',
    'Links every archive whole instead of dropping unused code. Use it only when members register themselves from static initializers.':
        'Enlaza cada biblioteca estática completa en lugar de descartar el código sin usar. Úsalo solo cuando los miembros se registran a sí mismos desde inicializadores estáticos.',
    'TypeScript output': 'Salida de TypeScript',
    "`'promise'` wraps every generated return type in `Promise<...>`, for worker runtimes.":
        "`'promise'` envuelve cada tipo de retorno generado en `Promise<...>`, para los entornos de ejecución con workers.",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'Para quienes crean paquetes: escribe un `.d.ts` sobre los archivos de encabezado públicos y configura `package.json`, para que las importaciones de `<pkg>/<any>.h` tengan tipos.',
    'The rest': 'El resto',
    'Which file extensions count as headers, sources and SWIG modules.':
        'Qué extensiones de archivo cuentan como archivos de encabezado, código fuente y módulos SWIG.',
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
