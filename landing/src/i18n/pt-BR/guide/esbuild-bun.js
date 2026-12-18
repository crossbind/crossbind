// The guide's "esbuild and Bun" page (src/guide/pages/esbuild-bun.js) in Brazilian Portuguese, keyed by its English.
export default {
    'esbuild and Bun': 'esbuild e Bun',
    "Add crossbind to a build script of esbuild's JS API or of Bun.build: crossbind() in the plugins, and the glue written beside the output.":
        'Adicione o crossbind a um script de compilação da API JS do esbuild ou do Bun.build: crossbind() nos plugins, e o código de ligação escrito ao lado da saída.',
    "esbuild's JS API and `Bun.build` take `crossbind()` in their plugins. Header and `.rs` imports become modules, a `cargo:` import or a dependency's header resolves to its file, and each build writes `crossbind.js` and `crossbind.wasm` beside its output.":
        'A API JS do esbuild e o `Bun.build` aceitam `crossbind()` nos plugins. Importações de arquivos de cabeçalho e de `.rs` viram módulos, uma importação `cargo:` ou o arquivo de cabeçalho de uma dependência é resolvido para o arquivo correspondente, e cada compilação escreve `crossbind.js` e `crossbind.wasm` ao lado da saída.',
    'Set up': 'Configure',
    'esbuild 0.17 or later takes it through its JS API (`esbuild.build`, `esbuild.context`), with `bundle: true`; its command line alone takes no plugins:':
        'O esbuild 0.17 ou posterior o aceita pela API JS (`esbuild.build`, `esbuild.context`), com `bundle: true`; a linha de comando dele sozinha não aceita plugins:',
    'Bun 1.2.22 or later, through `Bun.build`:': 'O Bun 1.2.22 ou posterior, pelo `Bun.build`:',
    "The page loads the glue from the build's `publicPath`, or from the site root: set `publicPath` when `outdir` is served from a subfolder. The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        'A página carrega o código de ligação a partir do `publicPath` da compilação, ou da raiz do site: defina `publicPath` quando `outdir` for servido de uma subpasta. O resto do projeto é igual para todo bundler: [Navegador](/guide/browser/#setup).',
    "As an app's page": 'Como página de um app',
    "Set `page: ['node', 'build.mjs']` or `page: ['bun', 'build.ts']` in crossbind.config.js. The app includes the whole page folder. Start with a clean folder dedicated to the page, as stale files can otherwise ship with it.":
        "Defina `page: ['node', 'build.mjs']` ou `page: ['bun', 'build.ts']` no crossbind.config.js. O app inclui a pasta inteira da página. Comece com uma pasta limpa só para a página, já que, do contrário, arquivos desatualizados podem ser distribuídos com ela.",
    Threads: 'Threads',
    "esbuild's `serve` sends no headers of yours, so a multithreaded page needs another server in development, any static server that sends the two, as `serve` with a `serve.json`, and the host's headers in production: [Threads and workers](/guide/threads/#coop-coep).":
        'O `serve` do esbuild não envia cabeçalhos seus, então uma página multithread precisa de outro servidor durante o desenvolvimento, qualquer servidor estático que envie os dois, como o `serve` com um `serve.json`, e dos cabeçalhos do host em produção: [Threads e workers](/guide/threads/#coop-coep).',
    'Check it': 'Verifique',
    'The build exits 0, and `dist/` holds the bundle, `crossbind.js` and `crossbind.wasm`.':
        'A compilação termina com 0, e `dist/` contém o bundle, `crossbind.js` e `crossbind.wasm`.',
    "Served with the page's `index.html`, the C++ call returns.":
        'Servida com o `index.html` da página, a chamada C++ retorna.',
    Pitfalls: 'Armadilhas comuns',
    '**No bundling.** With `bundle: false`, esbuild leaves the header import as it is, and the browser cannot load a header.':
        '**Sem bundle.** Com `bundle: false`, o esbuild deixa a importação do arquivo de cabeçalho como está, e o navegador não consegue carregar um arquivo de cabeçalho.',
    '**Bun before 1.2.22.** The plugin links in `onEnd`, which Bun added in 1.2.22: an older Bun stops the build.':
        '**Bun anterior a 1.2.22.** O plugin vincula em `onEnd`, que o Bun adicionou na 1.2.22: um Bun mais antigo interrompe a compilação.',
    '**Watch mode.** `context.watch()` builds again and relinks after a C++ edit; reload the page for the new wasm.':
        '**Modo watch.** `context.watch()` compila de novo e revincula depois de uma edição em C++; recarregue a página para usar o novo wasm.',
};
