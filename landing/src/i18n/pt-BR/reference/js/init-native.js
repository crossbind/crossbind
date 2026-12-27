// The reference's "Runtime API" page (src/reference/pages/js/init-native.js) in Brazilian Portuguese, keyed by its English.
export default {
    'initNative()': 'initNative()',
    'initNative(opts) in full: where it comes from, every option it takes, and the module it resolves to.':
        'initNative(opts) por completo: de onde vem, todas as opções que aceita e o módulo para o qual resolve.',
    "`initNative()` starts the native runtime and resolves to the module. Every generated module exports it, and one call serves every native import of the app. Its options are runtime choices: `crossbind.config.js` does not reach it, apart from the build's `env`.":
        '`initNative()` inicia o tempo de execução nativo e resolve para o módulo. Todo módulo gerado a exporta, e uma chamada atende todas as importações nativas do app. As opções dela são escolhas de tempo de execução: o `crossbind.config.js` não chega até ela, exceto pelo `env` da compilação.',
    'The 30-second model': 'O modelo em 30 segundos',
    'At build time, `crossbind build` (or your bundler plugin) compiles the native code as `crossbind.config.js` says. At run time, your app calls `initNative()` once; when it resolves, every binding is ready.':
        'No momento da compilação, o `crossbind build` (ou o seu plugin de bundler) compila o código nativo como o `crossbind.config.js` diz. Em tempo de execução, o seu app chama `initNative()` uma vez; quando ela resolve, todos os bindings estão prontos.',
    'Named imports are `null` until the promise resolves. A module imported after the runtime started is bound as soon as it loads.':
        'As importações nomeadas são `null` até a promise resolver. Um módulo importado depois que o tempo de execução iniciou é exposto assim que carrega.',
    'Where it comes from': 'De onde ela vem',
    'With a bundler plugin, import it from any header, `.rs` file, `cargo:` crate or `conan:` header you already import: they all export the same function. The first call starts the runtime and binds every imported module. Later calls resolve to the same module and ignore their options.':
        'Com um plugin de bundler, importe-a de qualquer arquivo de cabeçalho, arquivo `.rs`, crate `cargo:` ou arquivo de cabeçalho `conan:` que você já importa: todos exportam a mesma função. A primeira chamada inicia o tempo de execução e expõe todos os módulos importados. As chamadas seguintes resolvem para o mesmo módulo e ignoram as opções delas.',
    'Without a bundler, import the built loader from the output folder (`outDir`, `dist` here) and call its default export. Node.js and edge builds also write an ES module per runtime that exports `initNative` and every bound name: `node/wasm.mjs`, `node/napi.mjs` and `edge/wasm.mjs`. On a plain page, a `<script>` tag with the browser loader defines a global `initNative`.':
        'Sem um bundler, importe o carregador compilado da pasta de saída (`outDir`, aqui `dist`) e chame a exportação padrão dele. As compilações para Node.js e edge também escrevem um módulo ES por ambiente de execução que exporta `initNative` e todos os nomes expostos: `node/wasm.mjs`, `node/napi.mjs` e `edge/wasm.mjs`. Em uma página simples, uma tag `<script>` com o carregador do navegador define uma função global `initNative`.',
    'A package publishes them under paths of its own, and a standalone package as its root:':
        'Um pacote os publica sob caminhos próprios, e um pacote standalone, como a raiz dele:',
    Options: 'Opções',
    'The wasm runtimes (browser, Node.js and edge) take the same options with different defaults. A runtime ignores an option it has no use for.':
        'Os ambientes de execução wasm (navegador, Node.js e edge) aceitam as mesmas opções com padrões diferentes. Um ambiente ignora uma opção que não usa.',
    'Browser: runs the module in a Web Worker, so every call returns a promise ([worker mode](#worker)). OPFS needs it.':
        'Navegador: roda o módulo em um Web Worker, então toda chamada retorna uma promise ([modo worker](#worker)). O OPFS precisa disso.',
    '`true` where `Worker` exists, as in every browser': '`true` onde `Worker` existe, como em todo navegador',
    'Browser, worker mode: the script the worker starts from.':
        'Navegador, modo worker: o script a partir do qual o worker inicia.',
    'the loader script': 'o script do carregador',
    'Browser: mounts the Origin Private File System at `/opfs`, inside the worker only. See [Files](/guide/files/). It works in Chrome 86, Firefox 111 and Safari 15.2 and later. An `st` build needs [`-sJSPI`](/reference/bindings/cpp/#jspi) for it.':
        'Navegador: monta o Origin Private File System em `/opfs`, só dentro do worker. Veja [Arquivos](/guide/files/). Funciona no Chrome 86, no Firefox 111 e no Safari 15.2 e posteriores. Uma compilação `st` precisa de [`-sJSPI`](/reference/bindings/cpp/#jspi) para isso.',
    '`true` in an `mt` browser build, `false` in an `st` one':
        '`true` em uma compilação `mt` para navegador, `false` em uma `st`',
    "Environment variables of the native process, merged over the build's. `_CROSSBIND_DATA_PATH_` in a value becomes the data folder.":
        'Variáveis de ambiente do processo nativo, mescladas sobre as da compilação. `_CROSSBIND_DATA_PATH_` em um valor vira a pasta de dados.',
    "the build's `env`": 'o `env` da compilação',
    'Receives each line the C++ writes to stdout.': 'Recebe cada linha que o C++ escreve no stdout.',
    '`console.debug` with a `wasm stdout:` prefix': '`console.debug` com o prefixo `wasm stdout:`',
    'Receives each line written to stderr.': 'Recebe cada linha escrita no stderr.',
    '`console.error` with a `wasm stderr:` prefix': '`console.error` com o prefixo `wasm stderr:`',
    'Runs once the runtime is ready, before the promise resolves.':
        'Roda assim que o tempo de execução está pronto, antes de a promise resolver.',
    'Instantiates a module you already hold instead of fetching the `.wasm`. Edge runtimes need it; `dist/edge/wasm.mjs` passes it for you.':
        'Instancia um módulo que você já tem em vez de buscar o `.wasm`. Os ambientes de execução edge precisam disso; `dist/edge/wasm.mjs` o passa para você.',
    'Where the loader finds its `.wasm`, data and worker files: a URL, a root path or a path relative to the page.':
        'Onde o carregador encontra os arquivos `.wasm`, de dados e do worker: uma URL, um caminho a partir da raiz ou um caminho relativo à página.',
    "the bundler's base; `/` on a plain page; the loader's folder in Node.js":
        'a base do bundler; `/` em uma página simples; a pasta do carregador no Node.js',
    'File names under `path`. A bundler plugin sets them itself and ignores yours. A full address, `https:` or `blob:`, or a root path is used as it is, so a file can come from another host or from `URL.createObjectURL()`.':
        'Nomes de arquivo sob `path`. Um plugin de bundler os define por conta própria e ignora os seus. Um endereço completo, `https:` ou `blob:`, ou um caminho a partir da raiz é usado como está, então um arquivo pode vir de outro host ou de `URL.createObjectURL()`.',
    "the build's file names": 'os nomes de arquivo da compilação',
    'Function options do not cross into a worker': 'Opções que são funções não atravessam para um worker',
    'With `useWorker: true`, `logHandler`, `errorHandler`, `onRuntimeInitialized` and `getWasmFunction` are ignored: a function cannot be sent to a worker, so the worker logs with the default prefixes. Pass `useWorker: false` when you need them.':
        'Com `useWorker: true`, `logHandler`, `errorHandler`, `onRuntimeInitialized` e `getWasmFunction` são ignorados: uma função não pode ser enviada a um worker, então o worker registra os logs com os prefixos padrão. Passe `useWorker: false` quando precisar deles.',
    'A Node-API addon (`-o node-addon` on a desktop platform) takes three options:':
        'Um addon de Node-API (`-o node-addon` em uma plataforma de desktop) aceita três opções:',
    "Environment variables. A value passed here replaces the process's own; a value from the build never does.":
        'Variáveis de ambiente. Um valor passado aqui substitui o do próprio processo; um valor da compilação nunca substitui.',
    'Where the addon is.': 'Onde o addon está.',
    'next to the loader, or in its platform package': 'ao lado do carregador, ou no pacote de plataforma dele',
    'The data folder. It cannot change once the addon has started.':
        'A pasta de dados. Ela não pode mudar depois que o addon iniciou.',
    '`data/` next to the loader': '`data/` ao lado do carregador',
    'It has no Emscripten runtime: no worker, virtual file system or log redirection. Its module holds the bound classes and functions, with `toArray` and `toVector`.':
        'Ele não tem o tempo de execução do Emscripten: nem worker, nem sistema de arquivos virtual, nem redirecionamento de log. O módulo dele contém as classes e funções expostas, com `toArray` e `toVector`.',
    "On React Native, `initNative()` takes no options; the build's `env` applies.":
        'No React Native, `initNative()` não aceita opções; vale o `env` da compilação.',
    'The module': 'O módulo',
    'The promise resolves to the module: the bound classes, functions, enums and constants, the same values the named imports get, with the helpers of [Module](/reference/js/module/).':
        'A promise resolve para o módulo: as classes, funções, enums e constantes expostos, os mesmos valores que as importações nomeadas recebem, com as funções auxiliares de [Module](/reference/js/module/).',
    'Worker mode': 'Modo worker',
    'In a browser the module runs in a Web Worker unless you pass `useWorker: false`. Every call, every `new` and every value you read, constants and fields included, then returns a promise:':
        'No navegador, o módulo roda em um Web Worker, a menos que você passe `useWorker: false`. Então toda chamada, todo `new` e todo valor que você lê, constantes e campos incluídos, retorna uma promise:',
    'useWorker: false': 'useWorker: false',
    'useWorker: true': 'useWorker: true',
    'A call returns': 'Uma chamada retorna',
    'the value': 'o valor',
    'a promise of it': 'uma promise dele',
    '`new X(...)` returns': '`new X(...)` retorna',
    'the instance': 'a instância',
    'a promise: write `await new X(...)`': 'uma promise: escreva `await new X(...)`',
    'A returned `std::vector`': 'Um `std::vector` retornado',
    'a vector object': 'um objeto vetor',
    'a plain array': 'um array simples',
    'A JavaScript function passed to C++': 'Uma função JavaScript passada ao C++',
    works: 'funciona',
    'cannot cross into the worker': 'não consegue atravessar para o worker',
    'Function options of `initNative`': 'Opções de `initNative` que são funções',
    apply: 'valem',
    ignored: 'ignoradas',
    'A path under `/opfs`': 'Um caminho em `/opfs`',
    throws: 'lança um erro',
    'works while `fs.opfs` is on and the browser supports OPFS':
        'funciona enquanto `fs.opfs` estiver ativado e o navegador suportar OPFS',
    "Set `dts: 'promise'` in `crossbind.config.js` so the generated types return promises too. With [`-sJSPI`](/reference/bindings/cpp/#jspi), every call returns a promise without a worker as well, and the types say so by themselves.":
        "Defina `dts: 'promise'` no `crossbind.config.js` para que os tipos gerados também retornem promises. Com [`-sJSPI`](/reference/bindings/cpp/#jspi), toda chamada retorna uma promise também sem worker, e os tipos dizem isso sozinhos.",
    'Stopping the module': 'Parar o módulo',
    'In browser and Node.js wasm builds, `initNative.terminate()` drops the module (and stops the worker in worker mode), so the next `initNative()` starts a new one. A Node-API addon cannot be unloaded: the next call resolves the same module, its native state intact.':
        'Nas compilações wasm para navegador e Node.js, `initNative.terminate()` descarta o módulo (e para o worker no modo worker), então o próximo `initNative()` inicia um novo. Um addon de Node-API não pode ser removido da memória: a próxima chamada resolve o mesmo módulo, com o estado nativo intacto.',
    'In worker mode it stops the worker. Every call the worker has not answered rejects with an `AbortError`, and so does an `initNative()` that is still starting; a call made later on the old module, or on an object it handed out, rejects the same way. That is how a page stops a call that is still running. Nothing of the old worker carries over: open the data again.':
        'No modo worker, ele para o worker. Toda chamada que o worker não respondeu é rejeitada com um `AbortError`, assim como um `initNative()` que ainda está iniciando; uma chamada feita depois no módulo antigo, ou em um objeto que ele entregou, é rejeitada do mesmo jeito. É assim que uma página para uma chamada que ainda está rodando. Nada do worker antigo é levado adiante: abra os dados de novo.',
    "The browser decides when the worker's code stops. Chromium lets the call the worker is in run for about two seconds more, so a shorter job still finishes and writes its output, although its call has rejected. What the stopped call wrote stays in the file system, a half-written output included: remove it before the job runs again.":
        'O navegador decide quando o código do worker para. O Chromium deixa a chamada em que o worker está rodar por cerca de mais dois segundos, então um trabalho mais curto ainda termina e escreve a saída dele, embora a chamada dele tenha sido rejeitada. O que a chamada interrompida escreveu fica no sistema de arquivos, inclusive uma saída escrita pela metade: remova-a antes de o trabalho rodar de novo.',
    'Without a worker there is nothing to stop: a call holds the thread it was made on until it returns, on the page thread and in a Node-API addon alike.':
        'Sem um worker, não há nada a parar: uma chamada segura a thread em que foi feita até retornar, tanto na thread da página quanto em um addon Node-API.',
    'Logging and environment': 'Logs e variáveis de ambiente',
    'By default, stdout lines go to `console.debug` and stderr lines to `console.error`, prefixed `wasm stdout:` and `wasm stderr:`. To send them to your own logger, keep the module on the page thread:':
        'Por padrão, as linhas do stdout vão para `console.debug` e as do stderr para `console.error`, com os prefixos `wasm stdout:` e `wasm stderr:`. Para enviá-las ao seu próprio logger, mantenha o módulo na thread da página:',
    'Runtime `env` values are strings, merged over the `env` the build declares in `data` ([Data files](/guide/data-files/#env)). `_CROSSBIND_DATA_PATH_` in a value becomes the data folder: `/crossbind` in the browser and on the edge, `data/` next to the loader in Node.js.':
        'Os valores de `env` em tempo de execução são strings, mescladas sobre o `env` que a compilação declara em `data` ([Arquivos de dados](/guide/data-files/#env)). `_CROSSBIND_DATA_PATH_` em um valor vira a pasta de dados: `/crossbind` no navegador e no edge, `data/` ao lado do carregador no Node.js.',
    'Object lifetime': 'Ciclo de vida dos objetos',
    'When the objects a module hands out are freed, and when to call `.delete()`: see [Object lifetime](/guide/object-lifetime/).':
        'Quando os objetos que um módulo entrega são liberados, e quando chamar `.delete()`: veja [Ciclo de vida dos objetos](/guide/object-lifetime/).',
    TypeScript: 'TypeScript',
    'crossbind writes a `.d.ts` for every native import: see [TypeScript](/reference/js/typescript/).':
        'O crossbind escreve um `.d.ts` para cada importação nativa: veja [TypeScript](/reference/js/typescript/).',
    'Common pitfalls': 'Armadilhas comuns',
    '`useWorker: true` in `crossbind.config.js` does nothing: runtime options go to `initNative()`.':
        '`useWorker: true` no `crossbind.config.js` não faz nada: as opções de tempo de execução vão para `initNative()`.',
    '`x.method is not a function` in a browser usually means a `new X()` whose promise was never awaited.':
        '`x.method is not a function` no navegador geralmente significa um `new X()` cuja promise nunca foi aguardada.',
    "`m.GDALVersionInfo is not a function` (or `crossbind: GDALVersionInfo is not bound in the native module` in a worker): a function of a dependency's header you reach only through the module needs a named import too; see [What a library header binds](/guide/cpp/#imports).":
        '`m.GDALVersionInfo is not a function` (ou `crossbind: GDALVersionInfo is not bound in the native module` em um worker): uma função do arquivo de cabeçalho de uma dependência que você só alcança pelo módulo também precisa de uma importação nomeada; veja [O que o arquivo de cabeçalho de uma biblioteca expõe](/guide/cpp/#imports).',
    'Mounting `/opfs/...` from the page thread throws, and so does any `/opfs` path while `fs.opfs` is off.':
        'Montar `/opfs/...` a partir da thread da página lança um erro, e qualquer caminho `/opfs` também lança enquanto `fs.opfs` estiver desativado.',
    "`threading: 'mt'` works in the dev server but fails in production when the host does not send the COOP/COEP headers; see [Threads and workers](/guide/threads/).":
        "`threading: 'mt'` funciona no servidor de desenvolvimento, mas falha em produção quando o servidor não envia os cabeçalhos COOP/COEP; veja [Threads e workers](/guide/threads/).",
    'Edge runtimes have no Web Workers: no `useWorker`, no OPFS and no `mt`.':
        'Os ambientes de execução edge não têm Web Workers: sem `useWorker`, sem OPFS e sem `mt`.',
};
