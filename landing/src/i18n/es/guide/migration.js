// The guide's "Migrating from cpp.js 1.x" page (src/guide/pages/migration.js) in Spanish, keyed by its English.
export default {
    'Migrating from cpp.js 1.x': 'Migración desde cpp.js 1.x',
    'What changed between cpp.js 1.0.4 and crossbind 2.0: names, packages, config, CLI and runtime API, with the steps to move a project.':
        'Qué cambió entre cpp.js 1.0.4 y crossbind 2.0: nombres, paquetes, configuración, CLI y Runtime API, con los pasos para migrar un proyecto.',
    'crossbind is cpp.js under a new name, with the same header-import model. Work through the steps in order; most projects need the first five. The [cpp.js 1.x documentation](https://v1.crossbind.dev) stays online.':
        'crossbind es cpp.js con un nombre nuevo, con el mismo modelo de importar archivos de encabezado. Sigue los pasos en orden; la mayoría de los proyectos necesitan los cinco primeros. La [documentación de cpp.js 1.x](https://v1.crossbind.dev) sigue en línea.',
    'What was renamed': 'Qué cambió de nombre',
    'cpp.js 1.x': 'cpp.js 1.x',
    'crossbind 2.x': 'crossbind 2.x',
    '`cpp.js`, the CLI and core': '`cpp.js`, la CLI y el núcleo',
    '`@cpp.js/plugin-*`, the seven plugins': '`@cpp.js/plugin-*`, los siete plugins',
    '`crossbind()` from `crossbind`, one plugin for every bundler ([step 4](#bundler))':
        '`crossbind()` de `crossbind`, un plugin para cada empaquetador ([paso 4](#bundler))',
    '`@cpp.js/package-<name>`, every platform in one package':
        '`@cpp.js/package-<name>`, todas las plataformas en un paquete',
    '`@crossbind/extension-<name>`, split per platform: `-wasm`, `-android`, `-ios`, `-wasi`':
        '`@crossbind/extension-<name>`, dividido por plataforma: `-wasm`, `-android`, `-ios`, `-wasi`',
    '`cppjs.build.js`, package authors only': '`cppjs.build.js`, solo para quienes crean paquetes',
    '`.cppjs/` cache directory': 'Directorio de caché `.cppjs/`',
    '`~/.cppjs.json` system config': 'Configuración del sistema `~/.cppjs.json`',
    '`_CPPJS_DATA_PATH_` placeholder in `env`': 'Marcador `_CPPJS_DATA_PATH_` en `env`',
    '`org.js.cpp.<name>` iOS bundle and framework identifiers':
        'Identificadores de bundle y de framework de iOS `org.js.cpp.<name>`',
    '`bugra9/cpp.js` Docker image': 'Imagen de Docker `bugra9/cpp.js`',
    '`ghcr.io/crossbind/web` and `ghcr.io/crossbind/android`, pinned by digest inside the CLI':
        '`ghcr.io/crossbind/web` y `ghcr.io/crossbind/android`, fijadas por digest dentro de la CLI',
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current, on the npm `{tag}` tag; the [changelog](/changelog/) covers both lines.':
        'cpp.js 1.0.4, de enero de 2025, fue la última versión 1.x. crossbind {release} es la actual, con la etiqueta `{tag}` de npm; el [registro de cambios](/changelog/) cubre ambas líneas.',
    'Coming from a cpp.js 2.0 beta?': '¿Vienes de una beta de cpp.js 2.0?',
    'The 2.0 betas published as cpp.js already had the config, CLI and runtime API described here; only the renames in the table apply to you: package names, the config file name, the CLI name and the native identifiers. The last cpp.js documentation stays online at [cpp.js.org](https://cpp.js.org/).':
        'Las betas 2.0 publicadas como cpp.js ya tenían la configuración, la CLI y la Runtime API descritas aquí; solo te afectan los cambios de nombre de la tabla: nombres de paquetes, el nombre del archivo de configuración, el nombre de la CLI y los identificadores nativos. La última documentación de cpp.js sigue en línea en [cpp.js.org](https://cpp.js.org/).',
    '1. Requirements': '1. Requisitos',
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged. Until the first stable release, crossbind packages are on the npm `{tag}` tag, so install commands carry `{suffix}`.':
        'crossbind necesita **Node.js 24.20 o posterior**; cpp.js necesitaba la 18. Docker, CMake 3.28+ para móvil, y Xcode con CocoaPods para iOS no cambian. Hasta la primera versión estable, los paquetes de crossbind están en la etiqueta `{tag}` de npm, así que los comandos de instalación llevan `{suffix}`.',
    '2. Replace the packages': '2. Reemplaza los paquetes',
    'A 1.x package carried the Web, Android and iOS binaries together. A 2.x library is split per platform: `-wasm` for the browser, Node.js and edge, `-android` and `-ios` for apps and React Native, `-wasi` for WASI. `crossbind add` installs the meta package, `@crossbind/extension-gdal`, with the variant of each platform you build.':
        'Un paquete 1.x llevaba juntos los binarios de web, Android e iOS. Una biblioteca 2.x se divide por plataforma: `-wasm` para el navegador, Node.js y edge, `-android` e `-ios` para apps y React Native, `-wasi` para WASI. `crossbind add` instala el metapaquete, `@crossbind/extension-gdal`, con la variante de cada plataforma que compilas.',
    'All eleven 1.x libraries (expat, GDAL, GEOS, GeoTIFF, iconv, PROJ, SpatiaLite, SQLite3, libTIFF, WebP and zlib) are published, with new ones beside them; [Libraries](/extensions/#libraries) lists them.':
        'Las once bibliotecas 1.x (expat, GDAL, GEOS, GeoTIFF, iconv, PROJ, SpatiaLite, SQLite3, libTIFF, WebP y zlib) están publicadas, con otras nuevas junto a ellas; [Bibliotecas](/extensions/#libraries) las enumera.',
    '3. Rename and update the config': '3. Renombra y actualiza la configuración',
    'Rename `cppjs.config.js` to `crossbind.config.js`. Move project settings to the top level and list the extensions the project uses.':
        'Renombra `cppjs.config.js` a `crossbind.config.js`. Mueve los ajustes del proyecto al nivel superior y enumera las extensiones que usa el proyecto.',
    '**Libraries become extensions.** `dependencies: [proj]` becomes `extensions: [proj()]`, imported from `@crossbind/extension-proj`; `crossbind add @crossbind/extension-proj` installs it with its packages for the platforms you build.':
        '**Las bibliotecas pasan a ser extensiones.** `dependencies: [proj]` pasa a ser `extensions: [proj()]`, importada de `@crossbind/extension-proj`; `crossbind add @crossbind/extension-proj` la instala con sus paquetes para las plataformas que compilas.',
    '**Per-platform settings move.** Select platforms and outputs in the project. Write data, environment and flags as functions when they vary by target.':
        '**Los ajustes por plataforma cambian de lugar.** Selecciona las plataformas y las salidas en el proyecto. Escribe los datos, el entorno y los flags como funciones cuando varían según el destino.',
    'For the settings available in the new format, see [Configuration](/reference/config/crossbind-config/).':
        'Para ver los ajustes disponibles en el nuevo formato, consulta [Configuración](/reference/config/crossbind-config/).',
    '4. Swap the bundler plugin': '4. Cambia el plugin del empaquetador',
    "Rollup, Webpack and Rspack take the same `crossbind()` where the cpp.js plugin was; Webpack and Rspack also drop the plugin's `getRule()` and `getDevServerConfig()` lines, as `crossbind()` adds both. Metro's config goes inside `crossbind(...)`, and a React Native app installs `@crossbind/extension-react-native` and `@crossbind/extension-react-native-ios` in place of `@cpp.js/plugin-react-native`. See [Bundler plugins](/reference/extension-options/tools/) and [React Native](/guide/react-native/#metro).":
        'Rollup, Webpack y Rspack reciben el mismo `crossbind()` donde estaba el plugin de cpp.js; Webpack y Rspack también eliminan las líneas `getRule()` y `getDevServerConfig()` del plugin, porque `crossbind()` añade ambas cosas. La configuración de Metro va dentro de `crossbind(...)`, y una app de React Native instala `@crossbind/extension-react-native` y `@crossbind/extension-react-native-ios` en lugar de `@cpp.js/plugin-react-native`. Consulta [Plugins de empaquetadores](/reference/extension-options/tools/) y [React Native](/guide/react-native/#metro).',
    '5. Update the JavaScript': '5. Actualiza el JavaScript',
    'Header imports keep their paths, with the new package names for libraries, such as `@crossbind/extension-gdal/gdal.h`. `initNative()` takes options, which `initCppJs()` did not: worker mode, persistent storage, environment variables ([Runtime API](/reference/js/init-native/#options)).':
        'Las importaciones de archivos de encabezado mantienen sus rutas, con los nuevos nombres de paquete para las bibliotecas, como `@crossbind/extension-gdal/gdal.h`. `initNative()` admite opciones, cosa que `initCppJs()` no hacía: modo worker, almacenamiento persistente, variables de entorno ([Runtime API](/reference/js/init-native/#options)).',
    'The helpers on the returned module keep their names: `toArray`, `toVector`, `getFileBytes`, `getFileList` and `autoMountFiles`. Two things moved:':
        'Las funciones auxiliares del módulo devuelto mantienen sus nombres: `toArray`, `toVector`, `getFileBytes`, `getFileList` y `autoMountFiles`. Cambiaron dos cosas:',
    '`generateVirtualPath()` is now `getRandomPath()`.': '`generateVirtualPath()` ahora es `getRandomPath()`.',
    'Browser files no longer live under `/virtual/`. They mount under `/memfs/<app>/`, or `/opfs/<app>/` with persistent storage ([Files](/guide/files/)). `autoMountFiles` returns the new paths, so code that only uses what it returns keeps working; hard-coded `/virtual/...` paths do not.':
        'Los archivos del navegador ya no viven en `/virtual/`. Se montan en `/memfs/<app>/`, o en `/opfs/<app>/` con almacenamiento persistente ([Archivos](/guide/files/)). `autoMountFiles` devuelve las nuevas rutas, así que el código que solo usa lo que devuelve sigue funcionando; las rutas `/virtual/...` escritas a mano, no.',
    '`process.env.CROSSBIND_APP_PLATFORM`, from earlier 2.0 betas, is now `process.env.CROSSBIND_PLATFORM` ([Page and device](/reference/app/page/#the-device)): the build replaces only the new name.':
        '`process.env.CROSSBIND_APP_PLATFORM`, de las betas anteriores de 2.0, ahora es `process.env.CROSSBIND_PLATFORM` ([Página y dispositivo](/reference/app/page/#the-device)): la compilación solo reemplaza el nombre nuevo.',
    '6. CLI and output names': '6. Nombres de la CLI y de la salida',
    'Run `crossbind build`. Use `-p` for platforms, `-a` for architectures, `-t` for threading (`st` or `mt`), `-o` for outputs and `-b` for the build type. For example, `crossbind build -p wasm -o node -t st` builds the single-threaded Node module.':
        'Ejecuta `crossbind build`. Usa `-p` para las plataformas, `-a` para las arquitecturas, `-t` para el threading (`st` o `mt`), `-o` para las salidas y `-b` para el tipo de compilación. Por ejemplo, `crossbind build -p wasm -o node -t st` compila el módulo de Node de un solo hilo.',
    'Run `crossbind config` to inspect the settings, `crossbind config set NAME value` to change one or `crossbind config delete NAME` to remove it.':
        'Ejecuta `crossbind config` para consultar los ajustes, `crossbind config set NAME value` para cambiar uno o `crossbind config delete NAME` para eliminarlo.',
    'With `CROSSBIND_RUNNER=docker-exec crossbind build` the container starts automatically. `crossbind docker-exec delete` removes the containers for the workspace and interrupts any builds still using them.':
        'Con `CROSSBIND_RUNNER=docker-exec crossbind build`, el contenedor se inicia automáticamente. `crossbind docker-exec delete` elimina los contenedores del workspace e interrumpe las compilaciones que aún los usen.',
    'Earlier versions could save a default runner when you changed another setting. Crossbind reads `DOCKER_RUN`, `DOCKER_EXEC` and `LOCAL` in `~/.crossbind/config.json` as `docker`, `docker-exec` and `local` without rewriting the file. To save the new name, run `crossbind config set RUNNER docker`, for example. For `REMOTE`, choose `remote` for your own server or `cloud` for crossbind cloud. `CROSSBIND_RUNNER` takes precedence over the file and requires the new names.':
        'Las versiones anteriores podían guardar un ejecutor predeterminado al cambiar otro ajuste. crossbind lee `DOCKER_RUN`, `DOCKER_EXEC` y `LOCAL` en `~/.crossbind/config.json` como `docker`, `docker-exec` y `local` sin reescribir el archivo. Para guardar el nombre nuevo, ejecuta, por ejemplo, `crossbind config set RUNNER docker`. Para `REMOTE`, elige `remote` para tu propio servidor o `cloud` para crossbind cloud. `CROSSBIND_RUNNER` tiene prioridad sobre el archivo y exige los nombres nuevos.',
    'New in 2.x.': 'Nuevo en 2.x.',
    '`dist/<name>-wasm-wasm32-st-release.browser.js`, `.node.js`, `.edge.js`: the target is part of the file name.':
        '`dist/<name>-wasm-wasm32-st-release.browser.js`, `.node.js`, `.edge.js`: el destino forma parte del nombre del archivo.',
    '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`, for example `wasm-wasm32-mt-release` or `android-arm64-v8a-mt-release`. Only a library writes it: an app keeps its own archive in `.crossbind/prebuilt/`, and a `dist/prebuilt/` an earlier version left in an app is no longer used, so delete it.':
        '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`, por ejemplo `wasm-wasm32-mt-release` o `android-arm64-v8a-mt-release`. Solo una biblioteca escribe esta carpeta: una app guarda su propia biblioteca estática en `.crossbind/prebuilt/`, y un `dist/prebuilt/` que una versión anterior dejó en una app ya no se usa, así que bórralo.',
    'A script or a Cloudflare Worker that imports the built module by file name needs the new path; [Node.js](/guide/node/) and [Edge](/guide/edge/) show the current names.':
        'Un script o un Cloudflare Worker que importa el módulo compilado por su nombre de archivo necesita la nueva ruta; [Node.js](/guide/node/) y [Edge](/guide/edge/) muestran los nombres actuales.',
    '7. Rebuild native apps': '7. Recompila las apps nativas',
    'iOS frameworks are identified as `dev.crossbind.<name>` instead of `org.js.cpp.<name>`. In a React Native project run `pod install` again and rebuild both platforms; the JavaScript side needs nothing beyond step 5.':
        'Los frameworks de iOS se identifican como `dev.crossbind.<name>` en lugar de `org.js.cpp.<name>`. En un proyecto de React Native, vuelve a ejecutar `pod install` y recompila ambas plataformas; el lado de JavaScript no necesita nada más que el paso 5.',
    'What you gain, optional': 'Lo que ganas, opcional',
    '[Rust](/guide/rust/): `.rs` imports, `cargo({ … })` and `rust({ crate })` packages.':
        '[Rust](/guide/rust/): importaciones `.rs`, `cargo({ … })` y paquetes `rust({ crate })`.',
    "[Executables](/guide/executables/): `platform: 'wasi'` builds and the `-standalone-wasi` command tools.":
        "[Ejecutables](/guide/executables/): compilaciones `platform: 'wasi'` y las herramientas de comandos `-standalone-wasi`.",
    "[Threads and workers](/guide/threads/): `threading: 'mt'` and worker mode.":
        "[Hilos y workers](/guide/threads/): `threading: 'mt'` y el modo worker.",
    '[Files](/guide/files/): persistent OPFS storage in the browser.':
        '[Archivos](/guide/files/): almacenamiento OPFS persistente en el navegador.',
    'Generated TypeScript types through `dts`, see [Configuration](/reference/config/crossbind-config/).':
        'Tipos de TypeScript generados mediante `dts`, consulta [Configuración](/reference/config/crossbind-config/).',
    Checklist: 'Lista de comprobación',
    'Node.js 24.20 or newer.': 'Node.js 24.20 o posterior.',
    'Packages swapped; one library variant per platform.':
        'Paquetes reemplazados; una variante de biblioteca por plataforma.',
    '`crossbind.config.js` renamed, dependency imports and target settings updated.':
        '`crossbind.config.js` renombrado, importaciones de dependencias y ajustes de destino actualizados.',
    'Bundler plugin import renamed.': 'Importación del plugin del empaquetador renombrada.',
    '`initCppJs` is `initNative`; no hard-coded `/virtual/` paths.':
        '`initCppJs` es `initNative`; sin rutas `/virtual/` escritas a mano.',
    'Build scripts use the new CLI flags and output names.':
        'Los scripts de compilación usan los nuevos flags de la CLI y los nuevos nombres de salida.',
    'Mobile: pods reinstalled, both apps rebuilt.': 'Móvil: pods reinstalados, ambas apps recompiladas.',
    Versions: 'Versiones',
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current; the [changelog](/changelog/) covers both lines.':
        'cpp.js 1.0.4, de enero de 2025, fue la última versión 1.x. crossbind {release} es la actual; el [registro de cambios](/changelog/) cubre ambas líneas.',
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged.':
        'crossbind necesita **Node.js 24.20 o posterior**; cpp.js necesitaba la 18. Docker, CMake 3.28+ para móvil, y Xcode con CocoaPods para iOS no cambian.',
};
