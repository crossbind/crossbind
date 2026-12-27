// The reference's "Module" page (src/reference/pages/js/module.js) in Brazilian Portuguese, keyed by its English.
export default {
    Module: 'Module',
    'The object initNative resolves with: its bound names and its helpers.':
        'O objeto com que initNative resolve: os nomes expostos e as funções auxiliares dele.',
    'What `initNative()` resolves with: the bound functions and classes, and helpers to move data and files in and out.':
        'Aquilo com que `initNative()` resolve: as funções e classes expostas, e funções auxiliares para levar dados e arquivos para dentro e para fora.',
    'The promise of `initNative()` resolves to the module: the bound classes, functions, enums and constants, the same values the named imports get, with these helpers. In a wasm build it is the Emscripten module.':
        'A promise de `initNative()` resolve para o módulo: as classes, funções, enums e constantes expostos, os mesmos valores que as importações nomeadas recebem, com estas funções auxiliares. Em uma compilação wasm, ele é o módulo do Emscripten.',
    Helpers: 'Funções auxiliares',
    'Returns a bound `std::vector` as an array. Every runtime.':
        'Retorna um `std::vector` exposto como um array. Todos os ambientes de execução.',
    'Returns an array as a bound vector; takes the class or its name. Every runtime.':
        'Retorna um array como um vetor exposto; aceita a classe ou o nome dela. Todos os ambientes de execução.',
    'The Emscripten virtual file system, as `FS.mkdir` and `FS.writeFile`, in memory on the edge. Wasm builds only: browser, Node.js and edge. In an `st` build it does not reach `/opfs`, which C++ and the helpers below do.':
        'O sistema de arquivos virtual do Emscripten, como `FS.mkdir` e `FS.writeFile`, na memória no edge. Só compilações wasm: navegador, Node.js e edge. Em uma compilação `st`, ele não alcança `/opfs`; o C++ e as funções auxiliares abaixo alcançam.',
    'A file as a `Uint8Array`. Browser and Node.js wasm builds.':
        'Um arquivo como um `Uint8Array`. Compilações wasm para navegador e Node.js.',
    'Every file under `start`, as `[{ path, size }]`. Browser and Node.js wasm builds.':
        'Todos os arquivos sob `start`, como `[{ path, size }]`. Compilações wasm para navegador e Node.js.',
    "`'/opfs'` or `'/memfs'`, as the options say. Browser only.":
        "`'/opfs'` ou `'/memfs'`, como as opções dizem. Só navegador.",
    'Checks a path, and moves it to `/memfs` where OPFS is not available. Browser only.':
        'Verifica um caminho e o move para `/memfs` onde o OPFS não está disponível. Só navegador.',
    'Makes a new folder, `<start>/<app>/automounted/<random>`, with its parents, and returns its path. Browser only.':
        'Cria uma pasta nova, `<start>/<app>/automounted/<random>`, com as pastas-pai dela, e retorna o caminho dela. Só navegador.',
    'Streams `File` objects, as an `<input type=file>` gives them, into the file system, under `parent` or else a `getRandomPath()`, and resolves with the path of each. Browser only; see [Files](/guide/files/).':
        'Transmite objetos `File`, como um `<input type=file>` os dá, para o sistema de arquivos, sob `parent` ou, senão, um `getRandomPath()`, e resolve com o caminho de cada um. Só navegador; veja [Arquivos](/guide/files/).',
    Calls: 'Chamadas',
    'Where C++ takes a `std::vector`, a plain array converts on every call in worker mode. Elsewhere it converts only for functions and constructors, so pass `toVector(...)` to a method.':
        'Onde o C++ recebe um `std::vector`, um array simples é convertido em toda chamada no modo worker. Fora dele, só é convertido para funções e construtores, então passe `toVector(...)` para um método.',
    'A module that binds a pointer also exports the pointer helpers (`cstring`, `allocBuffer`, `readBuffer` and the rest); see [C++](/guide/cpp/#pointers). Every header module also exports `AllSymbols`, the started module itself; importing it binds every function of that header.':
        'Um módulo que expõe um ponteiro também exporta as funções auxiliares de ponteiros (`cstring`, `allocBuffer`, `readBuffer` e o resto); veja [C++](/guide/cpp/#pointers). Todo módulo de arquivo de cabeçalho também exporta `AllSymbols`, o próprio módulo iniciado; importá-lo expõe todas as funções desse arquivo de cabeçalho.',
    'A C++ exception thrown by a call reaches JavaScript as an `Error`; see [Exceptions](/guide/cpp/#exceptions).':
        'Uma exceção C++ lançada por uma chamada chega ao JavaScript como um `Error`; veja [Exceções](/guide/cpp/#exceptions).',
    'In [worker mode](/reference/js/init-native/#worker) the module is a proxy of the one in the worker, and so is each bound object. Every call returns a promise, even where the C++ is synchronous, and `toArray` takes a returned vector as on the page thread.':
        'No [modo worker](/reference/js/init-native/#worker), o módulo é um proxy do que está no worker, e cada objeto exposto também. Toda chamada retorna uma promise, mesmo onde o C++ é síncrono, e `toArray` aceita um vetor retornado como na thread da página.',
};
