// The reference's "Bundler plugins" page (src/reference/pages/extension-options/tools.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Bundler plugins': 'Plugins de bundlers',
    "One plugin for every tool, crossbind(): in the plugin lists of Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild and Bun, around Metro's and Next.js's configs, and how another tool joins.":
        'Um plugin para todas as ferramentas, crossbind(): nas listas de plugins do Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild e Bun, em volta das configurações do Metro e do Next.js, e como outra ferramenta se junta.',
    "One plugin serves every tool: `crossbind()`. It turns each header and `.rs` file you import into a JavaScript module. For the web it also compiles the wasm while you develop and emits it with your bundle; in a React Native app, the app's Xcode and Gradle builds compile the native code.":
        'Um único plugin atende a todas as ferramentas: `crossbind()`. Ele transforma cada arquivo de cabeçalho e cada arquivo `.rs` que você importa em um módulo JavaScript. Para a web, ele também compila o wasm enquanto você desenvolve e o emite com o seu bundle; em um app React Native, as compilações do Xcode e do Gradle do app compilam o código nativo.',
    'What each tool takes': 'O que cada ferramenta aceita',
    Tool: 'Ferramenta',
    'Where `crossbind()` goes': 'Onde o `crossbind()` entra',
    'Builds for': 'Compila para',
    '[Vite](/guide/vite/)': '[Vite](/guide/vite/)',
    'Browser, apps': 'Navegador, apps',
    '[Webpack](/guide/webpack-rspack/)': '[Webpack](/guide/webpack-rspack/)',
    '[Rspack](/guide/webpack-rspack/)': '[Rspack](/guide/webpack-rspack/)',
    '[Rsbuild](/guide/rsbuild/)': '[Rsbuild](/guide/rsbuild/)',
    '[Rollup and Rolldown](/guide/rollup/)': '[Rollup e Rolldown](/guide/rollup/)',
    '[esbuild and Bun](/guide/esbuild-bun/)': '[esbuild e Bun](/guide/esbuild-bun/)',
    'Browser, apps through `app({ build })`': 'Navegador, apps por meio de `app({ build })`',
    '[Metro](/guide/metro/)': '[Metro](/guide/metro/)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`':
        'em volta da configuração: `crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build":
        '[React Native](/guide/react-native/), e a compilação web do Expo',
    '[Next.js](/guide/nextjs/)': '[Next.js](/guide/nextjs/)',
    'around the config: `crossbind(nextConfig)`': 'em volta da configuração: `crossbind(nextConfig)`',
    'Browser under Turbopack or webpack, apps from its static export':
        'Navegador, sob o Turbopack ou o webpack, apps a partir da exportação estática dele',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in, and each tool's page in the guide sets it up. A page is built for the [browser](/guide/browser/), and for an [app](/guide/apps/) as `crossbind app` runs the tool ([The tool](/reference/cli/app/#tool)). A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        'O primeiro uso do `crossbind()` pela ferramenta decide qual integração responde a ele: o crossbind traz as do Vite, Rollup, Webpack, Rsbuild, esbuild, Metro e Next.js, e [outra ferramenta](#own-plugin) se junta por meio de uma extensão. Cada uma lê o `crossbind.config.js`, ou o `crossbind.config.mjs`, do projeto, na pasta em que a ferramenta roda, e a página de cada ferramenta no guia a configura. Uma página é compilada para o [navegador](/guide/browser/), e para um [app](/guide/apps/) quando `crossbind app` roda a ferramenta ([A ferramenta](/reference/cli/app/#tool)). Uma página sem bundler compila com a CLI: veja [Sem bundler](/guide/browser/#no-bundler).',
    'Another bundler': 'Outro bundler',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](/reference/extension-api/languages/#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        'Uma ferramenta que o crossbind não conhece se junta por meio de uma extensão que fornece uma `integration`: o `claims` dela diz qual primeiro uso do `crossbind()` é da ferramenta dela, e o `plugin(api)` dela cria o plugin da ferramenta a partir da api que o crossbind lhe entrega. Uma ferramenta sem lista de plugins recebe `crossbind(config)` em volta da configuração, por meio de `wraps` e `wrap`. [Integrações](/reference/extension-api/languages/#integrations), na referência de extensões, tem o contrato, e `extensions/rollup` no repositório é a menor para copiar; liste a sua em `extensions` do `crossbind.config.js`.',
    Browser: 'Navegador',
};
