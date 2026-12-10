// The guide's "C++" page (src/guide/pages/cpp.js) in Brazilian Portuguese, keyed by its English.
export default {
    'C++': 'C++',
    'The subset of C++ that binds automatically, the type table, and how to wrap the rest.':
        'O subconjunto de C++ que é exposto automaticamente, a tabela de tipos e como encapsular o resto.',
    'There are no binding macros to write: the generator reads your header and writes the bridge. It handles a subset of C++. Inside it everything binds; outside it, wrap the API in something that does.':
        'Não há macros de binding para escrever: o gerador lê o seu arquivo de cabeçalho e escreve a ponte. Ele trata um subconjunto de C++. Dentro dele, tudo é exposto ao JavaScript; fora dele, encapsule a API em algo que seja.',
    'The rules': 'As regras',
    'The public surface belongs in the header': 'A superfície pública fica no arquivo de cabeçalho',
    'The binder reads only headers: a class defined only in the `.cpp`, an anonymous namespace around the API or a file-scope `static` function is invisible to it. Public members bind; private ones do not.':
        'O gerador de bindings lê só arquivos de cabeçalho: uma classe definida só no `.cpp`, um namespace anônimo em volta da API ou uma função `static` no escopo do arquivo ficam invisíveis para ele. Membros públicos são expostos; os privados, não.',
    'A class binds with its first base': 'Uma classe é exposta com a primeira base',
    'Single-base inheritance works, `virtual` methods included. A class with several bases still binds, but with its first base only: the members of the others are missing in JavaScript, and the object is not accepted where another base is expected. For such a member, give the class a method of its own that calls it, or use composition.':
        'Herança de uma única base funciona, métodos `virtual` incluídos. Uma classe com várias bases ainda é exposta, mas só com a primeira base: os membros das outras não aparecem no JavaScript, e o objeto não é aceito onde outra base é esperada. Para um desses membros, dê à classe um método próprio que o chame, ou use composição.',
    'Templates bind through a plain class or function':
        'Templates são expostos por meio de uma classe ou função simples',
    'A template does not bind, and an explicit instantiation or an alias does not change that. Put a plain class or function over the instantiation you want in JavaScript:':
        'Um template não é exposto, e uma instanciação explícita ou um alias não mudam isso. Coloque uma classe ou função simples sobre a instanciação que você quer no JavaScript:',
    'To bind `Buffer<int>` itself under a name, register it by hand: [the escape hatch](#escape).':
        'Para expor o próprio `Buffer<int>` com um nome, registre-o à mão: [a saída de emergência](#escape).',
    'Overloads differ by argument count': 'Sobrecargas se distinguem pelo número de argumentos',
    'A call reaches the overload that takes as many arguments as it passes. Of two overloads with the same count the first one declared binds, and the build prints `embind cannot bind another overload of …, ignored.` for the other: give it another name.':
        'Uma chamada chega à sobrecarga que recebe tantos argumentos quantos ela passa. De duas sobrecargas com o mesmo número, a primeira declarada é exposta, e a compilação imprime `embind cannot bind another overload of …, ignored.` para a outra: dê outro nome a ela.',
    'Fields are properties': 'Campos são propriedades',
    'Public fields of numbers, `bool` and `std::string`, in a class or a C struct, read and write as properties. Fields of vector, `shared_ptr` or class type need accessor methods, and arrays are not bound.':
        'Campos públicos de números, `bool` e `std::string`, em uma classe ou em uma struct de C, são lidos e escritos como propriedades. Campos de tipo vetor, `shared_ptr` ou classe precisam de métodos de acesso, e arrays não são expostos.',
    'Three static names are taken': 'Três nomes estáticos já estão ocupados',
    'A JavaScript class is a function, which already has `length`, `name` and `prototype`. A static method with one of those names is skipped, and the build says so: `Static method length cannot become a property of a JavaScript class, skipped.` Give it another name in a wrapper.':
        'Uma classe JavaScript é uma função, que já tem `length`, `name` e `prototype`. Um método estático com um desses nomes é ignorado, e a compilação avisa: `Static method length cannot become a property of a JavaScript class, skipped.` Dê outro nome a ele em um wrapper.',
    'unique_ptr parameters': 'Parâmetros unique_ptr',
    'A function may return a `std::unique_ptr`: JavaScript gets the object and owns it. A function, method or constructor that takes one is left out, and the build prints a line for it: the call would destroy the object the JavaScript handle still holds. Take a reference, or a `std::shared_ptr` when C++ keeps the object.':
        'Uma função pode retornar um `std::unique_ptr`: o JavaScript recebe o objeto e passa a ser dono dele. Uma função, um método ou um construtor que recebe um fica de fora, e a compilação imprime uma linha sobre isso: a chamada destruiria o objeto que o handle do JavaScript ainda guarda. Receba uma referência, ou um `std::shared_ptr` quando o C++ mantém o objeto.',
    'Primitive types': 'Tipos primitivos',
    JavaScript: 'JavaScript',
    '`true` / `false`': '`true` / `false`',
    '`char`, `short`, `int` and unsigned forms': '`char`, `short`, `int` e as formas unsigned',
    'a `char` parameter also takes a one-character string':
        'um parâmetro `char` também aceita uma string de um caractere',
    'takes a `BigInt` or a safe-integer `Number`': 'aceita um `BigInt` ou um `Number` inteiro seguro',
    '`Number` on wasm32, `BigInt` on React Native': '`Number` no wasm32, `BigInt` no React Native',
    'see [pointers](#pointers)': 'veja [ponteiros](#pointers)',
    'the value, or `null` when empty; a parameter also takes `undefined`':
        'o valor, ou `null` quando vazio; um parâmetro também aceita `undefined`',
    "C++17; may be left out as a function's last argument. `T` is a type a [vector](#containers) holds":
        'C++17; pode ser omitido como o último argumento de uma função. `T` é um tipo que um [vetor](#containers) guarda',
    anything: 'qualquer coisa',
    'the untyped escape hatch': 'a saída de emergência sem tipo',
    'An argument of the wrong type throws a `TypeError` instead of crossing as 0. An enum parameter takes a member of the enum or its number.':
        'Um argumento do tipo errado lança um `TypeError` em vez de passar como 0. Um parâmetro enum aceita um membro do enum ou o número dele.',
    'Vectors, maps and enums': 'Vetores, mapas e enums',
    'Vectors bind under generated names: `VectorChar`, `VectorUChar`, `VectorShort`, `VectorInt`, `VectorInt64`, `VectorFloat`, `VectorDouble` and `VectorString`. A vector of objects is a `std::vector<std::shared_ptr<MyClass>>`, which becomes `VectorMyClass`; a vector of a class by value does not bind.':
        'Vetores são expostos com nomes gerados: `VectorChar`, `VectorUChar`, `VectorShort`, `VectorInt`, `VectorInt64`, `VectorFloat`, `VectorDouble` e `VectorString`. Um vetor de objetos é um `std::vector<std::shared_ptr<MyClass>>`, que vira `VectorMyClass`; um vetor de uma classe por valor não é exposto.',
    'To work with plain arrays, convert with two module helpers:':
        'Para trabalhar com arrays simples, converta com duas funções auxiliares do módulo:',
    'Maps bind the same way (`MapIntInt`, `MapStringString`, `MapStringInt`, `MapIntString`). Enums, `enum` and `enum class` alike, arrive as objects keyed by their member names.':
        'Mapas são expostos do mesmo jeito (`MapIntInt`, `MapStringString`, `MapStringInt`, `MapIntString`). Enums, tanto `enum` quanto `enum class`, chegam como objetos indexados pelos nomes dos membros.',
    'A function over another type (`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map`, `std::variant`, a vector of `bool` or of vectors) still binds, and throws when called: `Cannot call … due to unbound types`. Return a struct or one of the containers above, or register the type [by hand](#escape).':
        'Uma função sobre outro tipo (`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map`, `std::variant`, um vetor de `bool` ou de vetores) ainda é exposta, e lança um erro quando chamada: `Cannot call … due to unbound types`. Retorne uma struct ou um dos contêineres acima, ou registre o tipo [à mão](#escape).',
    'Worker mode returns arrays': 'O modo worker retorna arrays',
    'In worker mode a returned `std::vector` arrives as a plain array instead of a vector. `m.toArray()` takes both, so code that uses it works either way.':
        'No modo worker, um `std::vector` retornado chega como um array simples em vez de um vetor. `m.toArray()` aceita os dois, então o código que o usa funciona de qualquer forma.',
    Pointers: 'Ponteiros',
    'Raw pointers bind. What cannot become an object crosses as a handle: an opaque `NativePointer` that holds the address and owns what crossbind allocated for it.':
        'Ponteiros brutos são expostos. O que não pode virar um objeto passa como um handle: um `NativePointer` opaco que guarda o endereço e é dono do que o crossbind alocou para ele.',
    '`const char *` parameter': 'Parâmetro `const char *`',
    'a string, a handle or `null`': 'uma string, um handle ou `null`',
    '`const char *` return': 'Retorno `const char *`',
    'a string or `null`': 'uma string ou `null`',
    '`char *`, `void *`, `T **`, pointers to numbers': '`char *`, `void *`, `T **`, ponteiros para números',
    'a handle': 'um handle',
    '`T *` to a class or struct the header binds': '`T *` para uma classe ou struct que o arquivo de cabeçalho expõe',
    'an instance': 'uma instância',
    '`T *` to a type the header only declares (`sqlite3`, `PJ`)':
        '`T *` para um tipo que o arquivo de cabeçalho só declara (`sqlite3`, `PJ`)',
    '`int &`, `double &`, `std::string &` out-parameters': 'Parâmetros de saída `int &`, `double &`, `std::string &`',
    'a handle from `allocPointer` or `allocString`, read back afterwards':
        'um handle de `allocPointer` ou `allocString`, lido depois',
    'function pointer': 'ponteiro de função',
    'a JavaScript function, a handle or `null`': 'uma função JavaScript, um handle ou `null`',
    'Every module that binds a pointer also exports helpers to make and read handles: `cstring` and `readCString`, `allocBuffer` and `allocPointer` (zero-filled), `allocString` and `readString`, `readNumberAt` and `writeNumberAt`, `readPointerAt` and `writePointerAt`, `readBuffer` (a `Uint8Array` copy) and `writeBuffer`, and `releaseCallback`.':
        'Todo módulo que expõe um ponteiro também exporta funções auxiliares para criar e ler handles: `cstring` e `readCString`, `allocBuffer` e `allocPointer` (preenchidos com zeros), `allocString` e `readString`, `readNumberAt` e `writeNumberAt`, `readPointerAt` e `writePointerAt`, `readBuffer` (uma cópia em `Uint8Array`) e `writeBuffer`, e `releaseCallback`.',
    "Only `const char *` converts to a string. A `char *` result is memory the library hands over: it stays a handle you read and then free the library's way. A string passed for a `const char *` lives only for the call; if C keeps the pointer, pass a `cstring` handle and keep it until C is done.":
        'Só `const char *` vira string. Um resultado `char *` é memória que a biblioteca entrega: continua sendo um handle que você lê e depois libera do jeito da biblioteca. Uma string passada para um `const char *` vive só durante a chamada; se o C guarda o ponteiro, passe um handle `cstring` e mantenha-o até o C terminar.',
    'A JavaScript function passed for a function pointer holds a slot in the module until `releaseCallback(fn)` frees it. With `useWorker: true`, handles are proxies and JavaScript functions cannot cross into the worker.':
        'Uma função JavaScript passada para um ponteiro de função ocupa um slot no módulo até que `releaseCallback(fn)` o libere. Com `useWorker: true`, os handles são proxies e funções JavaScript não conseguem passar para o worker.',
    'Constants and macros': 'Constantes e macros',
    'A `#define` with a number, character, string or boolean value, and a `const` or `constexpr` global of those types, bind as module constants. Only the names you import bind, so thousands of macros cost nothing until you use one:':
        'Um `#define` com valor numérico, de caractere, de string ou booleano, e uma global `const` ou `constexpr` desses tipos são expostos como constantes do módulo. Só os nomes que você importa são expostos, então milhares de macros não custam nada até você usar uma:',
    'A function-like macro that calls one bound function, a macro that renames one, a variadic function and a mutable global bind as well, but only when you name them in an `import { ... }`; `import * as` reaches none of them. Details: [C++ types](/reference/bindings/cpp/).':
        'Uma macro em forma de função que chama uma função exposta, uma macro que renomeia uma, uma função variádica e uma global mutável também são expostas, mas só quando você as nomeia em um `import { ... }`; `import * as` não alcança nenhuma delas. Detalhes: [Tipos de C++](/reference/bindings/cpp/).',
    'What a library header binds': 'O que o arquivo de cabeçalho de uma biblioteca expõe',
    "Your own headers bind every function and class. A dependency's header (one of crossbind's [libraries](/guide/prebuilt-libraries/) or a [ConanCenter](/guide/conan/) package) binds its enums, the functions you import and the classes they reach, with their bases. What nothing you import reaches is left out, and so is the library code only it uses.":
        'Os seus próprios arquivos de cabeçalho expõem todas as funções e classes. O arquivo de cabeçalho de uma dependência (uma das [bibliotecas](/guide/prebuilt-libraries/) do crossbind ou um pacote do [ConanCenter](/guide/conan/)) expõe os enums dele, as funções que você importa e as classes que elas alcançam, com as bases delas. O que nada do que você importa alcança fica de fora, e o código da biblioteca que só isso usa também.',
    "`import * as`, `import()`, `require`, a bare `import 'x.h'` and an import of `initNative` alone bind the whole header. Otherwise a function you call through the module object (`m.GDALVersionInfo()`) still needs a named import; without one the call fails with `m.GDALVersionInfo is not a function`. Dev servers bind a newly imported function when you save the file.":
        "`import * as`, `import()`, `require`, um `import 'x.h'` simples e uma importação só de `initNative` expõem o arquivo de cabeçalho inteiro. Fora isso, uma função que você chama pelo objeto do módulo (`m.GDALVersionInfo()`) ainda precisa de uma importação nomeada; sem ela, a chamada falha com `m.GDALVersionInfo is not a function`. Os servidores de desenvolvimento expõem uma função recém-importada quando você salva o arquivo.",
    Exceptions: 'Exceções',
    'Report a failure by throwing in C++ and catching in JavaScript, rather than with status codes or out-parameters.':
        'Informe uma falha lançando uma exceção no C++ e capturando-a no JavaScript, em vez de usar códigos de status ou parâmetros de saída.',
    'On wasm the message is `"<type>: <what()>"`, with the halves also available as `e.cppType` and `e.cppMessage`. On React Native (JSI) and in a Node-API addon it is the plain `what()` text.':
        'No wasm, a mensagem é `"<type>: <what()>"`, com as duas metades também disponíveis como `e.cppType` e `e.cppMessage`. No React Native (JSI) e em um addon de Node-API, é o texto simples de `what()`.',
    Memory: 'Memória',
    'A handle frees only what crossbind allocated for it. When objects are freed, and when to call `.delete()`: [Object lifetime](/guide/object-lifetime/).':
        'Um handle libera só o que o crossbind alocou para ele. Quando os objetos são liberados, e quando chamar `.delete()`: [Ciclo de vida dos objetos](/guide/object-lifetime/).',
    'Wrapping what does not fit': 'Encapsulando o que não se encaixa',
    'For a library full of templates, multiple inheritance or pointer-heavy calls, put a clean class in front of it. The wrapper binds; the upstream type stays inside it.':
        'Para uma biblioteca cheia de templates, herança múltipla ou chamadas com muitos ponteiros, coloque uma classe limpa na frente dela. O wrapper é exposto; o tipo upstream fica dentro dele.',
    'An app keeps its wrappers in `src/native`. A published package carries its own, so everyone who installs it gets them.':
        'Um app mantém os wrappers dele em `src/native`. Um pacote publicado traz os próprios, então quem o instala recebe todos eles.',
    TypeScript: 'TypeScript',
    "Types for every header and Rust import are generated under `.crossbind/`. Setting them up, and `dts: 'promise'` for worker mode: [Runtime API](/reference/js/init-native/#types).":
        "Os tipos de cada importação de arquivo de cabeçalho e de Rust são gerados em `.crossbind/`. Como configurá-los, e `dts: 'promise'` para o modo worker: [Runtime API](/reference/js/init-native/#types).",
    'The escape hatch': 'A saída de emergência',
    'When neither the rules nor a wrapper fit, hand-write a SWIG interface file next to the header. It binds a template instance under a name, registers a container the generator does not cover, or adds a method a class lacks: see [Custom bindings](/guide/custom-bindings/).':
        'Quando nem as regras nem um wrapper servem, escreva à mão um arquivo de interface SWIG ao lado do arquivo de cabeçalho. Ele expõe uma instância de template com um nome, registra um contêiner que o gerador não cobre ou adiciona um método que falta a uma classe: veja [Bindings personalizados](/guide/custom-bindings/).',
    Note: 'Nota',
};
