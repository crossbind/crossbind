// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Spanish, keyed by its English.
export default {
    Configuration: 'Configuración',
    'Set build defaults in crossbind.config.js or crossbind.config.mjs at the project root.':
        'Define los valores predeterminados de compilación en crossbind.config.js o crossbind.config.mjs en la raíz del proyecto.',
    'Set build defaults in `crossbind.config.js` or `crossbind.config.mjs` at the project root. The file exports one object. Runtime options belong to [initNative](/reference/js/init-native/).':
        'Define los valores predeterminados de compilación en `crossbind.config.js` o `crossbind.config.mjs` en la raíz del proyecto. El archivo exporta un objeto. Las opciones de ejecución pertenecen a [initNative](/reference/js/init-native/).',
    'A browser project': 'Un proyecto para navegador',
    'Project and extensions': 'Proyecto y extensiones',
    'Base name for files. Defaults to the package name without its scope.':
        'Nombre base de los archivos. El valor predeterminado es el nombre del paquete sin su ámbito.',
    'An array of extension descriptors or a function of `{ platform }` that returns one. Import the package and call its default export with its options.':
        'Un array de descriptores de extensión o una función de `{ platform }` que devuelve uno. Importa el paquete y llama a su exportación predeterminada con sus opciones.',
    "Names of extensions to leave out, for example `['deb', 'zip']`. A required package can make that selection invalid.":
        "Nombres de las extensiones que se omiten, por ejemplo `['deb', 'zip']`. Un paquete requerido puede invalidar esa selección.",
    'Change [library settings](/reference/config/overrides/) by extension name.':
        'Cambia los [ajustes de una biblioteca](/reference/config/overrides/) por nombre de extensión.',
    Directories: 'Directorios',
    'One folder or a list of folders containing native sources. Paths are relative to the project.':
        'Una carpeta o una lista de carpetas con fuentes nativas. Las rutas son relativas al proyecto.',
    'Folder for the finished files. Defaults to `dist`. Use `release` for an app whose web tool writes to `dist`. The two directories must be separate, including through symlinks.':
        'Carpeta de los archivos terminados. El valor predeterminado es `dist`. Usa `release` para una app cuya herramienta web escribe en `dist`. Los dos directorios deben estar separados, también a través de enlaces simbólicos.',
    'C++ sources': 'Fuentes de C++',
    "Give the [C++ extension](/reference/extension-options/cpp/) any additional directories, for example `cpp({ headerDir: ['include'] })`.":
        "Da a la [extensión de C++](/reference/extension-options/cpp/) los directorios adicionales, por ejemplo `cpp({ headerDir: ['include'] })`.",
    Targets: 'Destinos',
    'A name or list. Built-in choices include `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` and `wasi-http`. Extensions can add outputs such as `app` and `react-native`.':
        'Un nombre o una lista. Entre las opciones integradas están `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` y `wasi-http`. Las extensiones pueden añadir salidas como `app` y `react-native`.',
    'List of platforms. Use `host` for this machine or choose `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` or `wasi`.':
        'Lista de plataformas. Usa `host` para este equipo o elige `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` o `wasi`.',
    'An architecture, an array or a function that selects architectures. A macOS app combines arm64 and x64 by default.':
        'Una arquitectura, un array o una función que selecciona arquitecturas. Una app de macOS combina arm64 y x64 de forma predeterminada.',
    'Select `st` or `mt`, or an array, for outputs that support a choice.':
        'Selecciona `st` o `mt`, o un array, para las salidas que admiten elegir.',
    'Settings that vary by target': 'Ajustes que varían según el destino',
    'The following settings also accept functions of the target. Returning `null` or `undefined` leaves a setting at its default for that target. Give a literal setting a value of the declared type.':
        'Los siguientes ajustes también aceptan funciones del destino. Devolver `null` o `undefined` deja el ajuste con su valor predeterminado para ese destino. Da a un ajuste literal un valor del tipo declarado.',
    'List of compiler arguments for project sources.':
        'Lista de argumentos del compilador para las fuentes del proyecto.',
    'List of linker arguments.': 'Lista de argumentos del enlazador.',
    'Map environment names to string values.': 'Asigna valores de cadena a nombres de entorno.',
    'Map data files to their destinations in the build.':
        'Asigna los archivos de datos a sus destinos en la compilación.',
    "Names or prefixes ending in `*` to forward to WASI programs. Only the application project can opt into every variable with `['*']`.":
        "Nombres o prefijos terminados en `*` que se reenvían a los programas WASI. Solo el proyecto de la aplicación puede habilitar todas las variables con `['*']`.",
    'Apps and stores': 'Apps y tiendas',
    "Choose a tool by name when several have config files. For a custom build give a command array such as `['node', 'build.mjs']`.":
        "Elige una herramienta por nombre cuando varias tienen archivos de configuración. Para una compilación propia, indica un array de comando como `['node', 'build.mjs']`.",
    'List of store names to use by default for upload, release and store commands.':
        'Lista de nombres de tiendas que se usan de forma predeterminada en los comandos de subida, publicación y tienda.',
    'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).':
        'La extensión de salida declara lo que produce. Define la identidad y las opciones de presentación de la app en [app()](/reference/app/window/). Define los detalles de la biblioteca estática y de la receta de una biblioteca en [library](/reference/extension-api/libraries/).',
    'Type declarations': 'Declaraciones de tipos',
    'Use `sync` or `promise` for the generated declaration style. With `-sJSPI` in `linkFlags` it is `promise` by itself.':
        'Usa `sync` o `promise` como estilo de las declaraciones generadas. Con `-sJSPI` en `linkFlags` es `promise` por sí solo.',
    'License metadata': 'Metadatos de licencia',
    'Tag identifying the source revision in the license information.':
        'Etiqueta que identifica la revisión del código fuente en la información de licencia.',
    'Runtime settings': 'Ajustes de ejecución',
    'A build can target several platforms at once. [Select an output at the command line](/reference/cli/build/) to narrow it. Configure workers and files when you initialize the module.':
        'Una compilación puede tener varias plataformas como destino a la vez. [Selecciona una salida en la línea de comandos](/reference/cli/build/) para acotarla. Configura los workers y los archivos al inicializar el módulo.',
    none: 'ninguno',
    App: 'App',
    Export: 'Exportación',
};
