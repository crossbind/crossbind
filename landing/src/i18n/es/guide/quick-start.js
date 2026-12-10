// The guide's "Quick start" page (src/guide/pages/quick-start.js) in Spanish, keyed by its English.
export default {
    'Quick start': 'Inicio rápido',
    'Prerequisites, a new project or an existing one, and your first call into C++.':
        'Requisitos previos, un proyecto nuevo o uno existente, y tu primera llamada a C++.',
    "Scaffold a new project, or add crossbind to an app you already have. Either way you end up with `crossbind()` in your bundler's config, a `crossbind.config.js` and a header you import from JavaScript.":
        'Crea un proyecto nuevo o añade crossbind a una app que ya tienes. En ambos casos terminas con `crossbind()` en la configuración de tu empaquetador, un `crossbind.config.js` y un archivo de encabezado que importas desde JavaScript.',
    'Rather try it first?': '¿Prefieres probarlo primero?',
    'The [tutorial](/tutorial/) runs in your browser with nothing to install: short steps from a first function to Rust and packages.':
        'El [tutorial](/tutorial/) se ejecuta en tu navegador sin instalar nada: pasos cortos desde una primera función hasta Rust y los paquetes.',
    Prerequisites: 'Requisitos previos',
    'The toolchains come as Docker images, so you need little on your machine:':
        'Las cadenas de herramientas vienen como imágenes de Docker, así que necesitas poco en tu equipo:',
    '**Docker**, for the WebAssembly, WASI and Android toolchains. The first build pulls the images. Without Docker, [Remote builds](/guide/remote-builds/) run them on another machine.':
        '**Docker**, para las cadenas de herramientas de WebAssembly, WASI y Android. La primera compilación descarga las imágenes. Sin Docker, las [compilaciones remotas](/guide/remote-builds/) las ejecutan en otra máquina.',
    '**Node.js 24.20+**.': '**Node.js 24.20+**.',
    '**CMake 3.28+**, for mobile only.': '**CMake 3.28+**, solo para móvil.',
    '**Xcode** and **CocoaPods**, for iOS only, on a Mac. Xcode must find Node.js; see [React Native](/guide/react-native/#ios).':
        '**Xcode** y **CocoaPods**, solo para iOS, en macOS. Xcode debe encontrar Node.js; consulta [React Native](/guide/react-native/#ios).',
    '**A Rust toolchain** (`cargo` and the platform targets), only for Rust on iOS or macOS, or with `RUNNER=LOCAL`. Other builds run cargo in the image. See [Rust](/guide/rust/).':
        '**Una cadena de herramientas de Rust** (`cargo` y los destinos de la plataforma), solo para Rust en iOS o macOS, o con `RUNNER=LOCAL`. Las demás compilaciones ejecutan cargo en la imagen. Consulta [Rust](/guide/rust/).',
    '**wasmtime**, only to run WASI output and the prebuilt `-standalone-wasi` tools.':
        '**wasmtime**, solo para ejecutar la salida WASI y las herramientas precompiladas `-standalone-wasi`.',
    'Set it up with a coding agent': 'Configúralo con un agente de programación',
    'Using a coding agent such as Claude Code, Codex, Cursor or Copilot? Paste this line into it. The agent installs the crossbind skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        '¿Usas un agente de programación como Claude Code, Codex, Cursor o Copilot? Pega en él esta línea. El agente instala la skill de crossbind, añade crossbind al proyecto y comprueba una llamada desde JavaScript, siguiendo [estas instrucciones](/agent/prompt.md).',
    'Prefer to do it yourself? Keep going.': '¿Prefieres hacerlo por tu cuenta? Sigue leyendo.',
    'A new project': 'Un proyecto nuevo',
    'The scaffolder sets up the bundler with `crossbind()` and a starter `crossbind.config.js`. Answer the prompts; if unsure, pick Web, React and Vite. For a desktop or mobile app, pick Desktop and App, then follow [Apps](/guide/apps/).':
        'El generador configura el empaquetador con `crossbind()` y un `crossbind.config.js` inicial. Responde a las preguntas; si dudas, elige Web, React y Vite. Para una app de escritorio o móvil, elige Desktop y App, y luego sigue [Apps](/guide/apps/).',
    'Arguments answer the prompts in order, for CI and scripts:':
        'Los argumentos responden a las preguntas en orden, para CI y scripts:',
    'Then install, start the dev server, and skip to [your first call](#first-call).':
        'Luego instala las dependencias, inicia el servidor de desarrollo y salta a [tu primera llamada](#first-call).',
    'An existing project': 'Un proyecto existente',
    "Install crossbind and add `crossbind()` to your bundler's plugins. Vite is shown here; Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js are on [Bundler plugins](/reference/extension-options/tools/), Metro on [React Native](/guide/react-native/#metro).":
        'Instala crossbind y añade `crossbind()` a los plugins de tu empaquetador. Aquí se muestra Vite; Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun y Next.js están en [Plugins de empaquetadores](/reference/extension-options/tools/), y Metro en [React Native](/guide/react-native/#metro).',
    'Versions on this page': 'Las versiones de esta página',
    'Install commands here follow the npm `{tag}` tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        'Los comandos de instalación de esta página siguen la etiqueta `{tag}` de npm. Cuando se generó esta página, eso significaba `{brand}@{release}` ([registro de cambios]({changelog})) y `create-crossbind@{creator}`. Para instalar las mismas versiones más adelante, fíjalas:',
    '`crossbind()` reads `crossbind.config.js` from your project root. The minimal one sets `paths.config`, which every other path resolves from:':
        '`crossbind()` lee `crossbind.config.js` de la raíz de tu proyecto. El mínimo define `paths.config`, a partir del cual se resuelven todas las demás rutas:',
    'Everything else it takes: [Configuration](/reference/config/crossbind-config/).':
        'Todo lo demás que admite: [Configuración](/reference/config/crossbind-config/).',
    'Your first call': 'Tu primera llamada',
    'C++ lives in `src/native`. Declare the class in a header: the binder reads only headers.':
        'El C++ vive en `src/native`. Declara la clase en un archivo de encabezado: el generador de bindings solo lee archivos de encabezado.',
    'Import the header from your app and call it. The header module exports `initNative()`; one call starts every native module you imported. In a browser the module runs in a Web Worker by default, so each call returns a promise.':
        'Importa el archivo de encabezado desde tu app y llámalo. El módulo del archivo de encabezado exporta `initNative()`; una llamada inicia todos los módulos nativos que importaste. En un navegador el módulo se ejecuta por defecto en un Web Worker, así que cada llamada devuelve una promesa.',
    'First build': 'Primera compilación',
    'The first `npm run dev` compiles in Docker and takes a while. Later builds reuse the cache, and editing the header reloads the page.':
        'El primer `npm run dev` compila en Docker y tarda un rato. Las compilaciones siguientes reutilizan la caché, y editar el archivo de encabezado recarga la página.',
    'Build for production': 'Compila para producción',
    "Your bundler's build compiles a release build through `crossbind()`.":
        'Al compilar con tu empaquetador, `crossbind()` genera una compilación de producción.',
    'Building for another platform? Each one has its own page: [Node.js](/guide/node/), [Edge](/guide/edge/), [Electron](/guide/electron/), [Apps](/guide/apps/), [React Native](/guide/react-native/) and [Executables](/guide/executables/).':
        '¿Compilas para otra plataforma? Cada una tiene su página: [Node.js](/guide/node/), [Edge](/guide/edge/), [Electron](/guide/electron/), [Apps](/guide/apps/), [React Native](/guide/react-native/) y [Ejecutables](/guide/executables/).',
    'Where to next': 'Siguientes pasos',
    '[C++](/guide/cpp/): what binds, and the C++ and JavaScript types.':
        '[C++](/guide/cpp/): qué se expone a JavaScript, y los tipos de C++ y de JavaScript.',
    '[Prebuilt libraries](/guide/prebuilt-libraries/): use a prebuilt library instead of compiling one.':
        '[Bibliotecas precompiladas](/guide/prebuilt-libraries/): usa una biblioteca precompilada en lugar de compilarla.',
    '[Files](/guide/files/): where files live in the browser, in Node.js and on the edge.':
        '[Archivos](/guide/files/): dónde viven los archivos en el navegador, en Node.js y en el edge.',
    '[Troubleshooting](/guide/troubleshooting/): when the first build fails.':
        '[Solución de problemas](/guide/troubleshooting/): cuando falla la primera compilación.',
    'Install commands here follow the default npm tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        'Los comandos de instalación de esta página siguen la etiqueta predeterminada de npm. Cuando se generó esta página, eso significaba `{brand}@{release}` ([registro de cambios]({changelog})) y `create-crossbind@{creator}`. Para instalar las mismas versiones más adelante, fíjalas:',
};
