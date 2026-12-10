// The guide's "Rsbuild" page (src/guide/pages/rsbuild.js) in Spanish, keyed by its English.
export default {
    Rsbuild: 'Rsbuild',
    "Add crossbind to an Rsbuild project: crossbind() in Rsbuild's plugins, built on its Rspack, with the dev and preview servers' headers.":
        'Añade crossbind a un proyecto de Rsbuild: crossbind() en los plugins de Rsbuild, compilado sobre su Rspack, con los encabezados de los servidores de desarrollo y de vista previa.',
    "`crossbind()` in Rsbuild's plugins builds the page on Rsbuild's Rspack, in each web environment, and gives Rsbuild's dev and preview servers what the page needs. It takes Rsbuild 2, with any of its framework plugins.":
        '`crossbind()` en los plugins de Rsbuild compila la página sobre el Rspack de Rsbuild, en cada entorno web, y da a los servidores de desarrollo y de vista previa de Rsbuild lo que necesita la página. Admite Rsbuild 2, con cualquiera de sus plugins de framework.',
    'Set up': 'Configuración',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`. Rspack without Rsbuild takes it as Webpack does: see [Webpack and Rspack](/guide/webpack-rspack/). The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        'Va en los propios `plugins` de Rsbuild, no en `tools.rspack`. Rspack sin Rsbuild lo acepta como Webpack: consulta [Webpack y Rspack](/guide/webpack-rspack/). El resto del proyecto es igual para todos los empaquetadores: [Navegador](/guide/browser/#setup).',
    'What crossbind() adds': 'Lo que añade crossbind()',
    'Header and `.rs` imports become modules in every web environment.':
        'Las importaciones de archivos de encabezado y de `.rs` se convierten en módulos en todos los entornos web.',
    '`rsbuild build` puts `crossbind.js` and `crossbind.wasm` beside the build.':
        '`rsbuild build` pone `crossbind.js` y `crossbind.wasm` junto a la compilación.',
    '`rsbuild dev` serves the glue, links it again and reloads the page after a C++ change, and sends the isolation headers; `rsbuild preview` sends them too. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).':
        '`rsbuild dev` sirve el código de unión, lo vuelve a enlazar y recarga la página tras un cambio en C++, y envía los encabezados de aislamiento; `rsbuild preview` también los envía. En producción los envía el servidor: [Hilos y workers](/guide/threads/#coop-coep).',
    'Check it': 'Compruébalo',
    "`npx rsbuild dev`: the page's C++ call returns, with no 404 for `/crossbind.js` or `/crossbind.wasm`.":
        '`npx rsbuild dev`: la llamada a C++ de la página devuelve su resultado, sin ningún 404 para `/crossbind.js` o `/crossbind.wasm`.',
    '`npx rsbuild build`: `dist/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx rsbuild build`: `dist/` contiene `crossbind.js` y `crossbind.wasm`.',
    '`npx rsbuild preview`: the same page works from the build.':
        '`npx rsbuild preview`: la misma página funciona desde la compilación.',
    Pitfalls: 'Errores comunes',
    "**The plugin among Rspack's tools.** In `tools.rspack.plugins` it builds, as Webpack's integration, but Rsbuild's servers get neither the glue's middleware nor the headers: put it in `plugins`.":
        '**El plugin entre las herramientas de Rspack.** En `tools.rspack.plugins` compila, como la integración de Webpack, pero los servidores de Rsbuild no reciben ni el middleware del código de unión ni los encabezados: ponlo en `plugins`.',
    '**A server environment.** crossbind adds its part to web environments only: the C++ runs in the browser.':
        '**Un entorno de servidor.** crossbind añade su parte solo a los entornos web: el C++ se ejecuta en el navegador.',
};
