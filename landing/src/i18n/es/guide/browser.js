// The guide's "Browser" page (src/guide/pages/browser.js) in Spanish, keyed by its English.
export default {
    Browser: 'Navegador',
    'WebAssembly in the browser: setup, a page without a bundler, workers and production hosting.':
        'WebAssembly en el navegador: configuración, una página sin empaquetador, workers y alojamiento en producción.',
    'In the browser your C++ runs as WebAssembly behind a JavaScript loader. A [bundler plugin](/reference/extension-options/tools/) turns each header you import into a module and ships the wasm with your bundle; without a bundler, the CLI builds both for a `<script>` tag.':
        'En el navegador tu C++ se ejecuta como WebAssembly detrás de un cargador de JavaScript. Un [plugin de empaquetador](/reference/extension-options/tools/) convierte cada archivo de encabezado que importas en un módulo e incluye el wasm en tu bundle; sin empaquetador, la CLI compila ambos para una etiqueta `<script>`.',
    Setup: 'Configuración',
    'A browser project needs the plugin for its bundler, a `crossbind.config.js` at the root and a header imported from app code. The scaffolder sets up all three for React, Vue or Svelte on Vite, React on Rspack, or a page with no bundler:':
        'Un proyecto de navegador necesita el plugin de su empaquetador, un `crossbind.config.js` en la raíz y un archivo de encabezado importado desde el código de la app. El generador configura los tres para React, Vue o Svelte con Vite, React con Rspack, o una página sin empaquetador:',
    'In an existing app, add `crossbind()` to your bundler ([Bundler plugins](/reference/extension-options/tools/)) and this config:':
        'En una app existente, añade `crossbind()` a tu empaquetador ([Plugins de empaquetadores](/reference/extension-options/tools/)) y esta configuración:',
    'C++ lives in `src/native`. Import a header and call `initNative()` once:':
        'El C++ vive en `src/native`. Importa un archivo de encabezado y llama a `initNative()` una vez:',
    'Calls return promises because the module runs in a Web Worker by default; see [Workers and storage](#runtime).':
        'Las llamadas devuelven promesas porque el módulo se ejecuta por defecto en un Web Worker; consulta [Workers y almacenamiento](#runtime).',
    'No bundler': 'Sin empaquetador',
    'A static page builds with the CLI and loads the result with a `<script>` tag. Point `paths.output` at the folder you serve and build for the browser:':
        'Una página estática se compila con la CLI y carga el resultado con una etiqueta `<script>`. Apunta `paths.output` a la carpeta que sirves y compila para el navegador:',
    'That writes `dist/my-app-wasm-wasm32-st-release.browser.js` and its `.wasm`. Load the script with a classic `<script>` tag: it defines a global `initNative`. `path` says where the files are, relative to the page.':
        'Eso escribe `dist/my-app-wasm-wasm32-st-release.browser.js` y su `.wasm`. Carga el script con una etiqueta `<script>` clásica: define un `initNative` global. `path` indica dónde están los archivos, en relación con la página.',
    'Without a bundler, the build binds every `.h` file in `src/native`, and a library reaches the page through a header of your own. There is no dev server and no rebuild on save.':
        'Sin empaquetador, la compilación expone todos los archivos `.h` de `src/native`, y una biblioteca llega a la página a través de un archivo de encabezado propio. No hay servidor de desarrollo ni recompilación al guardar.',
    'Any static server shows the page, as `npx serve` does. Deploy the `dist` folder with it: the page loads its files from there. A multithreaded build (`-r mt`) also needs the [isolation headers](/guide/threads/#coop-coep), which `serve` takes from a `serve.json` in the folder it starts in.':
        'Cualquier servidor estático muestra la página, como hace `npx serve`. Despliega con él la carpeta `dist`: la página carga sus archivos desde allí. Una compilación multihilo (`-r mt`) también necesita los [encabezados de aislamiento](/guide/threads/#coop-coep), que `serve` toma de un `serve.json` en la carpeta en la que se inicia.',
    'Workers and storage': 'Workers y almacenamiento',
    "In a browser, `initNative()` starts the module in a Web Worker. The page never blocks on C++, and every call returns a promise, construction included (`await new X()`). Set `dts: 'promise'` in `crossbind.config.js` so the generated types say the same.":
        "En un navegador, `initNative()` inicia el módulo en un Web Worker. La página nunca se bloquea esperando a C++, y cada llamada devuelve una promesa, la construcción incluida (`await new X()`). Define `dts: 'promise'` en `crossbind.config.js` para que los tipos generados digan lo mismo.",
    'Pass `useWorker: false` to keep the module on the page thread, where calls return their values directly and a long call blocks the page:':
        'Pasa `useWorker: false` para mantener el módulo en el hilo de la página, donde las llamadas devuelven sus valores directamente y una llamada larga bloquea la página:',
    "Files under `/opfs/<app>/` survive a reload; OPFS needs the worker and is on by default only in `mt` builds. Files under `/memfs/<app>/` last for the session. More in [Files](/guide/files/). `useWorker` and `runtime: 'mt'` are independent choices ([Threads and workers](/guide/threads/)).":
        "Los archivos dentro de `/opfs/<app>/` sobreviven a una recarga; OPFS necesita el worker y solo está activado por defecto en las compilaciones `mt`. Los archivos dentro de `/memfs/<app>/` duran lo que la sesión. Más en [Archivos](/guide/files/). `useWorker` y `runtime: 'mt'` son decisiones independientes ([Hilos y workers](/guide/threads/)).",
    Development: 'Desarrollo',
    'The first dev start compiles in Docker (or on a [remote runner](/guide/remote-builds/)) and takes a while; later starts reuse the cache in `.crossbind/`. Dev servers build debug, production builds release.':
        'El primer arranque en desarrollo compila en Docker (o en un [ejecutor remoto](/guide/remote-builds/)) y tarda un rato; los arranques siguientes reutilizan la caché de `.crossbind/`. Los servidores de desarrollo compilan en modo debug, y las compilaciones de producción, en modo release.',
    'Saving a header, a C++ source or a `.rs` file in `src/native` rebuilds and reloads the page. The Vite and webpack dev servers, and `vite preview`, send the COOP/COEP headers, so a multithreaded build runs locally.':
        'Guardar un archivo de encabezado, un código fuente C++ o un archivo `.rs` en `src/native` recompila y recarga la página. Los servidores de desarrollo de Vite y webpack, y `vite preview`, envían los encabezados COOP/COEP, así que una compilación multihilo se ejecuta en local.',
    'Production build': 'Compilación de producción',
    "A production build (`vite build`, `rspack build` or webpack) writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` to the output folder. Deploy them with the bundle. They load from Vite's `base` or webpack's `output.publicPath`, so an app on a sub-path finds them.":
        'Una compilación de producción (`vite build`, `rspack build` o webpack) escribe `crossbind.js`, `crossbind.wasm` y, con [archivos de datos](/guide/data-files/), `crossbind.data.txt` en la carpeta de salida. Despliégalos con el bundle. Se cargan desde el `base` de Vite o el `output.publicPath` de webpack, así que una app en una subruta los encuentra.',
    "A single-threaded build needs no special headers. A `runtime: 'mt'` build needs `SharedArrayBuffer`, which browsers enable only on a cross-origin isolated page, so the production host has to send:":
        "Una compilación de un solo hilo no necesita encabezados especiales. Una compilación `runtime: 'mt'` necesita `SharedArrayBuffer`, que los navegadores solo habilitan en una página aislada entre orígenes, así que el servidor de producción tiene que enviar:",
    'Without them the module fails to start; `crossOriginIsolated` must be `true` in the console of the deployed page. [Threads and workers](/guide/threads/#coop-coep) shows how each host sends them. GitHub Pages cannot, so a multithreaded build does not run there.':
        'Sin ellos el módulo no arranca; `crossOriginIsolated` debe ser `true` en la consola de la página desplegada. [Hilos y workers](/guide/threads/#coop-coep) muestra cómo los envía cada servidor. GitHub Pages no puede, así que una compilación multihilo no se ejecuta allí.',
    Limits: 'Límites',
    '**Next.js** has no example or test in the repository, and the webpack plugin does not run under Turbopack.':
        '**Next.js** no tiene ejemplo ni prueba en el repositorio, y el plugin de webpack no se ejecuta con Turbopack.',
    '**COEP in development.** The dev servers send `Cross-Origin-Embedder-Policy: require-corp` for every build, single-threaded too, so a cross-origin image or script without a `Cross-Origin-Resource-Policy` header fails to load in dev but not in production.':
        '**COEP en desarrollo.** Los servidores de desarrollo envían `Cross-Origin-Embedder-Policy: require-corp` en todas las compilaciones, también en las de un solo hilo, así que una imagen o un script de otro origen sin el encabezado `Cross-Origin-Resource-Policy` no se carga en desarrollo, pero sí en producción.',
    '**Synchronous callbacks into page code** do not cross the worker: design them as promise round-trips, or set `useWorker: false`.':
        '**Los callbacks síncronos hacia el código de la página** no cruzan el worker: diséñalos como idas y vueltas con promesas, o define `useWorker: false`.',
    'Complete apps, each also a scaffolder template: [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite), [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite), [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack) and [web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla).':
        'Apps completas, cada una también plantilla del generador: [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite), [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite), [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack) y [web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla).',
};
