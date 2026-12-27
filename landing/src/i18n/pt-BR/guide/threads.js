// The guide's "Threads and workers" page (src/guide/pages/threads.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Threads and workers': 'Threads e workers',
    'st versus mt, useWorker, and the COOP/COEP headers production needs.':
        'st versus mt, useWorker e os cabeçalhos COOP/COEP de que a produção precisa.',
    "Two independent switches: `threading: 'st' | 'mt'` is a build-time choice of threads inside the wasm module, and `useWorker` a runtime choice of the JavaScript thread the module runs on. Use either, both or neither.":
        "Duas chaves independentes: `threading: 'st' | 'mt'` é uma escolha, no momento da compilação, de threads dentro do módulo wasm, e `useWorker`, uma escolha, em tempo de execução, da thread JavaScript em que o módulo roda. Use uma, as duas ou nenhuma.",
    'The two axes': 'Os dois eixos',
    "threading: 'st'": "threading: 'st'",
    "threading: 'mt'": "threading: 'mt'",
    '`useWorker: true`, the browser default': '`useWorker: true`, o padrão no navegador',
    'wasm in one Web Worker, main thread stays free': 'wasm em um Web Worker, a thread principal fica livre',
    'wasm in a worker, pthreads started from there: needs COOP/COEP; OPFS on by default':
        'wasm em um worker, pthreads iniciadas a partir dali: precisa de COOP/COEP; OPFS ativado por padrão',
    'wasm on the main thread, synchronous calls': 'wasm na thread principal, chamadas síncronas',
    'pthreads through `SharedArrayBuffer` on the main thread: needs COOP/COEP':
        'pthreads por meio de `SharedArrayBuffer` na thread principal: precisa de COOP/COEP',
    'You want': 'Você quer',
    Pick: 'Escolha',
    'The quickest path to C++ in the browser': 'O caminho mais rápido até C++ no navegador',
    '`st`, the defaults': '`st`, os padrões',
    'Synchronous calls from the page': 'Chamadas síncronas a partir da página',
    'Persistent storage in the browser (OPFS)': 'Armazenamento persistente no navegador (OPFS)',
    '`mt`, or `st` with [`-sJSPI`](/reference/bindings/cpp/#jspi), in the default worker':
        '`mt`, ou `st` com [`-sJSPI`](/reference/bindings/cpp/#jspi), no worker padrão',
    'CPU-bound parallelism (image, geo, crypto)': 'Paralelismo limitado por CPU (imagem, geo, criptografia)',
    'Cloudflare Workers, Deno Deploy, Vercel Edge': 'Cloudflare Workers, Deno Deploy, Vercel Edge',
    '`st` only, with no worker': 'só `st`, sem worker',
    'React Native': 'React Native',
    'always `mt`; no host configuration needed': 'sempre `mt`; nenhuma configuração do servidor é necessária',
    'Turning on multithreading': 'Ativando o multithreading',
    'If any dependency is `mt`, your project becomes `mt` too: a multithreaded library cannot be used single-threaded.':
        'Se alguma dependência for `mt`, o seu projeto também passa a ser `mt`: uma biblioteca multithread não pode ser usada com uma só thread.',
    'The COOP/COEP requirement': 'A exigência de COOP/COEP',
    'Multithreaded wasm needs `SharedArrayBuffer`, which browsers gate behind cross-origin isolation. Your host has to send two response headers:':
        'O wasm multithread precisa de `SharedArrayBuffer`, que os navegadores só liberam com isolamento entre origens. O seu servidor tem de enviar dois cabeçalhos de resposta:',
    'Without them `SharedArrayBuffer` is undefined and init fails quietly. Check it from the console on the deployed page:':
        'Sem eles, `SharedArrayBuffer` fica indefinido e a inicialização falha em silêncio. Verifique no console da página publicada:',
    Host: 'Servidor',
    'Where the headers go': 'Onde os cabeçalhos ficam',
    'Vite dev server and preview': 'Servidor de desenvolvimento e preview do Vite',
    'sent by `crossbind()`': 'enviados pelo `crossbind()`',
    'Webpack and Rspack dev servers': 'Servidores de desenvolvimento do Webpack e do Rspack',
    'Rsbuild dev server and preview': 'Servidor de desenvolvimento e preview do Rsbuild',
    '`next dev` and `next start`': '`next dev` e `next start`',
    'sent by `crossbind(nextConfig)`': 'enviados pelo `crossbind(nextConfig)`',
    Vercel: 'Vercel',
    'the `headers` array in `vercel.json`': 'o array `headers` no `vercel.json`',
    'Netlify, Cloudflare Pages': 'Netlify, Cloudflare Pages',
    'a `_headers` file': 'um arquivo `_headers`',
    nginx: 'nginx',
    '`add_header Cross-Origin-Opener-Policy same-origin;` and the COEP twin':
        '`add_header Cross-Origin-Opener-Policy same-origin;` e o equivalente para COEP',
    'Express or your own server': 'Express ou o seu próprio servidor',
    'middleware that sets both on every response': 'um middleware que define os dois em toda resposta',
    '`serve`, for a static page': '`serve`, para uma página estática',
    'a `serve.json` in the folder it starts in': 'um `serve.json` na pasta em que ele inicia',
    'Amazon CloudFront': 'Amazon CloudFront',
    'a response headers policy': 'uma política de cabeçalhos de resposta',
    'GitHub Pages': 'GitHub Pages',
    'none: it sends no headers of yours, so an `mt` build cannot run there':
        'nenhum: ele não envia cabeçalhos seus, então uma compilação `mt` não consegue rodar lá',
    'require-corp blocks third-party assets': 'require-corp bloqueia recursos de terceiros',
    'Cross-origin images, fonts and scripts stop loading unless they send `Cross-Origin-Resource-Policy: cross-origin`. Load them with a `crossorigin` attribute from a server that answers CORS, switch to `Cross-Origin-Embedder-Policy: credentialless`, or proxy them through your own origin.':
        'Imagens, fontes e scripts de outras origens deixam de carregar, a menos que enviem `Cross-Origin-Resource-Policy: cross-origin`. Carregue-os com um atributo `crossorigin` de um servidor que responda a CORS, mude para `Cross-Origin-Embedder-Policy: credentialless` ou sirva-os por um proxy na sua própria origem.',
    'The headers reach the whole page, and `Cross-Origin-Opener-Policy: same-origin` also cuts the link between it and a popup of another origin it opens, which a popup sign-in uses.':
        'Os cabeçalhos atingem a página inteira, e `Cross-Origin-Opener-Policy: same-origin` também corta a ligação entre ela e um pop-up de outra origem que ela abre, que um login por pop-up usa.',
    'What changes with useWorker': 'O que muda com useWorker',
    'The module runs in its own Web Worker, and the page talks to it through proxies: the same API, but every call returns a promise. It is on by default in every browser; pass `useWorker: false` to keep the module on the page thread. [Worker mode](/reference/js/init-native/#worker) lists everything that changes.':
        'O módulo roda no próprio Web Worker, e a página fala com ele por proxies: a mesma API, mas toda chamada retorna uma promise. Ele vem ativado por padrão em todo navegador; passe `useWorker: false` para manter o módulo na thread da página. [Modo worker](/reference/js/init-native/#worker) lista tudo o que muda.',
    'Where it does not apply': 'Onde não se aplica',
    '**Edge runtimes** (Cloudflare Workers, Deno Deploy, Vercel Edge) have no Worker constructor and no `SharedArrayBuffer`: `st` only, with `m.FS` in memory.':
        '**Ambientes de execução edge** (Cloudflare Workers, Deno Deploy, Vercel Edge) não têm o construtor Worker nem `SharedArrayBuffer`: só `st`, com `m.FS` na memória.',
    "**React Native** builds are always `mt`, with the device's own threads: no headers are needed, and `useWorker` does not apply. An Expo app's web build is a browser build: `mt` there needs the headers.":
        'As compilações para **React Native** são sempre `mt`, com as próprias threads do dispositivo: nenhum cabeçalho é necessário, e `useWorker` não se aplica. A compilação web de um app Expo é uma compilação para navegador: lá, `mt` precisa dos cabeçalhos.',
    '**Node.js** runs `mt` without any host configuration.':
        'O **Node.js** roda `mt` sem nenhuma configuração do servidor.',
    Pitfalls: 'Armadilhas comuns',
    '**Works in dev, fails in production.** An `mt` build needs the headers the dev server sends and your host may not. Check `crossOriginIsolated`.':
        '**Funciona em desenvolvimento, falha em produção.** Uma compilação `mt` precisa dos cabeçalhos que o servidor de desenvolvimento envia e que o seu servidor pode não enviar. Verifique `crossOriginIsolated`.',
    '**Mixed builds.** Mixing `mt` and `st` builds in one bundle fails with a streaming-compile error. Rebuild from clean after switching.':
        '**Compilações misturadas.** Misturar compilações `mt` e `st` em um bundle falha com um erro de compilação em streaming. Recompile do zero depois de trocar.',
    '**A multithreaded start that hangs with no error.** Suspect a blocked storage backend first: an OPFS that is there need not work, as in the WebKit that Playwright bundles. The runtime tries it before mounting and falls back to `/memfs/` with a logged error.':
        '**Uma inicialização multithread que trava sem erro.** Suspeite primeiro de um backend de armazenamento bloqueado: um OPFS que existe não necessariamente funciona, como no WebKit que o Playwright inclui. O tempo de execução o testa antes de montar e volta para `/memfs/` com um erro no log.',
};
