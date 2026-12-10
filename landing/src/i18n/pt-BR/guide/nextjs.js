// The guide's "Next.js" page (src/guide/pages/nextjs.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Next.js': 'Next.js',
    'Add crossbind to a Next.js app: crossbind(nextConfig) around its config, under Turbopack or webpack, with the C++ called from a client component.':
        'Adicione o crossbind a um app Next.js: crossbind(nextConfig) em volta da configuração dele, sob o Turbopack ou o webpack, com o C++ chamado de um componente de cliente.',
    'Next.js has no plugin list, so `crossbind()` wraps its config, from Next 16, under Turbopack, its default, or webpack (`--webpack`). The C++ runs in the browser, so a client component calls it.':
        'O Next.js não tem lista de plugins, então `crossbind()` envolve a configuração dele, a partir do Next 16, sob o Turbopack, o padrão, ou o webpack (`--webpack`). O C++ roda no navegador, então um componente de cliente o chama.',
    'Set up': 'Configure',
    'A CommonJS config takes it the same way, `module.exports = crossbind(nextConfig)`, and a config that is a function stays one: `crossbind((phase) => ({ ... }))`. The App Router and the Pages Router take it alike.':
        'Uma configuração CommonJS o recebe do mesmo jeito, `module.exports = crossbind(nextConfig)`, e uma configuração que é uma função continua sendo uma: `crossbind((phase) => ({ ... }))`. O App Router e o Pages Router o aceitam da mesma forma.',
    'Call the C++ from a client component, `initNative()` in an effect:':
        'Chame o C++ de um componente de cliente, com `initNative()` em um efeito:',
    'What the wrapper adds': 'O que o wrapper adiciona',
    '`next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, which `next start` serves.':
        '`next build` coloca `crossbind.js` e `crossbind.wasm` em `/_next/static/crossbind/`, que `next start` serve.',
    '`next dev` serves the debug glue under `/_crossbind/`, linked again after a C++ change as the page asks for it: reload the page.':
        '`next dev` serve o código de ligação de depuração em `/_crossbind/`, vinculado de novo depois de uma mudança no C++ quando a página o pede: recarregue a página.',
    "A multithreaded page, with `target.runtime: 'mt'`, gets the isolation headers on every route, from `next dev` and `next start`. A static export (`output: 'export'`) has no server, so its host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        "Uma página multithread, com `target.runtime: 'mt'`, recebe os cabeçalhos de isolamento em todas as rotas, do `next dev` e do `next start`. Uma exportação estática (`output: 'export'`) não tem servidor, então o host dela os envia: [Threads e workers](/guide/threads/#coop-coep).",
    "Beside your own keys, the wrapper adds Turbopack's `rules` and `resolveAlias`, the `webpack` hook, under `next dev` a `rewrites` entry for `/_crossbind/:file`, the isolation `headers` for an `mt` build, and `compiler.runAfterProductionCompile`, which runs after yours.":
        'Além das suas próprias chaves, o wrapper adiciona as `rules` e o `resolveAlias` do Turbopack, o hook `webpack`, no `next dev` uma entrada de `rewrites` para `/_crossbind/:file`, os `headers` de isolamento para uma compilação `mt` e `compiler.runAfterProductionCompile`, que roda depois do seu.',
    'C++ on the server, and apps': 'C++ no servidor, e apps',
    "The wrapper builds the browser's wasm. A route handler or a server component that needs C++ on the server uses a Node build: see [Node.js](/guide/node/). `crossbind app build` makes a desktop or mobile app of the site's static export, its C++ running natively in the app: see [Apps](/guide/apps/), and [The tool](/reference/cli/app/#tool) for how it runs Next.":
        'O wrapper compila o wasm do navegador. Um manipulador de rota ou um componente de servidor que precisa de C++ no servidor usa uma compilação Node: veja [Node.js](/guide/node/). `crossbind app build` cria um app de desktop ou mobile a partir da exportação estática do site, com o C++ dele rodando nativamente no app: veja [Apps](/guide/apps/), e [A ferramenta](/reference/cli/app/#tool) para saber como ele roda o Next.',
    'Check it': 'Verifique',
    '`npx next dev`: the C++ call returns, and the glue answers 200 at `/_crossbind/crossbind.js`.':
        '`npx next dev`: a chamada C++ retorna, e o código de ligação responde 200 em `/_crossbind/crossbind.js`.',
    '`npx next build`: `.next/static/crossbind/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx next build`: `.next/static/crossbind/` contém `crossbind.js` e `crossbind.wasm`.',
    '`npx next start`: the same page works.': '`npx next start`: a mesma página funciona.',
    'Both again with `--webpack`, if the project builds with webpack.':
        'Os dois de novo com `--webpack`, se o projeto compila com o webpack.',
    Pitfalls: 'Armadilhas comuns',
    '**A server component calling C++.** Call it from a client component, `initNative()` in an effect.':
        '**Um componente de servidor chamando C++.** Chame-o de um componente de cliente, com `initNative()` em um efeito.',
    "**A new import under Turbopack.** Turbopack takes `cargo:` imports and dependencies' headers as the config loads: after adding one, restart `next dev`.":
        '**Uma nova importação sob o Turbopack.** O Turbopack recebe as importações `cargo:` e os arquivos de cabeçalho das dependências quando a configuração carrega: depois de adicionar uma, reinicie o `next dev`.',
    '**Another host name.** Next refuses its `/_next/*` files to a dev server opened by a host name other than its own, as `127.0.0.1` for one on `localhost`: open the host it prints, or set `allowedDevOrigins`.':
        '**Outro nome de host.** O Next recusa os arquivos `/_next/*` dele a um servidor de desenvolvimento aberto por um nome de host diferente do próprio, como `127.0.0.1` para um em `localhost`: abra o host que ele imprime ou defina `allowedDevOrigins`.',
    '**Next 15 or older.** `crossbind(nextConfig)` needs Next 16: its build hook and its dev output folder.':
        '**Next 15 ou anterior.** `crossbind(nextConfig)` precisa do Next 16: do hook de compilação e da pasta de saída de desenvolvimento dele.',
};
