// The guide's "Performance and size" page (src/guide/pages/performance.js) in Spanish, keyed by its English.
export default {
    'Performance and size': 'Rendimiento y tamaño',
    'What ships in a crossbind binary, the build defaults, the flags safe to change, and how to measure speed.':
        'Qué incluye un binario de crossbind, los valores predeterminados de compilación, los flags que se pueden cambiar sin riesgo y cómo medir la velocidad.',
    'Every build links only what your imports reach and compiles with production flags. Most apps need none of the settings below, and native code is faster only where a measurement says so.':
        'Cada compilación enlaza solo lo que alcanzan tus importaciones y compila con flags de producción. La mayoría de las apps no necesitan ninguno de los ajustes de abajo, y el código nativo solo es más rápido donde una medición lo demuestra.',
    'What ends up in the binary': 'Qué termina en el binario',
    'Libraries link statically, so only the parts your bindings reach ship. Release builds compile with `-O3`; dev servers serve debug builds, so measure size and speed on a production build.':
        'Las bibliotecas se enlazan estáticamente, así que solo se incluyen las partes que alcanzan tus bindings. Las compilaciones de producción usan `-O3`; los servidores de desarrollo sirven compilaciones de depuración, así que mide el tamaño y la velocidad en una compilación de producción.',
    "The bindings decide what is reachable. From a dependency's header only what you import binds ([C++](/guide/cpp/#imports)), and library code that nothing you import reaches stays out:":
        'Los bindings deciden qué es alcanzable. Del archivo de encabezado de una dependencia solo se expone lo que importas ([C++](/guide/cpp/#imports)), y el código de la biblioteca al que no llega nada de lo que importas queda fuera:',
    "`import * as`, `import()`, `require` and a bare `import 'x.h'` bind the whole header. On this site's library demos (2.0.0-beta.63), binding only the imported functions shrank the wasm by 47% for GEOS, 40% for OpenSSL, 11% for zlib and 4% for GDAL.":
        "`import * as`, `import()`, `require` y un `import 'x.h'` sin más exponen todo el archivo de encabezado. En las demos de bibliotecas de este sitio (2.0.0-beta.63), exponer solo las funciones importadas redujo el wasm un 47 % en GEOS, un 40 % en OpenSSL, un 11 % en zlib y un 4 % en GDAL.",
    'Android ships libraries whole': 'Android incluye las bibliotecas completas',
    'crossbind builds Android libraries as shared libraries (`.so`), which keep everything they export: on Android, importing fewer functions trims the bindings, not the libraries.':
        'crossbind compila las bibliotecas de Android como bibliotecas compartidas (`.so`), que conservan todo lo que exportan: en Android, importar menos funciones reduce los bindings, no las bibliotecas.',
    'Two more things add to what ships: the [data files](/guide/data-files/) you declare, and `export.wholeArchive: true`, which links every archive whole (for libraries whose members register themselves from static initializers).':
        'Dos cosas más se suman a lo que se incluye: los [archivos de datos](/guide/data-files/) que declaras, y `export.wholeArchive: true`, que enlaza cada biblioteca estática completa (para bibliotecas cuyos miembros se registran a sí mismos desde inicializadores estáticos).',
    'An [app](/guide/apps/) ships no browser engine. The sample app is 6.7 MB on an arm64 Mac, 1.8 MB zipped, 6 MB of it Hermes, the JavaScript engine the bindings run in; it shows its first native result 0.34 s after launch on an M-series Mac. Its Windows executable is 4.6 MB on x64, its iOS app 4.7 MB, and its Android release APK 14.8 MB with both ABIs, of which Google Play delivers one. Leaving out every default extension a plain app has saved 0.22 MB of 12.82 MB on macOS and 0.23 MB of 5.20 MB on Linux.':
        'Una [app](/guide/apps/) no incluye ningún motor de navegador. La app de ejemplo ocupa 6,7 MB en un equipo Mac arm64, 1,8 MB comprimida, de los que 6 MB son Hermes, el motor de JavaScript en el que se ejecutan los bindings; muestra su primer resultado nativo 0,34 s después de abrirse en un equipo Mac con chip de la serie M. Su ejecutable de Windows ocupa 4,6 MB en x64, su app de iOS 4,7 MB, y su APK de producción de Android 14,8 MB con ambas ABI, de las que Google Play entrega una. Dejar fuera todas las extensiones predeterminadas que tiene una app simple ahorró 0,22 MB de 12,82 MB en macOS y 0,23 MB de 5,20 MB en Linux.',
    'Speed: measure, do not assume': 'Velocidad: mide, no supongas',
    'Native code is not automatically faster than JavaScript. Every call converts its arguments and results, and for a small function that can cost more than the work. What a call costs depends on what crosses. Measured in Node.js on an M-series Mac:':
        'El código nativo no es automáticamente más rápido que JavaScript. Cada llamada convierte sus argumentos y resultados, y en una función pequeña eso puede costar más que el trabajo. Lo que cuesta una llamada depende de lo que cruza. Medido en Node.js en un equipo Mac con chip de la serie M:',
    Call: 'Llamada',
    wasm: 'wasm',
    'Node-API addon': 'Complemento de Node-API',
    'returns a short `std::string`': 'devuelve un `std::string` corto',
    'about 160 ns': 'unos 160 ns',
    'about 70 ns': 'unos 70 ns',
    'takes a short `std::string`': 'recibe un `std::string` corto',
    'about 155 ns': 'unos 155 ns',
    'about 85 ns': 'unos 85 ns',
    'takes a `const char*`': 'recibe un `const char*`',
    'about 0.33 µs': 'unos 0,33 µs',
    'about 1.2 µs': 'unos 1,2 µs',
    'calls back into JavaScript': 'llama de vuelta a JavaScript',
    'about 0.5 µs': 'unos 0,5 µs',
    'about 2.1 µs': 'unos 2,1 µs',
    'Compute-bound runs went either way. Before moving work to native code:':
        'Con cargas de cálculo intensivo, el resultado varió en ambos sentidos. Antes de mover trabajo a código nativo:',
    '**Benchmark the real workload** against the JavaScript you would otherwise ship, with representative inputs, on a production build.':
        '**Mide la carga de trabajo real** frente al JavaScript que publicarías de otro modo, con entradas representativas, en una compilación de producción.',
    '**Keep loops on the native side.** One call that runs a whole pipeline crosses the boundary once; a call per element crosses it every time.':
        '**Mantén los bucles en el lado nativo.** Una llamada que ejecuta todo un proceso cruza la frontera una vez; una llamada por elemento la cruza cada vez.',
    "**Count the worker hop.** In a browser `useWorker` is on by default, so every call is also a message to the module's worker and back ([Runtime API](/reference/js/init-native/#worker)).":
        '**Cuenta el salto al worker.** En un navegador `useWorker` está activado por defecto, así que cada llamada también es un mensaje al worker del módulo y de vuelta ([Runtime API](/reference/js/init-native/#worker)).',
    "**Profile with the browser's tools:** the Performance tab for time spent in JavaScript and wasm, the Memory tab for the heap, and Lighthouse for the download, which counts toward the page's load metrics.":
        '**Perfila con las herramientas del navegador:** la pestaña Performance para el tiempo dedicado a JavaScript y wasm, la pestaña Memory para el heap, y Lighthouse para la descarga, que cuenta en las métricas de carga de la página.',
    "To see where the time goes, the browser's Performance tab splits a run between JavaScript and wasm, and its Memory tab shows how the heap allocates. Lighthouse counts the wasm's download in the page's first paints.":
        'Para ver en qué se va el tiempo, la pestaña Performance del navegador divide una ejecución entre JavaScript y wasm, y su pestaña Memory muestra cómo reserva memoria el heap. Lighthouse cuenta la descarga del wasm en los primeros pintados de la página.',
    'The defaults': 'Los valores predeterminados',
    'Every wasm build gets these. If the app works, leave them.':
        'Todas las compilaciones wasm los reciben. Si la app funciona, déjalos.',
    'An `-O` flag of your own comes later and replaces it.': 'Un flag `-O` propio va después y lo reemplaza.',
    '`-O3` in release builds, none in debug': '`-O3` en las compilaciones de producción, ninguno en las de depuración',
    'On in every wasm build.': 'Activado en todas las compilaciones wasm.',
    'A C++ throw reaches JavaScript as an `Error`.': 'Una excepción lanzada en C++ llega a JavaScript como un `Error`.',
    "Starts at Emscripten's initial size and grows on demand.":
        'Empieza con el tamaño inicial de Emscripten y crece según la demanda.',
    'A fixed size with no guard page.': 'Un tamaño fijo sin página de guarda.',
    '64 KB, or 1 MB when the link includes Rust': '64 KB, o 1 MB cuando el enlace incluye Rust',
    'At most two pthread workers; asking for more aborts.': 'Como máximo dos workers de pthread; pedir más aborta.',
    '`-pthread`, a pool of `Math.min(navigator.hardwareConcurrency || 1, 2)` workers, `PTHREAD_POOL_SIZE_STRICT=2`':
        '`-pthread`, un grupo de `Math.min(navigator.hardwareConcurrency || 1, 2)` workers, `PTHREAD_POOL_SIZE_STRICT=2`',
    'Raise it on `Cannot enlarge function table`.': 'Súbelo cuando aparezca `Cannot enlarge function table`.',
    '`m.FS`, OPFS and data files rely on them.': '`m.FS`, OPFS y los archivos de datos dependen de ellos.',
    '`FORCE_FILESYSTEM=1` in every build, `WASMFS` in browser and Node.js builds':
        '`FORCE_FILESYSTEM=1` en todas las compilaciones, `WASMFS` en las compilaciones de navegador y Node.js',
    'The module runs under a strict Content Security Policy.':
        'El módulo se ejecuta con una Content Security Policy estricta.',
    'Strings crossing the boundary need it in Firefox and WebKit.':
        'Los strings que cruzan la frontera lo necesitan en Firefox y WebKit.',
    'Safe overrides': 'Cambios seguros',
    'Emscripten flags go in `binary.emccFlags` of a `targetSpecs` entry. Filter the entry by `platform`, `arch`, `runtime`, `buildType` or `runtimeEnv` so a flag reaches only the builds that need it.':
        'Los flags de Emscripten van en `binary.emccFlags` de una entrada de `targetSpecs`. Filtra la entrada por `platform`, `arch`, `runtime`, `buildType` o `runtimeEnv` para que un flag solo llegue a las compilaciones que lo necesitan.',
    'Flags worth changing, and when:': 'Flags que conviene cambiar, y cuándo:',
    'Startup allocates a lot, such as a model or a large dataset, and you see pauses while the heap grows.':
        'El arranque reserva mucha memoria, como un modelo o un conjunto de datos grande, y ves pausas mientras crece el heap.',
    'The C++ uses large local arrays or deep recursion. An overflow is silent in a release build: later, unrelated calls fail with `unreachable` or `memory access out of bounds`. Add `-sSTACK_OVERFLOW_CHECK=2` to find the function.':
        'El C++ usa arrays locales grandes o recursión profunda. Un desbordamiento es silencioso en una compilación de producción: más tarde, llamadas sin relación fallan con `unreachable` o `memory access out of bounds`. Añade `-sSTACK_OVERFLOW_CHECK=2` para encontrar la función.',
    'An `mt` build measurably scales past two threads. Strict mode 1 warns and grows the pool instead of aborting.':
        'Una compilación `mt` escala de forma medible más allá de dos hilos. El modo estricto 1 avisa y amplía el grupo en lugar de abortar.',
    'A run fails with `Cannot enlarge function table`.': 'Una ejecución falla con `Cannot enlarge function table`.',
    "A wasm32 heap cannot pass 4 GB. For more, build `wasm64`: `crossbind build -a wasm64` (a plain build skips it), or `target: { arch: 'wasm64' }` with a bundler plugin. Every flag crossbind sets is in [Override points](/reference/config/overrides/#defaults-reference).":
        "Un heap wasm32 no puede pasar de 4 GB. Para más, compila `wasm64`: `crossbind build -a wasm64` (una compilación simple lo omite), o `target: { arch: 'wasm64' }` con un plugin de empaquetador. Todos los flags que define crossbind están en [Puntos de sobrescritura](/reference/config/overrides/#defaults-reference).",
    'What to leave alone': 'Lo que conviene no tocar',
    '`-Os` or `-Oz` for a smaller file: an `-O` flag in `emccFlags` comes after the default `-O3` and replaces it, trading speed for size. Measure both on your own binary before keeping it: on the GDAL demo `-Oz` took 1.5% off the wasm and 0.1% off what brotli sends, since the libraries come compiled and the flag reaches only the link.':
        '`-Os` o `-Oz` para un archivo más pequeño: un flag `-O` en `emccFlags` va después del `-O3` predeterminado y lo reemplaza, cambiando velocidad por tamaño. Mide ambos en tu propio binario antes de quedártelo: en la demo de GDAL, `-Oz` redujo un 1,5 % el wasm y un 0,1 % lo que envía brotli, ya que las bibliotecas vienen compiladas y el flag solo llega al enlace.',
    'Turning off `ALLOW_MEMORY_GROWTH` for predictable allocation: the first allocation past the initial heap then fails with out of memory instead of growing.':
        'Desactivar `ALLOW_MEMORY_GROWTH` para tener asignaciones predecibles: la primera asignación que supera el heap inicial falla entonces por falta de memoria en lugar de crecer.',
    'A pool of 32 pthreads for parallelism: each pthread is a Web Worker with its own startup, runtime and stack (only the heap is shared), so raise the pool only as far as a measurement shows the work scales.':
        'Un grupo de 32 pthreads para el paralelismo: cada pthread es un Web Worker con su propio arranque, tiempo de ejecución y pila (solo el heap es compartido), así que amplía el grupo solo hasta donde una medición muestre que el trabajo escala.',
    'Flags that fight the defaults: the loader, `m.FS`, OPFS and data files depend on `MODULARIZE`, `WASMFS` and `FORCE_FILESYSTEM`; strict-CSP pages on `DYNAMIC_EXECUTION=0`; and C++ errors in JavaScript on `-fwasm-exceptions` (the standard library throws even when your own code does not).':
        'Flags que van en contra de los valores predeterminados: el cargador, `m.FS`, OPFS y los archivos de datos dependen de `MODULARIZE`, `WASMFS` y `FORCE_FILESYSTEM`; las páginas con CSP estricta, de `DYNAMIC_EXECUTION=0`; y los errores de C++ en JavaScript, de `-fwasm-exceptions` (la biblioteca estándar lanza excepciones aunque tu propio código no lo haga).',
    Apps: 'Apps',
};
