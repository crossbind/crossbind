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
    'An explicit `page` applies to all page outputs. Omit it to let each static output use its own `source` alongside your bundler. In `files`, list exact relative paths with stable ASCII filenames and no spaces.':
        'Un valor explícito de `page` se aplica a todas las salidas de página. Omítelo para que cada salida estática use su propio `source` junto con el empaquetador. En `files`, enumera las rutas relativas exactas con nombres ASCII estables y sin espacios.',
    'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).':
        'La extensión de salida declara lo que produce. Define la identidad y las opciones de presentación de la app en [app()](/reference/app/window/). Define los detalles de la biblioteca estática y de la receta de una biblioteca en [library](/reference/extension-api/libraries/).',
    QuickJS: 'QuickJS',
    'Use the [QuickJS extension](/extensions/quickjs/) to build a release executable on macOS or for Linux ARM64. Supply a Rust file, a C++ header with declarations in `quickjs_api`, or both. This example uses Rust on an Apple silicon Mac.':
        'Usa la [extensión de QuickJS](/extensions/quickjs/) para compilar un ejecutable en modo release en macOS o para Linux en ARM64. Indica un archivo de Rust, un archivo de encabezado de C++ con declaraciones en el espacio de nombres `quickjs_api` o ambos. Este ejemplo usa Rust en un Mac con chip de Apple.',
    'The script prints `42`. Each script runs in its own context. For C++ add `header` to `quickjs()` and list the source folders in `nativeDir`.':
        'El script imprime `42`. Cada script se ejecuta en su propio contexto. Para C++, añade `header` a la llamada a `quickjs()` y enumera las carpetas del código fuente en `nativeDir`.',
    'QuickJS runs queued promise jobs. Top-level `await` must finish without external events.':
        'QuickJS ejecuta las tareas pendientes de las promesas. En el nivel superior, `await` debe completarse sin eventos externos.',
    'Set `CROSSBIND_QUICKJS_CACHE` to an absolute directory outside `node_modules` to store the QuickJS source archive. The default is `~/.crossbind/cache/quickjs`.':
        'Para guardar el archivo de código fuente de QuickJS, asigna a `CROSSBIND_QUICKJS_CACHE` la ruta absoluta de un directorio fuera de `node_modules`. La ruta predeterminada es `~/.crossbind/cache/quickjs`.',
    'AWS Lambda': 'AWS Lambda',
    'The [Lambda extension](/extensions/lambda/) packages `index.mjs` as `index.handler`. Use `handler` to select a different source file. Omit `prebuilt` to [build from source](/guide/node/#functions).':
        'La [extensión de Lambda](/extensions/lambda/) empaqueta `index.mjs` con el punto de entrada `index.handler`. Usa `handler` para elegir otro archivo de origen. Omite `prebuilt` para [compilar desde el código fuente](/guide/node/#functions).',
    'For Lambda and Vercel, `prebuilt` is a directory relative to the project root. For each `{arch}`, include `<name>.linux-<arch>.node`, `<name>.native.cjs` and any `data/` files. Replace `<name>` with the project name.':
        'Para Lambda y Vercel, `prebuilt` indica un directorio relativo a la raíz del proyecto. Para cada `{arch}`, incluye `<name>.linux-<arch>.node`, `<name>.native.cjs` y los archivos que haya en `data/`. Sustituye `<name>` por el nombre del proyecto.',
    'Lambda and Vercel dependencies': 'Dependencias de Lambda y Vercel',
    'In installed dependencies, the build bundles JavaScript and JSON loaded by `import` or `require` with literal paths. `#imports` must resolve to files inside the same package. Project code cannot import relative `.json` files.':
        'En las dependencias instaladas, la compilación empaqueta el JavaScript y el JSON que cargan `import` o `require` con rutas literales. `#imports` debe apuntar a archivos del mismo paquete. El código del proyecto no puede importar archivos `.json` mediante rutas relativas.',
    'Use `runtimePackages` for packages that read files at runtime, compute `require` paths or use `__dirname` or `__filename`. Map each direct dependency to package-relative files. The build includes `package.json` automatically and expands `{arch}` to the target CPU.':
        'Usa `runtimePackages` para paquetes que leen archivos en tiempo de ejecución, calculan rutas para `require` o usan `__dirname` o `__filename`. Asigna a cada dependencia directa rutas relativas al paquete. La compilación incluye `package.json` automáticamente y sustituye `{arch}` por la arquitectura de destino.',
    'For a JSON file in `runtimePackages`, use `with { type: \'json\' }` in the ESM import. JSON exports only `default`.':
        'Para un archivo JSON de `runtimePackages`, usa `with { type: \'json\' }` en la importación ESM. JSON solo exporta `default`.',
    'Only handlers built with `prebuilt` can import bindings from the virtual module `crossbind/native`. Node.js cannot load it directly. These examples use an addon that exports `rustDouble`.':
        'Solo los manejadores compilados con `prebuilt` pueden importar enlaces del módulo virtual `crossbind/native`. Node.js no puede cargarlo directamente. Estos ejemplos usan un complemento que exporta `rustDouble`.',
    Vercel: 'Vercel',
    'The [Vercel extension](/extensions/vercel/) bundles the default export of `serve.mjs` for the Node.js runtime. Set `handler` to change the source file. Each architecture gets its own Build Output API v3 directory.':
        'La [extensión de Vercel](/extensions/vercel/) empaqueta la exportación predeterminada de `serve.mjs` para el entorno de ejecución de Node.js. Cambia el archivo de origen con `handler`. Cada arquitectura tiene su propio directorio de Build Output API v3.',
    'Raspberry Pi': 'Raspberry Pi',
    'The [Raspberry Pi extension](/extensions/raspberry-pi/) builds a fullscreen Linux ARM64 kiosk as a Debian package. `labwc: true` writes a separate `.labwc` snippet and leaves autostart unchanged. For an existing app with a bundler, use `piDeb()` and set `without` to `["deb", "tar-gz"]`.':
        'La [extensión de Raspberry Pi](/extensions/raspberry-pi/) crea un paquete Debian para un quiosco a pantalla completa en Linux ARM64. `labwc: true` escribe un fragmento en un archivo `.labwc` aparte y mantiene intacto el inicio automático. Si tu aplicación ya usa un empaquetador, usa `piDeb()` y asigna `["deb", "tar-gz"]` a `without`.',
    'In `piKiosk()`, use a synchronous `prepare(directory)` to edit only the listed copies.':
        'En `piKiosk()`, usa una función síncrona `prepare(directory)` para editar solo las copias enumeradas.',
    FreeBSD: 'FreeBSD',
    'The [FreeBSD extension](/extensions/freebsd/) uses Clang on FreeBSD amd64. To cross-compile, put `clang`, `clang++` and `ld.lld` on `PATH`. Set `CROSSBIND_FREEBSD_SYSROOT` or the `sysroot` option to the absolute path of an extracted FreeBSD 14.4 amd64 base system.':
        'La [extensión de FreeBSD](/extensions/freebsd/) usa Clang en FreeBSD amd64. Para la compilación cruzada, añade `clang`, `clang++` y `ld.lld` a `PATH`. Indica en `CROSSBIND_FREEBSD_SYSROOT` o en la opción `sysroot` la ruta absoluta al sistema base de FreeBSD 14.4 amd64 descomprimido.',
    'Fastly Compute': 'Fastly Compute',
    'The [Fastly extension](/extensions/fastly/) packages an HTTP handler locally. Match the project name in `fastly.toml`. A prebuilt Wasm module must export `_start` and import `fastly_http_resp.send_downstream`.':
        'La [extensión de Fastly](/extensions/fastly/) empaqueta un manejador HTTP de forma local. Usa el mismo nombre de proyecto en `fastly.toml`. Un módulo Wasm precompilado debe exportar `_start` e importar `fastly_http_resp.send_downstream`.',
    'The build downloads missing archives and checks their hashes before running `Fastly CLI 18.0.0` and, for C++, `WASI SDK 35`. Rust builds also fetch the `wasm32-wasip1` standard library.':
        'La compilación descarga los archivos que faltan y comprueba sus hashes antes de ejecutar `Fastly CLI 18.0.0` y, para C++, `WASI SDK 35`. Para Rust también descarga la biblioteca estándar de `wasm32-wasip1`.',
    'Run `npx crossbind build` to create `handler.tar.gz`. To build from source, select `fastly-cpp` for `main.cpp` or `fastly-rust` for `main.rs` with `Cargo.toml` and `Cargo.lock`. Override these paths with `cpp` or `rust` and list additional source files in `inputs`.':
        'Ejecuta `npx crossbind build` para crear `handler.tar.gz`. Para compilar desde el código fuente, elige `fastly-cpp` para `main.cpp` o `fastly-rust` para `main.rs` junto con `Cargo.toml` y `Cargo.lock`. Puedes cambiar estas rutas con `cpp` o `rust`. Enumera los archivos fuente adicionales en `inputs`.',
    '`fastly-rust` requires Rust 1.99.1. To change the cache directory from `~/.crossbind/cache/fastly`, set `CROSSBIND_FASTLY_CACHE` to an absolute path. With `CROSSBIND_FASTLY_OFFLINE=1`, missing archives stop the build and Cargo uses `--frozen`.':
        '`fastly-rust` requiere Rust 1.99.1. Para cambiar el directorio de caché predeterminado `~/.crossbind/cache/fastly`, asigna una ruta absoluta a `CROSSBIND_FASTLY_CACHE`. Con `CROSSBIND_FASTLY_OFFLINE=1`, la compilación se detiene si falta algún archivo comprimido y Cargo usa `--frozen`.',
    'Browser extensions': 'Extensiones de navegador',
    'The [browser extension package](/extensions/web-extension/) copies the files you list from `source`. Include a Manifest V3 popup and service worker. Firefox uses the worker as a background script. Declare the data your extension actually collects.':
        'El [paquete para extensiones de navegador](/extensions/web-extension/) copia desde `source` los archivos que indiques. Incluye una ventana emergente y un service worker para Manifest V3. Firefox usa el worker como script en segundo plano. Declara los datos que realmente recopila tu extensión.',
    'Put `zip` on `PATH` for Chrome and Firefox. All three browsers use the offline profile. Set `connect-src \'self\'` and `script-src \'self\' \'wasm-unsafe-eval\'` exactly as shown.':
        'Para Chrome y Firefox, añade `zip` a `PATH`. Los tres navegadores usan el perfil sin conexión. Configura `connect-src \'self\'` y `script-src \'self\' \'wasm-unsafe-eval\'` tal como se muestra.',
    'Run `npx crossbind build` to create the two ZIPs and a Firefox source archive. On macOS with Xcode, also import `safari`, add `safari` to `output` and add the following call to `extensions`. Supply a 1024 × 1024 PNG at the project root. Both the macOS and iOS apps are unsigned.':
        'Ejecuta `npx crossbind build` para crear los dos archivos ZIP y un archivo con el código fuente para Firefox. En macOS con Xcode, importa también `safari`, añade `safari` a `output` y agrega la siguiente llamada a `extensions`. Coloca una imagen PNG de 1024 × 1024 píxeles en la raíz del proyecto. Las aplicaciones para macOS e iOS se generan sin firmar.',
    'All three extensions can edit the staged files and manifest in `prepare(directory, context, manifest)`. Return `{ files: [...] }` listing any new files.':
        'Las tres extensiones pueden editar las copias preparadas y el manifiesto en `prepare(directory, context, manifest)`. Devuelve `{ files: [...] }` con la lista de archivos nuevos.',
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
    'Build on macOS or Linux with `@vscode/vsce` 4.1.1.':
        'Compila en macOS o Linux con `@vscode/vsce` 4.1.1.',
    'Adobe UXP': 'Adobe UXP',
    'On macOS the [Adobe UXP extension](/extensions/uxp/) reads a Photoshop manifest v6. Set `host.app` to `PS`, `host.minVersion` to `24.2.0` or later, `requiredPermissions.enableAddon` to `true` and `addon.name` to `counter.uxpaddon`.':
        'En macOS, la [extensión Adobe UXP](/extensions/uxp/) lee un manifiesto de Photoshop de versión 6. Asigna `PS` a `host.app`, `24.2.0` o una versión posterior a `host.minVersion`, `true` a `requiredPermissions.enableAddon` y `counter.uxpaddon` a `addon.name`.',
    'Map each plugin path in `files` to a source under `root`. Set `main` to `main.js`. Guard Node-API registration with `CROSSBIND_NODE_CHECK`. Run `npx crossbind build` to create `dist/counter.node` for local tests. Set `NODE_INCLUDE_DIR` if Node headers are elsewhere.':
        'Asocia cada ruta del complemento en `files` con un archivo de origen bajo `root`. Asigna `main.js` a `main`. Activa el registro de Node-API solo si se define `CROSSBIND_NODE_CHECK`. Ejecuta `npx crossbind build` para crear `dist/counter.node` para las pruebas locales. Si los encabezados de Node están en otro directorio, define `NODE_INCLUDE_DIR`.',
    'For Photoshop, select `uxp` and point `UXP_HYBRID_SDK` at the extracted SDK. Alternatively, replace `cpp`, `headers` and `rust` with `prebuilt: "counter.uxpaddon"`. The local plugin in `dist/<id>/` includes `mac/<arch>/counter.uxpaddon`. Packaging as `.ccx` is separate.':
        'Para Photoshop, selecciona `uxp` y apunta `UXP_HYBRID_SDK` al SDK descomprimido. También puedes sustituir `cpp`, `headers` y `rust` por `prebuilt: "counter.uxpaddon"`. El complemento local en `dist/<id>/` incluye `mac/<arch>/counter.uxpaddon`. El paquete `.ccx` se crea por separado.',
    '`uxp-node` tests the native code in Node.js. Verify the plugin separately in Photoshop.':
        '`uxp-node` prueba el código nativo en Node.js. Verifica el complemento por separado en Photoshop.',
    'Tizen TV / webOS TV': 'Tizen TV / webOS TV',
    'The [TV extension](/extensions/tv/) packages one page for Samsung and LG. Place `config.xml`, `appinfo.json` and a square PNG at the project root. Both manifests should reference `index.html` and `icon.png`.':
        'La [extensión de TV](/extensions/tv/) empaqueta la misma página para Samsung y LG. Coloca `config.xml`, `appinfo.json` y una imagen PNG cuadrada en la raíz del proyecto. Ambos manifiestos deben hacer referencia a `index.html` y `icon.png`.',
    'Both outputs accept a custom `manifest` path. Return `{ files: [...] }` from `prepare(directory, context)` for generated assets. On Tizen, `archive` names the widget file.':
        'Ambas salidas admiten una ruta personalizada en `manifest`. Devuelve `{ files: [...] }` desde `prepare(directory, context)` para los recursos generados. En Tizen, `archive` define el nombre del archivo del widget.',
    'With `source: null`, webOS reuses the page selected by `page`. List assets in `files` and omit `exclude` from `appinfo.json`.':
        'Con `source: null`, webOS reutiliza la página seleccionada en `page`. Indica los archivos en `files` y omite `exclude` en `appinfo.json`.',
    'The unsigned Tizen widget needs `zip` and `unzip`. The webOS IPK requires `ares-package` and the `tv` profile in `ares-config`. Run `npx crossbind build` to create both archives.':
        'El widget de Tizen sin firmar necesita `zip` y `unzip`. El IPK de webOS requiere `ares-package` y el perfil `tv` en `ares-config`. Ejecuta `npx crossbind build` para crear ambos paquetes.',
    'Android TV / Wear OS': 'Android TV / Wear OS',
    'For Android TV and Wear OS, set `ANDROID_HOME` to an SDK with platform 36, Build Tools 37.0.0 and NDK 30.0.16248370. Install JDK 17 or later and Gradle 9.8.1. Gradle runs offline and needs its dependencies cached. Check the tools with `npx crossbind doctor`.':
        'Para Android TV y Wear OS, configura `ANDROID_HOME` con la ruta a un SDK que incluya la plataforma 36, Build Tools 37.0.0 y NDK 30.0.16248370. Instala JDK 17 o posterior y Gradle 9.8.1. Gradle se ejecuta sin conexión y necesita sus dependencias en caché. Comprueba las herramientas con `npx crossbind doctor`.',
    'On macOS or Linux, run the command for your target once online. `prepare()` downloads the Gradle dependencies to `GRADLE_USER_HOME` (default `~/.gradle`).':
        'En macOS o Linux, ejecuta una vez con conexión el comando de tu destino. `prepare()` descarga las dependencias de Gradle en `GRADLE_USER_HOME` (por defecto `~/.gradle`).',
    'Under `main`, supply `AndroidManifest.xml`, `java/`, `res/` and any `assets/`. Use the Java namespace as `id`. List JNI sources in `cpp` and extra headers in `headers`. The default `library` name is `screen`.':
        'En `main`, incluye `AndroidManifest.xml`, `java/`, `res/` y, si corresponde, `assets/`. Usa el espacio de nombres de Java como `id`. Enumera los archivos fuente de JNI en `cpp` y las cabeceras adicionales en `headers`. El nombre predeterminado de `library` es `screen`.',
    'Select `arm64` once to build both ABIs. Each output produces `<name>-<output>.apk` and `<name>-<output>.aab` in `dist/`, signed with a debug key for testing.':
        'Selecciona `arm64` una vez para compilar ambas ABI. Cada salida genera `<name>-<output>.apk` y `<name>-<output>.aab` en `dist/`, firmados con una clave de depuración para las pruebas.',
    'Android TV': 'Android TV',
    'Beside [`app()`](/guide/apps/#config), `androidTV({ banner })` gives the app a package of its own for TVs. The banner is a PNG of 320 × 180, by which a TV shows the app.':
        'Junto a [`app()`](/guide/apps/#config), `androidTV({ banner })` da a la app un paquete propio para televisores. El banner es un PNG de 320 × 180 con el que el televisor muestra la app.',
    '`crossbind build -p android -o android-tv` builds that package alone: `<name>-android-tv.apk`, and an `.aab` with an upload key. It runs from Android 12 on and holds 32-bit code too, which many a TV runs alone. Google Play takes it apart from the phone’s, on a TV track and with a build number of its own.':
        '`crossbind build -p android -o android-tv` compila solo ese paquete: `<name>-android-tv.apk` y, con una clave de subida, un `.aab`. Funciona a partir de Android 12 e incluye también código de 32 bits, lo único que ejecutan muchos televisores. Google Play lo recibe aparte del paquete del teléfono, en un segmento de TV y con su propio número de compilación.',
    'In 32-bit code, `std::fstream` does not seek past 2 GiB in a file and `std::filesystem::resize_file` does not make a file larger than that, a limit of the NDK’s C++ library. Use `fopen` and `fseeko` for such files.':
        'En código de 32 bits, `std::fstream` no se posiciona más allá de 2 GiB en un archivo y `std::filesystem::resize_file` no amplía un archivo por encima de ese tamaño: es un límite de la biblioteca de C++ del NDK. Para esos archivos, usa `fopen` y `fseeko`.',
    'In the page, `takeArrows()` from `@crossbind/extension-android-tv/page` has the arrows of the remote move the focus from control to control. On any other device it does nothing.':
        'En la página, `takeArrows()` de `@crossbind/extension-android-tv/page` hace que las flechas del mando muevan el foco de un control a otro. En cualquier otro dispositivo no hace nada.',
    'Without `app()`, the extension builds a TV app of your own Android sources. Prepare it once:':
        'Sin `app()`, la extensión compila una app de TV a partir de tus propias fuentes de Android. Prepárala una vez:',
    'This one builds for ARMv7 and ARM64 from API 31. Require `android.software.leanback` in the manifest, declare a `LEANBACK_LAUNCHER` activity and a banner, and make `android.hardware.touchscreen` optional.':
        'Esta compila para ARMv7 y ARM64 a partir de la API 31. En el manifiesto, marca `android.software.leanback` como obligatorio y `android.hardware.touchscreen` como opcional. Declara una actividad con `LEANBACK_LAUNCHER` y un banner.',
    'Wear OS': 'Wear OS',
    'The [Wear OS extension](/extensions/wear-os/) builds for ARM64 and x64 from API 33. Require `android.hardware.type.watch` in the manifest, declare a `LAUNCHER` activity and set `com.google.android.wearable.standalone` to `true`.':
        'La [extensión de Wear OS](/extensions/wear-os/) compila para ARM64 y x64 a partir de la API 33. En el manifiesto, marca `android.hardware.type.watch` como obligatorio, declara una actividad con `LAUNCHER` y establece `com.google.android.wearable.standalone` en `true`.',
    SwiftUI: 'SwiftUI',
    'On a Mac, install Xcode, the selected SDKs and XcodeGen. For all three platforms, call `swiftui()` once. List `swift` files, the `cpp` source and the bridging `header` relative to `root`. Use `headers` for extra headers and `resources` for files to copy to the bundle root.':
        'En un Mac, instala Xcode, los SDK elegidos y XcodeGen. Llama a `swiftui()` una sola vez para las tres plataformas. Indica los archivos de `swift`, el archivo fuente de `cpp` y la cabecera de enlace de `header` con rutas relativas a `root`. Usa `headers` para las cabeceras adicionales y `resources` para los archivos que se copiarán a la raíz del paquete de la aplicación.',
    'The minimum OS defaults to each SDK version. Setting `deployment` overrides it for all platforms. List individual files with unique basenames in `resources`.':
        'La versión mínima del sistema coincide por defecto con la de cada SDK. `deployment` la cambia para todas las plataformas. Enumera en `resources` archivos individuales con nombres únicos.',
    'Optionally set `rust` to a `no_std` crate directory with a `Cargo.lock` file. Its object must have no unresolved symbols. Install Rust nightly with `rust-src` and select the toolchain with `CROSSBIND_APPLE_RUST_TOOLCHAIN`.':
        'Si quieres, indica en `rust` el directorio de un crate `no_std` con un archivo `Cargo.lock`. Su archivo objeto no debe contener símbolos sin resolver. Instala Rust nightly con `rust-src` y selecciona la cadena de herramientas con `CROSSBIND_APPLE_RUST_TOOLCHAIN`.',
    '`npx crossbind build` writes `Counter.app` and `lib<sdk>-arm64.a` under `dist/<platform>/<arch>/`. Device apps are unsigned. Simulator apps use an ad hoc signature.':
        '`npx crossbind build` escribe `Counter.app` y `lib<sdk>-arm64.a` en `dist/<platform>/<arch>/`. Las apps para dispositivos quedan sin firmar. Las del simulador llevan una firma ad hoc.',
    visionOS: 'visionOS',
    'The [visionOS extension](/extensions/visionos/) uses `xros` for the device and `xrsimulator` for the simulator.':
        'La [extensión de visionOS](/extensions/visionos/) usa `xros` para el dispositivo y `xrsimulator` para el simulador.',
    tvOS: 'tvOS',
    'The [tvOS extension](/extensions/tvos/) uses `appletvos` for Apple TV and `appletvsimulator` for the simulator.':
        'La [extensión de tvOS](/extensions/tvos/) usa `appletvos` para Apple TV y `appletvsimulator` para el simulador.',
    watchOS: 'watchOS',
    'The [watchOS extension](/extensions/watchos/) uses `watchos` for Apple Watch and `watchsimulator` for the simulator. ARM64 device builds require watchOS 26.0 or later.':
        'La [extensión de watchOS](/extensions/watchos/) usa `watchos` para Apple Watch y `watchsimulator` para el simulador. Las compilaciones para dispositivos ARM64 requieren watchOS 26.0 o posterior.',
    'HarmonyOS NEXT': 'HarmonyOS NEXT',
    'The [HarmonyOS extension](/extensions/harmonyos/) prepares an ARM64 module in `dist/entry/` without an SDK. Each module key names a native library. Import `libcounter.so` and `librustcounter.so` in ArkTS. The bridge receives the module name as `CROSSBIND_HARMONY_NAME`.':
        'La [extensión de HarmonyOS](/extensions/harmonyos/) prepara un módulo ARM64 en `dist/entry/` sin necesidad de un SDK. Cada clave de módulo da nombre a una biblioteca nativa. Importa `libcounter.so` y `librustcounter.so` en ArkTS. El puente recibe el nombre del módulo mediante `CROSSBIND_HARMONY_NAME`.',
    'Merge `dist/entry/` into an existing application module.':
        'Integra `dist/entry/` en un módulo de aplicación existente.',
    'To build `dist/arm64-v8a/*.so`, select `harmonyos-native` and set `OHOS_NDK_HOME` to the SDK’s `openharmony/native` directory. Rust needs `aarch64-unknown-linux-ohos`. Set `OHOS_RUST_SYSROOT` for a custom sysroot. Build the HAP separately in DevEco Studio. The app needs a matching `libc++_shared.so` from the SDK.':
        'Para compilar `dist/arm64-v8a/*.so`, selecciona `harmonyos-native` y apunta `OHOS_NDK_HOME` al directorio `openharmony/native` del SDK. Rust necesita el destino `aarch64-unknown-linux-ohos`. Define `OHOS_RUST_SYSROOT` si usas un sysroot personalizado. Compila el HAP por separado en DevEco Studio. La aplicación debe incluir la versión de `libc++_shared.so` que corresponda al SDK.',
    'To test with Node-API 7, select `harmonyos-node`, platform `macos` or `linux`, and `arch: process.arch`. Use `CROSSBIND_HARMONY_NODE` to select the Node code in the bridge. CMake 3.18 or later builds `dist/host/*.node` for local tests.':
        'Para probar con Node-API 7, elige la salida `harmonyos-node`, la plataforma `macos` o `linux` y `arch: process.arch`. Usa `CROSSBIND_HARMONY_NODE` para seleccionar el código de Node en el puente. CMake 3.18 o posterior compila `dist/host/*.node` para las pruebas locales.',
    Godot: 'Godot',
    'Install the [Godot extension](/extensions/godot/) and matching export templates. Enable the crossbind plugin in Godot. For Gradle and [OpenXR](/reference/js/xr/#godot), keep `godot()` to export an ARM64 APK, or an app bundle for Google Play.':
        'Instala la [extensión de Godot](/extensions/godot/) y las plantillas de exportación correspondientes. Activa el plugin de crossbind en Godot. Para Gradle y [OpenXR](/reference/js/xr/#godot), conserva la opción predeterminada `godot()` para exportar un APK ARM64 o un app bundle para Google Play.',
    'For Android phones, this configuration includes `arm64-v8a` and `x86_64`. Use the stock APK template, disable Gradle and set `package/unique_name` to an explicit ID such as `com.example.game`.':
        'Para teléfonos Android, esta configuración incluye `arm64-v8a` y `x86_64`. Usa la plantilla de APK estándar, desactiva Gradle y asigna a `package/unique_name` un identificador explícito como `com.example.game`.',
    'Install JDK 17 and `python3`. Point `ANDROID_HOME` at an SDK with Build Tools 35 or later.':
        'Instala el JDK 17 y `python3`. Haz que `ANDROID_HOME` apunte a un SDK con Build Tools 35 o posterior.',
    'Debug builds and releases without an upload key produce an APK signed for testing. For a release APK and AAB, configure the [upload key](/guide/google-play/#upload-key) and set `BUNDLETOOL_CLASSPATH` to the bundletool JAR and its dependencies.':
        'Las compilaciones de depuración y las de lanzamiento sin clave de subida generan un APK firmado para pruebas. Para obtener un APK y un AAB de lanzamiento, configura la [clave de subida](/guide/google-play/#upload-key) e indica en `BUNDLETOOL_CLASSPATH` el JAR de bundletool y sus dependencias.',
    'For an AAB, use Godot 4.6.3 with matching templates. The build requires `targetSdkVersion` of at least 36 and `compileSdkVersion` at least as high.':
        'Para un AAB, usa Godot 4.6.3 con las plantillas correspondientes. La compilación requiere `targetSdkVersion` de al menos 36 y `compileSdkVersion` igual o superior.',
    "For a TV, keep `godot()` and set `arch: ['arm64', 'arm']`, since many a TV runs 32-bit code alone. In the preset, select `arm64-v8a` and `armeabi-v7a`, use the Gradle build, set `gradle_build/min_sdk` to `31` and turn on `package/show_in_android_tv`. For Google Play, add a banner and an optional `android.hardware.touchscreen` to the manifest of the project’s Android build template.":
        "Para un televisor, mantén `godot()` y establece `arch: ['arm64', 'arm']`, ya que muchos televisores solo ejecutan código de 32 bits. En el ajuste de exportación, selecciona `arm64-v8a` y `armeabi-v7a`, usa la compilación con Gradle, pon `gradle_build/min_sdk` en `31` y activa `package/show_in_android_tv`. Para Google Play, añade un banner y `android.hardware.touchscreen` como opcional al manifiesto de la plantilla de compilación de Android del proyecto.",
    'Change `platforms` for other targets. macOS builds are universal by default. On Windows and Linux, each preset selects one CPU with `binary_format/architecture` (`x86_64` or `arm64`).':
        'Cambia `platforms` para otros destinos. Las compilaciones de macOS son universales de forma predeterminada. En Windows y Linux, cada preajuste selecciona una sola arquitectura de CPU mediante `binary_format/architecture` (`x86_64` o `arm64`).',
    'Linux and Windows default to x64. For ARM64, pass `-a arm64` and set `binary_format/architecture` to `arm64` in the preset. In a project with a preset for each CPU, `-a` picks the preset.':
        'Linux y Windows usan x64 por defecto. Para ARM64, pasa `-a arm64` y define `binary_format/architecture` como `arm64` en el preajuste. En un proyecto con un preajuste para cada CPU, `-a` elige el preajuste.',
    'On a Mac with Xcode, set `application/export_project_only=true` and `application/bundle_identifier` in the iOS preset. The device build produces an unsigned `.xcarchive` and the simulator build an unsigned `.app`.':
        'En un Mac con Xcode, configura `application/export_project_only=true` y `application/bundle_identifier` en el preajuste de iOS. La compilación para dispositivos genera un `.xcarchive` sin firmar y la del simulador genera una `.app` sin firmar.',
    'The iOS simulator template in Godot 4.6.1 contains only `x86_64`. An `arm64` simulator needs a compatible template and GDExtension.':
        'La plantilla del simulador de iOS de Godot 4.6.1 solo contiene `x86_64`. Un simulador `arm64` necesita una plantilla y una GDExtension compatibles.',
    'Rust dependencies require an `arm64` simulator template. Use `-a device` to build just the device archive.':
        'Las dependencias de Rust requieren una plantilla de simulador `arm64`. Usa `-a device` para crear solo el archivo del dispositivo.',
    Unity: 'Unity',
    'On macOS, the [Unity extension](/extensions/unity/) packages C# scripts and native libraries for Unity 6000.3. Each key in `libraries` names a library. Supply a C++ source, a standalone Rust file or a `.dylib` for the host architecture.':
        'En macOS, la [extensión de Unity](/extensions/unity/) empaqueta scripts de C# y bibliotecas nativas para Unity 6000.3. Cada clave de `libraries` da nombre a una biblioteca. Indica un archivo fuente de C++, un archivo independiente de Rust o una biblioteca `.dylib` para la arquitectura de tu equipo.',
    'The package `displayName` defaults to `assembly`.':
        'El valor predeterminado de `displayName` del paquete es `assembly`.',
    'List extra C++ headers in `headers` and C# tests in `tests`. Run `npx crossbind build` to create `dist/org.example.counter-1.0.0.tgz` with an ad hoc signature on `libcounter.dylib`. Packaging works without Unity Editor.':
        'Enumera las cabeceras adicionales de C++ en `headers` y las pruebas de C# en `tests`. Ejecuta `npx crossbind build` para crear `dist/org.example.counter-1.0.0.tgz` con una firma ad hoc en `libcounter.dylib`. El empaquetado no requiere el editor de Unity.',
    'Unreal Engine': 'Unreal Engine',
    'The [Unreal Engine extension](/extensions/unreal/) uses `zip` to package plugin sources and prebuilt Win64 DLLs in `Counter-Win64.zip`. Declare the DLLs in `RuntimeDependencies` in the build rules. Packaging skips UnrealBuildTool.':
        'La [extensión de Unreal Engine](/extensions/unreal/) usa `zip` para empaquetar el código fuente del plugin y las DLL de Win64 precompiladas en `Counter-Win64.zip`. Declara las DLL en `RuntimeDependencies` dentro de las reglas de compilación. El empaquetado no ejecuta UnrealBuildTool.',
    'In `Counter.uplugin`, set `FileVersion` to `3` and `SupportedTargetPlatforms` to `["Win64"]`. Declare one `Runtime` module named `Counter` with `PlatformAllowList` set to `["Win64"]`.':
        'En `Counter.uplugin`, asigna `3` a `FileVersion` y `["Win64"]` a `SupportedTargetPlatforms`. Declara un único módulo `Runtime` llamado `Counter` y asigna `["Win64"]` a `PlatformAllowList`.',
    Defold: 'Defold',
    'On a Mac with Apple silicon, the [Defold extension](/extensions/defold/) builds `libcounter.a` for `arm64-osx` without calling Extender. Match the name in `ext.manifest` to `DM_DECLARE_EXTENSION` in the C++ bridge.':
        'En un Mac con chip de Apple, la [extensión de Defold](/extensions/defold/) compila `libcounter.a` para `arm64-osx` sin invocar Extender. El nombre de `ext.manifest` debe coincidir con el de `DM_DECLARE_EXTENSION` en el puente de C++.',
    'Supply `cpp`, a standalone `rust` source or both. The `library` option defaults to `name`. Copy either `dist/cpp/counter/` or `dist/rust/counter/` into the game.':
        'Indica un archivo fuente de C++ en `cpp`, un archivo independiente de Rust en `rust` o ambos. De forma predeterminada, `library` toma el valor de `name`. Copia en el juego solo una de las carpetas `dist/cpp/counter/` o `dist/rust/counter/`.',
    'Cocos Creator': 'Cocos Creator',
    'On macOS, the [Cocos Creator extension](/extensions/cocos/) maps each destination in `files` to a source under `root`. It packages the TypeScript, CMake and native sources in `Counter-Creator-3.8.7.zip` without compiling them.':
        'En macOS, la [extensión de Cocos Creator](/extensions/cocos/) asocia cada destino de `files` con un archivo fuente dentro de `root`. Empaqueta los archivos de TypeScript, CMake y código nativo en `Counter-Creator-3.8.7.zip` sin compilarlos.',
    'Each source must be nonempty and at most 1 MiB, with a total limit of 32 MiB. First export the macOS project so that `native/engine/mac/CMakeLists.txt` exists.':
        'Cada archivo fuente debe contener datos y ocupar como máximo 1 MiB, con un límite total de 32 MiB. Exporta primero el proyecto de macOS para generar `native/engine/mac/CMakeLists.txt`.',
    'Install `zip` and `unzip`. To add a trusted archive to an exported Creator 3.8.7 project, call the named export `install(project, archive, { name: "Counter", files: Object.keys(files) })`. It preserves local edits.':
        'Instala `zip` y `unzip`. Para añadir un archivo de confianza a un proyecto exportado desde Creator 3.8.7, llama a la exportación con nombre `install(project, archive, { name: "Counter", files: Object.keys(files) })`. Conserva los cambios locales.',
    'Steam Deck': 'Steam Deck',
    'The [Steam Deck extension](/extensions/steam-deck/) uses `tar` on macOS or Linux to package the entire `export/` directory. Supply a Linux x64 executable linked statically or against glibc. Exclude symlinks and reserve `launch.sh` for the launcher.':
        'La [extensión de Steam Deck](/extensions/steam-deck/) usa `tar` en macOS o Linux para empaquetar todo el directorio `export/`. Proporciona un ejecutable de Linux x64 enlazado de forma estática o con glibc. Excluye los enlaces simbólicos y reserva `launch.sh` para el lanzador.',
    'Replace the sample IDs. The `.steam.tar.gz` archive includes a local SteamPipe preview. The build runs without signing in or uploading files. If your Linux x64 app already declares its executable, use its existing `output` with `steamDeck({ appId, depotId })` and omit `deckGame()`.':
        'Sustituye los identificadores del ejemplo. El archivo `.steam.tar.gz` incluye una vista previa local de SteamPipe. La compilación se realiza sin iniciar sesión ni subir archivos. Si tu aplicación de Linux x64 ya declara su ejecutable, conserva el valor actual de `output` y la llamada a `steamDeck({ appId, depotId })` y omite `deckGame()`.',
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
