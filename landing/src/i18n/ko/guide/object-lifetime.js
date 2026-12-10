// The guide's "Object lifetime" page (src/guide/pages/object-lifetime.js) in Korean, keyed by its English.
export default {
    'Object lifetime': '객체 수명',
    'When the C++ and Rust objects JavaScript holds are freed, when to free one yourself, and what stays for C++ to free.':
        'JavaScript가 가진 C++와 Rust 객체가 해제되는 시점, 직접 해제해야 할 때, C++가 해제하도록 남는 것.',
    "An object crossbind hands to JavaScript is freed when the garbage collector reclaims its last handle, and `.delete()` frees it at once. Most objects need nothing more: call `.delete()` for the few that hold a lot of memory or a resource, and free what a library returns through a raw pointer with the library's own function.":
        'crossbind가 JavaScript에 넘긴 객체는 가비지 컬렉터가 마지막 핸들을 회수할 때 해제되며, `.delete()`는 즉시 해제합니다. 대부분의 객체는 이것으로 충분합니다. 메모리나 리소스를 많이 쥔 몇몇 객체에만 `.delete()`를 호출하고, 라이브러리가 원시 포인터로 반환한 것은 라이브러리 자체의 함수로 해제하세요.',
    'What the collector frees': '가비지 컬렉터가 해제하는 것',
    'Where the runtime has `FinalizationRegistry` (browsers, on the page thread and in a worker; Node.js, in wasm and Node-API builds; React Native 0.88 and later), the collector frees:':
        '실행 환경에 `FinalizationRegistry`가 있으면(브라우저의 페이지 스레드와 워커, wasm과 Node-API 빌드의 Node.js, React Native 0.88 이상) 가비지 컬렉터는 다음을 해제합니다.',
    'an instance of a C++ class made with `new`, which C++ holds through a `std::shared_ptr`;':
        '`new`로 만든 C++ 클래스의 인스턴스(C++는 `std::shared_ptr`로 보유),',
    'a value a function or a method returns, a struct, a class or a `std::vector`, which crosses as a copy;':
        '복사본으로 넘어오는 함수나 메서드의 반환값(구조체, 클래스, `std::vector`),',
    'a vector `toVector` builds, and an instance of a Rust struct made with `new`;':
        '`toVector`가 만드는 vector와 `new`로 만든 Rust 구조체의 인스턴스,',
    "in worker mode, the worker's object behind each handle the main thread lets go of. A vector the worker returns arrives as a plain array, and its C++ copy is freed as it crosses.":
        '워커 모드에서는 메인 스레드가 놓은 각 핸들 뒤에 있는 워커의 객체. 워커가 반환하는 vector는 일반 배열로 도착하며, 그 C++ 복사본은 넘어올 때 해제됩니다.',
    "The collector runs when it chooses, and it weighs only a handle's small JavaScript object, not the C++ memory behind it. Call `.delete()` on an object that holds a lot of memory or a resource, and on objects made in a loop; the handle cannot be used after it. On React Native before 0.88, whose Hermes engine has no `FinalizationRegistry`, `.delete()` is the only way to free an object.":
        '가비지 컬렉터는 스스로 정한 때에 실행되며, 핸들의 작은 JavaScript 객체만 고려하고 그 뒤의 C++ 메모리는 고려하지 않습니다. 메모리나 리소스를 많이 쥔 객체와 반복문에서 만든 객체에는 `.delete()`를 호출하세요. 그 뒤에는 핸들을 쓸 수 없습니다. Hermes 엔진에 `FinalizationRegistry`가 없는 0.88 이전의 React Native에서는 `.delete()`가 객체를 해제하는 유일한 방법입니다.',
    'What stays with C++': 'C++에 남는 것',
    "An object a function returns through a raw pointer (`T *`): the instance points at it and frees nothing, and nor does a `NativePointer` handle for memory a library returns ([rule 1](/reference/bindings/cpp/#1-pointers-cross-as-handles-const-char-as-strings)). Free that memory with the library's own function. A handle does free what crossbind allocated for it (`allocBuffer`, `allocPointer`, `allocString`, `cstring`).":
        '함수가 원시 포인터(`T *`)로 반환하는 객체: 인스턴스는 그 객체를 가리킬 뿐 아무것도 해제하지 않으며, 라이브러리가 반환한 메모리에 대한 `NativePointer` 핸들도 마찬가지입니다([규칙 1](/reference/bindings/cpp/#1-pointers-cross-as-handles-const-char-as-strings)). 그 메모리는 라이브러리 자체의 함수로 해제하세요. 핸들은 crossbind가 그 핸들을 위해 할당한 것(`allocBuffer`, `allocPointer`, `allocString`, `cstring`)은 해제합니다.',
    'An object C++ keeps: a C++ function that stores an object it gets from JavaScript takes it as a `std::shared_ptr`, or the object goes when JavaScript lets go of it.':
        'C++가 보관하는 객체: JavaScript에서 받은 객체를 저장하는 C++ 함수는 그 객체를 `std::shared_ptr`로 받아야 합니다. 그렇지 않으면 JavaScript가 객체를 놓을 때 객체가 사라집니다.',
    'The handle a mutable global arrives as ([rule 10](/reference/bindings/cpp/#10-macros-variadic-functions-and-mutable-globals-bind-when-the-app-imports-them-by-name)): the module keeps it while it runs, so letting go of it frees nothing.':
        '변경 가능한 전역 변수가 도착하는 핸들([규칙 10](/reference/bindings/cpp/#10-macros-variadic-functions-and-mutable-globals-bind-when-the-app-imports-them-by-name)): 모듈이 실행되는 동안 보관하므로, 놓아도 아무것도 해제되지 않습니다.',
    'Pointers into an object': '객체 안을 가리키는 포인터',
    "A pointer a method or a field hands out can point into the object it came from: a raw pointer or a reference to an object that cannot be copied, a member behind a `std::unique_ptr`, the object itself from a fluent call, or a `NativePointer` into its memory. The pointer's handle keeps that object alive, so the object goes once nothing reaches either handle, and `.delete()` on the object's own handle frees it only after the pointer's handle goes too:":
        '메서드나 필드가 내주는 포인터는 그 포인터를 낸 객체 안을 가리킬 수 있습니다. 복사할 수 없는 객체에 대한 원시 포인터나 참조, `std::unique_ptr` 뒤의 멤버, 메서드 체이닝 호출이 반환하는 객체 자체, 객체의 메모리를 가리키는 `NativePointer`가 그렇습니다. 포인터의 핸들은 그 객체를 살려 두므로, 객체는 두 핸들 모두에 아무것도 닿지 않을 때 사라지며, 객체 자체의 핸들에 `.delete()`를 호출해도 포인터의 핸들까지 사라진 뒤에야 해제됩니다.',
    'A pointer a free function or a static method returns keeps nothing alive: hold the object it points into for as long as you use the pointer.':
        '자유 함수나 정적 메서드가 반환하는 포인터는 아무것도 살려 두지 않습니다. 포인터를 쓰는 동안 포인터가 가리키는 객체를 보유하세요.',
    'Files, sockets and other resources': '파일, 소켓, 기타 리소스',
    'A C++ class that wraps a file, a GPU buffer or a socket releases it in its destructor (RAII), so `.delete()` closes it at once:':
        '파일, GPU 버퍼, 소켓을 감싸는 C++ 클래스는 소멸자에서 이를 해제하므로(RAII), `.delete()`를 호출하면 즉시 닫힙니다.',
    'Reference cycles': '참조 순환',
    "Handles follow JavaScript's rules. A handle of a C++ `shared_ptr` held by a closure that the same object keeps makes a cycle the collector does not break: capture no such handle in a long-lived closure, or break the cycle when you are done. The full rules of pointers and handles: [C++ types](/reference/bindings/cpp/).":
        '핸들은 JavaScript의 규칙을 따릅니다. 같은 객체가 보관하는 클로저가 C++ `shared_ptr`의 핸들을 쥐면 가비지 컬렉터가 끊지 못하는 순환이 생깁니다. 오래 사는 클로저에서 그런 핸들을 캡처하지 않거나, 다 쓰고 나면 순환을 끊으세요. 포인터와 핸들의 전체 규칙: [C++ 타입](/reference/bindings/cpp/).',
};
