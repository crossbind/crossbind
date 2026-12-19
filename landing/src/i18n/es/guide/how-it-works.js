// The guide's "How it works" page (src/guide/pages/how-it-works.js) in Spanish, keyed by its English.
export default {
    'How it works': 'Cómo funciona',
    'What runs when you build: targets, bridges, the toolchain boundary, and the cache.':
        'Qué se ejecuta al compilar: destinos, puentes, el límite de la cadena de herramientas y la caché.',
    'You never call the compiler yourself, so it helps to know what a crossbind build does, from `crossbind build` to the files your bundler picks up.':
        'Nunca llamas al compilador por tu cuenta, así que ayuda saber qué hace una compilación de crossbind, desde `crossbind build` hasta los archivos que recoge tu empaquetador.',
    'The pipeline': 'El proceso',
    '**Config.** `crossbind.config.js` is read and merged with the extensions listed by the project and the machine settings in `~/.crossbind/config.json`. Dependencies of dependencies come along; if any is multithreaded, the project builds `mt`.':
        '**Configuración.** Se lee `crossbind.config.js` y se combina con las extensiones que enumera el proyecto y con los ajustes locales de `~/.crossbind/config.json`. Las dependencias de las dependencias se incluyen; si alguna es multihilo, el proyecto se compila como `mt`.',
    '**Targets.** CLI options narrow the target matrix to the `{platform, arch, threading, output, buildType}` combinations this machine can build.':
        '**Destinos.** Las opciones de la CLI reducen la matriz de destinos a las combinaciones `{platform, arch, threading, output, buildType}` que este equipo puede compilar.',
    '**Library.** Per target, your C++ compiles to a static library with CMake or configure: in Docker for wasm, Android and WASI, through Xcode for iOS.':
        '**Biblioteca.** Para cada destino, tu C++ se compila en una biblioteca estática con CMake o configure: en Docker para wasm, Android y WASI, y a través de Xcode para iOS.',
    '**Bridges.** Each imported header becomes a bridge source that registers its bindings; that is what makes classes and functions appear in JavaScript.':
        '**Puentes.** Cada archivo de encabezado importado se convierte en un código fuente puente que registra sus bindings; eso es lo que hace que las clases y funciones aparezcan en JavaScript.',
    "**Link.** The archives link into the wasm module or the WASI command, a Rust crate's archive is staged, and for iOS, Xcode links the archives the build lists.":
        '**Enlace.** Las bibliotecas estáticas se enlazan en el módulo wasm o en el comando WASI, la biblioteca estática de un crate de Rust se deja preparada, y en iOS, Xcode enlaza las bibliotecas estáticas que lista la compilación.',
    '**Loader.** The JavaScript loader for the runtime environment is written next to the binary.':
        '**Cargador.** El cargador de JavaScript del entorno de ejecución se escribe junto al binario.',
    'Targets are the unit of work': 'El destino es la unidad de trabajo',
    'Everything after the config is per target, and the target is in every file name: `myapp-wasm-wasm32-st-release.browser.js` is platform, arch, runtime, build type and runtime environment. So `st` and `mt` builds cannot be confused, and mixing them in one bundle fails loudly.':
        'Todo lo que viene después de la configuración es por destino, y el destino está en cada nombre de archivo: `myapp-wasm-wasm32-st-release.browser.js` son la plataforma, la arquitectura, el modelo de hilos, el tipo de compilación y el entorno de ejecución. Así las compilaciones `st` y `mt` no se pueden confundir, y mezclarlas en un mismo bundle falla de forma visible.',
    'The JavaScript runtime layer': 'La capa de tiempo de ejecución de JavaScript',
    'The loader is one core with a small adapter per environment: how files are found (URLs in the browser, the filesystem in Node.js and on the edge), OPFS and file mounting in the browser, and the bridge to a worker. So `initNative()` behaves the same everywhere.':
        'El cargador es un núcleo con un pequeño adaptador por entorno: cómo se encuentran los archivos (URL en el navegador, el sistema de archivos en Node.js y en el edge), OPFS y el montaje de archivos en el navegador, y el puente hacia un worker. Por eso `initNative()` se comporta igual en todas partes.',
    'Where the toolchain lives': 'Dónde vive la cadena de herramientas',
    Target: 'Destino',
    'Runs in': 'Se ejecuta en',
    Needs: 'Necesita',
    'wasm, Android': 'wasm, Android',
    'the digest-pinned Docker image': 'la imagen de Docker fijada por su digest',
    Docker: 'Docker',
    WASI: 'WASI',
    'Docker, or a local wasi-sdk when configured': 'Docker, o un wasi-sdk local si está configurado',
    'Docker or wasi-sdk 34+': 'Docker o wasi-sdk 34+',
    iOS: 'iOS',
    'the host': 'el equipo local',
    'macOS, Xcode, CocoaPods': 'macOS, Xcode, CocoaPods',
    Rust: 'Rust',
    "Rust's tool image beside the platform's; the host for iOS and macOS":
        'La imagen de herramientas de Rust junto a la de la plataforma; el host para iOS y macOS',
    'Docker; on a Mac, the cargo toolchain': 'Docker; en un Mac, la cadena de herramientas de cargo',
    "Docker sees the project's workspace root, the nearest folder up with a `pnpm-workspace.yaml` or a `package.json` that has `workspaces`, else the project folder, and each package linked in from outside it, read-only.":
        'Docker ve la raíz del workspace del proyecto (la carpeta más cercana hacia arriba con un `pnpm-workspace.yaml` o un `package.json` que tenga `workspaces`, o si no, la carpeta del proyecto) y cada paquete enlazado desde fuera de ella, en modo de solo lectura.',
    'Cache and rebuilds': 'Caché y recompilaciones',
    Path: 'Ruta',
    'What it holds': 'Qué contiene',
    'Safe to delete': 'Se puede eliminar',
    "build cache: CMake output, the project's own archive, generated bridges, generated types":
        'caché de compilación: salida de CMake, la biblioteca estática propia del proyecto, puentes generados, tipos generados',
    'yes; the next build remakes it': 'sí; la siguiente compilación la vuelve a crear',
    "a library's static archive and headers, which other packages link against":
        'la biblioteca estática y los archivos de encabezado de una biblioteca, con los que enlazan otros paquetes',
    'yes, but dependents must rebuild': 'sí, pero los paquetes que dependen de ella deben recompilarse',
    'what your app loads': 'lo que carga tu app',
    yes: 'sí',
    'A build is skipped when its output is newer than the sources. In dev, the bundler plugins rebuild when a `.h` or `.cpp` changes.':
        'Una compilación se omite cuando su salida es más reciente que el código fuente. En desarrollo, los plugins de empaquetadores recompilan cuando cambia un `.h` o un `.cpp`.',
    'When a change is not picked up': 'Cuando un cambio no se aplica',
    'Restart the dev server first. A stale artifact almost always means the source is older than the output, or `nativeDir` does not point where you think it does.':
        'Reinicia primero el servidor de desarrollo. Un artefacto desactualizado casi siempre significa que el código fuente es más antiguo que la salida, o que `nativeDir` no apunta adonde crees.',
    'The override hierarchy': 'La jerarquía de sobrescritura',
    'To change what the build does, use the **highest** layer that works: the higher the layer, the less of the build you own.':
        'Para cambiar lo que hace la compilación, usa la capa **más alta** que funcione: cuanto más alta es la capa, menos parte de la compilación queda a tu cargo.',
    'Narrow which targets build: `target.{platform, arch, runtime, buildType}`.':
        'Limita qué destinos se compilan: `target.{platform, arch, runtime, buildType}`.',
    'Compiler and linker options: `compileFlags` and `linkFlags` take lists or functions of the target.':
        'Opciones del compilador y del enlazador: `compileFlags` y `linkFlags` aceptan listas o funciones del destino.',
    'Project-wide: `extensions`, `overrides`, `without`, `platforms`, `output`.':
        'En todo el proyecto: `extensions`, `overrides`, `without`, `platforms`, `output`.',
    'Package authoring: `library.recipe` hooks - source fetch, patches, build parameters, extra libs.':
        'Creación de paquetes: los hooks de `library.recipe` (descarga del código fuente, parches, parámetros de compilación, bibliotecas adicionales).',
    'Machine-wide: `~/.crossbind/config.json` (runner, Xcode team, local wasi-sdk).':
        'Locales, para todos los proyectos: `~/.crossbind/config.json` (ejecutor, equipo de desarrollo de Apple, wasi-sdk local).',
    'Layers one to three are in [Configuration](/reference/config/crossbind-config/), the fourth in [Publishing packages](/guide/publishing-a-library/#build-hooks). Every layer in full: [Override points](/reference/config/overrides/).':
        'Las capas de la primera a la tercera están en [Configuración](/reference/config/crossbind-config/), y la cuarta en [Publicar paquetes](/guide/publishing-a-library/#build-hooks). Todas las capas en detalle: [Puntos de sobrescritura](/reference/config/overrides/).',
};
