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
    QuickJS: 'QuickJS',
    'Use the [QuickJS extension](/extensions/quickjs/) to build a release executable on macOS or for Linux ARM64. Supply a Rust file, a C++ header with declarations in `quickjs_api`, or both. This example uses Rust on an Apple silicon Mac.':
        'Usa la [extensión de QuickJS](/extensions/quickjs/) para compilar un ejecutable en modo release en macOS o para Linux en ARM64. Indica un archivo de Rust, un archivo de encabezado de C++ con declaraciones en el espacio de nombres `quickjs_api` o ambos. Este ejemplo usa Rust en un Mac con chip de Apple.',
    'The script prints `42`. Each script runs in its own context. For C++ add `header` to `quickjs()` and list the source folders in `nativeDir`.':
        'El script imprime `42`. Cada script se ejecuta en su propio contexto. Para C++, añade `header` a la llamada a `quickjs()` y enumera las carpetas del código fuente en `nativeDir`.',
    'AWS Lambda': 'AWS Lambda',
    'The [Lambda extension](/extensions/lambda/) packages `index.mjs` as `index.handler`. Use `handler` to select a different source file. Omit `prebuilt` to [build from source](/guide/node/#functions).':
        'La [extensión de Lambda](/extensions/lambda/) empaqueta `index.mjs` con el punto de entrada `index.handler`. Usa `handler` para elegir otro archivo de origen. Omite `prebuilt` para [compilar desde el código fuente](/guide/node/#functions).',
    'For Lambda and Vercel, `prebuilt` is a directory relative to the project root. For each `{arch}`, include `<name>.linux-<arch>.node`, `<name>.native.cjs` and any `data/` files. Replace `<name>` with the project name.':
        'Para Lambda y Vercel, `prebuilt` indica un directorio relativo a la raíz del proyecto. Para cada `{arch}`, incluye `<name>.linux-<arch>.node`, `<name>.native.cjs` y los archivos que haya en `data/`. Sustituye `<name>` por el nombre del proyecto.',
    'Only handlers built with `prebuilt` can import bindings from the virtual module `crossbind/native`. Node.js cannot load it directly. These examples use an addon that exports `rustDouble`.':
        'Solo los manejadores compilados con `prebuilt` pueden importar enlaces del módulo virtual `crossbind/native`. Node.js no puede cargarlo directamente. Estos ejemplos usan un complemento que exporta `rustDouble`.',
    Vercel: 'Vercel',
    'The [Vercel extension](/extensions/vercel/) bundles the default export of `serve.mjs` for the Node.js runtime. Set `handler` to change the source file. Each architecture gets its own Build Output API v3 directory.':
        'La [extensión de Vercel](/extensions/vercel/) empaqueta la exportación predeterminada de `serve.mjs` para el entorno de ejecución de Node.js. Cambia el archivo de origen con `handler`. Cada arquitectura tiene su propio directorio de Build Output API v3.',
    'Raspberry Pi': 'Raspberry Pi',
    'The [Raspberry Pi extension](/extensions/raspberry-pi/) builds a fullscreen Linux ARM64 kiosk as a Debian package. `labwc: true` writes a separate `.labwc` snippet and leaves autostart unchanged. For an existing app with a bundler, use `piDeb()` and set `without` to `["deb", "tar-gz"]`.':
        'La [extensión de Raspberry Pi](/extensions/raspberry-pi/) crea un paquete Debian para un quiosco a pantalla completa en Linux ARM64. `labwc: true` escribe un fragmento en un archivo `.labwc` aparte y mantiene intacto el inicio automático. Si tu aplicación ya usa un empaquetador, usa `piDeb()` y asigna `["deb", "tar-gz"]` a `without`.',
    FreeBSD: 'FreeBSD',
    'The [FreeBSD extension](/extensions/freebsd/) uses Clang on FreeBSD amd64. To cross-compile, put `clang`, `clang++` and `ld.lld` on `PATH`. Set `CROSSBIND_FREEBSD_SYSROOT` or the `sysroot` option to the absolute path of an extracted FreeBSD 14.4 amd64 base system.':
        'La [extensión de FreeBSD](/extensions/freebsd/) usa Clang en FreeBSD amd64. Para la compilación cruzada, añade `clang`, `clang++` y `ld.lld` a `PATH`. Indica en `CROSSBIND_FREEBSD_SYSROOT` o en la opción `sysroot` la ruta absoluta al sistema base de FreeBSD 14.4 amd64 descomprimido.',
    'Fastly Compute': 'Fastly Compute',
    'The [Fastly extension](/extensions/fastly/) packages an HTTP handler locally. Match the project name in `fastly.toml`. A prebuilt Wasm module must export `_start` and import `fastly_http_resp.send_downstream`.':
        'La [extensión de Fastly](/extensions/fastly/) empaqueta un manejador HTTP de forma local. Usa el mismo nombre de proyecto en `fastly.toml`. Un módulo Wasm precompilado debe exportar `_start` e importar `fastly_http_resp.send_downstream`.',
    'Run `npx crossbind build` to create `handler.tar.gz`. To build from source, select `fastly-cpp` for `main.cpp` or `fastly-rust` for `main.rs` with `Cargo.toml` and `Cargo.lock`. Override these paths with `cpp` or `rust` and list additional source files in `inputs`.':
        'Ejecuta `npx crossbind build` para crear `handler.tar.gz`. Para compilar desde el código fuente, elige `fastly-cpp` para `main.cpp` o `fastly-rust` para `main.rs` junto con `Cargo.toml` y `Cargo.lock`. Puedes cambiar estas rutas con `cpp` o `rust`. Enumera los archivos fuente adicionales en `inputs`.',
    'Browser extensions': 'Extensiones de navegador',
    'The [browser extension package](/extensions/web-extension/) copies the files you list from `source`. Include a Manifest V3 popup and service worker. Firefox uses the worker as a background script. Declare the data your extension actually collects.':
        'El [paquete para extensiones de navegador](/extensions/web-extension/) copia desde `source` los archivos que indiques. Incluye una ventana emergente y un service worker para Manifest V3. Firefox usa el worker como script en segundo plano. Declara los datos que realmente recopila tu extensión.',
    'Run `npx crossbind build` to create the two ZIPs and a Firefox source archive. On macOS with Xcode, also import `safari`, add `safari` to `output` and add the following call to `extensions`. Supply a 1024 × 1024 PNG at the project root. Both the macOS and iOS apps are unsigned.':
        'Ejecuta `npx crossbind build` para crear los dos archivos ZIP y un archivo con el código fuente para Firefox. En macOS con Xcode, importa también `safari`, añade `safari` a `output` y agrega la siguiente llamada a `extensions`. Coloca una imagen PNG de 1024 × 1024 píxeles en la raíz del proyecto. Las aplicaciones para macOS e iOS se generan sin firmar.',
    Figma: 'Figma',
    'The [Figma extension](/extensions/figma/) copies the listed files to `figma/`. Set `main` to `code.js` and `ui` to `ui.html` in `src/manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in the UI script.':
        'La [extensión de Figma](/extensions/figma/) copia los archivos indicados en `figma/`. En `src/manifest.json`, asigna `code.js` a `main` y `ui.html` a `ui`. Inserta `new Uint8Array([/* crossbind.wasm */])` una sola vez en el script de la interfaz.',
    Obsidian: 'Obsidian',
    'The [Obsidian extension](/extensions/obsidian/) names the plugin folder after the `id` in `manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in `main.js`. Omit `styles.css` from `files` if unused.':
        'La [extensión de Obsidian](/extensions/obsidian/) usa el valor de `id` en `manifest.json` como nombre de la carpeta del plugin. Inserta `new Uint8Array([/* crossbind.wasm */])` una sola vez en `main.js`. Quita `styles.css` de `files` si no lo usas.',
    'Figma and Obsidian accept a `wasm` path relative to `root` or a function that takes the build context and returns a `Uint8Array`, optionally through a promise. Omit `wasm` if the script already contains the bytes.':
        'Para Figma y Obsidian, `wasm` admite una ruta relativa a `root` o una función que recibe el contexto de compilación y devuelve un `Uint8Array` directamente o mediante una promesa. Omite `wasm` si el script ya contiene los bytes.',
    'VS Code': 'VS Code',
    'The [VS Code extension](/extensions/vscode/) uses `vsce` on `PATH` to build two VSIX packages. First bundle the scripts named by `main` and `browser` in `package.json`. Each package includes its script and the shared `files`. List extra assets under `host` or `web`.':
        'La [extensión de VS Code](/extensions/vscode/) crea dos paquetes VSIX con el ejecutable `vsce` disponible en `PATH`. Primero empaqueta los scripts indicados por `main` y `browser` en `package.json`. Cada paquete incluye su script y los archivos comunes de `files`. Indica los archivos adicionales en `host` o `web`.',
    'Tizen TV / webOS TV': 'Tizen TV / webOS TV',
    'The [TV extension](/extensions/tv/) packages one page for Samsung and LG. Place `config.xml`, `appinfo.json` and a square PNG at the project root. Both manifests should reference `index.html` and `icon.png`.':
        'La [extensión de TV](/extensions/tv/) empaqueta la misma página para Samsung y LG. Coloca `config.xml`, `appinfo.json` y una imagen PNG cuadrada en la raíz del proyecto. Ambos manifiestos deben hacer referencia a `index.html` y `icon.png`.',
    'With `source: null`, webOS reuses the page selected by `page`. List assets in `files` and omit `exclude` from `appinfo.json`.':
        'Con `source: null`, webOS reutiliza la página seleccionada en `page`. Indica los archivos en `files` y omite `exclude` en `appinfo.json`.',
    'The unsigned Tizen widget needs `zip` and `unzip`. The webOS IPK requires `ares-package` and the `tv` profile in `ares-config`. Run `npx crossbind build` to create both archives.':
        'El widget de Tizen sin firmar necesita `zip` y `unzip`. El IPK de webOS requiere `ares-package` y el perfil `tv` en `ares-config`. Ejecuta `npx crossbind build` para crear ambos paquetes.',
    Godot: 'Godot',
    'Install the [Godot extension](/extensions/godot/) and matching export templates. Enable the crossbind plugin in Godot. For Gradle and [OpenXR](/reference/js/xr/#godot), keep `godot()` to export an ARM64 APK.':
        'Instala la [extensión de Godot](/extensions/godot/) y las plantillas de exportación correspondientes. Activa el plugin de crossbind en Godot. Para Gradle y [OpenXR](/reference/js/xr/#godot), conserva la opción predeterminada `godot()` para exportar un APK ARM64.',
    'For Android phones, this configuration includes `arm64-v8a` and `x86_64`. Use the stock APK template, disable Gradle and set `package/unique_name` to an explicit ID such as `com.example.game`.':
        'Para teléfonos Android, esta configuración incluye `arm64-v8a` y `x86_64`. Usa la plantilla de APK estándar, desactiva Gradle y asigna a `package/unique_name` un identificador explícito como `com.example.game`.',
    'Install JDK 17 and `python3`. Point `ANDROID_HOME` at an SDK with Build Tools 35 or later.':
        'Instala el JDK 17 y `python3`. Haz que `ANDROID_HOME` apunte a un SDK con Build Tools 35 o posterior.',
    'Debug builds and releases without an upload key produce an APK signed for testing. For a release APK and AAB, configure the [upload key](/guide/google-play/#upload-key) and set `BUNDLETOOL_CLASSPATH` to the bundletool JAR and its dependencies.':
        'Las compilaciones de depuración y las de lanzamiento sin clave de subida generan un APK firmado para pruebas. Para obtener un APK y un AAB de lanzamiento, configura la [clave de subida](/guide/google-play/#upload-key) e indica en `BUNDLETOOL_CLASSPATH` el JAR de bundletool y sus dependencias.',
    'Change `platforms` for other targets. macOS builds are universal by default. On Windows and Linux, each preset selects one CPU with `binary_format/architecture` (`x86_64` or `arm64`).':
        'Cambia `platforms` para otros destinos. Las compilaciones de macOS son universales de forma predeterminada. En Windows y Linux, cada preajuste selecciona una sola arquitectura de CPU mediante `binary_format/architecture` (`x86_64` o `arm64`).',
    'On a Mac with Xcode, set `application/export_project_only=true` and `application/bundle_identifier` in the iOS preset. The device build produces an unsigned `.xcarchive` and the simulator build an unsigned `.app`.':
        'En un Mac con Xcode, configura `application/export_project_only=true` y `application/bundle_identifier` en el preajuste de iOS. La compilación para dispositivos genera un `.xcarchive` sin firmar y la del simulador genera una `.app` sin firmar.',
    'The iOS simulator template in Godot 4.6.1 contains only `x86_64`. An `arm64` simulator needs a compatible template and GDExtension.':
        'La plantilla del simulador de iOS de Godot 4.6.1 solo contiene `x86_64`. Un simulador `arm64` necesita una plantilla y una GDExtension compatibles.',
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
