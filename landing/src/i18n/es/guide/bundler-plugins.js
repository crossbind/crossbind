// The guide's "Bundler plugins" page (src/guide/pages/bundler-plugins.js) in Spanish, keyed by its English.
export default {
    'Bundler plugins': 'Plugins de empaquetadores',
    "One plugin for every tool, crossbind(): in the plugin lists of Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild and Bun, around Metro's and Next.js's configs, and how another tool joins.":
        'Un plugin para cada herramienta, crossbind(): en las listas de plugins de Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild y Bun, alrededor de las configuraciones de Metro y Next.js, y cómo se suma otra herramienta.',
    "One plugin serves every tool: `crossbind()`. It turns each header and `.rs` file you import into a JavaScript module. For the web it also compiles the wasm while you develop and emits it with your bundle; in a React Native app, the app's Xcode and Gradle builds compile the native code.":
        'Un solo plugin sirve para todas las herramientas: `crossbind()`. Convierte cada archivo de encabezado y cada archivo `.rs` que importas en un módulo de JavaScript. Para la web, también compila el wasm mientras desarrollas y lo emite con tu bundle; en una app de React Native, las compilaciones de Xcode y Gradle de la app compilan el código nativo.',
    'What each tool takes': 'Qué admite cada herramienta',
    Tool: 'Herramienta',
    'Where `crossbind()` goes': 'Dónde va `crossbind()`',
    'Builds for': 'Compila para',
    '[Vite](#vite)': '[Vite](#vite)',
    '[Browser](/guide/browser/) and [Apps](/guide/apps/)': '[Navegador](/guide/browser/) y [Apps](/guide/apps/)',
    '[Webpack](#webpack)': '[Webpack](#webpack)',
    Browser: 'Navegador',
    '[Rspack](#rspack)': '[Rspack](#rspack)',
    '[Rsbuild](#rsbuild)': '[Rsbuild](#rsbuild)',
    '[Rollup](#rollup) and Rolldown': '[Rollup](#rollup) y Rolldown',
    '[esbuild](#esbuild) and Bun': '[esbuild](#esbuild) y Bun',
    '[Metro](#metro)': '[Metro](#metro)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`':
        'alrededor de la configuración: `crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build":
        '[React Native](/guide/react-native/), y la compilación web de Expo',
    '[Next.js](#nextjs)': '[Next.js](#nextjs)',
    'around the config: `crossbind(nextConfig)`': 'alrededor de la configuración: `crossbind(nextConfig)`',
    'Browser, under Turbopack or webpack': 'Navegador, con Turbopack o webpack',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in. A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        'El primer uso de `crossbind()` en la herramienta decide qué integración responde: crossbind trae las de Vite, Rollup, Webpack, Rsbuild, esbuild, Metro y Next.js, y [otra herramienta](#own-plugin) se suma mediante una extensión. Cada una lee el `crossbind.config.js`, o `crossbind.config.mjs`, del proyecto en la carpeta donde se ejecuta la herramienta. Una página sin empaquetador se compila con la CLI: consulta [Sin empaquetador](/guide/browser/#no-bundler).',
    Vite: 'Vite',
    "It sits next to your framework's plugin; React, Vue and Svelte need nothing more.":
        'Va junto al plugin de tu framework; React, Vue y Svelte no necesitan nada más.',
    Webpack: 'Webpack',
    "As the compiler applies it, `crossbind()` adds the rule that makes headers and `.rs` files modules, and the dev server's COOP/COEP headers and the middleware that serves the compiled module. A `devServer` block of your own stays as it is: crossbind's headers join its `headers`, and its middleware goes in front of your `setupMiddlewares`.":
        'Cuando el compilador lo aplica, `crossbind()` añade la regla que convierte los archivos de encabezado y los archivos `.rs` en módulos, y los encabezados COOP/COEP del servidor de desarrollo y el middleware que sirve el módulo compilado. Un bloque `devServer` propio se mantiene tal cual: los encabezados de crossbind se suman a sus `headers`, y su middleware va delante de tu `setupMiddlewares`.',
    Rspack: 'Rspack',
    'Rspack takes the same plugin through its Webpack-compatible API.':
        'Rspack admite el mismo plugin a través de su API compatible con Webpack.',
    Rsbuild: 'Rsbuild',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`: from there it builds the page on Rsbuild's Rspack, gives the dev and preview servers COOP/COEP, and the dev server the middleware that serves the compiled module.":
        'Va en los `plugins` propios de Rsbuild, no en `tools.rspack`: desde ahí compila la página con el Rspack de Rsbuild, da COOP/COEP a los servidores de desarrollo y de vista previa, y al servidor de desarrollo, el middleware que sirve el módulo compilado.',
    Rollup: 'Rollup',
    'For a plain Rollup or Rolldown build. Rollup has no dev server: `rollup -c -w` rebuilds the wasm when a native file changes, and nothing reloads a page.':
        'Para una compilación simple de Rollup o Rolldown. Rollup no tiene servidor de desarrollo: `rollup -c -w` recompila el wasm cuando cambia un archivo nativo, y nada recarga la página.',
    'The bundle step writes `crossbind.js` and `crossbind.wasm` into the output directory. Plain Rollup has no base path, so the generated code loads them from the site root.':
        'El paso de bundle escribe `crossbind.js` y `crossbind.wasm` en el directorio de salida. Rollup simple no tiene ruta base, así que el código generado los carga desde la raíz del sitio.',
    'esbuild and Bun': 'esbuild y Bun',
    'Bun, from 1.2.22, takes the same plugin in `Bun.build`:':
        'Bun, desde la 1.2.22, admite el mismo plugin en `Bun.build`:',
    "Each build writes `crossbind.js` and `crossbind.wasm` beside its output, and the page loads them from `publicPath`, or from the site root. esbuild's own server sends no headers, so a multithreaded page needs a server that does.":
        'Cada compilación escribe `crossbind.js` y `crossbind.wasm` junto a su salida, y la página los carga desde `publicPath`, o desde la raíz del sitio. El servidor propio de esbuild no envía encabezados, así que una página multihilo necesita un servidor que sí los envíe.',
    Metro: 'Metro',
    'Metro has no plugin list, so `crossbind()` wraps its config, as the outermost wrapper. It is set up with the rest of a React Native app: see [React Native](/guide/react-native/#metro), and [Expo](/guide/react-native/#expo) for the web build it makes as well.':
        'Metro no tiene lista de plugins, así que `crossbind()` envuelve su configuración, como el wrapper más externo. Se configura con el resto de una app de React Native: consulta [React Native](/guide/react-native/#metro), y [Expo](/guide/react-native/#expo) para la compilación web que también genera.',
    'Next.js': 'Next.js',
    'Next.js has no plugin list either, so `crossbind()` wraps its config, from Next 16, under Turbopack or webpack.':
        'Next.js tampoco tiene lista de plugins, así que `crossbind()` envuelve su configuración, desde Next 16, con Turbopack o webpack.',
    'The C++ runs in the browser, so call it from a client component, `initNative()` in an effect. `next build` puts the compiled module under `/_next/static/crossbind/`, `next dev` serves it as the page asks, and a multithreaded page gets COOP/COEP on every route. Under Turbopack, `next dev` finds a new `cargo:` import or package header after a restart.':
        'El C++ se ejecuta en el navegador, así que llámalo desde un componente de cliente (Client Component), con `initNative()` en un Efecto. `next build` pone el módulo compilado en `/_next/static/crossbind/`, `next dev` lo sirve cuando la página lo pide, y una página multihilo recibe COOP/COEP en todas las rutas. Con Turbopack, `next dev` encuentra una nueva importación `cargo:` o un nuevo archivo de encabezado de paquete después de reiniciar.',
    'Another bundler': 'Otro empaquetador',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        'Una herramienta que crossbind no conoce se suma mediante una extensión que da una `integration`: su `claims` dice qué primer uso de `crossbind()` es de su herramienta, y su `plugin(api)` crea el plugin de la herramienta a partir de la api que le entrega crossbind. Una herramienta sin lista de plugins recibe en su lugar `crossbind(config)` alrededor de su configuración, mediante `wraps` y `wrap`. [Integrations](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations), en la referencia de extensiones, tiene el contrato, y `extensions/rollup` del repositorio es la más pequeña para copiar; enumera la tuya en las `extensions` de `crossbind.config.js`.',
};
