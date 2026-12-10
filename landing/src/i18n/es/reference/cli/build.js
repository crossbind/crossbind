// The reference's "crossbind build" page (src/reference/pages/cli/build.js) in Spanish, keyed by its English.
export default {
    'crossbind build': 'crossbind build',
    build: 'build',
    "Compiles the project's native code for each platform, architecture and runtime.":
        'Compila el código nativo del proyecto para cada plataforma, arquitectura y entorno de ejecución.',
    "`crossbind build` compiles the project's native code. Bundler plugins and React Native run it for you.":
        '`crossbind build` compila el código nativo del proyecto. Los plugins de empaquetadores y React Native lo ejecutan por ti.',
    "`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, or `host` for this machine's desktop platform.":
        '`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, o `host` para la plataforma de escritorio de este equipo.',
    '`wasm`, `wasi`, `android` and `ios`; desktop platforms build only when named':
        '`wasm`, `wasi`, `android` e `ios`; las plataformas de escritorio solo se compilan cuando se nombran',
    '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` or `x64`.':
        '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` o `x64`.',
    'every arch but `wasm64`': 'todas las arquitecturas salvo `wasm64`',
    '`st` (single-threaded) or `mt` (multithreaded).': '`st` (de un solo hilo) o `mt` (multihilo).',
    both: 'ambos',
    '`release` or `debug`.': '`release` o `debug`.',
    'The binaries to make: `browser`, `edge`, `node`, `native`, `wasi`, `http` or `app`. See below.':
        'Los binarios que generar: `browser`, `edge`, `node`, `native`, `wasi`, `http` o `app`. Consulta abajo.',
    '`target.runtimeEnv` from `crossbind.config.js`; without it, only the archives':
        '`target.runtimeEnv` de `crossbind.config.js`; sin él, solo las bibliotecas estáticas',
    'Builds `all` dependencies, or the ones named (comma-separated), from source into `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` does the same.':
        'Compila `all` (todas las dependencias), o las nombradas (separadas por comas), desde el código fuente en `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` hace lo mismo.',
    'the prebuilt dependencies': 'las dependencias precompiladas',
    "Also binds what the app's JavaScript imports into a `browser` module and writes `browser/imports.json`, for a page that resolves its imports itself, as the playground does. With a bundler, the plugin does this.":
        'También expone a JavaScript lo que importa el JavaScript de la app en un módulo `browser` y escribe `browser/imports.json`, para una página que resuelve sus importaciones por sí misma, como hace el playground. Con un bundler, de esto se encarga el plugin.',
    'a `browser` module binds only the headers in `paths.native`':
        'un módulo `browser` solo expone los archivos de encabezado de `paths.native`',
    'A list option takes commas or repeats: `-p darwin,linux` or `-p darwin -p linux`. Not every combination exists: `android`, `ios` and the desktop platforms build `mt` only, `wasi` and `edge` are single-threaded, and `ios` and `darwin` build only on a Mac (elsewhere they are skipped).':
        'Una opción de lista admite comas o repeticiones: `-p darwin,linux` o `-p darwin -p linux`. No existen todas las combinaciones: `android`, `ios` y las plataformas de escritorio solo se compilan como `mt`, `wasi` y `edge` son de un solo hilo, e `ios` y `darwin` solo se compilan en macOS (en otros sistemas se omiten).',
    'What `-e` makes on each platform:': 'Lo que genera `-e` en cada plataforma:',
    'On `wasm`: `browser`, `edge` and `node` each make a module and its loader.':
        'En `wasm`: `browser`, `edge` y `node` generan cada uno un módulo y su cargador.',
    'On a desktop platform: `node` makes a Node-API addon, `native` an executable.':
        'En una plataforma de escritorio: `node` genera un complemento de Node-API, y `native`, un ejecutable.',
    'On `wasi`: `wasi` makes a command, `http` a wasi:http component.':
        'En `wasi`: `wasi` genera un comando, y `http`, un componente wasi:http.',
    'On any app platform: `app` makes the app without its page, which `app build` adds. That is the app itself on `darwin`, `linux` and `win32`, and an Xcode or Gradle project on `ios` and `android`.':
        'En cualquier plataforma de apps: `app` genera la app sin su página, que añade `app build`. Es la propia app en `darwin`, `linux` y `win32`, y un proyecto de Xcode o de Gradle en `ios` y `android`.',
    'Android and iOS take no other value: React Native links their archives.':
        'Android e iOS no admiten otro valor: React Native enlaza sus bibliotecas estáticas.',
    'More in [Browser](/guide/browser/), [Node.js](/guide/node/) and [Executables](/guide/executables/).':
        'Más en [Navegador](/guide/browser/), [Node.js](/guide/node/) y [Ejecutables](/guide/executables/).',
    '**What it touches:**': '**Qué toca:**',
    'Each step runs in a container of the pinned toolchain image, or where [Remote builds](/guide/remote-builds/) sends it. `ios` and `darwin` compile with Xcode on the Mac.':
        'Cada paso se ejecuta en un contenedor de la imagen fijada de la cadena de herramientas, o donde lo envíen las [compilaciones remotas](/guide/remote-builds/). `ios` y `darwin` se compilan con Xcode en el equipo Mac.',
    'It writes the cache in `.crossbind/`, the output folder (`paths.output`, by default `.crossbind/build`) and shared caches in `~/.crossbind/cache/`, which can be deleted whenever no build runs; a `DOCKER_EXEC` container is made again after.':
        'Escribe la caché en `.crossbind/`, la carpeta de salida (`paths.output`, por defecto `.crossbind/build`) y cachés compartidas en `~/.crossbind/cache/`, que se pueden eliminar siempre que no haya ninguna compilación en curso; un contenedor `DOCKER_EXEC` se vuelve a crear después.',
    'A project with Conan packages or crates gets `conan.lock` and `crossbind.cargo.lock` next to its config.':
        'Un proyecto con paquetes de Conan o crates recibe `conan.lock` y `crossbind.cargo.lock` junto a su configuración.',
    'It downloads the crates, Conan packages and sources a build needs.':
        'Descarga los crates, los paquetes de Conan y el código fuente que necesita una compilación.',
};
