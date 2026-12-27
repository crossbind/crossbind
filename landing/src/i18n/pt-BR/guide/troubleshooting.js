// The guide's "Troubleshooting" page (src/guide/pages/troubleshooting.js) in Brazilian Portuguese, keyed by its English.
export default {
    Troubleshooting: 'Solução de problemas',
    'The errors people actually hit, and the standard fix for each.':
        'Os erros que as pessoas realmente encontram e a correção padrão de cada um.',
    'Most failures have a standard fix that does not touch generated files. Read the error, find its layer (build, link, binding, runtime or hosting) and apply the smallest fix that layer offers.':
        'A maioria das falhas tem uma correção padrão que não mexe em arquivos gerados. Leia o erro, encontre a camada dele (compilação, vinculação, binding, tempo de execução ou hospedagem) e aplique a menor correção que essa camada oferece.',
    'Build errors': 'Erros de compilação',
    'ENOENT: no such file or directory … /dist/…': 'ENOENT: no such file or directory … /dist/…',
    'A dependency is not built yet. Build the whole graph (`npm install && npm run build`), or that dependency first: a filtered build of one package skips its dependencies.':
        'Uma dependência ainda não foi compilada. Compile o grafo inteiro (`npm install && npm run build`), ou essa dependência primeiro: uma compilação filtrada de um pacote pula as dependências dele.',
    'undefined symbol: <name>': 'undefined symbol: <name>',
    '**A missing library.** No library in `extensions` provides the symbol, or its package for this platform is not installed: `crossbind add` it, with `-p` for a platform the project does not build by default.':
        '**Uma biblioteca ausente.** Nenhuma biblioteca em `extensions` fornece o símbolo, ou o pacote dela para esta plataforma não está instalado: adicione-a com `crossbind add`, com `-p` para uma plataforma que o projeto não compila por padrão.',
    '**A symbol clash.** When two libraries export the same name, use an `edits` entry in the recipe to rename one set, or change the libraries selected for that platform.':
        '**Um conflito de símbolos.** Quando duas bibliotecas exportam o mesmo nome, use uma entrada `edits` na receita para renomear os símbolos de uma delas, ou mude as bibliotecas selecionadas para essa plataforma.',
    'cannot find -l<libname>': 'cannot find -l<libname>',
    'The dependency built, but produced a different `.a` name than expected. Check `export.libName` in that package and confirm the file exists under its `dist/.../lib/`.':
        'A dependência compilou, mas gerou um nome de `.a` diferente do esperado. Verifique `export.libName` nesse pacote e confirme que o arquivo existe em `dist/.../lib/` dele.',
    'CPU intrinsics that will not compile': 'Intrínsecos de CPU que não compilam',
    'Upstream code using `__asm__`, `CPL_CPUID` or `<immintrin.h>` has no wasm equivalent. Gate it behind `#ifdef __wasm__` through a `edits` entry:':
        'Código upstream que usa `__asm__`, `CPL_CPUID` ou `<immintrin.h>` não tem equivalente em wasm. Proteja-o com `#ifdef __wasm__` por meio de uma entrada `edits`:',
    'shared-memory is disallowed … not compiled with atomics':
        'shared-memory is disallowed … not compiled with atomics',
    "A multithreaded link pulled in a Rust archive built without atomics, almost always an old prebuilt of a Rust package. Rebuild that package's wasm output (after `rustup toolchain install nightly --component rust-src`), or update to a version whose `mt` prebuilt has them.":
        'Uma vinculação multithread puxou uma biblioteca estática Rust compilada sem atomics, quase sempre um pré-compilado antigo de um pacote Rust. Recompile a saída wasm desse pacote (depois de `rustup toolchain install nightly --component rust-src`), ou atualize para uma versão cujo pré-compilado `mt` os tenha.',
    'RuntimeError: index out of bounds during the build': 'RuntimeError: index out of bounds durante a compilação',
    "Emscripten itself ran out of memory while linking. Raise it with `linkFlags: ['-sINITIAL_MEMORY=512MB']`.":
        "O próprio Emscripten ficou sem memória durante a vinculação. Aumente-a com `linkFlags: ['-sINITIAL_MEMORY=512MB']`.",
    'configure: error: cannot find … (an autotools library)':
        'configure: error: cannot find … (uma biblioteca com autotools)',
    "A `configure` build of a package cannot find a dependency's header or library. List the dependency, and pass its folders from `getBuildParams`, as `--with-x=${depPaths.x.header}`. Check that the key is the dependency's short name: with a wrong one CMake and configure fall back to the system's headers without a word.":
        'Uma compilação `configure` de um pacote não encontra o arquivo de cabeçalho ou a biblioteca de uma dependência. Liste a dependência e passe as pastas dela a partir de `getBuildParams`, como `--with-x=${depPaths.x.header}`. Verifique se a chave é o nome curto da dependência: com uma chave errada, o CMake e o configure voltam para os arquivos de cabeçalho do sistema sem dizer nada.',
    'Code signing fails on a build utility (iOS)': 'A assinatura de código falha em um utilitário de compilação (iOS)',
    "An upstream project builds and signs a tool of its own, and there is no developer certificate. For iOS targets, return `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO` and `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO` from the recipe's `getBuildParams`, as libjpeg-turbo's does for its SIMD coverage tool.":
        'Um projeto do upstream compila e assina uma ferramenta própria, e não há certificado de desenvolvedor. Para alvos iOS, retorne `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO` e `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO` do `getBuildParams` da receita, como faz a do libjpeg-turbo para a ferramenta de cobertura SIMD dele.',
    'Binding errors': 'Erros de binding',
    'Cannot call … due to unbound types': 'Cannot call … due to unbound types',
    'The function binds, but its signature names a type the bridge does not know, so the call throws. The [binding rules](/guide/cpp/#rules) have the details:':
        'A função é exposta, mas a assinatura dela cita um tipo que a ponte não conhece, então a chamada lança um erro. As [regras de binding](/guide/cpp/#rules) têm os detalhes:',
    'A template instantiation such as `Buffer<int>`: put a plain class over it.':
        'Uma instanciação de template como `Buffer<int>`: coloque uma classe simples sobre ela.',
    '`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map` or `std::variant`: return a struct, or one of the [vectors and maps](/guide/cpp/#containers) that bind.':
        '`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map` ou `std::variant`: retorne uma struct, ou um dos [vetores e mapas](/guide/cpp/#containers) que são expostos.',
    'A vector of a class by value: return `std::vector<std::shared_ptr<MyClass>>`.':
        'Um vetor de uma classe por valor: retorne `std::vector<std::shared_ptr<MyClass>>`.',
    '… is not a function': '… is not a function',
    'The name is missing from the object or from the module:': 'O nome falta no objeto ou no módulo:',
    'A method of a second base class: a class binds with its first base only.':
        'Um método de uma segunda classe base: uma classe só é exposta com a primeira base.',
    'A template, or a method inherited from one.': 'Um template, ou um método herdado de um.',
    'A private member or an operator.': 'Um membro privado ou um operador.',
    'A function or class declared only in the `.cpp` or in an anonymous namespace: the public surface has to be in the header.':
        'Uma função ou classe declarada só no `.cpp` ou em um namespace anônimo: a superfície pública tem de estar no arquivo de cabeçalho.',
    'A function of a library header that the app does not import by name: see [what a library header binds](/guide/cpp/#imports).':
        'Uma função do arquivo de cabeçalho de uma biblioteca que o app não importa pelo nome: veja [o que o arquivo de cabeçalho de uma biblioteca expõe](/guide/cpp/#imports).',
    'An overload answers with an argument error': 'Uma sobrecarga responde com um erro de argumento',
    'Overloads are told apart by their number of arguments, so of two with the same number only the first one declared binds, and a call meant for the other throws a `TypeError` such as `int takes a number, got "…"`. The build names each overload it left out: give it another name.':
        'As sobrecargas se distinguem pelo número de argumentos, então, de duas com o mesmo número, só a primeira declarada é exposta, e uma chamada destinada à outra lança um `TypeError` como `int takes a number, got "…"`. A compilação cita cada sobrecarga que deixou de fora: dê outro nome a ela.',
    "BindingError: Cannot register public name '<Name>' twice":
        "BindingError: Cannot register public name '<Name>' twice",
    'Two registrations share one name in JavaScript. Every language registers into one namespace, so a C++ `class Counter` in one header and a Rust `pub struct Counter` in a `.rs` import collide, and the page stops as it starts. Rename one side. The other registration is often not where you expect: search every imported header, `.rs` file and `cargo:` crate for the name in the message.':
        'Dois registros compartilham um nome no JavaScript. Todas as linguagens registram em um único namespace, então uma `class Counter` de C++ em um arquivo de cabeçalho e uma `pub struct Counter` de Rust em uma importação `.rs` colidem, e a página para ao iniciar. Renomeie um dos lados. O outro registro muitas vezes não está onde você espera: procure o nome da mensagem em todo arquivo de cabeçalho importado, todo arquivo `.rs` e todo crate `cargo:`.',
    'SWIG fails to generate a binding': 'O SWIG não consegue gerar um binding',
    'A `%feature` error or `Unable to find …` means the generated interface does not fit the header: write the `.i` file yourself, as [Custom bindings](/guide/custom-bindings/) shows.':
        'Um erro de `%feature` ou `Unable to find …` significa que a interface gerada não se encaixa no arquivo de cabeçalho: escreva você mesmo o arquivo `.i`, como mostra [Bindings personalizados](/guide/custom-bindings/).',
    'Runtime errors': 'Erros em tempo de execução',
    'A multithreaded build on a host that does not send the isolation headers. Add COOP/COEP; see [Threads and workers](/guide/threads/#coop-coep).':
        'Uma compilação multithread em um servidor que não envia os cabeçalhos de isolamento. Adicione COOP/COEP; veja [Threads e workers](/guide/threads/#coop-coep).',
    'Mounting `/opfs/...` on the page thread. Use `initNative({ useWorker: true })`.':
        'Montar `/opfs/...` na thread da página. Use `initNative({ useWorker: true })`.',
    'OPFS is off: the default in `st` builds, or `fs: { opfs: false }`. Turn it on with `fs: { opfs: true }`, or write under `/memfs/...`.':
        'O OPFS está desativado: o padrão nas compilações `st`, ou `fs: { opfs: false }`. Ative-o com `fs: { opfs: true }`, ou escreva em `/memfs/...`.',
    'The C++ needed the network, a file under `/opfs`, a timer or a promise where it cannot wait: in a property, in `m.FS`, or in C++ that other C++ calls through JavaScript. Move that work into a function or a method that you `await`; see [C++ that waits](/reference/bindings/cpp/#jspi).':
        'O C++ precisava da rede, de um arquivo em `/opfs`, de um temporizador ou de uma promise onde não pode esperar: em uma propriedade, em `m.FS` ou em C++ que outro C++ chama por meio do JavaScript. Leve esse trabalho para uma função ou um método que você chame com `await`; veja [C++ que espera](/reference/bindings/cpp/#jspi).',
    'They were written under `/memfs/`, which lasts for the session. Write them under `/opfs/<app>/` to keep them, in a worker with OPFS on; see [Files](/guide/files/).':
        'Eles foram escritos em `/memfs/`, que dura a sessão. Escreva-os em `/opfs/<app>/` para mantê-los, em um worker com o OPFS ativado; veja [Arquivos](/guide/files/).',
    'The wasm heap hit its ceiling. Raise `-sINITIAL_MEMORY` or `-sMAXIMUM_MEMORY`, or stream the input instead of holding it all. Memory grows by default, so this usually means the design holds too much at once.':
        'O heap do wasm atingiu o teto. Aumente `-sINITIAL_MEMORY` ou `-sMAXIMUM_MEMORY`, ou processe a entrada por streams em vez de mantê-la toda na memória. A memória cresce por padrão, então isso geralmente significa que o projeto guarda coisa demais de uma vez.',
    'A [binding rule](/guide/cpp/#rules) is broken, or the call came before `initNative()` resolved. Check the rules first, then the order.':
        'Uma [regra de binding](/guide/cpp/#rules) foi violada, ou a chamada veio antes de `initNative()` resolver. Verifique as regras primeiro, depois a ordem.',
    "In worker mode, construction returned a promise. Write `const c = await new X(...)`, and set `dts: 'promise'`. A module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) needs the `await` everywhere.":
        "No modo worker, a construção retornou uma promise. Escreva `const c = await new X(...)` e defina `dts: 'promise'`. Um módulo vinculado com [`-sJSPI`](/reference/bindings/cpp/#jspi) precisa do `await` em todo lugar.",
    'Calls hang forever with useWorker: true': 'As chamadas ficam travadas para sempre com useWorker: true',
    'Either the worker never started (check the Network tab for the worker script), or the C++ in it is stuck in a loop (the Sources tab shows the worker).':
        'Ou o worker nunca iniciou (procure o script do worker na aba Network), ou o C++ dentro dele está preso em um loop (a aba Sources mostra o worker).',
    'Cross-cutting symptoms': 'Sintomas transversais',
    '**The streaming compile fails.** `wasm streaming compile failed` means either the host serves `.wasm` as `application/octet-stream` instead of `application/wasm`, or `mt` and `st` builds got mixed: clean and rebuild after switching.':
        '**A compilação em streaming falha.** `wasm streaming compile failed` significa que o servidor serve o `.wasm` como `application/octet-stream` em vez de `application/wasm`, ou que compilações `mt` e `st` se misturaram: limpe e recompile depois de trocar.',
    '**The build succeeds but produces nothing.** Check that `platforms` and `output` select a compatible target and that the command line selects it too.':
        '**A compilação dá certo, mas não produz nada.** Verifique se `platforms` e `output` selecionam um alvo compatível e se a linha de comando também o seleciona.',
    '**Hot reload ignores a C++ change.** Restart the dev server, then check where `nativeDir` points: the plugins watch exactly those files.':
        '**O hot reload ignora uma mudança no C++.** Reinicie o servidor de desenvolvimento e depois verifique para onde `nativeDir` aponta: os plugins observam exatamente esses arquivos.',
    'When nothing above matches': 'Quando nada acima corresponde',
    'Check the [prerequisites](/guide/quick-start/#prerequisites): most odd build failures are a missing tool.':
        'Verifique os [pré-requisitos](/guide/quick-start/#prerequisites): a maioria das falhas estranhas de compilação é uma ferramenta faltando.',
    'Rerun the `crossbind` command with `DEBUG=1`: a failure prints its full error, stack and cause chain, which usually names the failing step.':
        'Rode o comando `crossbind` de novo com `DEBUG=1`: uma falha imprime o erro completo, a pilha e a cadeia de causas, que geralmente cita a etapa que falha.',
    'Reduce to the smallest reproducer: a fresh project with only the failing dependency.':
        'Reduza ao menor caso que reproduz o problema: um projeto novo só com a dependência que falha.',
    'Search the error text in the source - error messages are unique enough to find where they are thrown.':
        'Procure o texto do erro no código-fonte - as mensagens de erro são únicas o bastante para encontrar onde são lançadas.',
    'File an issue when the error comes from the toolchain itself rather than from your configuration or the upstream library.':
        'Abra uma issue quando o erro vier da própria toolchain, e não da sua configuração ou da biblioteca upstream.',
};
