// The guide's "Vite" page (src/guide/pages/vite.js) in Brazilian Portuguese, keyed by its English.
export default {
    Vite: 'Vite',
    "Add crossbind to a Vite project: crossbind() beside your framework's plugin, a dev server that rebuilds the wasm, and a build that ships it.":
        'Adicione o crossbind a um projeto Vite: crossbind() ao lado do plugin do seu framework, um servidor de desenvolvimento que recompila o wasm e uma compilação que o distribui.',
    "`crossbind()` in Vite's plugins turns each header and `.rs` file you import into a module. `vite` rebuilds the wasm when a native file changes and reloads the page, and `vite build` puts it beside your bundle. React, Vue, Svelte, Solid and Preact need nothing beyond their own plugin.":
        '`crossbind()` nos plugins do Vite transforma cada arquivo de cabeçalho e cada arquivo `.rs` que você importa em um módulo. `vite` recompila o wasm quando um arquivo nativo muda e recarrega a página, e `vite build` o coloca ao lado do seu bundle. React, Vue, Svelte, Solid e Preact não precisam de nada além do próprio plugin.',
    'Set up': 'Configure',
    "Add `crossbind()` to the plugins, beside your framework's:":
        'Adicione `crossbind()` aos plugins, ao lado do plugin do seu framework:',
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        'O resto do projeto, o `crossbind.config.js` dele, o C++ em `src/native` e o arquivo de cabeçalho que uma página importa, é igual para todo bundler: veja [Navegador](/guide/browser/#setup).',
    'Develop and build': 'Desenvolva e compile',
    'The plugin:': 'O plugin:',
    'sends `Cross-Origin-Opener-Policy` and `Cross-Origin-Embedder-Policy` from the dev server and from `vite preview`, so a multithreaded build runs with no server config of yours;':
        'envia `Cross-Origin-Opener-Policy` e `Cross-Origin-Embedder-Policy` a partir do servidor de desenvolvimento e do `vite preview`, então uma compilação multithread roda sem nenhuma configuração de servidor sua;',
    'watches the native sources, `paths.native` (`src/native` unless set): saving a `.cpp`, `.h` or `.rs` file there rebuilds the wasm and reloads the page;':
        'observa os arquivos-fonte nativos, `paths.native` (`src/native` a menos que definido): salvar um arquivo `.cpp`, `.h` ou `.rs` ali recompila o wasm e recarrega a página;',
    'serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt` from the newest build;':
        'serve `/crossbind.js`, `/crossbind.wasm` e `/crossbind.data.txt` a partir da compilação mais recente;',
    "loads them from Vite's `base`, so a build with `--base /app/` runs from `/app/`.":
        'carrega-os a partir do `base` do Vite, então uma compilação com `--base /app/` roda a partir de `/app/`.',
    '`crossbind app dev` and `crossbind app build` run Vite as well, to make an app of the page: see [Apps](/guide/apps/).':
        '`crossbind app dev` e `crossbind app build` também rodam o Vite, para criar um app a partir da página: veja [Apps](/guide/apps/).',
    'Threads in production': 'Threads em produção',
    "The plugin sends the isolation headers from the dev server and `vite preview` alone. A multithreaded build (`target.runtime: 'mt'`) runs in `vite preview` and fails on a host that does not send them, with nothing in the build's output to warn you: set them on the host, as [Threads and workers](/guide/threads/#coop-coep) shows for each. A single-threaded build needs none.":
        "O plugin envia os cabeçalhos de isolamento só a partir do servidor de desenvolvimento e do `vite preview`. Uma compilação multithread (`target.runtime: 'mt'`) roda no `vite preview` e falha em um host que não os envia, sem nada na saída da compilação para avisar você: defina-os no host, como [Threads e workers](/guide/threads/#coop-coep) mostra para cada um. Uma compilação de uma só thread não precisa de nenhum.",
    'Check it': 'Verifique',
    '`npx vite` starts, and the Network tab shows no 404 for `/crossbind.js`, `/crossbind.wasm` or `/crossbind.data.txt`.':
        '`npx vite` inicia, e a aba Network não mostra nenhum 404 para `/crossbind.js`, `/crossbind.wasm` ou `/crossbind.data.txt`.',
    'A call into the C++ returns, after `await initNative()`.':
        'Uma chamada ao C++ retorna, depois de `await initNative()`.',
    '`npx vite build` writes `dist/` with the bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx vite build` escreve `dist/` com o bundle, `crossbind.js` e `crossbind.wasm`.',
    '`npx vite preview` serves the build, and a multithreaded page has `crossOriginIsolated === true` in the console.':
        '`npx vite preview` serve a compilação, e uma página multithread tem `crossOriginIsolated === true` no console.',
    Pitfalls: 'Armadilhas comuns',
    '**Isolation headers of your own.** The plugin already sends them in development and preview: another layer only confuses the next reader of the config.':
        '**Cabeçalhos de isolamento seus.** O plugin já os envia em desenvolvimento e em preview: outra camada só confunde quem ler a configuração depois.',
    "**crossbind's paths in the Vite config.** The plugin reads them from `crossbind.config.js`: change them there.":
        '**Os caminhos do crossbind na configuração do Vite.** O plugin os lê do `crossbind.config.js`: mude-os lá.',
    "**Another runtime than you meant.** Threads do not run unless `crossbind.config.js` sets `target.runtime: 'mt'`.":
        "**Um tempo de execução diferente do pretendido.** As threads não rodam a menos que o `crossbind.config.js` defina `target.runtime: 'mt'`.",
    '**A build error while the page still loads.** The dev server shows the failure in its overlay, and the page runs the last build that worked: `npx vite build` once shows the error in full.':
        '**Um erro de compilação enquanto a página ainda carrega.** O servidor de desenvolvimento mostra a falha na sobreposição dele, e a página roda a última compilação que funcionou: um `npx vite build` mostra o erro completo.',
    '**No rebuild after a C++ edit.** The dev server watches `paths.native`: if the sources moved out of `src/native`, point it at them.':
        '**Nenhuma recompilação depois de uma edição em C++.** O servidor de desenvolvimento observa `paths.native`: se os arquivos-fonte saíram de `src/native`, aponte-o para eles.',
    'Complete projects: [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite) and [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite).':
        'Projetos completos: [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite) e [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite).',
};
