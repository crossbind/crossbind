// The guide's "Rsbuild" page (src/guide/pages/rsbuild.js) in Brazilian Portuguese, keyed by its English.
export default {
    Rsbuild: 'Rsbuild',
    "Add crossbind to an Rsbuild project: crossbind() in Rsbuild's plugins, built on its Rspack, with the dev and preview servers' headers.":
        'Adicione o crossbind a um projeto Rsbuild: crossbind() nos plugins do Rsbuild, compilado no Rspack dele, com os cabeçalhos dos servidores de desenvolvimento e de preview.',
    "`crossbind()` in Rsbuild's plugins builds the page on Rsbuild's Rspack, in each web environment, and gives Rsbuild's dev and preview servers what the page needs. It takes Rsbuild 2, with any of its framework plugins.":
        '`crossbind()` nos plugins do Rsbuild compila a página no Rspack do Rsbuild, em cada ambiente web, e dá aos servidores de desenvolvimento e de preview do Rsbuild o que a página precisa. Ele aceita o Rsbuild 2, com qualquer um dos plugins de framework dele.',
    'Set up': 'Configure',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`. Rspack without Rsbuild takes it as Webpack does: see [Webpack and Rspack](/guide/webpack-rspack/). The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        'Ele vai nos `plugins` do próprio Rsbuild, não em `tools.rspack`. O Rspack sem o Rsbuild o recebe como o Webpack: veja [Webpack e Rspack](/guide/webpack-rspack/). O resto do projeto é igual para todo bundler: [Navegador](/guide/browser/#setup).',
    'What crossbind() adds': 'O que crossbind() adiciona',
    'Header and `.rs` imports become modules in every web environment.':
        'Importações de arquivos de cabeçalho e de `.rs` viram módulos em todos os ambientes web.',
    '`rsbuild build` puts `crossbind.js` and `crossbind.wasm` beside the build.':
        '`rsbuild build` coloca `crossbind.js` e `crossbind.wasm` ao lado da compilação.',
    '`rsbuild dev` serves the glue, links it again and reloads the page after a C++ change, and sends the isolation headers; `rsbuild preview` sends them too. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).':
        '`rsbuild dev` serve o código de ligação, vincula-o de novo e recarrega a página depois de uma mudança no C++, e envia os cabeçalhos de isolamento; `rsbuild preview` também os envia. Em produção, o host os envia: [Threads e workers](/guide/threads/#coop-coep).',
    'Check it': 'Verifique',
    "`npx rsbuild dev`: the page's C++ call returns, with no 404 for `/crossbind.js` or `/crossbind.wasm`.":
        '`npx rsbuild dev`: a chamada C++ da página retorna, sem nenhum 404 para `/crossbind.js` ou `/crossbind.wasm`.',
    '`npx rsbuild build`: `dist/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx rsbuild build`: `dist/` contém `crossbind.js` e `crossbind.wasm`.',
    '`npx rsbuild preview`: the same page works from the build.':
        '`npx rsbuild preview`: a mesma página funciona a partir da compilação.',
    Pitfalls: 'Armadilhas comuns',
    "**The plugin among Rspack's tools.** In `tools.rspack.plugins` it builds, as Webpack's integration, but Rsbuild's servers get neither the glue's middleware nor the headers: put it in `plugins`.":
        '**O plugin entre as ferramentas do Rspack.** Em `tools.rspack.plugins` ele compila, como a integração do Webpack, mas os servidores do Rsbuild não recebem nem o middleware do código de ligação nem os cabeçalhos: coloque-o em `plugins`.',
    '**A server environment.** crossbind adds its part to web environments only: the C++ runs in the browser.':
        '**Um ambiente de servidor.** O crossbind adiciona a parte dele só aos ambientes web: o C++ roda no navegador.',
};
