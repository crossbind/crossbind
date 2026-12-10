// The guide's "esbuild and Bun" page (src/guide/pages/esbuild-bun.js) in Spanish, keyed by its English.
export default {
    'esbuild and Bun': 'esbuild y Bun',
    "Add crossbind to a build script of esbuild's JS API or of Bun.build: crossbind() in the plugins, and the glue written beside the output.":
        'Añade crossbind a un script de compilación de la API de JS de esbuild o de Bun.build: crossbind() en los plugins y el código de unión escrito junto a la salida.',
    "esbuild's JS API and `Bun.build` take `crossbind()` in their plugins. Header and `.rs` imports become modules, a `cargo:` import or a dependency's header resolves to its file, and each build writes `crossbind.js` and `crossbind.wasm` beside its output.":
        'La API de JS de esbuild y `Bun.build` aceptan `crossbind()` en sus plugins. Las importaciones de archivos de encabezado y de `.rs` se convierten en módulos, una importación `cargo:` o el archivo de encabezado de una dependencia se resuelve a su archivo, y cada compilación escribe `crossbind.js` y `crossbind.wasm` junto a su salida.',
    'Set up': 'Configuración',
    'esbuild 0.17 or later takes it through its JS API (`esbuild.build`, `esbuild.context`), with `bundle: true`; its command line alone takes no plugins:':
        'esbuild 0.17 o posterior lo acepta a través de su API de JS (`esbuild.build`, `esbuild.context`), con `bundle: true`; su línea de comandos por sí sola no acepta plugins:',
    'Bun 1.2.22 or later, through `Bun.build`:': 'Bun 1.2.22 o posterior, a través de `Bun.build`:',
    "The page loads the glue from the build's `publicPath`, or from the site root: set `publicPath` when `outdir` is served from a subfolder. The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        'La página carga el código de unión desde el `publicPath` de la compilación, o desde la raíz del sitio: define `publicPath` cuando `outdir` se sirve desde una subcarpeta. El resto del proyecto es igual para todos los empaquetadores: [Navegador](/guide/browser/#setup).',
    "As an app's page": 'Como página de una app',
    "No config file shows crossbind which script builds the page, so `crossbind.config.js` names it, as `app({ build: ['node', 'build.mjs'] })` or `['bun', 'build.bun.mjs']` ([Apps](/guide/apps/)). The script runs with the app's platform in `CROSSBIND_APP_PLATFORM`, and `crossbind()` builds the app's host and puts the page into the app once the build has written it, beside the build's `outdir`. `crossbind app dev` runs the script anew at each edit and serves the page itself: [The tool](/reference/cli/app/#tool).":
        "Ningún archivo de configuración le muestra a crossbind qué script compila la página, así que `crossbind.config.js` lo nombra, como `app({ build: ['node', 'build.mjs'] })` o `['bun', 'build.bun.mjs']` ([Apps](/guide/apps/)). El script se ejecuta con la plataforma de la app en `CROSSBIND_APP_PLATFORM`, y `crossbind()` compila el host de la app y pone la página en la app una vez que la compilación la ha escrito, junto al `outdir` de la compilación. `crossbind app dev` vuelve a ejecutar el script en cada edición y sirve la página por sí mismo: [La herramienta](/reference/cli/app/#tool).",
    Threads: 'Hilos',
    "esbuild's `serve` sends no headers of yours, so a multithreaded page needs another server in development, any static server that sends the two, as `serve` with a `serve.json`, and the host's headers in production: [Threads and workers](/guide/threads/#coop-coep).":
        'El `serve` de esbuild no envía encabezados tuyos, así que una página multihilo necesita otro servidor en desarrollo, cualquier servidor estático que envíe los dos, como `serve` con un `serve.json`, y los encabezados del servidor en producción: [Hilos y workers](/guide/threads/#coop-coep).',
    'Check it': 'Compruébalo',
    'The build exits 0, and `dist/` holds the bundle, `crossbind.js` and `crossbind.wasm`.':
        'La compilación termina con 0, y `dist/` contiene el bundle, `crossbind.js` y `crossbind.wasm`.',
    "Served with the page's `index.html`, the C++ call returns.":
        'Servida con el `index.html` de la página, la llamada a C++ devuelve su resultado.',
    Pitfalls: 'Errores comunes',
    '**No bundling.** With `bundle: false`, esbuild leaves the header import as it is, and the browser cannot load a header.':
        '**Sin bundle.** Con `bundle: false`, esbuild deja la importación del archivo de encabezado tal cual, y el navegador no puede cargar un archivo de encabezado.',
    '**Bun before 1.2.22.** The plugin links in `onEnd`, which Bun added in 1.2.22: an older Bun stops the build.':
        '**Bun anterior a 1.2.22.** El plugin enlaza en `onEnd`, que Bun añadió en la 1.2.22: un Bun más antiguo detiene la compilación.',
    '**Watch mode.** `context.watch()` builds again and relinks after a C++ edit; reload the page for the new wasm.':
        '**Modo watch.** `context.watch()` vuelve a compilar y a enlazar tras una edición de C++; recarga la página para obtener el wasm nuevo.',
};
