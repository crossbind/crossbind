// The guide's "Electron" page (src/guide/pages/electron.js) in Spanish, keyed by its English.
export default {
    Electron: 'Electron',
    "Load a Node-API addon in Electron's main process, call it from the window, and package the app.":
        'Carga un complemento de Node-API en el proceso principal de Electron, llámalo desde la ventana y empaqueta la app.',
    "Electron's main process is Node.js, so it loads the same Node-API addon crossbind builds for [Node.js](/guide/node/#addon). The window has no Node.js: a preload script exposes the calls it needs, and the main process answers them over IPC.":
        'El proceso principal de Electron es Node.js, así que carga el mismo complemento de Node-API que crossbind compila para [Node.js](/guide/node/#addon). La ventana no tiene Node.js: un script de precarga expone las llamadas que necesita, y el proceso principal las responde por IPC.',
    Setup: 'Configuración',
    'Start from the template:': 'Empieza con la plantilla:',
    'Or, in an existing app, add this config and build the addon:':
        'O, en una app existente, añade esta configuración y compila el complemento:',
    "C++ goes in `src/native`. The build writes this machine's addons, one per architecture, as `dist/my-app.<platform>-<arch>.node`, and the loader `dist/my-app.native.cjs`, which picks one at run time. `-p darwin,linux,win32` builds all three desktop platforms.":
        'El C++ va en `src/native`. La compilación escribe los complementos de este equipo, uno por arquitectura, como `dist/my-app.<platform>-<arch>.node`, y el cargador `dist/my-app.native.cjs`, que elige uno en tiempo de ejecución. `-p darwin,linux,win32` compila las tres plataformas de escritorio.',
    'The addon in the main process': 'El complemento en el proceso principal',
    'Load the addon in the main process and answer the window over IPC:':
        'Carga el complemento en el proceso principal y responde a la ventana por IPC:',
    "The page calls `await window.native.sample()` and keeps Electron's sandbox. A prebuilt library works the same way: install its `-standalone-napi` package and import it in the main process, as on [Node.js](/guide/node/#addon).":
        'La página llama a `await window.native.sample()` y conserva el sandbox de Electron. Una biblioteca precompilada funciona igual: instala su paquete `-standalone-napi` e impórtalo en el proceso principal, como en [Node.js](/guide/node/#addon).',
    'Nothing is rebuilt per Electron version: Node-API is ABI-stable, so the same addon loads in Node.js and in Electron, on Windows too, and `electron-rebuild` is not needed.':
        'No se recompila nada por versión de Electron: Node-API tiene una ABI estable, así que el mismo complemento se carga en Node.js y en Electron, también en Windows, y no hace falta `electron-rebuild`.',
    Packaging: 'Empaquetado',
    "Keep crossbind's output outside the asar archive: a library's native code reads its data, such as `proj.db`, with file APIs that cannot open a file inside the archive. With electron-builder:":
        'Mantén la salida de crossbind fuera del archivo asar: el código nativo de una biblioteca lee sus datos, como `proj.db`, con API de archivos que no pueden abrir un archivo dentro del asar. Con electron-builder:',
    "`directories.output` moves electron-builder's output out of `dist`, where crossbind writes, and `dist/prebuilt` (the static archives the addon was linked from) stays out of the app. Package each platform with its addons in `dist`; the loader picks the one for the machine.":
        '`directories.output` saca la salida de electron-builder de `dist`, donde escribe crossbind, y `dist/prebuilt` (las bibliotecas estáticas con las que se enlazó el complemento) queda fuera de la app. Empaqueta cada plataforma con sus complementos en `dist`; el cargador elige el del equipo.',
    "A library's `-standalone-napi` package keeps its data in its own `dist/data`, so unpack `node_modules/@crossbind/**` as well. Electron Forge takes `packagerConfig.asar.unpackDir: 'dist'`, and under pnpm it also wants `node-linker=hoisted`.":
        "El paquete `-standalone-napi` de una biblioteca guarda sus datos en su propio `dist/data`, así que deja fuera del asar también `node_modules/@crossbind/**`. Electron Forge admite `packagerConfig.asar.unpackDir: 'dist'`, y con pnpm también necesita `node-linker=hoisted`.",
    Limits: 'Límites',
    "**macOS addons build only on a Mac** with Xcode's command line tools. Linux and Windows addons build in Docker on any host, a Mac included.":
        '**Los complementos de macOS solo se compilan en macOS** con las herramientas de línea de comandos de Xcode. Los complementos de Linux y Windows se compilan en Docker en cualquier equipo, también con macOS.',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker of the main process; `initNative()` there rejects with an error.':
        '**Un entorno de Node por proceso.** El complemento no se puede volver a cargar en un worker de `worker_threads` del proceso principal; allí `initNative()` se rechaza con un error.',
    '[examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron) is a complete app with electron-builder packaging, and a test that CI runs on macOS, Linux and Windows.':
        '[examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron) es una app completa con empaquetado de electron-builder, y una prueba que CI ejecuta en macOS, Linux y Windows.',
};
