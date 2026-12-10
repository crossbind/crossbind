// The guide's "Performance and size" page (src/guide/pages/performance.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Performance and size': 'Desempenho e tamanho',
    'What ships in a crossbind binary, the build defaults, the flags safe to change, and how to measure speed.':
        'O que vai em um binário do crossbind, os padrões da compilação, as flags que podem ser mudadas com segurança e como medir a velocidade.',
    'Every build links only what your imports reach and compiles with production flags. Most apps need none of the settings below, and native code is faster only where a measurement says so.':
        'Toda compilação vincula só o que as suas importações alcançam e compila com flags de produção. A maioria dos apps não precisa de nenhuma das configurações abaixo, e o código nativo só é mais rápido onde uma medição diz que é.',
    'What ends up in the binary': 'O que vai parar no binário',
    'Libraries link statically, so only the parts your bindings reach ship. Release builds compile with `-O3`; dev servers serve debug builds, so measure size and speed on a production build.':
        'As bibliotecas são vinculadas estaticamente, então só as partes que os seus bindings alcançam são incluídas. As compilações de produção compilam com `-O3`; os servidores de desenvolvimento servem compilações de depuração, então meça o tamanho e a velocidade em uma compilação para produção.',
    "The bindings decide what is reachable. From a dependency's header only what you import binds ([C++](/guide/cpp/#imports)), and library code that nothing you import reaches stays out:":
        'Os bindings decidem o que é alcançável. Do arquivo de cabeçalho de uma dependência, só o que você importa é exposto ([C++](/guide/cpp/#imports)), e o código da biblioteca que nada do que você importa alcança fica de fora:',
    "`import * as`, `import()`, `require` and a bare `import 'x.h'` bind the whole header. On this site's library demos (2.0.0-beta.63), binding only the imported functions shrank the wasm by 47% for GEOS, 40% for OpenSSL, 11% for zlib and 4% for GDAL.":
        "`import * as`, `import()`, `require` e um `import 'x.h'` simples expõem o arquivo de cabeçalho inteiro. Nas demonstrações de bibliotecas deste site (2.0.0-beta.63), expor só as funções importadas reduziu o wasm em 47% para o GEOS, 40% para o OpenSSL, 11% para a zlib e 4% para a GDAL.",
    'Android ships libraries whole': 'O Android inclui as bibliotecas inteiras',
    'crossbind builds Android libraries as shared libraries (`.so`), which keep everything they export: on Android, importing fewer functions trims the bindings, not the libraries.':
        'O crossbind compila as bibliotecas de Android como bibliotecas compartilhadas (`.so`), que mantêm tudo o que exportam: no Android, importar menos funções enxuga os bindings, não as bibliotecas.',
    'Two more things add to what ships: the [data files](/guide/data-files/) you declare, and `export.wholeArchive: true`, which links every archive whole (for libraries whose members register themselves from static initializers).':
        'Mais duas coisas aumentam o que é incluído: os [arquivos de dados](/guide/data-files/) que você declara e `export.wholeArchive: true`, que vincula cada biblioteca estática inteira (para bibliotecas cujos membros se registram a partir de inicializadores estáticos).',
    'An [app](/guide/apps/) ships no browser engine. The sample app is 6.7 MB on an arm64 Mac, 1.8 MB zipped, 6 MB of it Hermes, the JavaScript engine the bindings run in; it shows its first native result 0.34 s after launch on an M-series Mac. Its Windows executable is 4.6 MB on x64, its iOS app 4.7 MB, and its Android release APK 14.8 MB with both ABIs, of which Google Play delivers one. Leaving out every default extension a plain app has saved 0.22 MB of 12.82 MB on macOS and 0.23 MB of 5.20 MB on Linux.':
        'Um [app](/guide/apps/) não inclui um motor de navegador. O app de exemplo tem 6,7 MB em um Mac arm64, 1,8 MB compactado, dos quais 6 MB são o Hermes, o motor JavaScript em que os bindings rodam; ele mostra o primeiro resultado nativo 0,34 s depois de abrir, em um Mac da série M. O executável de Windows dele tem 4,6 MB em x64, o app de iOS, 4,7 MB, e o APK de produção de Android, 14,8 MB com as duas ABIs, das quais o Google Play entrega uma. Deixar de fora todas as extensões padrão que um app simples tem economizou 0,22 MB de 12,82 MB no macOS e 0,23 MB de 5,20 MB no Linux.',
    'Speed: measure, do not assume': 'Velocidade: meça, não presuma',
    'Native code is not automatically faster than JavaScript. Every call converts its arguments and results, and for a small function that can cost more than the work. What a call costs depends on what crosses. Measured in Node.js on an M-series Mac:':
        'Código nativo não é automaticamente mais rápido que JavaScript. Toda chamada converte os argumentos e os resultados, e, para uma função pequena, isso pode custar mais que o trabalho. O custo de uma chamada depende do que atravessa a fronteira. Medido no Node.js em um Mac da série M:',
    Call: 'Chamada',
    wasm: 'wasm',
    'Node-API addon': 'Addon de Node-API',
    'returns a short `std::string`': 'retorna uma `std::string` curta',
    'about 160 ns': 'cerca de 160 ns',
    'about 70 ns': 'cerca de 70 ns',
    'takes a short `std::string`': 'recebe uma `std::string` curta',
    'about 155 ns': 'cerca de 155 ns',
    'about 85 ns': 'cerca de 85 ns',
    'takes a `const char*`': 'recebe um `const char*`',
    'about 0.33 µs': 'cerca de 0,33 µs',
    'about 1.2 µs': 'cerca de 1,2 µs',
    'calls back into JavaScript': 'chama de volta o JavaScript',
    'about 0.5 µs': 'cerca de 0,5 µs',
    'about 2.1 µs': 'cerca de 2,1 µs',
    'Compute-bound runs went either way. Before moving work to native code:':
        'Execuções limitadas por processamento penderam para os dois lados. Antes de mover trabalho para código nativo:',
    '**Benchmark the real workload** against the JavaScript you would otherwise ship, with representative inputs, on a production build.':
        '**Meça a carga de trabalho real** contra o JavaScript que você publicaria no lugar, com entradas representativas, em uma compilação para produção.',
    '**Keep loops on the native side.** One call that runs a whole pipeline crosses the boundary once; a call per element crosses it every time.':
        '**Mantenha os loops no lado nativo.** Uma chamada que roda um pipeline inteiro atravessa a fronteira uma vez; uma chamada por elemento a atravessa toda vez.',
    "**Count the worker hop.** In a browser `useWorker` is on by default, so every call is also a message to the module's worker and back ([Runtime API](/reference/js/init-native/#worker)).":
        '**Conte o salto até o worker.** No navegador, `useWorker` vem ativado por padrão, então toda chamada também é uma mensagem até o worker do módulo e de volta ([Runtime API](/reference/js/init-native/#worker)).',
    "**Profile with the browser's tools:** the Performance tab for time spent in JavaScript and wasm, the Memory tab for the heap, and Lighthouse for the download, which counts toward the page's load metrics.":
        '**Faça o profiling com as ferramentas do navegador:** a aba Performance para o tempo gasto em JavaScript e wasm, a aba Memory para o heap e o Lighthouse para o download, que conta nas métricas de carregamento da página.',
    "To see where the time goes, the browser's Performance tab splits a run between JavaScript and wasm, and its Memory tab shows how the heap allocates. Lighthouse counts the wasm's download in the page's first paints.":
        'Para ver para onde vai o tempo, a aba Performance do navegador divide uma execução entre JavaScript e wasm, e a aba Memory mostra como o heap aloca. O Lighthouse conta o download do wasm nas primeiras renderizações da página.',
    'The defaults': 'Os padrões',
    'Every wasm build gets these. If the app works, leave them.':
        'Toda compilação wasm recebe estes. Se o app funciona, deixe-os como estão.',
    'An `-O` flag of your own comes later and replaces it.': 'Uma flag `-O` sua vem depois e o substitui.',
    '`-O3` in release builds, none in debug': '`-O3` nas compilações de produção, nenhum nas de depuração',
    'On in every wasm build.': 'Ativado em toda compilação wasm.',
    'A C++ throw reaches JavaScript as an `Error`.': 'Um throw do C++ chega ao JavaScript como um `Error`.',
    "Starts at Emscripten's initial size and grows on demand.":
        'Começa no tamanho inicial do Emscripten e cresce conforme a demanda.',
    'A fixed size with no guard page.': 'Um tamanho fixo sem página de guarda.',
    '64 KB, or 1 MB when the link includes Rust': '64 KB, ou 1 MB quando a vinculação inclui Rust',
    'At most two pthread workers; asking for more aborts.': 'No máximo dois workers de pthread; pedir mais aborta.',
    '`-pthread`, a pool of `Math.min(navigator.hardwareConcurrency || 1, 2)` workers, `PTHREAD_POOL_SIZE_STRICT=2`':
        '`-pthread`, um pool de `Math.min(navigator.hardwareConcurrency || 1, 2)` workers, `PTHREAD_POOL_SIZE_STRICT=2`',
    'Raise it on `Cannot enlarge function table`.': 'Aumente-o diante de `Cannot enlarge function table`.',
    '`m.FS`, OPFS and data files rely on them.': '`m.FS`, o OPFS e os arquivos de dados dependem deles.',
    '`FORCE_FILESYSTEM=1` in every build, `WASMFS` in browser and Node.js builds':
        '`FORCE_FILESYSTEM=1` em toda compilação, `WASMFS` nas compilações para navegador e Node.js',
    'The module runs under a strict Content Security Policy.': 'O módulo roda sob uma Content Security Policy estrita.',
    'Strings crossing the boundary need it in Firefox and WebKit.':
        'As strings que atravessam a fronteira precisam disso no Firefox e no WebKit.',
    'Safe overrides': 'Substituições seguras',
    'Emscripten flags go in `binary.emccFlags` of a `targetSpecs` entry. Filter the entry by `platform`, `arch`, `runtime`, `buildType` or `runtimeEnv` so a flag reaches only the builds that need it.':
        'As flags do Emscripten vão em `binary.emccFlags` de uma entrada de `targetSpecs`. Filtre a entrada por `platform`, `arch`, `runtime`, `buildType` ou `runtimeEnv` para que uma flag chegue só às compilações que precisam dela.',
    'Flags worth changing, and when:': 'Flags que vale a pena mudar, e quando:',
    'Startup allocates a lot, such as a model or a large dataset, and you see pauses while the heap grows.':
        'A inicialização aloca muito, como um modelo ou um grande conjunto de dados, e você vê pausas enquanto o heap cresce.',
    'The C++ uses large local arrays or deep recursion. An overflow is silent in a release build: later, unrelated calls fail with `unreachable` or `memory access out of bounds`. Add `-sSTACK_OVERFLOW_CHECK=2` to find the function.':
        'O C++ usa arrays locais grandes ou recursão profunda. Um estouro é silencioso em uma compilação de produção: depois, chamadas sem relação falham com `unreachable` ou `memory access out of bounds`. Adicione `-sSTACK_OVERFLOW_CHECK=2` para encontrar a função.',
    'An `mt` build measurably scales past two threads. Strict mode 1 warns and grows the pool instead of aborting.':
        'Uma compilação `mt` escala de forma mensurável além de duas threads. O modo estrito 1 avisa e aumenta o pool em vez de abortar.',
    'A run fails with `Cannot enlarge function table`.': 'Uma execução falha com `Cannot enlarge function table`.',
    "A wasm32 heap cannot pass 4 GB. For more, build `wasm64`: `crossbind build -a wasm64` (a plain build skips it), or `target: { arch: 'wasm64' }` with a bundler plugin. Every flag crossbind sets is in [Override points](/reference/config/overrides/#defaults-reference).":
        "Um heap wasm32 não passa de 4 GB. Para mais, compile `wasm64`: `crossbind build -a wasm64` (uma compilação simples o pula), ou `target: { arch: 'wasm64' }` com um plugin de bundler. Todas as flags que o crossbind define estão em [Pontos de substituição](/reference/config/overrides/#defaults-reference).",
    'What to leave alone': 'O que deixar como está',
    '`-Os` or `-Oz` for a smaller file: an `-O` flag in `emccFlags` comes after the default `-O3` and replaces it, trading speed for size. Measure both on your own binary before keeping it: on the GDAL demo `-Oz` took 1.5% off the wasm and 0.1% off what brotli sends, since the libraries come compiled and the flag reaches only the link.':
        '`-Os` ou `-Oz` para um arquivo menor: uma flag `-O` em `emccFlags` vem depois do `-O3` padrão e o substitui, trocando velocidade por tamanho. Meça os dois no seu próprio binário antes de mantê-la: na demonstração da GDAL, `-Oz` tirou 1,5% do wasm e 0,1% do que o brotli envia, já que as bibliotecas vêm compiladas e a flag só alcança a vinculação.',
    'Turning off `ALLOW_MEMORY_GROWTH` for predictable allocation: the first allocation past the initial heap then fails with out of memory instead of growing.':
        'Desativar `ALLOW_MEMORY_GROWTH` para ter alocação previsível: a primeira alocação além do heap inicial passa a falhar por falta de memória em vez de crescer.',
    'A pool of 32 pthreads for parallelism: each pthread is a Web Worker with its own startup, runtime and stack (only the heap is shared), so raise the pool only as far as a measurement shows the work scales.':
        'Um pool de 32 pthreads para ter paralelismo: cada pthread é um Web Worker com a própria inicialização, o próprio tempo de execução e a própria pilha (só o heap é compartilhado), então aumente o pool só até onde uma medição mostrar que o trabalho escala.',
    'Flags that fight the defaults: the loader, `m.FS`, OPFS and data files depend on `MODULARIZE`, `WASMFS` and `FORCE_FILESYSTEM`; strict-CSP pages on `DYNAMIC_EXECUTION=0`; and C++ errors in JavaScript on `-fwasm-exceptions` (the standard library throws even when your own code does not).':
        'Flags que brigam com os padrões: o carregador, `m.FS`, o OPFS e os arquivos de dados dependem de `MODULARIZE`, `WASMFS` e `FORCE_FILESYSTEM`; as páginas com CSP estrita, de `DYNAMIC_EXECUTION=0`; e os erros do C++ no JavaScript, de `-fwasm-exceptions` (a biblioteca padrão lança exceções mesmo quando o seu próprio código não lança).',
    Apps: 'Apps',
};
