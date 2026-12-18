// The guide's "Webpack and Rspack" page (src/guide/pages/webpack-rspack.js) in Spanish, keyed by its English.
export default {
    'Webpack and Rspack': 'Webpack y Rspack',
    "Add crossbind to a Webpack or Rspack project: crossbind() in the plugins, with the loader's rule and the dev server's headers and middleware.":
        'Añade crossbind a un proyecto de Webpack o Rspack: crossbind() en los plugins, con la regla del cargador y los encabezados y el middleware del servidor de desarrollo.',
    "Webpack and Rspack take the same `crossbind()` in their plugins: each calls a plugin's `apply(compiler)` first, and crossbind's webpack integration answers either. It makes headers and `.rs` files modules, serves the compiled module from the dev server with the isolation headers, and writes it beside the build.":
        'Webpack y Rspack aceptan el mismo `crossbind()` en sus plugins: cada uno llama primero al `apply(compiler)` de un plugin, y la integración de webpack de crossbind responde a ambos. Convierte los archivos de encabezado y los `.rs` en módulos, sirve el módulo compilado desde el servidor de desarrollo con los encabezados de aislamiento y lo escribe junto a la compilación.',
    'If both webpack and Rspack have configs, set `page` to the desired tool. Include the Rspack config when selecting `rspack`.':
        'Si tanto webpack como Rspack tienen configuración, define `page` con la herramienta que quieras. Incluye la configuración de Rspack cuando elijas `rspack`.',
    'Set up': 'Configuración',
    'Add `crossbind()` to the plugins. In Rspack:': 'Añade `crossbind()` a los plugins. En Rspack:',
    'In Webpack, the same:': 'En Webpack, lo mismo:',
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        'El resto del proyecto, su `crossbind.config.js`, el C++ de `src/native` y el archivo de encabezado que importa una página, es igual para todos los empaquetadores: consulta [Navegador](/guide/browser/#setup).',
    'What crossbind() adds': 'Lo que añade crossbind()',
    'As the compiler applies it, `crossbind()` adds:': 'Cuando el compilador lo aplica, `crossbind()` añade:',
    'the rule whose loader makes headers and `.rs` files modules, and resolves `cargo:` crate imports, `conan:` header imports and bare Rust package imports;':
        'la regla cuyo cargador convierte los archivos de encabezado y los `.rs` en módulos, y resuelve las importaciones de crates `cargo:`, las de archivos de encabezado `conan:` y las importaciones de paquetes de Rust sin prefijo;',
    "the dev server's isolation headers and, in front of your own middleware, the one that links and serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt`, reloading the page after a change under `nativeDir`.":
        'los encabezados de aislamiento del servidor de desarrollo y, delante de tu propio middleware, el que enlaza y sirve `/crossbind.js`, `/crossbind.wasm` y `/crossbind.data.txt`, recargando la página tras un cambio en `nativeDir`.',
    "The runtime loads from `output.publicPath` as webpack resolves it, `auto` included, so an app served from `/app/` finds it there. A production build writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` beside webpack's output.":
        'El tiempo de ejecución se carga desde `output.publicPath` tal como lo resuelve webpack, incluido `auto`, así que una app servida desde `/app/` lo encuentra allí. Una compilación de producción escribe `crossbind.js`, `crossbind.wasm` y, con [archivos de datos](/guide/data-files/), `crossbind.data.txt` junto a la salida de webpack.',
    'Your own devServer': 'Tu propio devServer',
    'A `devServer` block of your own stays as it is: crossbind adds its headers to yours, and puts its middleware in front of those your `setupMiddlewares` gives.':
        'Un bloque `devServer` propio se queda como está: crossbind añade sus encabezados a los tuyos y pone su middleware delante de los que da tu `setupMiddlewares`.',
    "A header of yours named `Cross-Origin-Opener-Policy` or `Cross-Origin-Embedder-Policy` takes the place of crossbind's, and a multithreaded build needs them to be `same-origin` and `require-corp`. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        'Un encabezado tuyo llamado `Cross-Origin-Opener-Policy` o `Cross-Origin-Embedder-Policy` ocupa el lugar del de crossbind, y una compilación multihilo necesita que sean `same-origin` y `require-corp`. En producción los envía el servidor: [Hilos y workers](/guide/threads/#coop-coep).',
    'Check it': 'Compruébalo',
    'The dev server starts, and the page loads with no 404 for `/crossbind.js` or `/crossbind.wasm`.':
        'El servidor de desarrollo arranca, y la página carga sin ningún 404 para `/crossbind.js` o `/crossbind.wasm`.',
    'Saving a `.cpp` or `.h` file under `src/native` rebuilds and reloads the page.':
        'Guardar un archivo `.cpp` o `.h` en `src/native` vuelve a compilar y recarga la página.',
    'The production build writes `dist/` with `crossbind.js` and `crossbind.wasm`, and `crossbind.data.txt` when data files are preloaded.':
        'La compilación de producción escribe `dist/` con `crossbind.js` y `crossbind.wasm`, y `crossbind.data.txt` cuando se precargan archivos de datos.',
    'A call into the C++ returns after `await initNative()`, and a multithreaded page has `crossOriginIsolated === true`.':
        'Una llamada al C++ devuelve su resultado después de `await initNative()`, y una página multihilo tiene `crossOriginIsolated === true`.',
    Pitfalls: 'Errores comunes',
    '**A rule of your own for headers.** `crossbind()` adds the rule for `.h` files; another would hand them to Babel or SWC, which cannot parse C.':
        '**Una regla propia para archivos de encabezado.** `crossbind()` añade la regla para los archivos `.h`; otra se los pasaría a Babel o SWC, que no pueden analizar C.',
    '**Other isolation headers.** Values other than `same-origin` and `require-corp` in `devServer.headers` stop a multithreaded build.':
        '**Otros encabezados de aislamiento.** Valores distintos de `same-origin` y `require-corp` en `devServer.headers` detienen una compilación multihilo.',
    '**Next.js.** Its config takes `crossbind(nextConfig)` around it, not a plugin: see [Next.js](/guide/nextjs/).':
        '**Next.js.** Su configuración lleva `crossbind(nextConfig)` alrededor, no un plugin: consulta [Next.js](/guide/nextjs/).',
    'A complete project: [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack).':
        'Un proyecto completo: [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack).',
};
