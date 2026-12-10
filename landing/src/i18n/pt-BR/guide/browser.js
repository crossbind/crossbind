// The guide's "Browser" page (src/guide/pages/browser.js) in Brazilian Portuguese, keyed by its English.
export default {
    Browser: 'Navegador',
    'WebAssembly in the browser: setup, a page without a bundler, workers and production hosting.':
        'WebAssembly no navegador: configuração, uma página sem bundler, workers e hospedagem em produção.',
    'In the browser your C++ runs as WebAssembly behind a JavaScript loader. A [bundler plugin](/reference/extension-options/tools/) turns each header you import into a module and ships the wasm with your bundle; without a bundler, the CLI builds both for a `<script>` tag.':
        'No navegador, o seu C++ roda como WebAssembly por trás de um carregador JavaScript. Um [plugin de bundler](/reference/extension-options/tools/) transforma cada arquivo de cabeçalho que você importa em um módulo e inclui o wasm no seu bundle; sem um bundler, a CLI compila os dois para uma tag `<script>`.',
    Setup: 'Configuração',
    'A browser project needs the plugin for its bundler, a `crossbind.config.js` at the root and a header imported from app code. The scaffolder sets up all three for React, Vue or Svelte on Vite, React on Rspack, or a page with no bundler:':
        'Um projeto para navegador precisa do plugin do seu bundler, de um `crossbind.config.js` na raiz e de um arquivo de cabeçalho importado no código do app. O gerador configura os três para React, Vue ou Svelte no Vite, React no Rspack, ou uma página sem bundler:',
    'In an existing app, add `crossbind()` to your bundler ([Bundler plugins](/reference/extension-options/tools/)) and this config:':
        'Em um app existente, adicione `crossbind()` ao seu bundler ([Plugins de bundlers](/reference/extension-options/tools/)) e esta configuração:',
    'C++ lives in `src/native`. Import a header and call `initNative()` once:':
        'O C++ fica em `src/native`. Importe um arquivo de cabeçalho e chame `initNative()` uma vez:',
    'Calls return promises because the module runs in a Web Worker by default; see [Workers and storage](#runtime).':
        'As chamadas retornam promises porque o módulo roda em um Web Worker por padrão; veja [Workers e armazenamento](#runtime).',
    'No bundler': 'Sem bundler',
    'A static page builds with the CLI and loads the result with a `<script>` tag. Point `paths.output` at the folder you serve and build for the browser:':
        'Uma página estática é compilada com a CLI e carrega o resultado com uma tag `<script>`. Aponte `paths.output` para a pasta que você serve e compile para o navegador:',
    'That writes `dist/my-app-wasm-wasm32-st-release.browser.js` and its `.wasm`. Load the script with a classic `<script>` tag: it defines a global `initNative`. `path` says where the files are, relative to the page.':
        'Isso escreve `dist/my-app-wasm-wasm32-st-release.browser.js` e o `.wasm` dele. Carregue o script com uma tag `<script>` clássica: ela define uma função global `initNative`. `path` diz onde estão os arquivos, em relação à página.',
    'Without a bundler, the build binds every `.h` file in `src/native`, and a library reaches the page through a header of your own. There is no dev server and no rebuild on save.':
        'Sem um bundler, a compilação expõe todos os arquivos `.h` em `src/native`, e uma biblioteca chega à página por meio de um arquivo de cabeçalho seu. Não há servidor de desenvolvimento nem recompilação ao salvar.',
    'Any static server shows the page, as `npx serve` does. Deploy the `dist` folder with it: the page loads its files from there. A multithreaded build (`-r mt`) also needs the [isolation headers](/guide/threads/#coop-coep), which `serve` takes from a `serve.json` in the folder it starts in.':
        'Qualquer servidor estático mostra a página, como faz o `npx serve`. Publique a pasta `dist` com ele: a página carrega os arquivos de lá. Uma compilação multithread (`-r mt`) também precisa dos [cabeçalhos de isolamento](/guide/threads/#coop-coep), que o `serve` lê de um `serve.json` na pasta em que ele inicia.',
    'Workers and storage': 'Workers e armazenamento',
    "In a browser, `initNative()` starts the module in a Web Worker. The page never blocks on C++, and every call returns a promise, construction included (`await new X()`). Set `dts: 'promise'` in `crossbind.config.js` so the generated types say the same.":
        "No navegador, `initNative()` inicia o módulo em um Web Worker. A página nunca fica bloqueada pelo C++, e toda chamada retorna uma promise, inclusive a construção (`await new X()`). Defina `dts: 'promise'` no `crossbind.config.js` para que os tipos gerados digam o mesmo.",
    'Pass `useWorker: false` to keep the module on the page thread, where calls return their values directly and a long call blocks the page:':
        'Passe `useWorker: false` para manter o módulo na thread da página, onde as chamadas retornam os valores diretamente e uma chamada longa bloqueia a página:',
    "Files under `/opfs/<app>/` survive a reload; OPFS needs the worker and is on by default only in `mt` builds. Files under `/memfs/<app>/` last for the session. More in [Files](/guide/files/). `useWorker` and `runtime: 'mt'` are independent choices ([Threads and workers](/guide/threads/)).":
        "Os arquivos em `/opfs/<app>/` sobrevivem a um recarregamento; o OPFS precisa do worker e só vem ativado por padrão nas compilações `mt`. Os arquivos em `/memfs/<app>/` duram a sessão. Mais em [Arquivos](/guide/files/). `useWorker` e `runtime: 'mt'` são escolhas independentes ([Threads e workers](/guide/threads/)).",
    Development: 'Desenvolvimento',
    'The first dev start compiles in Docker (or on a [remote runner](/guide/remote-builds/)) and takes a while; later starts reuse the cache in `.crossbind/`. Dev servers build debug, production builds release.':
        'O primeiro início do servidor de desenvolvimento compila no Docker (ou em um [executor remoto](/guide/remote-builds/)) e demora um pouco; os inícios seguintes reutilizam o cache em `.crossbind/`. Os servidores de desenvolvimento geram compilações de depuração, e as compilações para produção geram compilações de produção.',
    'Saving a header, a C++ source or a `.rs` file in `src/native` rebuilds and reloads the page. The Vite and webpack dev servers, and `vite preview`, send the COOP/COEP headers, so a multithreaded build runs locally.':
        'Salvar um arquivo de cabeçalho, um código-fonte C++ ou um arquivo `.rs` em `src/native` recompila e recarrega a página. Os servidores de desenvolvimento do Vite e do webpack, e o `vite preview`, enviam os cabeçalhos COOP/COEP, então uma compilação multithread roda localmente.',
    'Production build': 'Compilação para produção',
    "A production build (`vite build`, `rspack build` or webpack) writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` to the output folder. Deploy them with the bundle. They load from Vite's `base` or webpack's `output.publicPath`, so an app on a sub-path finds them.":
        'Uma compilação para produção (`vite build`, `rspack build` ou webpack) escreve `crossbind.js`, `crossbind.wasm` e, com [arquivos de dados](/guide/data-files/), `crossbind.data.txt` na pasta de saída. Publique-os com o bundle. Eles são carregados a partir do `base` do Vite ou do `output.publicPath` do webpack, então um app em um subcaminho os encontra.',
    "A single-threaded build needs no special headers. A `runtime: 'mt'` build needs `SharedArrayBuffer`, which browsers enable only on a cross-origin isolated page, so the production host has to send:":
        "Uma compilação de uma só thread não precisa de cabeçalhos especiais. Uma compilação `runtime: 'mt'` precisa de `SharedArrayBuffer`, que os navegadores só ativam em uma página com isolamento entre origens, então o servidor de produção tem de enviar:",
    'Without them the module fails to start; `crossOriginIsolated` must be `true` in the console of the deployed page. [Threads and workers](/guide/threads/#coop-coep) shows how each host sends them. GitHub Pages cannot, so a multithreaded build does not run there.':
        'Sem eles, o módulo não inicia; `crossOriginIsolated` deve ser `true` no console da página publicada. [Threads e workers](/guide/threads/#coop-coep) mostra como cada servidor os envia. O GitHub Pages não consegue, então uma compilação multithread não roda lá.',
    Limits: 'Limites',
    '**Next.js** has no example or test in the repository, and the webpack plugin does not run under Turbopack.':
        'O **Next.js** não tem exemplo nem teste no repositório, e o plugin do webpack não roda sob o Turbopack.',
    '**COEP in development.** The dev servers send `Cross-Origin-Embedder-Policy: require-corp` for every build, single-threaded too, so a cross-origin image or script without a `Cross-Origin-Resource-Policy` header fails to load in dev but not in production.':
        '**COEP em desenvolvimento.** Os servidores de desenvolvimento enviam `Cross-Origin-Embedder-Policy: require-corp` em toda compilação, inclusive nas de uma só thread, então uma imagem ou um script de outra origem sem um cabeçalho `Cross-Origin-Resource-Policy` não carrega em desenvolvimento, mas carrega em produção.',
    '**Synchronous callbacks into page code** do not cross the worker: design them as promise round-trips, or set `useWorker: false`.':
        '**Callbacks síncronos para o código da página** não atravessam o worker: projete-os como idas e voltas com promises, ou defina `useWorker: false`.',
    'Complete apps, each also a scaffolder template: [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite), [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite), [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack) and [web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla).':
        'Apps completos, cada um também um modelo do gerador: [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite), [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite), [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack) e [web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla).',
};
