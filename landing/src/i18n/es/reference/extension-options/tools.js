// The reference's "Bundler plugins" page (src/reference/pages/extension-options/tools.js) in Spanish, keyed by its English.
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
    '[Vite](/guide/vite/)': '[Vite](/guide/vite/)',
    'Browser, apps': 'Navegador, apps',
    '[Webpack](/guide/webpack-rspack/)': '[Webpack](/guide/webpack-rspack/)',
    '[Rspack](/guide/webpack-rspack/)': '[Rspack](/guide/webpack-rspack/)',
    '[Rsbuild](/guide/rsbuild/)': '[Rsbuild](/guide/rsbuild/)',
    '[Rollup and Rolldown](/guide/rollup/)': '[Rollup y Rolldown](/guide/rollup/)',
    '[esbuild and Bun](/guide/esbuild-bun/)': '[esbuild y Bun](/guide/esbuild-bun/)',
    'Browser, apps through `app({ build })`': 'Navegador, apps mediante `app({ build })`',
    '[Metro](/guide/metro/)': '[Metro](/guide/metro/)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`':
        'alrededor de la configuración: `crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build":
        '[React Native](/guide/react-native/), y la compilación web de Expo',
    '[Next.js](/guide/nextjs/)': '[Next.js](/guide/nextjs/)',
    'around the config: `crossbind(nextConfig)`': 'alrededor de la configuración: `crossbind(nextConfig)`',
    'Browser under Turbopack or webpack, apps from its static export':
        'Navegador con Turbopack o webpack, apps a partir de su exportación estática',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in, and each tool's page in the guide sets it up. A page is built for the [browser](/guide/browser/), and for an [app](/guide/apps/) as `crossbind app` runs the tool ([The tool](/reference/cli/app/#tool)). A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        'El primer uso de `crossbind()` en la herramienta decide qué integración responde: crossbind trae las de Vite, Rollup, Webpack, Rsbuild, esbuild, Metro y Next.js, y [otra herramienta](#own-plugin) se suma mediante una extensión. Cada una lee el `crossbind.config.js`, o `crossbind.config.mjs`, del proyecto en la carpeta donde se ejecuta la herramienta, y la página de cada herramienta en la guía la configura. Una página se compila para el [navegador](/guide/browser/), y para una [app](/guide/apps/) cuando `crossbind app` ejecuta la herramienta ([La herramienta](/reference/cli/app/#tool)). Una página sin empaquetador se compila con la CLI: consulta [Sin empaquetador](/guide/browser/#no-bundler).',
    'Another bundler': 'Otro empaquetador',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](/reference/extension-api/languages/#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        'Una herramienta que crossbind no conoce se suma mediante una extensión que da una `integration`: su `claims` dice qué primer uso de `crossbind()` es de su herramienta, y su `plugin(api)` crea el plugin de la herramienta a partir de la api que le entrega crossbind. Una herramienta sin lista de plugins recibe en su lugar `crossbind(config)` alrededor de su configuración, mediante `wraps` y `wrap`. [Integraciones](/reference/extension-api/languages/#integrations), en la referencia de extensiones, tiene el contrato, y `extensions/rollup` del repositorio es la más pequeña para copiar; enumera la tuya en las `extensions` de `crossbind.config.js`.',
    Browser: 'Navegador',
};
