// The guide's "Vite" page (src/guide/pages/vite.js) in Spanish, keyed by its English.
export default {
    Vite: 'Vite',
    "Add crossbind to a Vite project: crossbind() beside your framework's plugin, a dev server that rebuilds the wasm, and a build that ships it.":
        'Añade crossbind a un proyecto de Vite: crossbind() junto al plugin de tu framework, un servidor de desarrollo que vuelve a compilar el wasm y una compilación que lo incluye.',
    "`crossbind()` in Vite's plugins turns each header and `.rs` file you import into a module. `vite` rebuilds the wasm when a native file changes and reloads the page, and `vite build` puts it beside your bundle. React, Vue, Svelte, Solid and Preact need nothing beyond their own plugin.":
        '`crossbind()` en los plugins de Vite convierte en un módulo cada archivo de encabezado y cada archivo `.rs` que importas. `vite` vuelve a compilar el wasm cuando cambia un archivo nativo y recarga la página, y `vite build` lo pone junto a tu bundle. React, Vue, Svelte, Solid y Preact no necesitan nada más que su propio plugin.',
    'Set up': 'Configuración',
    "Add `crossbind()` to the plugins, beside your framework's:":
        'Añade `crossbind()` a los plugins, junto al de tu framework:',
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        'El resto del proyecto, su `crossbind.config.js`, el C++ de `src/native` y el archivo de encabezado que importa una página, es igual para todos los empaquetadores: consulta [Navegador](/guide/browser/#setup).',
    'Develop and build': 'Desarrolla y compila',
    'The plugin:': 'El plugin:',
    'sends `Cross-Origin-Opener-Policy` and `Cross-Origin-Embedder-Policy` from the dev server and from `vite preview`, so a multithreaded build runs with no server config of yours;':
        'envía `Cross-Origin-Opener-Policy` y `Cross-Origin-Embedder-Policy` desde el servidor de desarrollo y desde `vite preview`, así que una compilación multihilo se ejecuta sin ninguna configuración de servidor tuya;',
    'watches the native sources, `paths.native` (`src/native` unless set): saving a `.cpp`, `.h` or `.rs` file there rebuilds the wasm and reloads the page;':
        'vigila el código fuente nativo, `paths.native` (`src/native` si no se define): guardar allí un archivo `.cpp`, `.h` o `.rs` vuelve a compilar el wasm y recarga la página;',
    'serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt` from the newest build;':
        'sirve `/crossbind.js`, `/crossbind.wasm` y `/crossbind.data.txt` desde la compilación más reciente;',
    "loads them from Vite's `base`, so a build with `--base /app/` runs from `/app/`.":
        'los carga desde la `base` de Vite, así que una compilación con `--base /app/` se ejecuta desde `/app/`.',
    '`crossbind app dev` and `crossbind app build` run Vite as well, to make an app of the page: see [Apps](/guide/apps/).':
        '`crossbind app dev` y `crossbind app build` también ejecutan Vite, para crear una app a partir de la página: consulta [Apps](/guide/apps/).',
    'Threads in production': 'Hilos en producción',
    "The plugin sends the isolation headers from the dev server and `vite preview` alone. A multithreaded build (`target.runtime: 'mt'`) runs in `vite preview` and fails on a host that does not send them, with nothing in the build's output to warn you: set them on the host, as [Threads and workers](/guide/threads/#coop-coep) shows for each. A single-threaded build needs none.":
        "El plugin envía los encabezados de aislamiento solo desde el servidor de desarrollo y `vite preview`. Una compilación multihilo (`target.runtime: 'mt'`) funciona en `vite preview` y falla en un servidor que no los envía, sin nada en la salida de la compilación que te avise: defínelos en el servidor, como muestra [Hilos y workers](/guide/threads/#coop-coep) para cada uno. Una compilación de un solo hilo no necesita ninguno.",
    'Check it': 'Compruébalo',
    '`npx vite` starts, and the Network tab shows no 404 for `/crossbind.js`, `/crossbind.wasm` or `/crossbind.data.txt`.':
        '`npx vite` arranca, y la pestaña Network no muestra ningún 404 para `/crossbind.js`, `/crossbind.wasm` o `/crossbind.data.txt`.',
    'A call into the C++ returns, after `await initNative()`.':
        'Una llamada al C++ devuelve su resultado, después de `await initNative()`.',
    '`npx vite build` writes `dist/` with the bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx vite build` escribe `dist/` con el bundle, `crossbind.js` y `crossbind.wasm`.',
    '`npx vite preview` serves the build, and a multithreaded page has `crossOriginIsolated === true` in the console.':
        '`npx vite preview` sirve la compilación, y una página multihilo tiene `crossOriginIsolated === true` en la consola.',
    Pitfalls: 'Errores comunes',
    '**Isolation headers of your own.** The plugin already sends them in development and preview: another layer only confuses the next reader of the config.':
        '**Encabezados de aislamiento propios.** El plugin ya los envía en desarrollo y en vista previa: otra capa solo confunde a quien lea la configuración después.',
    "**crossbind's paths in the Vite config.** The plugin reads them from `crossbind.config.js`: change them there.":
        '**Las rutas de crossbind en la configuración de Vite.** El plugin las lee de `crossbind.config.js`: cámbialas allí.',
    "**Another runtime than you meant.** Threads do not run unless `crossbind.config.js` sets `target.runtime: 'mt'`.":
        "**Un tiempo de ejecución distinto del que querías.** Los hilos no se ejecutan salvo que `crossbind.config.js` defina `target.runtime: 'mt'`.",
    '**A build error while the page still loads.** The dev server shows the failure in its overlay, and the page runs the last build that worked: `npx vite build` once shows the error in full.':
        '**Un error de compilación mientras la página sigue cargando.** El servidor de desarrollo muestra el fallo en su superposición, y la página ejecuta la última compilación que funcionó: un `npx vite build` muestra el error completo.',
    '**No rebuild after a C++ edit.** The dev server watches `paths.native`: if the sources moved out of `src/native`, point it at them.':
        '**No se vuelve a compilar tras editar C++.** El servidor de desarrollo vigila `paths.native`: si el código fuente salió de `src/native`, apúntalo hacia él.',
    'Complete projects: [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite) and [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite).':
        'Proyectos completos: [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite) y [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite).',
};
