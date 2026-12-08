// The guide's "Edge" page (src/guide/pages/edge.js) in Brazilian Portuguese, keyed by its English.
export default {
    Edge: 'Edge',
    'Run C++ in Cloudflare Workers, or as a WASI HTTP component under wasmtime serve, Spin or wasmCloud.':
        'Rode C++ no Cloudflare Workers, ou como um componente WASI HTTP no wasmtime serve, no Spin ou no wasmCloud.',
    'Two builds reach the edge. `-e edge` makes a single-threaded WebAssembly module and loader for a Cloudflare Worker. `-e http` makes a WASI HTTP component, a C++ request handler with no JavaScript, for `wasmtime serve`, Spin and wasmCloud.':
        'Duas compilações chegam ao edge. `-e edge` gera um módulo WebAssembly de uma só thread e um carregador para um Cloudflare Worker. `-e http` gera um componente WASI HTTP, um manipulador de requisições em C++ sem JavaScript, para `wasmtime serve`, Spin e wasmCloud.',
    'Cloudflare Workers': 'Cloudflare Workers',
    'Workers run JavaScript in V8 isolates, with no Web Workers and no `SharedArrayBuffer`, and there is no bundler plugin: the Worker imports the build output itself. Install the CLI and name the project, which names the output files:':
        'Os Workers rodam JavaScript em isolates do V8, sem Web Workers e sem `SharedArrayBuffer`, e não há plugin de bundler: o próprio Worker importa a saída da compilação. Instale a CLI e dê nome ao projeto, que dá nome aos arquivos de saída:',
    'Without a bundler, the build binds every `.h` file in `src/native`, so a library is reached through a header of your own. Build; the loader and its wasm land in `dist`:':
        'Sem um bundler, a compilação expõe todos os arquivos `.h` em `src/native`, então uma biblioteca é alcançada por meio de um arquivo de cabeçalho seu. Compile; o carregador e o wasm dele vão para `dist`:',
    '`Native` is a class in `src/native/native.h`. Workers cannot compile WebAssembly from bytes, so the Worker imports the `.wasm` as a module and `getWasmFunction` ([Runtime API](/guide/runtime-api/#options)) hands it to the loader. `initNative()` starts once per isolate.':
        '`Native` é uma classe em `src/native/native.h`. Os Workers não conseguem compilar WebAssembly a partir de bytes, então o Worker importa o `.wasm` como um módulo e `getWasmFunction` ([Runtime API](/guide/runtime-api/#options)) o entrega ao carregador. `initNative()` inicia uma vez por isolate.',
    "Start it in the handler, not with a top-level `await`: Workers forbid random numbers in global scope, and Rust's standard library asks for some as the module starts. The build also writes `dist/edge/wasm.mjs`, which does both imports and exports `initNative` and every bound name; a package publishes it as its edge entry ([Publishing packages](/guide/publishing/#package-types)).":
        'Inicie-o no manipulador, não com um `await` no nível superior: os Workers proíbem números aleatórios no escopo global, e a biblioteca padrão do Rust pede alguns quando o módulo inicia. A compilação também escreve `dist/edge/wasm.mjs`, que faz as duas importações e exporta `initNative` e todos os nomes expostos; um pacote o publica como a entrada edge dele ([Publicação de pacotes](/guide/publishing/#package-types)).',
    'Wrangler bundles the `.wasm` import with no extra rules:':
        'O Wrangler inclui a importação do `.wasm` no bundle sem regras extras:',
    'To start from a working Worker instead, `{create} -- {worker} Cloud "Cloudflare Worker"` scaffolds one.':
        'Para começar de um Worker que já funciona, `{create} -- {worker} Cloud "Cloudflare Worker"` gera um.',
    Limits: 'Limites',
    '**Single-threaded only.** `-r mt` and `useWorker` need Web Workers, which an isolate does not have.':
        '**Só uma thread.** `-r mt` e `useWorker` precisam de Web Workers, que um isolate não tem.',
    '**Files live in memory.** `m.FS` keeps them only as long as the isolate, and there is no OPFS. Keep durable data in a store such as R2 or KV and pass it in from JavaScript.':
        '**Os arquivos ficam na memória.** `m.FS` só os mantém enquanto o isolate existir, e não há OPFS. Guarde os dados duráveis em um armazenamento como R2 ou KV e passe-os a partir do JavaScript.',
    '**No header constants.** `#define` and `const` values bind only for names an app imports, and a Worker imports no header.':
        '**Sem constantes do arquivo de cabeçalho.** Valores `#define` e `const` só são expostos para os nomes que um app importa, e um Worker não importa nenhum arquivo de cabeçalho.',
    "**Platform caps.** A free Worker gets 10 ms of CPU per request, and every plan caps a Worker's size; check your `.wasm` against yours.":
        '**Limites da plataforma.** Um Worker gratuito tem 10 ms de CPU por requisição, e todo plano limita o tamanho de um Worker; compare o seu `.wasm` com o limite do seu plano.',
    'WASI HTTP components': 'Componentes WASI HTTP',
    '`-e http` links your C++ into a component that exports `wasi:http/handler@0.3.0` (the `wasi:http/service` world). There is no `main()` and no JavaScript: `src/native` defines the one function `<crossbind/http.h>` declares, and the host calls it for each request.':
        '`-e http` vincula o seu C++ em um componente que exporta `wasi:http/handler@0.3.0` (o mundo `wasi:http/service`). Não há `main()` nem JavaScript: `src/native` define a única função que `<crossbind/http.h>` declara, e o host a chama para cada requisição.',
    'Spin 4 serves the same file from a manifest, with `spin up`:':
        'O Spin 4 serve o mesmo arquivo a partir de um manifesto, com `spin up`:',
    "wasmCloud's `wash dev` takes it as `build.component_path` in `.wash/config.yaml`. The build compiles like a [WASI command](/guide/executables/#wasi), and libraries link from their `-wasi` packages.":
        'O `wash dev` do wasmCloud o aceita como `build.component_path` em `.wash/config.yaml`. A compilação funciona como a de um [comando WASI](/guide/executables/#wasi), e as bibliotecas são vinculadas a partir dos pacotes `-wasi` delas.',
    '`Request` carries `method`, `authority`, `path` and `query` as the client sent them, `headers` with lowercase names, and `body`, read whole before `handle` runs. `Response` is `status` (200 unless set), `headers` and `body`.':
        '`Request` traz `method`, `authority`, `path` e `query` como o cliente os enviou, `headers` com nomes em minúsculas e `body`, lido inteiro antes de `handle` rodar. `Response` é `status` (200, a menos que definido), `headers` e `body`.',
    'An exception out of `handle` answers 500 and logs `crossbind: <method> <path> threw: <what>` to stderr.':
        'Uma exceção que sai de `handle` responde 500 e registra `crossbind: <method> <path> threw: <what>` no stderr.',
    'A host can reuse one instance for many requests, so static state outlives a request. Calls of `handle` never overlap, but one can run while an earlier response body is still being written.':
        'Um host pode reutilizar uma instância para muitas requisições, então o estado estático sobrevive a uma requisição. As chamadas de `handle` nunca se sobrepõem, mas uma pode rodar enquanto o corpo de uma resposta anterior ainda está sendo escrito.',
    'Each request runs on a 1 MiB stack of its own; `-Wl,-z,stack-size=<bytes>` in `binary.wasiFlags` changes it.':
        'Cada requisição roda em uma pilha própria de 1 MiB; `-Wl,-z,stack-size=<bytes>` em `binary.wasiFlags` muda isso.',
    'Not there yet: outgoing requests (`wasi:http/client`), streamed request and response bodies, trailers, threads, Rust, and the data files and environment of dependencies such as PROJ, GDAL and OpenSSL, which no host passes to a component. The component also imports the `wasi:cli` environment, exit and terminal interfaces, so a host that offers only the `wasi:http/service` imports rejects it.':
        'Ainda não há: requisições de saída (`wasi:http/client`), corpos de requisição e de resposta por streams, trailers, threads, Rust, e os arquivos de dados e as variáveis de ambiente de dependências como PROJ, GDAL e OpenSSL, que nenhum host passa para um componente. O componente também importa as interfaces de ambiente, saída e terminal de `wasi:cli`, então um host que oferece só as importações de `wasi:http/service` o rejeita.',
    '[examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker) is a complete Worker; [e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http) builds a component and tests it under `wasmtime serve` and Spin.':
        '[examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker) é um Worker completo; [e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http) compila um componente e o testa no `wasmtime serve` e no Spin.',
};
