// The guide's "Object lifetime" page (src/guide/pages/object-lifetime.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Object lifetime': 'Ciclo de vida dos objetos',
    'When the C++ and Rust objects JavaScript holds are freed, when to free one yourself, and what stays for C++ to free.':
        'Quando os objetos C++ e Rust que o JavaScript guarda são liberados, quando liberar um você mesmo e o que fica para o C++ liberar.',
    "An object crossbind hands to JavaScript is freed when the garbage collector reclaims its last handle, and `.delete()` frees it at once. Most objects need nothing more: call `.delete()` for the few that hold a lot of memory or a resource, and free what a library returns through a raw pointer with the library's own function.":
        'Um objeto que o crossbind entrega ao JavaScript é liberado quando o coletor de lixo recupera o último handle dele, e `.delete()` o libera na hora. A maioria dos objetos não precisa de mais nada: chame `.delete()` para os poucos que ocupam muita memória ou um recurso, e libere o que uma biblioteca retorna por um ponteiro bruto com a própria função da biblioteca.',
    'What the collector frees': 'O que o coletor libera',
    'Where the runtime has `FinalizationRegistry` (browsers, on the page thread and in a worker; Node.js, in wasm and Node-API builds; React Native 0.88 and later), the collector frees:':
        'Onde o ambiente de execução tem `FinalizationRegistry` (navegadores, na thread da página e em um worker; Node.js, em compilações wasm e Node-API; React Native 0.88 e posteriores), o coletor libera:',
    'an instance of a C++ class made with `new`, which C++ holds through a `std::shared_ptr`;':
        'uma instância de uma classe C++ criada com `new`, que o C++ guarda por um `std::shared_ptr`;',
    'a value a function or a method returns, a struct, a class or a `std::vector`, which crosses as a copy;':
        'um valor que uma função ou um método retorna, uma struct, uma classe ou um `std::vector`, que atravessa como cópia;',
    'a vector `toVector` builds, and an instance of a Rust struct made with `new`;':
        'um vetor que `toVector` cria, e uma instância de uma struct Rust criada com `new`;',
    "in worker mode, the worker's object behind each handle the main thread lets go of. A vector the worker returns arrives as a plain array, and its C++ copy is freed as it crosses.":
        'no modo worker, o objeto do worker por trás de cada handle que a thread principal solta. Um vetor que o worker retorna chega como um array simples, e a cópia C++ dele é liberada na travessia.',
    "The collector runs when it chooses, and it weighs only a handle's small JavaScript object, not the C++ memory behind it. Call `.delete()` on an object that holds a lot of memory or a resource, and on objects made in a loop; the handle cannot be used after it. On React Native before 0.88, whose Hermes engine has no `FinalizationRegistry`, `.delete()` is the only way to free an object.":
        'O coletor roda quando quer, e só considera o pequeno objeto JavaScript de um handle, não a memória C++ por trás dele. Chame `.delete()` em um objeto que ocupa muita memória ou um recurso, e em objetos criados em um loop; o handle não pode ser usado depois disso. No React Native anterior ao 0.88, cujo motor Hermes não tem `FinalizationRegistry`, `.delete()` é a única forma de liberar um objeto.',
    'What stays with C++': 'O que fica com o C++',
    "An object a function returns through a raw pointer (`T *`): the instance points at it and frees nothing, and nor does a `NativePointer` handle for memory a library returns ([rule 1](/reference/bindings/cpp/#1-pointers-cross-as-handles-const-char-as-strings)). Free that memory with the library's own function. A handle does free what crossbind allocated for it (`allocBuffer`, `allocPointer`, `allocString`, `cstring`).":
        'Um objeto que uma função retorna por um ponteiro bruto (`T *`): a instância aponta para ele e não libera nada, assim como um handle `NativePointer` para a memória que uma biblioteca retorna ([regra 1](/reference/bindings/cpp/#1-pointers-cross-as-handles-const-char-as-strings)). Libere essa memória com a própria função da biblioteca. Um handle libera, sim, o que o crossbind alocou para ele (`allocBuffer`, `allocPointer`, `allocString`, `cstring`).',
    'An object C++ keeps: a C++ function that stores an object it gets from JavaScript takes it as a `std::shared_ptr`, or the object goes when JavaScript lets go of it.':
        'Um objeto que o C++ guarda: uma função C++ que armazena um objeto recebido do JavaScript o recebe como `std::shared_ptr`, senão o objeto some quando o JavaScript o solta.',
    'The handle a mutable global arrives as ([rule 10](/reference/bindings/cpp/#10-macros-variadic-functions-and-mutable-globals-bind-when-the-app-imports-them-by-name)): the module keeps it while it runs, so letting go of it frees nothing.':
        'O handle em que uma global mutável chega ([regra 10](/reference/bindings/cpp/#10-macros-variadic-functions-and-mutable-globals-bind-when-the-app-imports-them-by-name)): o módulo o mantém enquanto roda, então soltá-lo não libera nada.',
    'Pointers into an object': 'Ponteiros para dentro de um objeto',
    "A pointer a method or a field hands out can point into the object it came from: a raw pointer or a reference to an object that cannot be copied, a member behind a `std::unique_ptr`, the object itself from a fluent call, or a `NativePointer` into its memory. The pointer's handle keeps that object alive, so the object goes once nothing reaches either handle, and `.delete()` on the object's own handle frees it only after the pointer's handle goes too:":
        'Um ponteiro que um método ou um campo entrega pode apontar para dentro do objeto de onde veio: um ponteiro bruto ou uma referência a um objeto que não pode ser copiado, um membro por trás de um `std::unique_ptr`, o próprio objeto em uma chamada fluente ou um `NativePointer` para a memória dele. O handle do ponteiro mantém esse objeto vivo, então o objeto some quando nada mais alcança nenhum dos dois handles, e `.delete()` no handle do próprio objeto só o libera depois que o handle do ponteiro também some:',
    'A pointer a free function or a static method returns keeps nothing alive: hold the object it points into for as long as you use the pointer.':
        'Um ponteiro que uma função livre ou um método estático retorna não mantém nada vivo: mantenha o objeto para o qual ele aponta enquanto usar o ponteiro.',
    'Files, sockets and other resources': 'Arquivos, sockets e outros recursos',
    'A C++ class that wraps a file, a GPU buffer or a socket releases it in its destructor (RAII), so `.delete()` closes it at once:':
        'Uma classe C++ que encapsula um arquivo, um buffer de GPU ou um socket o libera no destrutor (RAII), então `.delete()` o fecha na hora:',
    'Reference cycles': 'Ciclos de referência',
    "Handles follow JavaScript's rules. A handle of a C++ `shared_ptr` held by a closure that the same object keeps makes a cycle the collector does not break: capture no such handle in a long-lived closure, or break the cycle when you are done. The full rules of pointers and handles: [C++ types](/reference/bindings/cpp/).":
        'Os handles seguem as regras do JavaScript. Um handle de um `shared_ptr` C++ guardado por uma closure que o próprio objeto mantém forma um ciclo que o coletor não quebra: não capture um handle assim em uma closure de vida longa, ou quebre o ciclo quando terminar. As regras completas de ponteiros e handles: [Tipos de C++](/reference/bindings/cpp/).',
};
