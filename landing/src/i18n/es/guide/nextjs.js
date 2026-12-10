// The guide's "Next.js" page (src/guide/pages/nextjs.js) in Spanish, keyed by its English.
export default {
    'Next.js': 'Next.js',
    'Add crossbind to a Next.js app: crossbind(nextConfig) around its config, under Turbopack or webpack, with the C++ called from a client component.':
        'Añade crossbind a una app de Next.js: crossbind(nextConfig) alrededor de su configuración, con Turbopack o webpack, y el C++ llamado desde un componente de cliente.',
    'Next.js has no plugin list, so `crossbind()` wraps its config, from Next 16, under Turbopack, its default, or webpack (`--webpack`). The C++ runs in the browser, so a client component calls it.':
        'Next.js no tiene lista de plugins, así que `crossbind()` envuelve su configuración, desde Next 16, con Turbopack, su opción predeterminada, o con webpack (`--webpack`). El C++ se ejecuta en el navegador, así que lo llama un componente de cliente.',
    'Set up': 'Configuración',
    'A CommonJS config takes it the same way, `module.exports = crossbind(nextConfig)`, and a config that is a function stays one: `crossbind((phase) => ({ ... }))`. The App Router and the Pages Router take it alike.':
        'Una configuración CommonJS lo acepta de la misma forma, `module.exports = crossbind(nextConfig)`, y una configuración que es una función sigue siéndolo: `crossbind((phase) => ({ ... }))`. El App Router y el Pages Router lo aceptan por igual.',
    'Call the C++ from a client component, `initNative()` in an effect:':
        'Llama al C++ desde un componente de cliente, con `initNative()` en un Efecto:',
    'What the wrapper adds': 'Lo que añade el wrapper',
    '`next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, which `next start` serves.':
        '`next build` pone `crossbind.js` y `crossbind.wasm` en `/_next/static/crossbind/`, que sirve `next start`.',
    '`next dev` serves the debug glue under `/_crossbind/`, linked again after a C++ change as the page asks for it: reload the page.':
        '`next dev` sirve el código de unión de depuración en `/_crossbind/`, enlazado de nuevo tras un cambio en C++ cuando la página lo pide: recarga la página.',
    "A multithreaded page, with `target.runtime: 'mt'`, gets the isolation headers on every route, from `next dev` and `next start`. A static export (`output: 'export'`) has no server, so its host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        "Una página multihilo, con `target.runtime: 'mt'`, recibe los encabezados de aislamiento en todas las rutas, desde `next dev` y `next start`. Una exportación estática (`output: 'export'`) no tiene servidor, así que los envía el servidor que la aloja: [Hilos y workers](/guide/threads/#coop-coep).",
    "Beside your own keys, the wrapper adds Turbopack's `rules` and `resolveAlias`, the `webpack` hook, under `next dev` a `rewrites` entry for `/_crossbind/:file`, the isolation `headers` for an `mt` build, and `compiler.runAfterProductionCompile`, which runs after yours.":
        'Además de tus propias claves, el wrapper añade `rules` y `resolveAlias` de Turbopack, el hook `webpack`, con `next dev` una entrada de `rewrites` para `/_crossbind/:file`, los `headers` de aislamiento para una compilación `mt`, y `compiler.runAfterProductionCompile`, que se ejecuta después del tuyo.',
    'C++ on the server, and apps': 'C++ en el servidor, y apps',
    "The wrapper builds the browser's wasm. A route handler or a server component that needs C++ on the server uses a Node build: see [Node.js](/guide/node/). `crossbind app build` makes a desktop or mobile app of the site's static export, its C++ running natively in the app: see [Apps](/guide/apps/), and [The tool](/reference/cli/app/#tool) for how it runs Next.":
        'El wrapper compila el wasm del navegador. Un route handler o un componente de servidor que necesita C++ en el servidor usa una compilación de Node: consulta [Node.js](/guide/node/). `crossbind app build` crea una app de escritorio o móvil a partir de la exportación estática del sitio, con su C++ ejecutándose de forma nativa en la app: consulta [Apps](/guide/apps/), y [La herramienta](/reference/cli/app/#tool) para ver cómo ejecuta Next.',
    'Check it': 'Compruébalo',
    '`npx next dev`: the C++ call returns, and the glue answers 200 at `/_crossbind/crossbind.js`.':
        '`npx next dev`: la llamada a C++ devuelve su resultado, y el código de unión responde 200 en `/_crossbind/crossbind.js`.',
    '`npx next build`: `.next/static/crossbind/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx next build`: `.next/static/crossbind/` contiene `crossbind.js` y `crossbind.wasm`.',
    '`npx next start`: the same page works.': '`npx next start`: la misma página funciona.',
    'Both again with `--webpack`, if the project builds with webpack.':
        'Ambos de nuevo con `--webpack`, si el proyecto compila con webpack.',
    Pitfalls: 'Errores comunes',
    '**A server component calling C++.** Call it from a client component, `initNative()` in an effect.':
        '**Un componente de servidor que llama a C++.** Llámalo desde un componente de cliente, con `initNative()` en un Efecto.',
    "**A new import under Turbopack.** Turbopack takes `cargo:` imports and dependencies' headers as the config loads: after adding one, restart `next dev`.":
        '**Una importación nueva con Turbopack.** Turbopack toma las importaciones `cargo:` y los archivos de encabezado de las dependencias al cargar la configuración: después de añadir una, reinicia `next dev`.',
    '**Another host name.** Next refuses its `/_next/*` files to a dev server opened by a host name other than its own, as `127.0.0.1` for one on `localhost`: open the host it prints, or set `allowedDevOrigins`.':
        '**Otro nombre de host.** Next niega sus archivos `/_next/*` a un servidor de desarrollo abierto con un nombre de host distinto del suyo, como `127.0.0.1` para uno en `localhost`: abre el host que imprime, o define `allowedDevOrigins`.',
    '**Next 15 or older.** `crossbind(nextConfig)` needs Next 16: its build hook and its dev output folder.':
        '**Next 15 o anterior.** `crossbind(nextConfig)` necesita Next 16: su hook de compilación y su carpeta de salida de desarrollo.',
};
