// The reference's "Override points" page (src/reference/pages/config/overrides.js) in Spanish, keyed by its English.
export default {
    '33': '33',
    'Override points': 'Puntos de sobrescritura',
    'The sixteen places a build can be changed, from the least invasive to the most, and the defaults they change.':
        'Los dieciséis lugares en los que se puede cambiar una compilación, del menos invasivo al más, y los valores predeterminados que cambian.',
    'crossbind picks a default for every build flag, environment variable, path and toolchain. These are the sixteen places to change one, in five layers from the least invasive to the most; start with the least invasive one that does the job.':
        'crossbind elige un valor predeterminado para cada flag de compilación, variable de entorno, ruta y cadena de herramientas. Estos son los dieciséis lugares para cambiar uno, en cinco capas del menos invasivo al más; empieza por el menos invasivo que resuelva el problema.',
    'Layer 1: Target filter (narrow the build matrix)': 'Capa 1: filtro de destinos (reducir la matriz de compilación)',
    '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}':
        '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}',
    'Restrict which built-in targets build. It changes no default; it skips the targets you do not need.':
        'Limita qué destinos integrados se compilan. No cambia ningún valor predeterminado; omite los destinos que no necesitas.',
    "When to reach for this **first**: shipping faster (don't build iOS for an internal Node tool), or constraining a per-package build (a wasm-only package has no reason to define ios/android variants).":
        'Cuándo recurrir a esto **primero**: para publicar más rápido (no compiles para iOS una herramienta interna de Node), o para limitar la compilación de un paquete (un paquete solo para wasm no tiene motivo para definir variantes de ios/android).',
    'Layer 2: Per-target declarative overrides': 'Capa 2: sobrescrituras declarativas por destino',
    '2. targetSpecs[].specs.cmake.compileOptions': '2. targetSpecs[].specs.cmake.compileOptions',
    "Add compiler flags to the sources crossbind compiles with its own CMakeLists (your native sources and the generated bindings) for matching targets. Entries from dependencies are added too. CMake configure flags (`-D…`) for an upstream library belong in its recipe's `getBuildParams` (#11); an array under `specs.cmake` is rejected.":
        'Añade flags del compilador al código fuente que crossbind compila con su propio CMakeLists (tu código nativo y los bindings generados) para los destinos que coinciden. También se añaden las entradas de las dependencias. Los flags de configuración de CMake (`-D…`) para una biblioteca de upstream van en el `getBuildParams` de su receta (#11); un array bajo `specs.cmake` se rechaza.',
    '3. targetSpecs[].specs.binary.emccFlags': '3. targetSpecs[].specs.binary.emccFlags',
    'Append `-s` / `-O` flags to emcc command. Wasm only.': 'Añade flags `-s` / `-O` al comando de emcc. Solo wasm.',
    '4. targetSpecs[].specs.env': '4. targetSpecs[].specs.env',
    'Environment variables of the running module. A value can be a pure function of `(state, target)`, which crossbind calls wherever it reads the env ([ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)), and `_CROSSBIND_DATA_PATH_` in a value becomes the runtime data folder. `crossbind.config.js` has no top-level `env`.':
        'Variables de entorno del módulo en ejecución. Un valor puede ser una función pura de `(state, target)`, a la que crossbind llama dondequiera que lee el entorno ([ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)), y `_CROSSBIND_DATA_PATH_` en un valor se convierte en la carpeta de datos en tiempo de ejecución. `crossbind.config.js` no tiene `env` de nivel superior.',
    '5. targetSpecs[].specs.data': '5. targetSpecs[].specs.data',
    'Bundle data files into the `.data` preload.': 'Incluye archivos de datos en la precarga `.data`.',
    '6. targetSpecs[].specs.ignoreLibName': '6. targetSpecs[].specs.ignoreLibName',
    'Suppress specific `.a` names from the link line. Use when an upstream lib clashes with another transitive dep.':
        'Quita nombres de `.a` concretos de la línea de enlazado. Úsalo cuando una biblioteca de upstream choca con otra dependencia transitiva.',
    'Layer 3: crossbind.config.js global': 'Capa 3: crossbind.config.js global',
    '7. functions.isEnabled: (target) => boolean': '7. functions.isEnabled: (target) => boolean',
    'Override the default "is this target buildable?" check (default: returns true if the target\'s output binary already exists). Useful for skipping heavy targets in CI subsets.':
        'Sobrescribe la comprobación predeterminada «¿se puede compilar este destino?» (de forma predeterminada: devuelve true si el binario de salida del destino ya existe). Útil para omitir destinos pesados en subconjuntos de CI.',
    '8. extensions: [...], without and overrides': '8. extensions: [...], without y overrides',
    "`extensions` lists what the project builds with: libraries, package sources, languages and an app's extensions, each called with its options, as `gdal({ features: ['jpeg2000'] })` ([The graph](/reference/extension-api/libraries/#the-graph)). A library's platform packages link in the order their `package.json` files give (pnpm topological per ADR-0002), and a library of the graph whose `target.runtime` is `'mt'` auto-promotes you to `mt`.":
        "`extensions` enumera con qué compila el proyecto: bibliotecas, fuentes de paquetes, lenguajes y las extensiones de una app, cada una llamada con sus opciones, como `gdal({ features: ['jpeg2000'] })` ([El grafo](/reference/extension-api/libraries/#the-graph)). Los paquetes de plataforma de una biblioteca se enlazan en el orden que dan sus archivos `package.json` (orden topológico de pnpm según ADR-0002), y una biblioteca del grafo cuyo `target.runtime` es `'mt'` te promueve automáticamente a `mt`.",
    "`without: ['lerc']` leaves out a library or an extension the graph would bring, and `overrides: { proj: { getBuildParams } }` rebuilds a library from source with other flags ([Customizing a build](/guide/customizing-a-build/)). Both are read in the project being built alone.":
        "`without: ['lerc']` deja fuera una biblioteca o una extensión que traería el grafo, y `overrides: { proj: { getBuildParams } }` recompila una biblioteca desde el código fuente con otros flags ([Personalizar una compilación](/guide/customizing-a-build/)). Ambos se leen solo en el proyecto que se compila.",
    '9. paths.cmake': '9. paths.cmake',
    "Point at a custom `CMakeLists.txt` instead of the project default. Rarely needed: crossbind's bundled CMakeLists works for almost every project.":
        'Apunta a un `CMakeLists.txt` propio en lugar del predeterminado del proyecto. Rara vez hace falta: el CMakeLists que incluye crossbind sirve para casi cualquier proyecto.',
    'Layer 4: crossbind.build.js hooks (package authors only)':
        'Capa 4: hooks de crossbind.build.js (solo para quienes crean paquetes)',
    "These are for the authors of the library families in `extensions/`, wrapping an upstream library. Consumer apps don't write `crossbind.build.js`.":
        'Son para quienes crean las familias de bibliotecas de `extensions/`, que envuelven una biblioteca de upstream. Las apps que las usan no escriben `crossbind.build.js`.',
    '10. getURL: (version) => string': '10. getURL: (version) => string',
    'Source acquisition: the CLI downloads the tarball at this URL and extracts it.':
        'Obtención del código fuente: la CLI descarga el tarball de esta URL y lo extrae.',
    '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]':
        '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]',
    "Returns flags appended to `cmake configure` (or `configureProgram`, default `./configure`, if `buildType: 'configure'`). Receives the current `target`, this target's dependency paths (`depPaths.<libName>.header`, `.lib`), the library extension (`'so'` on Android, `'a'` elsewhere) and the target's build directory.":
        "Devuelve flags que se añaden a `cmake configure` (o a `configureProgram`, `./configure` de forma predeterminada, si `buildType: 'configure'`). Recibe el `target` actual, las rutas de las dependencias de este destino (`depPaths.<libName>.header`, `.lib`), la extensión de la biblioteca (`'so'` en Android, `'a'` en el resto) y el directorio de compilación del destino.",
    '12. getExtraLibs: (target) => string[]': '12. getExtraLibs: (target) => string[]',
    'Returns extra libs to add to the link line beyond what `dependencies` already wires up.':
        'Devuelve bibliotecas adicionales que añadir a la línea de enlazado además de lo que ya conecta `dependencies`.',
    '13. env: ((target) => string[]) | string[]': '13. env: ((target) => string[]) | string[]',
    'Build-time env vars (CFLAGS, CXXFLAGS, LDFLAGS as string literals). Different from `targetSpecs[].specs.env` (#4), which is runtime.':
        'Variables de entorno en tiempo de compilación (CFLAGS, CXXFLAGS, LDFLAGS como literales de string). Distinto de `targetSpecs[].specs.env` (#4), que es de tiempo de ejecución.',
    '14. replaceList: [{regex, replacement, paths}] or sourceReplaceList: (target, depPaths) => Array<...>':
        '14. replaceList: [{regex, replacement, paths}] o sourceReplaceList: (target, depPaths) => Array<...>',
    "Patch upstream source via regex. Use when the upstream lib has CPU intrinsics, raw pointers, or platform-specific assembly that doesn't compile for your target.":
        'Parchea el código fuente de upstream mediante una regex. Úsalo cuando la biblioteca de upstream tiene intrínsecos de CPU, punteros sin procesar o ensamblador específico de la plataforma que no compila para tu destino.',
    'Real example: gdal-wasm uses this to gate CPU intrinsics; curl-wasm uses it to swap socket calls for `emscripten_fetch`.':
        'Ejemplo real: gdal-wasm lo usa para condicionar intrínsecos de CPU; curl-wasm lo usa para cambiar las llamadas de socket por `emscripten_fetch`.',
    "`replaceList` patches the extracted source once, for every target. `sourceReplaceList` runs per target in a `configure` build, on the target's copy of the source.":
        '`replaceList` parchea el código fuente extraído una vez, para todos los destinos. `sourceReplaceList` se ejecuta por destino en una compilación `configure`, sobre la copia del código fuente del destino.',
    "An upstream fix the pinned release lacks goes in `patches` instead, as the unified diff upstream published: `patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`. It is applied with `git apply` before `replaceList`, and a patch that does not apply stops the build ([crossbind.build.js](/reference/config/crossbind-build/)).":
        "Una corrección de upstream que le falta a la versión fijada va en cambio en `patches`, como el diff unificado que publicó upstream: `patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`. Se aplica con `git apply` antes de `replaceList`, y un parche que no se aplica detiene la compilación ([crossbind.build.js](/reference/config/crossbind-build/)).",
    '15. beforeRun: (cmakeDir) => Array<{program, parameters}>':
        '15. beforeRun: (cmakeDir) => Array<{program, parameters}>',
    'Run shell commands before cmake configure (e.g. `autoreconf -fi` for autotools projects).':
        'Ejecuta comandos de shell antes de la configuración de cmake (por ejemplo, `autoreconf -fi` para proyectos de autotools).',
    "16. copyToSource / copyToDist: { 'src': ['dest', ...] }":
        "16. copyToSource / copyToDist: { 'src': ['dest', ...] }",
    "`copyToSource` injects files into the build dir before configure (gdal's empty.cpp linker hint). `copyToDist` ships extra files alongside artifacts (openssl's cacert.pem).":
        '`copyToSource` inyecta archivos en el directorio de compilación antes de la configuración (la pista para el enlazador empty.cpp de gdal). `copyToDist` distribuye archivos adicionales junto a los artefactos (el cacert.pem de openssl).',
    'Layer 5: System (machine-wide)': 'Capa 5: sistema (para todo el equipo)',
    '~/.crossbind/config.json: host-wide keys': '~/.crossbind/config.json: claves para todo el equipo',
    'Required for iOS device builds (not the simulator).':
        'Necesario para compilaciones para dispositivos iOS (no para el simulador).',
    "This machine's upload key, which signs an Android app's release and its bundle; `crossbind app key upload` sets it ([The upload key](/guide/google-play/#upload-key)). Env: `CROSSBIND_ANDROID_KEYSTORE`.":
        'La clave de subida de este equipo, que firma la compilación de producción de una app de Android y su bundle; `crossbind app key upload` la define ([La clave de subida](/guide/google-play/#upload-key)). Entorno: `CROSSBIND_ANDROID_KEYSTORE`.',
    "The upload key's alias in `ANDROID_KEYSTORE`. Env: `CROSSBIND_ANDROID_KEY_ALIAS`.":
        'El alias de la clave de subida en `ANDROID_KEYSTORE`. Entorno: `CROSSBIND_ANDROID_KEY_ALIAS`.',
    "The `.p8` file of an App Store Connect API key, with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go in place of Xcode's account and Apple notarizes a macOS app ([Signing a macOS app](/reference/app/installers/#signing-a-macos-app)). `crossbind config set` keeps its full path and refuses the key's own text. Env: `CROSSBIND_APPLE_API_KEY`.":
        'El archivo `.p8` de una clave de API de App Store Connect, con la que `crossbind app store --send` y `crossbind app release` acceden a App Store Connect, las subidas se hacen en lugar de con la cuenta de Xcode y Apple notariza una app de macOS ([Firmar una app de macOS](/reference/app/installers/#signing-a-macos-app)). `crossbind config set` guarda su ruta completa y rechaza el texto de la propia clave. Entorno: `CROSSBIND_APPLE_API_KEY`.',
    "The key's ID, which the file's name gives where it is `AuthKey_<key id>.p8`. Env: `CROSSBIND_APPLE_API_KEY_ID`.":
        'El ID de la clave, que indica el nombre del archivo cuando es `AuthKey_<key id>.p8`. Entorno: `CROSSBIND_APPLE_API_KEY_ID`.',
    "The key's issuer ID, which App Store Connect shows above its keys. Env: `CROSSBIND_APPLE_API_ISSUER`.":
        'El ID del emisor de la clave, que App Store Connect muestra encima de sus claves. Entorno: `CROSSBIND_APPLE_API_ISSUER`.',
    "Where toolchain steps run. `'DOCKER_EXEC'` reuses a long-lived container that you create yourself. crossbind never creates one; when it is missing or wrong, it prints the exact `docker run` command, name and both mounts. `'LOCAL'` skips Docker and needs every toolchain installed. `'REMOTE'` sends each image's steps to that image's runner, without waiting on the lock below, and stops a step whose image has no address ([Remote builds](/guide/remote-builds/)). On a Mac, `@crossbind/bridge-tools` makes every bridge but Android's under any runner, so a macOS or iOS build, which Xcode compiles, runs on the Mac alone. Under either Docker runner, builds running at the same time compile one at a time, as their containers share the memory of Docker's VM; a waiting build says so and names `~/.crossbind/docker-compile.lock`. Env: `CROSSBIND_RUNNER`.":
        "Dónde se ejecutan los pasos de la cadena de herramientas. `'DOCKER_EXEC'` reutiliza un contenedor de larga duración que creas tú. crossbind nunca crea uno; cuando falta o es incorrecto, imprime el comando `docker run` exacto, el nombre y los dos montajes. `'LOCAL'` omite Docker y necesita todas las cadenas de herramientas instaladas. `'REMOTE'` envía los pasos de cada imagen al ejecutor de esa imagen, sin esperar al bloqueo de más abajo, y detiene un paso cuya imagen no tiene dirección ([Compilaciones remotas](/guide/remote-builds/)). En un Mac, `@crossbind/bridge-tools` crea todos los puentes salvo el de Android con cualquier ejecutor, así que una compilación de macOS o iOS, que compila Xcode, se ejecuta solo en el Mac. Con cualquiera de los dos ejecutores de Docker, las compilaciones que se ejecutan a la vez compilan de una en una, ya que sus contenedores comparten la memoria de la VM de Docker; una compilación que espera lo indica y nombra `~/.crossbind/docker-compile.lock`. Entorno: `CROSSBIND_RUNNER`.",
    "Under `RUNNER=REMOTE`, the address of that image's runner. Its token comes only from `CROSSBIND_TOKEN_<IMAGE>` in the environment. Env: `CROSSBIND_REMOTE_URL_<IMAGE>`.":
        'Con `RUNNER=REMOTE`, la dirección del ejecutor de esa imagen. Su token solo viene de `CROSSBIND_TOKEN_<IMAGE>` en el entorno. Entorno: `CROSSBIND_REMOTE_URL_<IMAGE>`.',
    'Under `RUNNER=REMOTE`, the runner of every image without an address of its own; its token comes from `CROSSBIND_TOKEN`. Env: `CROSSBIND_REMOTE_URL`.':
        'Con `RUNNER=REMOTE`, el ejecutor de cada imagen sin dirección propia; su token viene de `CROSSBIND_TOKEN`. Entorno: `CROSSBIND_REMOTE_URL`.',
    'A registry prefix to pull the build images from, such as `registry.example.dev/crossbind`. crossbind appends the release digest, so builds stay reproducible. Env: `CROSSBIND_REGISTRY_MIRROR`.':
        'Un prefijo de registro desde el que descargar las imágenes de compilación, como `registry.example.dev/crossbind`. crossbind añade el digest de la versión, así que las compilaciones siguen siendo reproducibles. Entorno: `CROSSBIND_REGISTRY_MIRROR`.',
    'The image for wasm and wasi builds instead of the pinned one. A reference without the release digest loses the reproducibility guarantee. Env: `CROSSBIND_IMAGE_WEB`.':
        'La imagen para las compilaciones de wasm y wasi en lugar de la fijada. Una referencia sin el digest de la versión pierde la garantía de reproducibilidad. Entorno: `CROSSBIND_IMAGE_WEB`.',
    'The same, for android builds. Env: `CROSSBIND_IMAGE_ANDROID`.':
        'Lo mismo, para las compilaciones de android. Entorno: `CROSSBIND_IMAGE_ANDROID`.',
    'The same, for Android apps, which build and package in the android-app image. Env: `CROSSBIND_IMAGE_ANDROID_APP`.':
        'Lo mismo, para las apps de Android, que se compilan y empaquetan en la imagen android-app. Entorno: `CROSSBIND_IMAGE_ANDROID_APP`.',
    "Environment only. An image of this machine's Docker that builds of that image mount as Rust's tool image, to test one. It loses the reproducibility guarantee. Mounting an image takes Docker Engine 28 or later.":
        'Solo en el entorno. Una imagen del Docker de este equipo que las compilaciones de esa imagen montan como imagen de herramienta de Rust, para probar una. Pierde la garantía de reproducibilidad. Montar una imagen requiere Docker Engine 28 o posterior.',
    "These apply to every crossbind project on the machine. Use them sparingly: they don't travel with the project.":
        'Se aplican a todos los proyectos de crossbind del equipo. Úsalos con moderación: no viajan con el proyecto.',
    "`~/.crossbind/` keeps the rest of what crossbind has on the machine: the crossbind cloud sign-in (`credentials.json`), the Android upload key (`keys/`), Android's debug key (`android/`) and, on Windows, extensions' secrets (`secrets/`). What crossbind downloads or builds again (crates, Conan packages, Hermes, Gradle's caches) is in `~/.crossbind/cache/`, which can be deleted whenever no build runs. Earlier releases kept the settings in `~/.crossbind.json` and their caches in `~/.crossbind/` itself; the first run after upgrading from one moves the settings to `~/.crossbind/config.json` and deletes those caches, which builds then download again into `cache/`. A `RUNNER=DOCKER_EXEC` container mounts parts of `cache/`: make it again after the upgrade, and after deleting `cache/`.":
        '`~/.crossbind/` guarda el resto de lo que crossbind tiene en el equipo: el inicio de sesión en la nube de crossbind (`credentials.json`), la clave de subida de Android (`keys/`), la clave de depuración de Android (`android/`) y, en Windows, los secretos de las extensiones (`secrets/`). Lo que crossbind descarga o vuelve a compilar (crates, paquetes de Conan, Hermes, las cachés de Gradle) está en `~/.crossbind/cache/`, que puede borrarse siempre que no haya ninguna compilación en curso. Las versiones anteriores guardaban los ajustes en `~/.crossbind.json` y sus cachés en el propio `~/.crossbind/`; la primera ejecución tras actualizar desde una de ellas mueve los ajustes a `~/.crossbind/config.json` y borra esas cachés, que las compilaciones vuelven a descargar después en `cache/`. Un contenedor `RUNNER=DOCKER_EXEC` monta partes de `cache/`: vuelve a crearlo después de la actualización, y después de borrar `cache/`.',
    '`CROSSBIND_SCCACHE=1`, set in the environment only, sends every C, C++, Objective-C and Objective-C++ compile through [sccache](https://github.com/mozilla/sccache), which its own `SCCACHE_*` variables point at a cache: a folder by default, or S3 and R2 with `SCCACHE_BUCKET`, `SCCACHE_ENDPOINT`, `SCCACHE_REGION` and the `AWS_*` keys.':
        '`CROSSBIND_SCCACHE=1`, definido solo en el entorno, hace pasar cada compilación de C, C++, Objective-C y Objective-C++ por [sccache](https://github.com/mozilla/sccache), al que sus propias variables `SCCACHE_*` dirigen a una caché: una carpeta de forma predeterminada, o S3 y R2 con `SCCACHE_BUCKET`, `SCCACHE_ENDPOINT`, `SCCACHE_REGION` y las claves `AWS_*`.',
    "A wasm build compiles without it: sccache can cache none of emscripten's compiles.":
        'Una compilación wasm compila sin él: sccache no puede almacenar en caché ninguna de las compilaciones de emscripten.',
    "crossbind appends the target's platform and architecture to `SCCACHE_C_CUSTOM_CACHE_BUSTER`, which sccache hashes into every key, as the Windows image's compilers take their target from their own names.":
        'crossbind añade la plataforma y la arquitectura del destino a `SCCACHE_C_CUSTOM_CACHE_BUSTER`, que sccache incluye en el hash de cada clave, ya que los compiladores de la imagen de Windows toman su destino de sus propios nombres.',
    "A Mac needs sccache on the `PATH` (`brew install sccache`). Docker builds run the image's own, from image family 1.0.21, and get the settings by name, so no key sits on the command line; `SCCACHE_DIR` is mounted, and under `DOCKER_EXEC` it must be inside the project.":
        'Un Mac necesita sccache en el `PATH` (`brew install sccache`). Las compilaciones de Docker ejecutan el de la imagen, desde la familia de imágenes 1.0.21, y reciben los ajustes por nombre, así que ninguna clave queda en la línea de comandos; `SCCACHE_DIR` se monta, y con `DOCKER_EXEC` tiene que estar dentro del proyecto.',
    "`RUNNER=REMOTE` refuses it, as the runner would need your cache's keys.":
        '`RUNNER=REMOTE` lo rechaza, ya que el ejecutor necesitaría las claves de tu caché.',
    'Defaults reference': 'Referencia de valores predeterminados',
    'Emscripten flags (always-on, set by buildWasm.js)':
        'Flags de Emscripten (siempre activos, los define buildWasm.js)',
    '🔒 leave it, ✅ safe to override, ⚠️ change it only for the reason given.':
        '🔒 déjalo, ✅ se puede sobrescribir sin riesgo, ⚠️ cámbialo solo por el motivo indicado.',
    '🔒 **`-O3`**, release: maximum optimization. Leave it unless you are debugging a codegen issue.':
        '🔒 **`-O3`**, release: optimización máxima. Déjalo salvo que estés depurando un problema de generación de código.',
    '✅ **`-O0`**, debug: no optimization.': '✅ **`-O0`**, debug: sin optimización.',
    '🔒 **`-msimd128`**, wasm: the SIMD128 instruction set.':
        '🔒 **`-msimd128`**, wasm: el conjunto de instrucciones SIMD128.',
    '🔒 **`-sMEMORY64=1`**, wasm64 only: 64-bit memory, set by `target.arch`, not by a flag.':
        '🔒 **`-sMEMORY64=1`**, solo wasm64: memoria de 64 bits, que define `target.arch`, no un flag.',
    "✅ **`-sSTACK_SIZE=1MB`** (and `-sSTACK_OVERFLOW_CHECK=1` in debug), when the link includes Rust: the stack for Rust code; a C++ build keeps Emscripten's 64KB. A size in the config wins (see `STACK_SIZE` below).":
        '✅ **`-sSTACK_SIZE=1MB`** (y `-sSTACK_OVERFLOW_CHECK=1` en debug), cuando el enlazado incluye Rust: la pila para el código de Rust; una compilación de C++ conserva los 64 KB de Emscripten. Un tamaño en la configuración tiene prioridad (consulta `STACK_SIZE` más abajo).',
    '✅ **`-pthread`** and **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**, mt only: a thread pool of at most 2 workers, 1 where `hardwareConcurrency` is unavailable. `PTHREAD_POOL_SIZE` is tunable (see below).':
        '✅ **`-pthread`** y **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**, solo mt: un grupo de hilos de 2 workers como máximo, 1 donde `hardwareConcurrency` no está disponible. `PTHREAD_POOL_SIZE` se puede ajustar (consulta más abajo).',
    '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**, mt only: abort when more pthreads are asked for than the pool holds; no growth. Lower it to `1` (warn and grow) or `0` (grow silently) only if your code starts threads without bound.':
        '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**, solo mt: aborta cuando se piden más pthreads de los que caben en el grupo; sin crecimiento. Bájalo a `1` (avisa y crece) o `0` (crece sin avisar) solo si tu código inicia hilos sin límite.',
    '🔒 **`-lembind`**, always: the embind binding library. Required.':
        '🔒 **`-lembind`**, siempre: la biblioteca de bindings de embind. Obligatorio.',
    '✅ **`-Wl,--whole-archive`**, the Bridge archive only: keeps embind registrations (static initializers) alive. `export.wholeArchive: true` on the app restores the old all-archives layout; a library can declare the same in its own config.':
        '✅ **`-Wl,--whole-archive`**, solo la biblioteca estática Bridge: mantiene vivos los registros de embind (inicializadores estáticos). `export.wholeArchive: true` en la app restaura la antigua disposición con todas las bibliotecas estáticas enteras; una biblioteca puede declarar lo mismo en su propia configuración.',
    '🔒 **`-fwasm-exceptions`**, always: C++ exceptions through Wasm EH. Required for `throw` to work.':
        '🔒 **`-fwasm-exceptions`**, siempre: excepciones de C++ mediante Wasm EH. Necesario para que `throw` funcione.',
    '🔒 **`-sWASM=1`**, always: wasm output, not asm.js.': '🔒 **`-sWASM=1`**, siempre: salida wasm, no asm.js.',
    "🔒 **`-sMODULARIZE=1`**, always: the ES module wrapper crossbind's bundling depends on.":
        '🔒 **`-sMODULARIZE=1`**, siempre: el wrapper de módulo ES del que depende el empaquetado de crossbind.',
    '🔒 **`-sDYNAMIC_EXECUTION=0`**, always: no `eval` or `new Function`. Required under a strict Content Security Policy.':
        '🔒 **`-sDYNAMIC_EXECUTION=0`**, siempre: sin `eval` ni `new Function`. Necesario con una Content Security Policy estricta.',
    '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**, always: the function table size. Raise it on "Cannot enlarge function table".':
        '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**, siempre: el tamaño de la tabla de funciones. Súbelo cuando aparezca «Cannot enlarge function table».',
    '🔒 **`-sALLOW_MEMORY_GROWTH=1`**, always: the heap grows at run time. Do not disable it.':
        '🔒 **`-sALLOW_MEMORY_GROWTH=1`**, siempre: el heap crece en tiempo de ejecución. No lo desactives.',
    "🔒 **`-sFORCE_FILESYSTEM=1`**, always: always includes the filesystem, which crossbind's fs adapters depend on.":
        '🔒 **`-sFORCE_FILESYSTEM=1`**, siempre: incluye siempre el sistema de archivos, del que dependen los adaptadores de fs de crossbind.',
    '🔒 **`-sWASMFS`**, browser and node: the new filesystem backend, which OPFS depends on.':
        '🔒 **`-sWASMFS`**, browser y node: el nuevo backend del sistema de archivos, del que depende OPFS.',
    "🔒 **`-Wl,--wrap=__wasi_fd_sync`, `-Wl,--wrap=__syscall_fdatasync`**, node: `fsync` and `fdatasync` on a host file succeed instead of trapping in WasmFS's Node backend.":
        '🔒 **`-Wl,--wrap=__wasi_fd_sync`, `-Wl,--wrap=__syscall_fdatasync`**, node: `fsync` y `fdatasync` sobre un archivo del host tienen éxito en lugar de provocar un trap en el backend de Node de WasmFS.',
    "🔒 **`-sEXPORT_NAME=Module2`**, always: the JavaScript namespace crossbind's bundling depends on.":
        '🔒 **`-sEXPORT_NAME=Module2`**, siempre: el espacio de nombres de JavaScript del que depende el empaquetado de crossbind.',
    'Emscripten 6.0.13 enables WebAssembly BigInt integration for every supported engine. crossbind therefore relies on that toolchain default instead of passing the deprecated `WASM_BIGINT` setting; `i64` values still cross the JavaScript boundary as `bigint`.':
        'Emscripten 6.0.13 activa la integración de BigInt de WebAssembly para todos los motores compatibles. Por eso, crossbind se basa en ese valor predeterminado de la cadena de herramientas en lugar de pasar el ajuste obsoleto `WASM_BIGINT`; los valores `i64` siguen cruzando la frontera de JavaScript como `bigint`.',
    'Per-runtimeEnv flags': 'Flags por runtimeEnv',
    runtimeEnv: 'runtimeEnv',
    browser: 'browser',
    edge: 'edge',
    node: 'node',
    'CMake flags (set by getCmakeParameters.js)': 'Flags de CMake (los define getCmakeParameters.js)',
    '🔒 **`-DPROJECT_NAME`**: `general.name`; internal.': '🔒 **`-DPROJECT_NAME`**: `general.name`; interno.',
    '🔒 **`-DPROJECT_TARGET_*`**: the platform, arch, runtime and buildType, for routing.':
        '🔒 **`-DPROJECT_TARGET_*`**: platform, arch, runtime y buildType, para el enrutamiento.',
    '🔒 **`-DBUILD_TYPE=STATIC`**, wasm and ios: static libraries, which emcc and iOS frameworks require.':
        '🔒 **`-DBUILD_TYPE=STATIC`**, wasm e ios: bibliotecas estáticas, que requieren emcc y los frameworks de iOS.',
    "🔒 **`-DBUILD_TYPE=SHARED`**, android: shared libraries, which Android's dynamic loading requires.":
        '🔒 **`-DBUILD_TYPE=SHARED`**, android: bibliotecas compartidas, que requiere la carga dinámica de Android.',
    '🔒 **`-DBUILD_SHARED_LIBS=OFF`**, wasm and ios: the inverse of the above.':
        '🔒 **`-DBUILD_SHARED_LIBS=OFF`**, wasm e ios: lo inverso de lo anterior.',
    '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**, per platform: the toolchain pin.':
        '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**, por plataforma: la cadena de herramientas fijada.',
    '🔒 **`-DANDROID_PLATFORM=android-33`**, android: the NDK API level, fixed (see Android API level below).':
        '🔒 **`-DANDROID_PLATFORM=android-33`**, android: el nivel de API del NDK, fijo (consulta el nivel de API de Android más abajo).',
    '🔒 **`-DANDROID_STL=c++_shared`**, android: one C++ runtime. Every library of an app links the one `libc++_shared.so` it ships, as Android compares `type_info` by address.':
        '🔒 **`-DANDROID_STL=c++_shared`**, android: un único entorno de ejecución de C++. Cada biblioteca de una app enlaza el único `libc++_shared.so` que distribuye, ya que Android compara `type_info` por dirección.',
    '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**, ios: the iOS minimum, fixed (see iOS deployment target below).':
        '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**, ios: el mínimo de iOS, fijo (consulta el destino de implementación de iOS más abajo).',
    'System defaults': 'Valores predeterminados del sistema',
    Variable: 'Variable',
    Source: 'Código fuente',
    'Android NDK': 'Android NDK',
    'Docker image pin': 'Imagen de Docker fijada',
    'Android API': 'API de Android',
    'CMake flag': 'Flag de CMake',
    'iOS deployment': 'Destino de implementación de iOS',
    '15.1': '15.1',
    Bitcode: 'Bitcode',
    'embedded (release) / marker (debug)': 'incrustado (release) / marcador (debug)',
    'iOS only': 'Solo iOS',
    'Emscripten cache': 'Caché de Emscripten',
    '`/emsdk/upstream/emscripten/cache` in the web image': '`/emsdk/upstream/emscripten/cache` en la imagen web',
    'WASI flags (`-p wasi`)': 'Flags de WASI (`-p wasi`)',
    "Compile (C and C++): `--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false` (+ `-fwasm-exceptions` for C++). The explicit `--target` matters: the sdk's clang still defaults to wasip1. The `-mexception-handling` target feature is what unlocks wasi-libc's `setjmp.h`; engines only run the standard EH format, hence the legacy toggle.":
        'Compilación (C y C++): `--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false` (+ `-fwasm-exceptions` para C++). El `--target` explícito importa: el clang del sdk sigue usando wasip1 de forma predeterminada. La feature de destino `-mexception-handling` es lo que desbloquea el `setjmp.h` de wasi-libc; los motores solo ejecutan el formato EH estándar, de ahí el interruptor legacy.',
    'Link (after every archive, as order matters): `-lunwind -lsetjmp -lwasi-emulated-*`, plus `assets/wasi-runtime/stubs.c` (clean-failing `dlopen` family, no-op `pthread_atfork`).':
        'Enlazado (después de cada biblioteca estática, ya que el orden importa): `-lunwind -lsetjmp -lwasi-emulated-*`, más `assets/wasi-runtime/stubs.c` (la familia `dlopen`, que falla limpiamente, y un `pthread_atfork` que no hace nada).',
    "`-Wl,--wrap=lseek` routes `SEEK_END` through `fstat` and an absolute `SEEK_SET`. This keeps subsequent writes at the returned position with wasi-sdk 34's p3 libc, including negative end-relative offsets.":
        '`-Wl,--wrap=lseek` hace pasar `SEEK_END` por `fstat` y un `SEEK_SET` absoluto. Así, las escrituras posteriores quedan en la posición devuelta con la libc p3 de wasi-sdk 34, incluidos los desplazamientos negativos relativos al final.',
    'Extra flags per target: `targetSpecs[].specs.binary.wasiFlags`.':
        'Flags adicionales por destino: `targetSpecs[].specs.binary.wasiFlags`.',
};
