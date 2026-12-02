// The Libraries page (src/ports/pages.js) and the frame every library's page shares, its install tabs
// (src/ports/platforms.js) and target labels (src/ports/catalog.js), in Spanish, keyed by the English.
export default {
    '`wasm32`, single-threaded and multi-threaded': '`wasm32`, de un solo hilo y multihilo',
    '`arm64-v8a` devices and the `x86_64` emulator': 'Dispositivos `arm64-v8a` y el emulador `x86_64`',
    '`arm64` devices and simulators': 'Dispositivos y simuladores `arm64`',
    macOS: 'macOS',
    '`arm64` and `x64`, macOS 11 or later': '`arm64` y `x64`, macOS 11 o posterior',
    Linux: 'Linux',
    '`x64` and `arm64`, glibc 2.28 or later': '`x64` y `arm64`, glibc 2.28 o posterior',
    'Linux (musl)': 'Linux (musl)',
    '`x64` and `arm64`, musl 1.2.5 or later': '`x64` y `arm64`, musl 1.2.5 o posterior',
    Windows: 'Windows',
    '`x64` and `arm64`, Windows 10 or later': '`x64` y `arm64`, Windows 10 o posterior',
    '`wasm32-wasip3`, single-threaded': '`wasm32-wasip3`, de un solo hilo',
    'Built for': 'Compilado para',
    'Runs in browsers; Node.js and edge runtimes use the same package. Built for {builds}.':
        'Se ejecuta en navegadores; Node.js y los entornos de ejecución edge usan el mismo paquete. Compilado para {builds}.',
    'crossbind itself comes with your bundler plugin; [Bundler plugins]({href}) has Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js.':
        'crossbind viene con el plugin de tu empaquetador; [Plugins de empaquetadores]({href}) cubre Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun y Next.js.',
    'Prebuilt addon': 'Complemento precompilado',
    'The prebuilt package needs no build: npm installs the addon of the machine, and every binding is an export.':
        'El paquete precompilado no necesita compilación: npm instala el complemento del equipo, y cada binding es una exportación.',
    'The `-wasm` package runs in Node.js too, as one file for every platform and with no native build. Start Node through crossbind, and it builds whenever the native imports change.':
        'El paquete `-wasm` también se ejecuta en Node.js, como un solo archivo para todas las plataformas y sin compilación nativa. Inicia Node a través de crossbind, y compilará cada vez que cambien las importaciones nativas.',
    '[Node.js]({href}#wasm) has the build a deployed app starts with.':
        '[Node.js]({href}#wasm) explica la compilación con la que arranca una app desplegada.',
    'With C++ of your own': 'Con C++ propio',
    'Build the addon': 'Compilar el complemento',
    'Your own headers and the library build into one addon. Install the platform packages you ship; the addon and its loader, `dist/<name>.native.cjs`, land in `dist`.':
        'Tus propios archivos de encabezado y la biblioteca se compilan en un solo complemento. Instala los paquetes de plataforma que distribuyes; el complemento y su cargador, `dist/<name>.native.cjs`, quedan en `dist`.',
    "`-p host` builds this machine's platform. [Node.js]({href}#addon) has the whole flow.":
        '`-p host` compila la plataforma de este equipo. [Node.js]({href}#addon) explica todo el proceso.',
    'Cloudflare Workers, and the edge runtimes that follow their model, run the `-wasm` package single-threaded, with no Worker and no OPFS. A Worker has no bundler plugin, so it reaches {name} through a header of your own in `src/native`.':
        'Cloudflare Workers, y los entornos de ejecución edge que siguen su modelo, ejecutan el paquete `-wasm` en un solo hilo, sin Worker y sin OPFS. Un Worker no tiene plugin de empaquetador, así que llega a {name} mediante un archivo de encabezado propio en `src/native`.',
    "A free Worker gets 10 ms of CPU a request, and every plan caps a Worker's size: check the library's `.wasm` against yours. [Edge]({href}#cloudflare-workers) has the rest.":
        'Un Worker gratuito recibe 10 ms de CPU por solicitud, y todos los planes limitan el tamaño de un Worker: compara el `.wasm` de la biblioteca con el tuyo. [Edge]({href}#cloudflare-workers) explica el resto.',
    'WASI 0.3': 'WASI 0.3',
    'Spin, wasmCloud and `wasmtime serve` run an HTTP component, one that exports `wasi:http/handler`: a handler of your own in `src/native`, with {name} from the `-wasi` package linked in.':
        'Spin, wasmCloud y `wasmtime serve` ejecutan un componente HTTP, uno que exporta `wasi:http/handler`: un manejador propio en `src/native`, con {name} del paquete `-wasi` enlazado.',
    'The handler gets each request with its whole body. [Edge]({href}#http) has what it does and does not do yet.':
        'El manejador recibe cada solicitud con todo su cuerpo. [Edge]({href}#http) explica lo que hace y lo que aún no hace.',
    "Electron's main process loads the same Node-API addon as Node.js, with no rebuild for each Electron version. Load it there and hand the window its results over IPC; the window has no Node.js.":
        'El proceso principal de Electron carga el mismo complemento de Node-API que Node.js, sin recompilar para cada versión de Electron. Cárgalo allí y pasa sus resultados a la ventana por IPC; la ventana no tiene Node.js.',
    "A packaged app keeps the addon and its data outside the asar archive, where native code can read them: `asarUnpack: ['node_modules/@crossbind/**']` in electron-builder. [Electron]({href}) has the whole setup.":
        "Una app empaquetada mantiene el complemento y sus datos fuera del archivo asar, donde el código nativo puede leerlos: `asarUnpack: ['node_modules/@crossbind/**']` en electron-builder. [Electron]({href}) explica toda la configuración.",
    'Built for {platform} {builds}.': 'Compilado para {platform} {builds}.',
    'Built for {platform} {builds}, and {other} {otherBuilds}.':
        'Compilado para {platform} {builds}, y {other} {otherBuilds}.',
    'The whole flow, Expo included, is on the [React Native]({href}) page.':
        'Todo el proceso, Expo incluido, está en la página de [React Native]({href}).',
    "Run {name}'s own command-line tools as they are, or build a program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.":
        'Ejecuta tal cual las herramientas de línea de comandos propias de {name}, o compila un programa propio: `main(int, char**)` en `src/native`, con {name} como dependencia, compilado como ejecutable nativo o como comando WASI.',
    'A program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.':
        'Un programa propio: `main(int, char**)` en `src/native`, con {name} como dependencia, compilado como ejecutable nativo o como comando WASI.',
    'Prebuilt tools': 'Herramientas precompiladas',
    'One upstream command ships as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        'Un comando de upstream se publica como ejecutables de npm compilados para `wasm32-wasip3`. Necesitan `wasmtime` en el `PATH` y ningún compilador; consulta [Ejecutables]({href}#tools).',
    '{count} upstream commands ship as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        'Hay {count} comandos de upstream que se publican como ejecutables de npm compilados para `wasm32-wasip3`. Necesitan `wasmtime` en el `PATH` y ningún compilador; consulta [Ejecutables]({href}#tools).',
    'All {count} commands': 'Los {count} comandos',
    "`-p host` builds this machine's platform, `-p linux,linuxmusl,darwin,win32` all four; the musl executable is fully static.":
        '`-p host` compila la plataforma de este equipo, y `-p linux,linuxmusl,darwin,win32`, las cuatro; el ejecutable musl es totalmente estático.',
    '[The command-line tool under Examples](#{id}) is a whole program built this way.':
        '[La herramienta de línea de comandos de Ejemplos](#{id}) es un programa completo compilado así.',
    'With your own build system': 'Con tu propio sistema de compilación',
    'Each platform package ships headers, static archives and pkg-config files under `dist/prebuilt/<platform>-<arch>-mt-release`: put its `lib/pkgconfig` on `PKG_CONFIG_PATH`, or the tree on `CMAKE_PREFIX_PATH` where upstream installs CMake configs. A C++ library, and anything that links one, needs clang with `-stdlib=libc++`. [Executables]({href}#archives) has the rules.':
        'Cada paquete de plataforma incluye archivos de encabezado, bibliotecas estáticas y archivos pkg-config en `dist/prebuilt/<platform>-<arch>-mt-release`: pon su `lib/pkgconfig` en `PKG_CONFIG_PATH`, o el árbol en `CMAKE_PREFIX_PATH` donde upstream instala configuraciones de CMake. Una biblioteca de C++, y todo lo que enlaza una, necesita clang con `-stdlib=libc++`. [Ejecutables]({href}#archives) tiene las reglas.',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file. The last is a whole C++ program, built for WASI.":
        'Cada uno es un pequeño archivo de encabezado de C++ y el JavaScript que lo llama, con lo que imprimió cuando se compiló el sitio. La pestaña **Solo JavaScript** hace lo mismo con los archivos de encabezado propios de {name} y sin archivo de C++. El último es un programa de C++ completo, compilado para WASI.',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file.":
        'Cada uno es un pequeño archivo de encabezado de C++ y el JavaScript que lo llama, con lo que imprimió cuando se compiló el sitio. La pestaña **Solo JavaScript** hace lo mismo con los archivos de encabezado propios de {name} y sin archivo de C++.',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The last is a whole C++ program, built for WASI.':
        'Cada uno es un pequeño archivo de encabezado de C++ y el JavaScript que lo llama, con lo que imprimió cuando se compiló el sitio. El último es un programa de C++ completo, compilado para WASI.',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built.':
        'Cada uno es un pequeño archivo de encabezado de C++ y el JavaScript que lo llama, con lo que imprimió cuando se compiló el sitio.',
    'Setup for the JavaScript only examples': 'Configuración para los ejemplos de solo JavaScript',
    'Imported straight from JavaScript, the headers need this configuration today; its comments say why.':
        'Importados directamente desde JavaScript, los archivos de encabezado necesitan hoy esta configuración; sus comentarios explican por qué.',
    '{summary}. Prebuilt for {targets}.': '{summary}. Con versiones precompiladas para {targets}.',
    'no published target yet': 'aún sin destino publicado',
    '{summary}.': '{summary}.',
    'Port recipe': 'Receta del port',
    'Upstream source': 'Código fuente de upstream',
    'Web and Node.js': 'Web y Node.js',
    'WASI library': 'Biblioteca WASI',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {targets} and {last}.':
        'Bibliotecas de C y C++ precompiladas, cada una compilada a partir de su código fuente de upstream fijado y publicada para {targets} y {last}.',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {last}.':
        'Bibliotecas de C y C++ precompiladas, cada una compilada a partir de su código fuente de upstream fijado y publicada para {last}.',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source.':
        'Bibliotecas de C y C++ precompiladas, cada una compilada a partir de su código fuente de upstream fijado.',
    '{libraries} C and C++ libraries prebuilt for the web, Node.js, iOS, Android and WASI, plus the command-line tools of {tools} of them as npm executables.':
        'Hay {libraries} bibliotecas de C y C++ precompiladas para la web, Node.js, iOS, Android y WASI, además de las herramientas de línea de comandos de {tools} de ellas como ejecutables de npm.',
    '{count} of them also ship their command-line tools as npm executables that run on wasmtime; see [Executables]({href}#tools).':
        'De ellas, {count} también publican sus herramientas de línea de comandos como ejecutables de npm que se ejecutan en wasmtime; consulta [Ejecutables]({href}#tools).',
};
