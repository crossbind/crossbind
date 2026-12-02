// The guide's "Bundler plugins" page (src/guide/pages/bundler-plugins.js) in Brazilian Portuguese, keyed by its English.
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
    '[Vite](#vite)': '[Vite](#vite)',
    '[Browser](/guide/browser/) and [Apps](/guide/apps/)': '[Navegador](/guide/browser/) e [Apps](/guide/apps/)',
    '[Webpack](#webpack)': '[Webpack](#webpack)',
    Browser: 'Navegador',
    '[Rspack](#rspack)': '[Rspack](#rspack)',
    '[Rsbuild](#rsbuild)': '[Rsbuild](#rsbuild)',
    '[Rollup](#rollup) and Rolldown': '[Rollup](#rollup) e Rolldown',
    '[esbuild](#esbuild) and Bun': '[esbuild](#esbuild) e Bun',
    '[Metro](#metro)': '[Metro](#metro)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`':
        'em volta da configuração: `crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build":
        '[React Native](/guide/react-native/), e a compilação web do Expo',
    '[Next.js](#nextjs)': '[Next.js](#nextjs)',
    'around the config: `crossbind(nextConfig)`': 'em volta da configuração: `crossbind(nextConfig)`',
    'Browser, under Turbopack or webpack': 'Navegador, sob o Turbopack ou o webpack',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in. A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        'O primeiro uso do `crossbind()` pela ferramenta decide qual integração responde a ele: o crossbind traz as do Vite, Rollup, Webpack, Rsbuild, esbuild, Metro e Next.js, e [outra ferramenta](#own-plugin) se junta por meio de uma extensão. Cada uma lê o `crossbind.config.js`, ou o `crossbind.config.mjs`, do projeto, na pasta em que a ferramenta roda. Uma página sem bundler compila com a CLI: veja [Sem bundler](/guide/browser/#no-bundler).',
    Vite: 'Vite',
    "It sits next to your framework's plugin; React, Vue and Svelte need nothing more.":
        'Ele fica ao lado do plugin do seu framework; React, Vue e Svelte não precisam de mais nada.',
    Webpack: 'Webpack',
    "As the compiler applies it, `crossbind()` adds the rule that makes headers and `.rs` files modules, and the dev server's COOP/COEP headers and the middleware that serves the compiled module. A `devServer` block of your own stays as it is: crossbind's headers join its `headers`, and its middleware goes in front of your `setupMiddlewares`.":
        'Quando o compilador o aplica, o `crossbind()` adiciona a regra que transforma arquivos de cabeçalho e arquivos `.rs` em módulos, além dos cabeçalhos COOP/COEP do servidor de desenvolvimento e do middleware que serve o módulo compilado. Um bloco `devServer` seu continua como está: os cabeçalhos do crossbind se juntam aos `headers` dele, e o middleware do crossbind entra antes do seu `setupMiddlewares`.',
    Rspack: 'Rspack',
    'Rspack takes the same plugin through its Webpack-compatible API.':
        'O Rspack aceita o mesmo plugin pela API compatível com o Webpack.',
    Rsbuild: 'Rsbuild',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`: from there it builds the page on Rsbuild's Rspack, gives the dev and preview servers COOP/COEP, and the dev server the middleware that serves the compiled module.":
        'Ele entra nos próprios `plugins` do Rsbuild, não em `tools.rspack`: dali, ele compila a página no Rspack do Rsbuild, dá COOP/COEP aos servidores de desenvolvimento e de pré-visualização, e ao servidor de desenvolvimento o middleware que serve o módulo compilado.',
    Rollup: 'Rollup',
    'For a plain Rollup or Rolldown build. Rollup has no dev server: `rollup -c -w` rebuilds the wasm when a native file changes, and nothing reloads a page.':
        'Para uma compilação simples com Rollup ou Rolldown. O Rollup não tem servidor de desenvolvimento: `rollup -c -w` recompila o wasm quando um arquivo nativo muda, e nada recarrega uma página.',
    'The bundle step writes `crossbind.js` and `crossbind.wasm` into the output directory. Plain Rollup has no base path, so the generated code loads them from the site root.':
        'A etapa de bundle escreve `crossbind.js` e `crossbind.wasm` no diretório de saída. O Rollup simples não tem caminho base, então o código gerado os carrega a partir da raiz do site.',
    'esbuild and Bun': 'esbuild e Bun',
    'Bun, from 1.2.22, takes the same plugin in `Bun.build`:':
        'O Bun, a partir da versão 1.2.22, aceita o mesmo plugin no `Bun.build`:',
    "Each build writes `crossbind.js` and `crossbind.wasm` beside its output, and the page loads them from `publicPath`, or from the site root. esbuild's own server sends no headers, so a multithreaded page needs a server that does.":
        'Cada compilação escreve `crossbind.js` e `crossbind.wasm` ao lado da saída, e a página os carrega a partir do `publicPath`, ou da raiz do site. O servidor do próprio esbuild não envia cabeçalhos, então uma página multithread precisa de um servidor que envie.',
    Metro: 'Metro',
    'Metro has no plugin list, so `crossbind()` wraps its config, as the outermost wrapper. It is set up with the rest of a React Native app: see [React Native](/guide/react-native/#metro), and [Expo](/guide/react-native/#expo) for the web build it makes as well.':
        'O Metro não tem lista de plugins, então o `crossbind()` envolve a configuração dele, como o wrapper mais externo. Ele é configurado com o resto de um app React Native: veja [React Native](/guide/react-native/#metro), e [Expo](/guide/react-native/#expo) para a compilação web que ele também gera.',
    'Next.js': 'Next.js',
    'Next.js has no plugin list either, so `crossbind()` wraps its config, from Next 16, under Turbopack or webpack.':
        'O Next.js também não tem lista de plugins, então o `crossbind()` envolve a configuração dele, a partir do Next 16, sob o Turbopack ou o webpack.',
    'The C++ runs in the browser, so call it from a client component, `initNative()` in an effect. `next build` puts the compiled module under `/_next/static/crossbind/`, `next dev` serves it as the page asks, and a multithreaded page gets COOP/COEP on every route. Under Turbopack, `next dev` finds a new `cargo:` import or package header after a restart.':
        'O C++ roda no navegador, então chame-o a partir de um componente de cliente (Client Component), com `initNative()` em um Effect. O `next build` coloca o módulo compilado em `/_next/static/crossbind/`, o `next dev` o serve quando a página pede, e uma página multithread recebe COOP/COEP em todas as rotas. Sob o Turbopack, o `next dev` encontra uma nova importação `cargo:` ou um novo arquivo de cabeçalho de pacote depois de reiniciar.',
    'Another bundler': 'Outro bundler',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        'Uma ferramenta que o crossbind não conhece se junta por meio de uma extensão que fornece uma `integration`: o `claims` dela diz qual primeiro uso do `crossbind()` é da ferramenta dela, e o `plugin(api)` dela cria o plugin da ferramenta a partir da api que o crossbind entrega. Uma ferramenta sem lista de plugins recebe `crossbind(config)` em volta da configuração, por meio de `wraps` e `wrap`. [Integrations](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations), na referência de extensões, tem o contrato, e `extensions/rollup` no repositório é a menor para copiar; liste a sua em `extensions` no `crossbind.config.js`.',
};
