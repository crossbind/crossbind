// The guide's "Webpack and Rspack" page (src/guide/pages/webpack-rspack.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Webpack and Rspack': 'Webpack e Rspack',
    "Add crossbind to a Webpack or Rspack project: crossbind() in the plugins, with the loader's rule and the dev server's headers and middleware.":
        'Adicione o crossbind a um projeto Webpack ou Rspack: crossbind() nos plugins, com a regra do carregador e os cabeçalhos e o middleware do servidor de desenvolvimento.',
    "Webpack and Rspack take the same `crossbind()` in their plugins: each calls a plugin's `apply(compiler)` first, and crossbind's webpack integration answers either. It makes headers and `.rs` files modules, serves the compiled module from the dev server with the isolation headers, and writes it beside the build.":
        'O Webpack e o Rspack aceitam o mesmo `crossbind()` nos plugins: cada um chama primeiro o `apply(compiler)` de um plugin, e a integração do crossbind com o webpack atende os dois. Ela transforma arquivos de cabeçalho e arquivos `.rs` em módulos, serve o módulo compilado a partir do servidor de desenvolvimento com os cabeçalhos de isolamento e o escreve ao lado da compilação.',
    'If both webpack and Rspack have configs, set `page` to the desired tool. Include the Rspack config when selecting `rspack`.':
        'Se o webpack e o Rspack tiverem configurações, defina `page` com a ferramenta desejada. Inclua a configuração do Rspack ao escolher `rspack`.',
    'Set up': 'Configure',
    'Add `crossbind()` to the plugins. In Rspack:': 'Adicione `crossbind()` aos plugins. No Rspack:',
    'In Webpack, the same:': 'No Webpack, do mesmo jeito:',
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        'O resto do projeto, o `crossbind.config.js` dele, o C++ em `src/native` e o arquivo de cabeçalho que uma página importa, é igual para todo bundler: veja [Navegador](/guide/browser/#setup).',
    'What crossbind() adds': 'O que crossbind() adiciona',
    'As the compiler applies it, `crossbind()` adds:': 'Quando o compilador o aplica, `crossbind()` adiciona:',
    'the rule whose loader makes headers and `.rs` files modules, and resolves `cargo:` crate imports, `conan:` header imports and bare Rust package imports;':
        'a regra cujo carregador transforma arquivos de cabeçalho e arquivos `.rs` em módulos, e resolve importações de crates `cargo:`, importações de arquivos de cabeçalho `conan:` e importações simples de pacotes Rust;',
    "the dev server's isolation headers and, in front of your own middleware, the one that links and serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt`, reloading the page after a change under `nativeDir`.":
        'os cabeçalhos de isolamento do servidor de desenvolvimento e, na frente do seu próprio middleware, o que vincula e serve `/crossbind.js`, `/crossbind.wasm` e `/crossbind.data.txt`, recarregando a página depois de uma mudança em `nativeDir`.',
    "The runtime loads from `output.publicPath` as webpack resolves it, `auto` included, so an app served from `/app/` finds it there. A production build writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` beside webpack's output.":
        'O tempo de execução é carregado a partir de `output.publicPath` como o webpack o resolve, incluindo `auto`, então um app servido a partir de `/app/` o encontra lá. Uma compilação de produção escreve `crossbind.js`, `crossbind.wasm` e, com [arquivos de dados](/guide/data-files/), `crossbind.data.txt` ao lado da saída do webpack.',
    'Your own devServer': 'O seu próprio devServer',
    'A `devServer` block of your own stays as it is: crossbind adds its headers to yours, and puts its middleware in front of those your `setupMiddlewares` gives.':
        'Um bloco `devServer` seu continua como está: o crossbind adiciona os cabeçalhos dele aos seus e coloca o middleware dele na frente dos que o seu `setupMiddlewares` fornece.',
    "A header of yours named `Cross-Origin-Opener-Policy` or `Cross-Origin-Embedder-Policy` takes the place of crossbind's, and a multithreaded build needs them to be `same-origin` and `require-corp`. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        'Um cabeçalho seu chamado `Cross-Origin-Opener-Policy` ou `Cross-Origin-Embedder-Policy` toma o lugar do do crossbind, e uma compilação multithread precisa que eles sejam `same-origin` e `require-corp`. Em produção, o host os envia: [Threads e workers](/guide/threads/#coop-coep).',
    'Check it': 'Verifique',
    'The dev server starts, and the page loads with no 404 for `/crossbind.js` or `/crossbind.wasm`.':
        'O servidor de desenvolvimento inicia, e a página carrega sem nenhum 404 para `/crossbind.js` ou `/crossbind.wasm`.',
    'Saving a `.cpp` or `.h` file under `src/native` rebuilds and reloads the page.':
        'Salvar um arquivo `.cpp` ou `.h` em `src/native` recompila e recarrega a página.',
    'The production build writes `dist/` with `crossbind.js` and `crossbind.wasm`, and `crossbind.data.txt` when data files are preloaded.':
        'A compilação de produção escreve `dist/` com `crossbind.js` e `crossbind.wasm`, e `crossbind.data.txt` quando arquivos de dados são pré-carregados.',
    'A call into the C++ returns after `await initNative()`, and a multithreaded page has `crossOriginIsolated === true`.':
        'Uma chamada ao C++ retorna depois de `await initNative()`, e uma página multithread tem `crossOriginIsolated === true`.',
    Pitfalls: 'Armadilhas comuns',
    '**A rule of your own for headers.** `crossbind()` adds the rule for `.h` files; another would hand them to Babel or SWC, which cannot parse C.':
        '**Uma regra sua para arquivos de cabeçalho.** `crossbind()` adiciona a regra para arquivos `.h`; outra os entregaria ao Babel ou ao SWC, que não conseguem analisar C.',
    '**Other isolation headers.** Values other than `same-origin` and `require-corp` in `devServer.headers` stop a multithreaded build.':
        '**Outros cabeçalhos de isolamento.** Valores diferentes de `same-origin` e `require-corp` em `devServer.headers` interrompem uma compilação multithread.',
    '**Next.js.** Its config takes `crossbind(nextConfig)` around it, not a plugin: see [Next.js](/guide/nextjs/).':
        '**Next.js.** A configuração dele recebe `crossbind(nextConfig)` em volta dela, não um plugin: veja [Next.js](/guide/nextjs/).',
    'A complete project: [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack).':
        'Um projeto completo: [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack).',
};
