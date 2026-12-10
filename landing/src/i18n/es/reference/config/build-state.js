// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in Spanish, keyed by its English.
export default {
    'Build state and targets': 'Estado de compilación y destinos',
    'The state and target objects a build hook receives, and every built-in target.':
        'Los objetos de estado y de destino que recibe un hook de compilación, y todos los destinos integrados.',
    'A `crossbind.build.js` hook receives a `state` object and a `target` object. This page lists every key of both and the built-in targets.':
        'Un hook de `crossbind.build.js` recibe un objeto `state` y un objeto `target`. Esta página enumera todas las claves de ambos y los destinos integrados.',
    'The state object': 'El objeto de estado',
    'state.config (the resolved configuration)': 'state.config (la configuración resuelta)',
    'The output of `loadConfig()` in `src/state/loadConfig.js`. Every key:':
        'La salida de `loadConfig()` en `src/state/loadConfig.js`. Todas las claves:',
    'state.cache': 'state.cache',
    'Persisted to `.crossbind/cache.json` between builds:': 'Se guarda en `.crossbind/cache.json` entre compilaciones:',
    '`isSourceNewer` checks mtime against this cache to decide whether to rebuild a target.':
        '`isSourceNewer` compara el mtime con esta caché para decidir si recompilar un destino.',
    'Alongside `cache.json`, the build writes fingerprint files next to its artifacts and treats a mismatch as a cache miss even when the artifact exists:':
        'Además de `cache.json`, la compilación escribe archivos de huella junto a sus artefactos y trata una discrepancia como un fallo de caché aunque el artefacto exista:',
    "The Bridge lib's bridge-file set (names + contents, and each bridge's `.key`: the hash of what it was made from, its header included), so a lib built from a smaller bridge set, or from a header that has changed since, cannot satisfy later builds.":
        'El conjunto de archivos de puente de la biblioteca Bridge (nombres + contenidos, y el `.key` de cada puente: el hash de aquello a partir de lo que se creó, incluido su archivo de encabezado), para que una biblioteca compilada a partir de un conjunto de puentes más pequeño, o de un archivo de encabezado que ha cambiado desde entonces, no pueda servir a compilaciones posteriores.',
    'The config `emccFlags`, which also feed compile-time state (`CROSSBIND_JSPI`).':
        'Los `emccFlags` de la configuración, que también alimentan el estado en tiempo de compilación (`CROSSBIND_JSPI`).',
    "The final link's inputs: resolved `emccFlags`, the lib list with each archive's size+mtime, the preloaded data map, the runtime assets bundled into the artifact (`assets/js-runtime` + `assets/cpp-runtime`, content-hashed), and the link layout (which archives are `--whole-archive`d, so flipping `export.wholeArchive` relinks automatically).":
        'Las entradas del enlazado final: los `emccFlags` resueltos, la lista de bibliotecas con el tamaño+mtime de cada biblioteca estática, el mapa de datos precargados, los recursos del entorno de ejecución incluidos en el artefacto (`assets/js-runtime` + `assets/cpp-runtime`, con hash de contenido), y la disposición del enlazado (qué bibliotecas estáticas se enlazan con `--whole-archive`, así que cambiar `export.wholeArchive` vuelve a enlazar automáticamente).',
    'So changing `emccFlags`, adding or removing a `.h` import, rebuilding a dependency package or editing the crossbind runtime relinks by itself, with no `.crossbind` clear. `crossbind build` does not stop at an existing dist file either: the link fingerprint decides, and a wiped dist forces a fresh link. Clear `.crossbind` only when the toolchain itself changes (the Docker image or emsdk).':
        'Así, cambiar `emccFlags`, añadir o quitar una importación de `.h`, recompilar un paquete de dependencia o editar el entorno de ejecución de crossbind vuelve a enlazar por sí solo, sin borrar `.crossbind`. `crossbind build` tampoco se detiene ante un archivo de dist existente: decide la huella del enlazado, y un dist borrado obliga a enlazar de nuevo. Borra `.crossbind` solo cuando cambia la propia cadena de herramientas (la imagen de Docker o emsdk).',
    'state.system': 'state.system',
    'Loaded from `~/.crossbind/config.json`, merged with defaults from `core/crossbind/src/utils/systemKeys.js`:':
        'Se carga desde `~/.crossbind/config.json`, combinado con los valores predeterminados de `core/crossbind/src/utils/systemKeys.js`:',
    'The target object': 'El objeto de destino',
    'A single entry from `state.targets[]`. Every key:': 'Una sola entrada de `state.targets[]`. Todas las claves:',
    'The 32 built-in targets': 'Los 32 destinos integrados',
    'From `core/crossbind/src/utils/targets.js` (the single source; state and the wasi bin runner both read it):':
        'De `core/crossbind/src/utils/targets.js` (la única fuente; la leen tanto el estado como el ejecutor de binarios wasi):',
    Wasm32: 'Wasm32',
    platform: 'platform',
    arch: 'arch',
    runtime: 'runtime',
    buildType: 'buildType',
    runtimeEnv: 'runtimeEnv',
    wasm: 'wasm',
    wasm32: 'wasm32',
    st: 'st',
    release: 'release',
    browser: 'browser',
    edge: 'edge',
    node: 'node',
    debug: 'debug',
    mt: 'mt',
    "**mt has no `edge` runtimeEnv.** Edge runtimes (Cloudflare Workers, Deno Deploy) don't expose Web Workers / SharedArrayBuffer. See [Edge](/guide/edge/#limits).":
        '**mt no tiene runtimeEnv `edge`.** Los entornos de ejecución edge (Cloudflare Workers, Deno Deploy) no exponen Web Workers / SharedArrayBuffer. Consulta [Edge](/guide/edge/#limits).',
    'Wasm64 (memory-64; same axes)': 'Wasm64 (memory-64; los mismos ejes)',
    "Same shape as wasm32 above, but `arch: 'wasm64'`. Used when you need >4GB linear memory. Browser support is partial (Chrome 119+).":
        "La misma forma que wasm32 arriba, pero con `arch: 'wasm64'`. Se usa cuando necesitas más de 4 GB de memoria lineal. La compatibilidad con navegadores es parcial (Chrome 119+).",
    WASI: 'WASI',
    wasi: 'wasi',
    http: 'http',
    '**Single-module builds** (`wasm32-wasip3`): `wasi` makes a command and `http` an HTTP component (a `wasi:http/handler` export) of the same archives; both run under a WASI runtime like wasmtime, not a JS host. See [Executables and WASI](/guide/executables/#wasi).':
        '**Compilaciones de un solo módulo** (`wasm32-wasip3`): `wasi` crea un comando y `http`, un componente HTTP (una exportación `wasi:http/handler`) a partir de las mismas bibliotecas estáticas; ambos se ejecutan en un entorno de ejecución WASI como wasmtime, no en un host de JS. Consulta [Ejecutables y WASI](/guide/executables/#wasi).',
    Android: 'Android',
    android: 'android',
    'arm64-v8a': 'arm64-v8a',
    x86_64: 'x86_64',
    '**Android is always `mt`.** No single-thread variant. NDK API 33, NDK {ndk}.':
        '**Android siempre es `mt`.** No hay variante de un solo hilo. NDK API 33, NDK {ndk}.',
    iOS: 'iOS',
    ios: 'ios',
    iphoneos: 'iphoneos',
    iphonesimulator: 'iphonesimulator',
    "**iOS is always `mt`.** No single-thread variant. iOS deployment target 15.1 (Xcode 27 accepts nothing below 15.0; React Native's floor is 15.1); bitcode embedded.":
        '**iOS siempre es `mt`.** No hay variante de un solo hilo. Destino de implementación de iOS 15.1 (Xcode 27 no acepta nada por debajo de 15.0; el mínimo de React Native es 15.1); bitcode incrustado.',
    targetSpecs: 'targetSpecs',
    'The entries of `targetSpecs[]` are on the configuration page: [targetSpecs](/reference/config/crossbind-config/#target-specs).':
        'Las entradas de `targetSpecs[]` están en la página de configuración: [targetSpecs](/reference/config/crossbind-config/#target-specs).',
    "When you write a hook, here's what to do": 'Lo que quieres hacer en un hook',
    'You want to': 'Quieres',
    'Use this': 'Usa esto',
    'Read which target is being built': 'Saber qué destino se está compilando',
    'Find where source code is': 'Encontrar dónde está el código fuente',
    '`state.config.paths.build` (extracted upstream sources land here)':
        '`state.config.paths.build` (aquí llega el código fuente de upstream extraído)',
    'Find where artifacts go': 'Encontrar adónde van los artefactos',
    "Find a dep's installed headers/libs":
        'Encontrar los archivos de encabezado y las bibliotecas instalados de una dependencia',
    '`state.allDependencyPaths[target.path][libName].header` / `.lib`':
        '`state.allDependencyPaths[target.path][libName].header` / `.lib`',
    'Add a CMake configure flag (`-D…`) to a recipe build':
        'Añadir un flag de configuración de CMake (`-D…`) a la compilación de una receta',
    '`getBuildParams` return value': 'Valor de retorno de `getBuildParams`',
    'Add a compiler flag to the sources crossbind compiles itself':
        'Añadir un flag del compilador al código fuente que crossbind compila por su cuenta',
    'Add an emcc flag': 'Añadir un flag de emcc',
    'Inject env to the running Wasm': 'Inyectar variables de entorno en el Wasm en ejecución',
    'Patch upstream source': 'Parchear el código fuente de upstream',
    '`crossbind.build.js` `replaceList` or `sourceReplaceList(target, depPaths)` hook':
        'Hook `replaceList` o `sourceReplaceList(target, depPaths)` de `crossbind.build.js`',
    'Bundle data files into the .data preload': 'Incluir archivos de datos en la precarga .data',
    '`targetSpecs[].specs.data` or platform-variant `data: {}`':
        '`targetSpecs[].specs.data` o `data: {}` de la variante de plataforma',
    'Run something before cmake': 'Ejecutar algo antes de cmake',
};
