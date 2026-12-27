// The guide's "Threads and workers" page (src/guide/pages/threads.js) in Spanish, keyed by its English.
export default {
    'Threads and workers': 'Hilos y workers',
    'st versus mt, useWorker, and the COOP/COEP headers production needs.':
        'st frente a mt, useWorker y los encabezados COOP/COEP que necesita producción.',
    "Two independent switches: `threading: 'st' | 'mt'` is a build-time choice of threads inside the wasm module, and `useWorker` a runtime choice of the JavaScript thread the module runs on. Use either, both or neither.":
        "Dos interruptores independientes: `threading: 'st' | 'mt'` es una decisión de compilación sobre los hilos dentro del módulo wasm, y `useWorker`, una decisión de tiempo de ejecución sobre el hilo de JavaScript en el que se ejecuta el módulo. Usa uno, los dos o ninguno.",
    'The two axes': 'Los dos ejes',
    "threading: 'st'": "threading: 'st'",
    "threading: 'mt'": "threading: 'mt'",
    '`useWorker: true`, the browser default': '`useWorker: true`, el predeterminado del navegador',
    'wasm in one Web Worker, main thread stays free': 'wasm en un Web Worker; el hilo principal queda libre',
    'wasm in a worker, pthreads started from there: needs COOP/COEP; OPFS on by default':
        'wasm en un worker, con pthreads iniciados desde allí: necesita COOP/COEP; OPFS activado por defecto',
    'wasm on the main thread, synchronous calls': 'wasm en el hilo principal, llamadas síncronas',
    'pthreads through `SharedArrayBuffer` on the main thread: needs COOP/COEP':
        'pthreads mediante `SharedArrayBuffer` en el hilo principal: necesita COOP/COEP',
    'You want': 'Si quieres',
    Pick: 'Elige',
    'The quickest path to C++ in the browser': 'El camino más rápido a C++ en el navegador',
    '`st`, the defaults': '`st`, los valores predeterminados',
    'Synchronous calls from the page': 'Llamadas síncronas desde la página',
    'Persistent storage in the browser (OPFS)': 'Almacenamiento persistente en el navegador (OPFS)',
    '`mt`, or `st` with [`-sJSPI`](/reference/bindings/cpp/#jspi), in the default worker':
        '`mt`, o `st` con [`-sJSPI`](/reference/bindings/cpp/#jspi), en el worker predeterminado',
    'CPU-bound parallelism (image, geo, crypto)': 'Paralelismo intensivo en CPU (imagen, geo, cripto)',
    'Cloudflare Workers, Deno Deploy, Vercel Edge': 'Cloudflare Workers, Deno Deploy, Vercel Edge',
    '`st` only, with no worker': 'solo `st`, sin worker',
    'React Native': 'React Native',
    'always `mt`; no host configuration needed': 'siempre `mt`; no hace falta configurar el servidor',
    'Turning on multithreading': 'Activar el multihilo',
    'If any dependency is `mt`, your project becomes `mt` too: a multithreaded library cannot be used single-threaded.':
        'Si alguna dependencia es `mt`, tu proyecto también pasa a ser `mt`: una biblioteca multihilo no se puede usar en un solo hilo.',
    'The COOP/COEP requirement': 'El requisito de COOP/COEP',
    'Multithreaded wasm needs `SharedArrayBuffer`, which browsers gate behind cross-origin isolation. Your host has to send two response headers:':
        'El wasm multihilo necesita `SharedArrayBuffer`, que los navegadores solo habilitan con aislamiento entre orígenes (cross-origin isolation). Tu servidor tiene que enviar dos encabezados de respuesta:',
    'Without them `SharedArrayBuffer` is undefined and init fails quietly. Check it from the console on the deployed page:':
        'Sin ellos `SharedArrayBuffer` no está definido y la inicialización falla sin avisar. Compruébalo desde la consola en la página desplegada:',
    Host: 'Servidor',
    'Where the headers go': 'Dónde van los encabezados',
    'Vite dev server and preview': 'Servidor de desarrollo y vista previa de Vite',
    'sent by `crossbind()`': 'los envía `crossbind()`',
    'Webpack and Rspack dev servers': 'Servidores de desarrollo de Webpack y Rspack',
    'Rsbuild dev server and preview': 'Servidor de desarrollo y vista previa de Rsbuild',
    '`next dev` and `next start`': '`next dev` y `next start`',
    'sent by `crossbind(nextConfig)`': 'los envía `crossbind(nextConfig)`',
    Vercel: 'Vercel',
    'the `headers` array in `vercel.json`': 'el array `headers` de `vercel.json`',
    'Netlify, Cloudflare Pages': 'Netlify, Cloudflare Pages',
    'a `_headers` file': 'un archivo `_headers`',
    nginx: 'nginx',
    '`add_header Cross-Origin-Opener-Policy same-origin;` and the COEP twin':
        '`add_header Cross-Origin-Opener-Policy same-origin;` y su par COEP',
    'Express or your own server': 'Express o tu propio servidor',
    'middleware that sets both on every response': 'un middleware que defina ambos en cada respuesta',
    '`serve`, for a static page': '`serve`, para una página estática',
    'a `serve.json` in the folder it starts in': 'un `serve.json` en la carpeta en la que se inicia',
    'Amazon CloudFront': 'Amazon CloudFront',
    'a response headers policy': 'una política de encabezados de respuesta',
    'GitHub Pages': 'GitHub Pages',
    'none: it sends no headers of yours, so an `mt` build cannot run there':
        'ninguna: no envía encabezados tuyos, así que una compilación `mt` no puede ejecutarse allí',
    'require-corp blocks third-party assets': 'require-corp bloquea los recursos de terceros',
    'Cross-origin images, fonts and scripts stop loading unless they send `Cross-Origin-Resource-Policy: cross-origin`. Load them with a `crossorigin` attribute from a server that answers CORS, switch to `Cross-Origin-Embedder-Policy: credentialless`, or proxy them through your own origin.':
        'Las imágenes, fuentes y scripts de otros orígenes dejan de cargarse a menos que envíen `Cross-Origin-Resource-Policy: cross-origin`. Cárgalos con un atributo `crossorigin` desde un servidor que responda a CORS, cambia a `Cross-Origin-Embedder-Policy: credentialless`, o sírvelos a través de tu propio origen con un proxy.',
    'The headers reach the whole page, and `Cross-Origin-Opener-Policy: same-origin` also cuts the link between it and a popup of another origin it opens, which a popup sign-in uses.':
        'Los encabezados afectan a toda la página, y `Cross-Origin-Opener-Policy: same-origin` también corta el vínculo entre ella y una ventana emergente de otro origen que abra, que es lo que usa un inicio de sesión en ventana emergente.',
    'What changes with useWorker': 'Qué cambia con useWorker',
    'The module runs in its own Web Worker, and the page talks to it through proxies: the same API, but every call returns a promise. It is on by default in every browser; pass `useWorker: false` to keep the module on the page thread. [Worker mode](/reference/js/init-native/#worker) lists everything that changes.':
        'El módulo se ejecuta en su propio Web Worker, y la página se comunica con él mediante proxies: la misma API, pero cada llamada devuelve una promesa. Está activado por defecto en todos los navegadores; pasa `useWorker: false` para mantener el módulo en el hilo de la página. [Modo worker](/reference/js/init-native/#worker) enumera todo lo que cambia.',
    'Where it does not apply': 'Dónde no se aplica',
    '**Edge runtimes** (Cloudflare Workers, Deno Deploy, Vercel Edge) have no Worker constructor and no `SharedArrayBuffer`: `st` only, with `m.FS` in memory.':
        '**Los entornos de ejecución edge** (Cloudflare Workers, Deno Deploy, Vercel Edge) no tienen constructor Worker ni `SharedArrayBuffer`: solo `st`, con `m.FS` en memoria.',
    "**React Native** builds are always `mt`, with the device's own threads: no headers are needed, and `useWorker` does not apply. An Expo app's web build is a browser build: `mt` there needs the headers.":
        '**Las compilaciones de React Native** son siempre `mt`, con los propios hilos del dispositivo: no se necesitan encabezados, y `useWorker` no se aplica. La compilación web de una app de Expo es una compilación para navegador: `mt` allí necesita los encabezados.',
    '**Node.js** runs `mt` without any host configuration.':
        '**Node.js** ejecuta `mt` sin ninguna configuración adicional.',
    Pitfalls: 'Errores comunes',
    '**Works in dev, fails in production.** An `mt` build needs the headers the dev server sends and your host may not. Check `crossOriginIsolated`.':
        '**Funciona en desarrollo, falla en producción.** Una compilación `mt` necesita los encabezados que envía el servidor de desarrollo y que tu servidor quizá no envíe. Comprueba `crossOriginIsolated`.',
    '**Mixed builds.** Mixing `mt` and `st` builds in one bundle fails with a streaming-compile error. Rebuild from clean after switching.':
        '**Compilaciones mezcladas.** Mezclar compilaciones `mt` y `st` en un mismo bundle falla con un error de compilación en streaming. Recompila desde cero después de cambiar.',
    '**A multithreaded start that hangs with no error.** Suspect a blocked storage backend first: an OPFS that is there need not work, as in the WebKit that Playwright bundles. The runtime tries it before mounting and falls back to `/memfs/` with a logged error.':
        '**Un arranque multihilo que se cuelga sin error.** Sospecha primero de un backend de almacenamiento bloqueado: un OPFS presente no tiene por qué funcionar, como en el WebKit que incluye Playwright. El tiempo de ejecución lo prueba antes de montarlo y recurre a `/memfs/` registrando un error.',
};
