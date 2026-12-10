// The reference's "C++ types" page (src/reference/pages/bindings/cpp.js) in Korean, keyed by its English.
export default {
    'C++ types': 'C++ 타입',
    'The rules for C++ that crossbind binds, and the JSPI flag.': 'crossbind가 바인딩하는 C++의 규칙과 JSPI 플래그.',
    'crossbind generates the bindings: there are no `EMSCRIPTEN_BINDINGS` macros to write. It binds a subset of C++; these are its rules.':
        'crossbind가 바인딩을 생성하므로 `EMSCRIPTEN_BINDINGS` 매크로를 작성할 필요가 없습니다. crossbind는 C++의 일부를 바인딩하며, 그 규칙은 다음과 같습니다.',
    '1. Pointers cross as handles, const char * as strings': '1. 포인터는 핸들로, const char *는 문자열로 전달됩니다',
    'Raw pointers bind. What the generator cannot turn into an object crosses as a `NativePointer` handle: an opaque JS object that carries the address and owns whatever crossbind allocated for it.':
        '원시 포인터도 바인딩됩니다. 생성기가 객체로 바꿀 수 없는 것은 `NativePointer` 핸들로 전달됩니다. 핸들은 주소를 담고, crossbind가 그 핸들을 위해 할당한 것을 소유하는 불투명한 JS 객체입니다.',
    '`const char *` parameter: a `string`, a handle or `null`.': '`const char *` 매개변수: `string`, 핸들 또는 `null`.',
    '`const char *` return, or callback argument without a following integer: a `string` or `null`.':
        '`const char *` 반환값, 또는 뒤에 정수가 오지 않는 콜백 인자: `string` 또는 `null`.',
    '`const char *` callback argument immediately followed by an integer: a handle or `null`; read it with `readBuffer(pointer, length)`.':
        '바로 뒤에 정수가 오는 `const char *` 콜백 인자: 핸들 또는 `null`. `readBuffer(pointer, length)`로 읽습니다.',
    '`char *`, `unsigned char *`, `void *`, `T **`, and pointers to numbers, enums or types the bridge does not know: a handle.':
        '`char *`, `unsigned char *`, `void *`, `T **`, 그리고 숫자, 열거형, 브리지가 모르는 타입을 가리키는 포인터: 핸들.',
    '`T *` returning a class the bridge knows: an instance.': '브리지가 아는 클래스를 반환하는 `T *`: 인스턴스.',
    '`T *` parameter of a struct the imported header defines, `extern "C"` or not: an instance.':
        '`extern "C"` 여부와 상관없이 가져온 헤더 파일이 정의하는 구조체의 `T *` 매개변수: 인스턴스.',
    '`T *` parameter of a struct the bridge only sees declared (`sqlite3`, `PJ`): a handle.':
        '브리지가 선언만 보는 구조체(`sqlite3`, `PJ`)의 `T *` 매개변수: 핸들.',
    '`T *` field of a struct: reads as an instance when `T` is a struct the same header binds, otherwise as a handle; takes either, or `null`.':
        '구조체의 `T *` 필드: `T`가 같은 헤더 파일이 바인딩하는 구조체이면 인스턴스로, 그 밖에는 핸들로 읽히며, 둘 중 하나 또는 `null`을 받습니다.',
    '`int &`, `double &`, `std::string &` out-parameters: a handle from `allocPointer` or `allocString`, read back afterwards.':
        '`int &`, `double &`, `std::string &` 출력 매개변수: `allocPointer`나 `allocString`으로 만든 핸들. 호출 후에 값을 다시 읽습니다.',
    'Function pointer parameter or field: a JavaScript function, a handle another binding returned, or `null`; a field reads as a handle.':
        '함수 포인터 매개변수나 필드: JavaScript 함수, 다른 바인딩이 반환한 핸들 또는 `null`. 필드는 핸들로 읽힙니다.',
    'Any other pointer argument inside a callback: always a handle.': '콜백 안의 그 밖의 포인터 인자: 항상 핸들.',
    'Every module that binds a pointer also exports these helpers:': '포인터를 바인딩하는 모든 모듈은 다음 도우미 함수도 내보냅니다.',
    '`cstring(text)` and `readCString(handle)`;': '`cstring(text)`와 `readCString(handle)`,',
    '`allocBuffer(bytes)` and `allocPointer(count)`, both zero-filled;':
        '`allocBuffer(bytes)`와 `allocPointer(count)`(둘 다 0으로 채워짐),',
    '`allocString(text)` and `readString(handle)`;': '`allocString(text)`와 `readString(handle)`,',
    '`readNumberAt(handle, index, kind)` and `writeNumberAt(handle, index, kind, value)`, with kinds `int8` … `uint64`, `float32` and `float64`;':
        '`readNumberAt(handle, index, kind)`와 `writeNumberAt(handle, index, kind, value)`(종류는 `int8` … `uint64`, `float32`, `float64`),',
    '`readPointerAt` and `writePointerAt`;': '`readPointerAt`과 `writePointerAt`,',
    '`readBytes(handle, length)` and `writeBytes(handle, u16string)`, one byte per character;':
        '`readBytes(handle, length)`와 `writeBytes(handle, u16string)`(문자 하나에 1바이트),',
    '`readBuffer(handle, length)`, which returns a `Uint8Array` copy, and `writeBuffer(handle, bytes)`, which copies any `ArrayBuffer` or view of one (a `Uint8Array`, a Node `Buffer`);':
        '`Uint8Array` 복사본을 반환하는 `readBuffer(handle, length)`와, 모든 `ArrayBuffer`나 그 뷰(`Uint8Array`, Node `Buffer`)를 복사하는 `writeBuffer(handle, bytes)`,',
    '`releaseCallback(fn)`, which frees a callback slot.': '콜백 슬롯을 해제하는 `releaseCallback(fn)`.',
    'Only the const form converts: C APIs copy a `const char *` input, while a `char *` result is memory the library handed over, so it stays a handle you read and free explicitly. On worker-backed browser builds handles and instances are proxies, `instanceof NativePointer` holds only on direct runtimes, and JS functions cannot cross into a worker.':
        'const 형태만 변환됩니다. C API는 `const char *` 입력을 복사하지만, `char *` 결과는 라이브러리가 넘겨준 메모리이므로 명시적으로 읽고 해제하는 핸들로 남습니다. 워커를 쓰는 브라우저 빌드에서는 핸들과 인스턴스가 프록시이고, `instanceof NativePointer`는 직접 실행 런타임에서만 성립하며, JS 함수는 워커로 넘어갈 수 없습니다.',
    'A string passed for a `const char *` is a copy that lives for the call. When C keeps the pointer afterwards (`sqlite3_bind_text` with `SQLITE_STATIC`), pass a `cstring` handle and keep it until C is done with it, or let C take its own copy (`SQLITE_TRANSIENT`).':
        '`const char *`에 넘긴 문자열은 호출 동안만 유지되는 복사본입니다. C가 나중에도 포인터를 보관한다면(`SQLITE_STATIC`을 쓴 `sqlite3_bind_text`), `cstring` 핸들을 넘기고 C가 다 쓸 때까지 유지하거나, C가 자체 복사본을 만들게 하세요(`SQLITE_TRANSIENT`).',
    "A callback's `const char *` followed by an integer may describe bytes with embedded NULs or no terminator. It stays a handle, so Expat's character-data handler can read exactly `readBuffer(text, length)`. If that integer is a status rather than a length and the library guarantees a terminated string, use `readCString(text)`. Read the data while the callback runs; the handle does not keep the library's buffer alive.":
        '뒤에 정수가 오는 콜백의 `const char *`는 중간에 NUL이 있거나 종결 문자가 없는 바이트를 나타낼 수 있습니다. 이는 핸들로 남으므로, Expat의 문자 데이터 핸들러는 정확히 `readBuffer(text, length)`만큼 읽을 수 있습니다. 그 정수가 길이가 아니라 상태 값이고 라이브러리가 종결된 문자열을 보장한다면 `readCString(text)`를 쓰세요. 데이터는 콜백이 실행되는 동안 읽으세요. 핸들은 라이브러리의 버퍼를 살려 두지 않습니다.',
    'Integer and enum parameters take numbers. An enum parameter also takes a member (`await Mode.Fast`), an integer parameter takes an enum member as its value, and a `char` parameter takes a one-character string as its code; anything else throws a `TypeError` instead of crossing as 0. A 64-bit integer (`int64_t`, `long long`, and on React Native also `long` and `size_t`) crosses as a BigInt and takes a BigInt or a safe-integer Number; on wasm32 `long` and `size_t` are 32-bit Numbers.':
        '정수와 열거형 매개변수는 숫자를 받습니다. 열거형 매개변수는 멤버(`await Mode.Fast`)도 받고, 정수 매개변수는 열거형 멤버를 그 값으로 받으며, `char` 매개변수는 한 글자 문자열을 그 코드로 받습니다. 그 밖의 것은 0으로 전달되는 대신 `TypeError`를 던집니다. 64비트 정수(`int64_t`, `long long`, 그리고 React Native에서는 `long`과 `size_t`도)는 BigInt로 전달되며 BigInt나 안전한 정수 범위의 Number를 받습니다. wasm32에서 `long`과 `size_t`는 32비트 Number입니다.',
    '2. C++11 minimum, C++17 recommended': '2. 최소 C++11, 권장 C++17',
    'Build defaults assume modern C++. Use:': '빌드 기본값은 모던 C++를 가정합니다. 다음을 쓰세요.',
    '`std::vector` of `char`, `unsigned char`, `short`, `int`, `int64_t`, `float`, `double` or `std::string`, and of `std::shared_ptr<T>` for a class the header binds':
        '`char`, `unsigned char`, `short`, `int`, `int64_t`, `float`, `double`, `std::string`, 그리고 헤더 파일이 바인딩하는 클래스의 `std::shared_ptr<T>`를 담는 `std::vector`',
    '`std::map` from `int` or `std::string` to `int` or `std::string`':
        '`int` 또는 `std::string`에서 `int` 또는 `std::string`으로의 `std::map`',
    '`std::shared_ptr<T>` for heap-allocated objects you return to JS': 'JS에 반환하는 힙 할당 객체용 `std::shared_ptr<T>`',
    '`std::optional<T>` (C++17) of a type the vector line names': 'vector 항목에 나열된 타입의 `std::optional<T>`(C++17)',
    'Range-based for, `auto`, lambdas, `nullptr`': '범위 기반 for, `auto`, 람다, `nullptr`',
    "A vector parameter takes a vector instance, which `Module.toVector` builds. A wasm build also takes a plain array: for every vector parameter in worker mode, and for a module function's or constructor's in direct mode. A `std::vector` returned by value is a vector on direct runtimes (wasm and JSI), freed like any value JavaScript owns ([Object lifetime](/guide/object-lifetime/)), and a plain array on worker runtimes; `Module.toArray` takes both.":
        'vector 매개변수는 `Module.toVector`가 만드는 vector 인스턴스를 받습니다. wasm 빌드는 일반 배열도 받습니다. 워커 모드에서는 모든 vector 매개변수에서, 직접 실행 모드에서는 모듈 함수나 생성자의 매개변수에서 받습니다. 값으로 반환된 `std::vector`는 직접 실행 런타임(wasm과 JSI)에서는 vector이며 JavaScript가 소유하는 다른 값처럼 해제되고([객체 수명](/guide/object-lifetime/)), 워커 런타임에서는 일반 배열입니다. `Module.toArray`는 둘 다 받습니다.',
    "An empty `std::optional` arrives as `null` on every runtime, as a null pointer does. An optional parameter takes `null` or `undefined` for an empty one, and a function's or method's last one can be left out; a constructor's cannot.":
        '빈 `std::optional`은 널 포인터처럼 모든 런타임에서 `null`로 도착합니다. optional 매개변수는 빈 값으로 `null`이나 `undefined`를 받으며, 함수나 메서드의 마지막 optional 매개변수는 생략할 수 있지만 생성자의 것은 생략할 수 없습니다.',
    'A function whose signature names another type still binds, and throws when it is called: `Cannot call minMax due to unbound types`. That goes for `std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map` and `std::variant`, and for a vector, map or optional the list above leaves out, such as a vector of `bool`, of vectors, or of a class by value. Return a struct or a listed container, or register the type by hand ([Register a type by hand](/guide/custom-bindings/#register)).':
        '시그니처에 그 밖의 타입이 있는 함수도 바인딩은 되지만, 호출하면 `Cannot call minMax due to unbound types`를 던집니다. `std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map`, `std::variant`, 그리고 `bool`의 vector, vector의 vector, 값으로 담은 클래스의 vector처럼 위 목록에 없는 vector, map, optional이 그렇습니다. 구조체나 목록에 있는 컨테이너를 반환하거나, 타입을 직접 등록하세요([타입 직접 등록하기](/guide/custom-bindings/#register)).',
    'Avoid:': '다음은 피하세요.',
    "A `std::unique_ptr` parameter, by value, as an rvalue or through a const reference, an alias such as GEOS's `Geometry::Ptr` included. The call would destroy the object the JavaScript handle still holds, so the function, method or constructor is left out, and the build prints a line for it: `crossbind: native.h:21: takeTool takes a std::unique_ptr, so embind cannot bind it; skipped.` Take a reference, or a `std::shared_ptr` when C++ keeps the object. Returning a `std::unique_ptr` is fine: JavaScript gets the instance and owns it.":
        '값으로든, rvalue로든, const 참조로든 받는 `std::unique_ptr` 매개변수(GEOS의 `Geometry::Ptr` 같은 별칭 포함). 호출하면 JavaScript 핸들이 아직 가지고 있는 객체가 파괴되므로, 그 함수, 메서드, 생성자는 제외되고 빌드가 그에 대한 줄을 출력합니다: `crossbind: native.h:21: takeTool takes a std::unique_ptr, so embind cannot bind it; skipped.` 참조를 받거나, C++가 객체를 보관한다면 `std::shared_ptr`를 받으세요. `std::unique_ptr`를 반환하는 것은 괜찮습니다. JavaScript가 인스턴스를 받아 소유합니다.',
    'C-style strings (`char*`) and C-style arrays (`int[]`) in public API':
        '공개 API의 C 스타일 문자열(`char*`)과 C 스타일 배열(`int[]`)',
    'Custom allocators, placement new, manual `malloc`/`free` exposed to JS':
        'JS에 노출되는 사용자 정의 할당자, placement new, 수동 `malloc`/`free`',
    '3. Class members must be public to bind': '3. 클래스 멤버는 public이어야 바인딩됩니다',
    'Private members simply do not appear in JavaScript.': 'private 멤버는 JavaScript에 나타나지 않을 뿐입니다.',
    "Public value fields (numbers, `bool`, `std::string`) bind on every runtime as properties, so `m.rows` reads and writes from JavaScript on Node.js, in the browser (in worker mode through the proxy: `await b.rows`) and on React Native. Fields of vector, `shared_ptr` or class type need accessor methods. The same goes for C structs, `typedef struct { ... } Name;` and `typedef struct tag { ... } alias;` included: fields of arithmetic types, directly or through a typedef such as `uInt` or `size_t`, are properties, read as the build's preprocessor sees them. An enum field reads and writes its underlying integer and also takes a member of the enum. A pointer field, `T *` or a pointer typedef such as `voidpf`, reads as an instance when it points to a struct the same header binds (`cinfo.comp_info`, `marker.next`) and as a handle otherwise (a pointer typedef declared in another header reads as a handle), read-only for a pointer to const. The instance owns nothing: deleting it leaves the library's memory alone. The field takes a handle, `null` or such an instance, so `stream.next_in = input` points zlib at an `allocBuffer` block; C keeps only the address, so keep that handle while the library uses it. On worker runtimes a field write reaches the worker ahead of the calls made after it. A function-pointer field, directly declared or through a typedef, reads as a handle and takes a C function handle, a JavaScript function on direct runtimes, or `null`. Clear a retained JavaScript callback from the field before calling `releaseCallback(fn)`. Arrays and struct fields are not bound.":
        '값으로 된 public 필드(숫자, `bool`, `std::string`)는 모든 런타임에서 프로퍼티로 바인딩되므로, Node.js, 브라우저(워커 모드에서는 프록시를 통해: `await b.rows`), React Native에서 JavaScript로 `m.rows`를 읽고 쓸 수 있습니다. vector, `shared_ptr`, 클래스 타입의 필드에는 접근자 메서드가 필요합니다. `typedef struct { ... } Name;`과 `typedef struct tag { ... } alias;`를 포함한 C 구조체도 마찬가지입니다. 산술 타입의 필드는 직접이든 `uInt`나 `size_t` 같은 typedef를 통해서든 프로퍼티이며, 빌드의 전처리기가 보는 대로 읽힙니다. 열거형 필드는 기반 정수를 읽고 쓰며 열거형의 멤버도 받습니다. 포인터 필드(`T *` 또는 `voidpf` 같은 포인터 typedef)는 같은 헤더 파일이 바인딩하는 구조체를 가리키면 인스턴스로(`cinfo.comp_info`, `marker.next`), 그 밖에는 핸들로 읽히며(다른 헤더 파일에 선언된 포인터 typedef는 핸들로 읽힘), const를 가리키는 포인터면 읽기 전용입니다. 이 인스턴스는 아무것도 소유하지 않으므로, 삭제해도 라이브러리의 메모리는 그대로입니다. 필드는 핸들, `null`, 그런 인스턴스를 받으므로 `stream.next_in = input`으로 zlib이 `allocBuffer` 블록을 가리키게 할 수 있습니다. C는 주소만 보관하므로 라이브러리가 쓰는 동안 그 핸들을 유지하세요. 워커 런타임에서 필드 쓰기는 그 뒤에 한 호출보다 먼저 워커에 도달합니다. 함수 포인터 필드는 직접 선언되었든 typedef를 통해서든 핸들로 읽히며, C 함수 핸들, 직접 실행 런타임에서는 JavaScript 함수, 또는 `null`을 받습니다. `releaseCallback(fn)`을 호출하기 전에 필드에 보관된 JavaScript 콜백을 지우세요. 배열과 구조체 필드는 바인딩되지 않습니다.',
    '4. A class binds with its first base': '4. 클래스는 첫 번째 기반 클래스와 함께 바인딩됩니다',
    'Single-base inheritance binds, `virtual` methods and a `virtual` base included.':
        '단일 상속은 `virtual` 메서드와 `virtual` 기반 클래스를 포함해 바인딩됩니다.',
    'Of several bases only the first is bound. The class still binds and the build says nothing, but the members of its other bases are missing in JavaScript (`both.size is not a function`), `instanceof` holds for the first base only, and passing the object where another base is expected throws. A diamond binds the same way, along its first base. For a member of another base, give the class a method of its own that calls it, or use composition.':
        '기반 클래스가 여러 개면 첫 번째만 바인딩됩니다. 클래스는 여전히 바인딩되고 빌드도 아무 말이 없지만, 다른 기반 클래스의 멤버는 JavaScript에 없고(`both.size is not a function`), `instanceof`는 첫 번째 기반 클래스에 대해서만 성립하며, 다른 기반 클래스를 기대하는 곳에 객체를 넘기면 예외가 발생합니다. 다이아몬드 상속도 첫 번째 기반 클래스를 따라 같은 방식으로 바인딩됩니다. 다른 기반 클래스의 멤버가 필요하면 그 멤버를 호출하는 메서드를 클래스에 직접 두거나 컴포지션을 사용하세요.',
    '5. Templates bind through a plain class or function': '5. 템플릿은 일반 클래스나 함수를 통해 바인딩됩니다',
    'A class or function template does not bind, and naming an instantiation does not change that: an explicit instantiation (`template class Buffer<int>;`) and an alias (`using IntBuffer = Buffer<int>;`) bind nothing, and a class derived from `Buffer<int>` binds with its own members only. The build says nothing. A function that takes or returns a `Buffer<int>` binds, and throws when it is called: `Cannot call makeBuffer due to unbound types`.':
        '클래스 템플릿이나 함수 템플릿은 바인딩되지 않으며, 인스턴스화에 이름을 붙여도 마찬가지입니다. 명시적 인스턴스화(`template class Buffer<int>;`)와 별칭(`using IntBuffer = Buffer<int>;`)은 아무것도 바인딩하지 않고, `Buffer<int>`에서 파생된 클래스는 자체 멤버만 바인딩됩니다. 빌드는 아무 말도 하지 않습니다. `Buffer<int>`를 받거나 반환하는 함수는 바인딩되지만, 호출하면 `Cannot call makeBuffer due to unbound types`를 던집니다.',
    'Put a plain class or function over the instantiation:': '인스턴스화 위에 일반 클래스나 함수를 두세요.',
    'To bind `Buffer<int>` itself under a name, register it by hand: [Register a type by hand](/guide/custom-bindings/#register).':
        '`Buffer<int>` 자체를 이름을 붙여 바인딩하려면 직접 등록하세요: [타입 직접 등록하기](/guide/custom-bindings/#register).',
    '6. The garbage collector frees what JS owns; .delete() frees it now':
        '6. JS가 소유한 것은 가비지 컬렉터가 해제하며, .delete()는 즉시 해제합니다',
    "An instance made with `new`, a value a call returns and a vector `toVector` builds are freed when the garbage collector reclaims their handle, on every runtime with `FinalizationRegistry`; `.delete()` frees one at once, and is the only way on React Native before 0.88, whose Hermes has none. A handle releases what crossbind allocated for it (`allocBuffer`, `allocPointer`, `allocString`, `cstring`) when it goes away. An object reached through a raw pointer, and memory a library returns through one, stay the library's: free it through the library's own function. A pointer a method or a field hands out keeps the object it came from alive while its handle lives. See [Object lifetime](/guide/object-lifetime/).":
        '`new`로 만든 인스턴스, 호출이 반환한 값, `toVector`가 만든 vector는 `FinalizationRegistry`가 있는 모든 런타임에서 가비지 컬렉터가 핸들을 회수할 때 해제됩니다. `.delete()`는 즉시 해제하며, Hermes에 그것이 없는 0.88 이전 React Native에서는 유일한 방법입니다. 핸들은 사라질 때 crossbind가 그 핸들을 위해 할당한 것(`allocBuffer`, `allocPointer`, `allocString`, `cstring`)을 해제합니다. 원시 포인터로 접근한 객체와 라이브러리가 포인터로 반환한 메모리는 라이브러리의 것으로 남으므로, 라이브러리 자체의 함수로 해제하세요. 메서드나 필드가 내주는 포인터는 핸들이 살아 있는 동안 그 출처 객체를 살려 둡니다. [객체 수명](/guide/object-lifetime/)을 참고하세요.',
    '7. Exceptions: thrown C++ exceptions become JS exceptions': '7. 예외: 던진 C++ 예외는 JS 예외가 됩니다',
    '`throw std::runtime_error("...")` in C++ arrives as a thrown JavaScript `Error` with the message. Report failures this way rather than with out-parameters or status codes.':
        'C++의 `throw std::runtime_error("...")`는 메시지를 담은 JavaScript `Error`로 던져져 도착합니다. 실패는 출력 매개변수나 상태 코드 대신 이렇게 알리세요.',
    'In JS:': 'JS에서:',
    'The exception arrives as a JavaScript `Error` with its text on every runtime. On wasm, `.message` is `"<type>: <what()>"` (e.g. `std::invalid_argument: sqrt of negative`), with the parts also in `e.cppType` and `e.cppMessage`. On React Native (JSI) and in a Node-API addon, `.message` is the plain `what()` text.':
        '예외는 모든 런타임에서 텍스트를 담은 JavaScript `Error`로 도착합니다. wasm에서 `.message`는 `"<type>: <what()>"`(예: `std::invalid_argument: sqrt of negative`)이며, 두 부분은 `e.cppType`과 `e.cppMessage`에도 있습니다. React Native(JSI)와 Node-API 애드온에서 `.message`는 `what()` 텍스트 그대로입니다.',
    '8. Constants bind when the app imports them': '8. 상수는 앱이 가져올 때 바인딩됩니다',
    'A `#define` whose value is a number, a character, a string or a boolean, and a `const` or `constexpr` global of those types, bind as module constants. Only the names the app imports from the header bind, so a header with thousands of macros costs nothing until one is used:':
        '숫자, 문자, 문자열, 불리언 값을 가진 `#define`과 그런 타입의 `const` 또는 `constexpr` 전역 변수는 모듈 상수로 바인딩됩니다. 앱이 헤더 파일에서 가져오는 이름만 바인딩되므로, 매크로가 수천 개인 헤더 파일도 하나를 쓰기 전까지는 비용이 들지 않습니다.',
    "Numbers of every width arrive as Numbers, exact up to 2^53; a `char` arrives as its code (`'A'` is 65), a string as a string, `true` and `false` as booleans.":
        "모든 너비의 숫자는 2^53까지 정확한 Number로 도착하고, `char`는 그 코드로(`'A'`는 65), 문자열은 문자열로, `true`와 `false`는 불리언으로 도착합니다.",
    'In a worker, the browser default, a constant arrives like every name of the module: read it with `await` (`const ok = await Z_OK`). Unread, it is a proxy, so `code === Z_OK` is false and `A | B` is 0.':
        '브라우저 기본값인 워커에서는 상수도 모듈의 다른 모든 이름처럼 도착하므로 `await`로 읽으세요(`const ok = await Z_OK`). 읽지 않은 상수는 프록시이므로 `code === Z_OK`는 false이고 `A | B`는 0입니다.',
    "A macro the header takes from another header imports through it, as in C: zlib's `MAX_WBITS` comes from `zconf.h`.":
        '헤더 파일이 다른 헤더 파일에서 가져오는 매크로는 C에서처럼 그 헤더 파일을 통해 가져옵니다. zlib의 `MAX_WBITS`는 `zconf.h`에서 옵니다.',
    "A value with a cast, as in Expat's `#define XML_TRUE ((XML_Bool)1)` or curl's `(((unsigned long)1) << 4)`, binds when the app imports it by name and every cast is to a number type: a built-in one, a standard typedef such as `size_t`, or a typedef of one that the header declares. SWIG itself drops such a `#define`, so `import * as` does not bind it.":
        'Expat의 `#define XML_TRUE ((XML_Bool)1)`이나 curl의 `(((unsigned long)1) << 4)`처럼 캐스트가 있는 값은 앱이 이름으로 가져오고 모든 캐스트가 숫자 타입(기본 제공 타입, `size_t` 같은 표준 typedef, 또는 헤더 파일이 선언한 그런 타입의 typedef)으로 향할 때 바인딩됩니다. SWIG 자체는 그런 `#define`을 버리므로 `import * as`는 이를 바인딩하지 않습니다.',
    "Each platform's compiler reads the macro itself, so a value inside `#if` follows the target.":
        '각 플랫폼의 컴파일러가 매크로를 직접 읽으므로, `#if` 안의 값은 대상 플랫폼을 따릅니다.',
    "`import * as zlib from '@crossbind/extension-zlib/zlib.h'` binds every constant SWIG sees in the header, as do `import()`, `import 'x.h'` and `require`, which hand the app the whole module too.":
        "`import * as zlib from '@crossbind/extension-zlib/zlib.h'`는 SWIG가 헤더 파일에서 보는 모든 상수를 바인딩하며, 앱에 모듈 전체를 건네는 `import()`, `import 'x.h'`, `require`도 마찬가지입니다.",
    'Macros whose value is a pointer and arrays other than a single string stay unbound: Vite and Rollup reject the import as a missing export, and elsewhere the name is `undefined`. Function-like macros and globals that are not `const` bind as rule 10 describes.':
        '값이 포인터인 매크로와 단일 문자열이 아닌 배열은 바인딩되지 않습니다. Vite와 Rollup은 그 가져오기를 없는 내보내기로 거부하고, 다른 곳에서는 그 이름이 `undefined`입니다. 함수형 매크로와 `const`가 아닌 전역 변수는 규칙 10에서 설명하는 대로 바인딩됩니다.',
    '`crossbind build` output for a plain browser page or an edge runtime binds no constant: those apps import no header. A Node.js app imports headers through the hooks the build writes, so its constants bind as in a bundler app ([Node.js](/guide/node/#import)).':
        '일반 브라우저 페이지나 에지 런타임을 위한 `crossbind build` 출력은 상수를 바인딩하지 않습니다. 그런 앱은 헤더 파일을 가져오지 않기 때문입니다. Node.js 앱은 빌드가 작성하는 훅을 통해 헤더 파일을 가져오므로, 상수는 번들러 앱에서처럼 바인딩됩니다([Node.js](/guide/node/#import)).',
    'A constant first imported while a dev server runs binds the way rule 9 describes for a function.':
        '개발 서버가 실행되는 동안 처음 가져온 상수는 규칙 9가 함수에 대해 설명하는 방식으로 바인딩됩니다.',
    "9. A dependency's functions and classes bind when the app imports them": '9. 의존성의 함수와 클래스는 앱이 가져올 때 바인딩됩니다',
    "A header of a dependency (one of crossbind's libraries or a `conan:` package) binds the free functions the app imports from it and the classes those names reach, along with all its enums and the constants rule 8 binds. A class is reached when the app imports it by name, when a function bound for the app takes or returns it, or when a class already reached uses it: as a base, or in the signature of a public member, in this header or another. A function or class no import reaches is left out, and so is the library code only it reaches:":
        '의존성(crossbind 라이브러리 또는 `conan:` 패키지)의 헤더 파일은 앱이 그 헤더 파일에서 가져오는 자유 함수와 그 이름이 닿는 클래스를, 모든 열거형 및 규칙 8이 바인딩하는 상수와 함께 바인딩합니다. 클래스는 앱이 이름으로 가져올 때, 앱을 위해 바인딩된 함수가 그 클래스를 받거나 반환할 때, 또는 이미 닿은 클래스가 이 헤더 파일이나 다른 헤더 파일에서 그 클래스를 기반 클래스나 public 멤버의 시그니처에 쓸 때 닿습니다. 어떤 가져오기도 닿지 않는 함수나 클래스는 제외되며, 그것만 닿는 라이브러리 코드도 제외됩니다.',
    "The project's own headers bind every function and class, as do the headers a package binds whole (cpp's `bindings.headers`).":
        '프로젝트 자체의 헤더 파일은 모든 함수와 클래스를 바인딩하며, 패키지가 통째로 바인딩하는 헤더 파일(cpp의 `bindings.headers`)도 마찬가지입니다.',
    "`import * as`, `export *`, `import()`, `import 'x.h'`, `require` and an import of `AllSymbols` hand the app the whole module, so the header binds every function and class. So does a header whose only imports take `initNative` alone. Its constants still follow rule 8.":
        "`import * as`, `export *`, `import()`, `import 'x.h'`, `require`, 그리고 `AllSymbols` 가져오기는 앱에 모듈 전체를 건네므로, 그 헤더 파일은 모든 함수와 클래스를 바인딩합니다. `initNative`만 가져오는 헤더 파일도 마찬가지입니다. 상수는 여전히 규칙 8을 따릅니다.",
    'A function or class the app reaches only through the module object (`const m = await initNative(); m.GDALVersionInfo()`) needs a named import too. Without one the call fails with `crossbind: GDALVersionInfo is not bound in the native module` in a worker, and with `m.GDALVersionInfo is not a function` on the page thread.':
        '앱이 모듈 객체를 통해서만 닿는 함수나 클래스(`const m = await initNative(); m.GDALVersionInfo()`)에도 이름을 지정한 가져오기가 필요합니다. 없으면 호출은 워커에서는 `crossbind: GDALVersionInfo is not bound in the native module`로, 페이지 스레드에서는 `m.GDALVersionInfo is not a function`으로 실패합니다.',
    "A header bound only for the types another one uses (`cpl_error.h` for the `CPLErr` of `gdal.h`) registers the classes the app's imports reach in it and all its enums, but none of its functions. Importing a function of GDAL's C++ header `ogrsf_frmts.h` (`RegisterOGRGeoJSON`) binds that function alone, none of the header's classes.":
        '다른 헤더 파일이 쓰는 타입 때문에만 바인딩되는 헤더 파일(`gdal.h`의 `CPLErr`을 위한 `cpl_error.h`)은 그 안에서 앱의 가져오기가 닿는 클래스와 모든 열거형을 등록하지만, 함수는 하나도 등록하지 않습니다. GDAL의 C++ 헤더 파일 `ogrsf_frmts.h`의 함수(`RegisterOGRGeoJSON`)를 가져오면 그 함수만 바인딩되고, 헤더 파일의 클래스는 바인딩되지 않습니다.',
    "An object whose own class no import reaches comes to JavaScript as the reached class it derives from, with that class's members; importing its own class by name gives it its own.":
        '자신의 클래스에 어떤 가져오기도 닿지 않는 객체는 그 객체가 파생된, 닿은 클래스로 그 클래스의 멤버와 함께 JavaScript에 옵니다. 자신의 클래스를 이름으로 가져오면 자체 멤버를 갖습니다.',
    "A function declared through a function typedef (OpenSSL's `OSSL_provider_init_fn OSSL_provider_init;`) binds only when imported too, like any free function.":
        '함수 typedef로 선언된 함수(OpenSSL의 `OSSL_provider_init_fn OSSL_provider_init;`)도 다른 자유 함수처럼 가져올 때만 바인딩됩니다.',
    "A Vite or webpack/Rspack dev server binds a newly imported function when the file is saved, and Rollup's watch mode on its next rebuild. Metro binds it when the file is saved too, but the running app gets it only from its next native build (React Native) or a page reload (Expo web), with Metro left running; until then a call fails with `crossbind: compressBound is not bound in the native module`.":
        'Vite나 webpack/Rspack 개발 서버는 새로 가져온 함수를 파일을 저장할 때 바인딩하고, Rollup의 감시 모드는 다음 재빌드 때 바인딩합니다. Metro도 파일을 저장할 때 바인딩하지만, 실행 중인 앱은 Metro를 켜 둔 채 다음 네이티브 빌드(React Native)나 페이지 새로 고침(Expo 웹) 때에야 그 함수를 받습니다. 그때까지 호출은 `crossbind: compressBound is not bound in the native module`로 실패합니다.',
    "A Node.js app binds it on its next `crossbind build`, which `node --import crossbind/node/dev` runs before the app starts once its imports changed; until then Node stops at the import with `does not provide an export named 'compressBound'`.":
        "Node.js 앱은 다음 `crossbind build` 때 바인딩하며, `node --import crossbind/node/dev`는 가져오기가 바뀌면 앱이 시작하기 전에 이를 실행합니다. 그때까지 Node는 가져오기에서 `does not provide an export named 'compressBound'`로 멈춥니다.",
    "The scan reads JavaScript, TypeScript, Vue, Svelte, HTML scripts, Astro and MDX sources, including nested source folders named `build`, `ios` or `android`. It also follows imports and re-exports through the app's declared dependencies, including their import and browser entry points; it does not scan unrelated installed packages. Root build outputs stay excluded.":
        '스캔은 `build`, `ios`, `android`라는 이름의 중첩된 소스 폴더를 포함해 JavaScript, TypeScript, Vue, Svelte, HTML 스크립트, Astro, MDX 소스를 읽습니다. 또한 앱이 선언한 의존성을 통해, 그 import 및 browser 진입점을 포함해 가져오기와 다시 내보내기를 따라갑니다. 관련 없는 설치된 패키지는 스캔하지 않습니다. 루트의 빌드 출력은 계속 제외됩니다.',
    'The build warns when a header has no name requested by those sources. An import constructed dynamically from variables cannot be discovered by the scan; import its required functions explicitly or bind the header whole.':
        '그 소스들이 헤더 파일의 어떤 이름도 요청하지 않으면 빌드가 경고합니다. 변수로 동적으로 구성한 가져오기는 스캔이 찾을 수 없으므로, 필요한 함수를 명시적으로 가져오거나 헤더 파일 전체를 바인딩하세요.',
    '10. Macros, variadic functions and mutable globals bind when the app imports them by name':
        '10. 매크로, 가변 인자 함수, 변경 가능한 전역 변수는 앱이 이름으로 가져올 때 바인딩됩니다',
    'SWIG binds none of these; crossbind binds the ones the app names in an `import { … }` from the header, also when another import takes the header whole. `import * as` reaches none of them.':
        'SWIG는 이 중 어느 것도 바인딩하지 않습니다. crossbind는 앱이 헤더 파일에서 `import { … }`로 이름을 지정한 것을 바인딩하며, 다른 가져오기가 헤더 파일 전체를 가져갈 때도 마찬가지입니다. `import * as`는 이 중 어느 것에도 닿지 않습니다.',
    "A function-like macro that calls one function the header binds, passing each of its parameters whole (in parentheses or through a cast too), binds as a function taking that function's parameter types at those places: `deflateInit2(strm, level, method, windowBits, memLevel, strategy)` takes what `deflateInit2_` takes for them, and `deflateInit2_` binds too. A macro whose body is any other expression, or that calls a builtin, a type, another function-like macro or an overloaded function, stays unbound, and the build prints a line for it.":
        '헤더 파일이 바인딩하는 함수 하나를 호출하면서 각 매개변수를 (괄호 안에 넣거나 캐스트를 거치더라도) 그대로 넘기는 함수형 매크로는 그 자리에서 그 함수의 매개변수 타입을 받는 함수로 바인딩됩니다. `deflateInit2(strm, level, method, windowBits, memLevel, strategy)`는 그 자리에 `deflateInit2_`가 받는 것을 받으며, `deflateInit2_`도 바인딩됩니다. 본문이 그 밖의 표현식이거나, 내장 함수, 타입, 다른 함수형 매크로, 오버로드된 함수를 호출하는 매크로는 바인딩되지 않으며, 빌드가 그에 대한 줄을 출력합니다.',
    "A macro naming a function the header binds (`#define iconv_open libiconv_open`) binds that function under the macro's name.":
        '헤더 파일이 바인딩하는 함수를 가리키는 매크로(`#define iconv_open libiconv_open`)는 그 함수를 매크로의 이름으로 바인딩합니다.',
    'A variadic function takes its fixed parameters as declared and each extra argument by its JavaScript type, up to six of them. A function taking a `va_list` stays unbound.':
        '가변 인자 함수는 고정 매개변수를 선언된 대로 받고, 추가 인자는 최대 6개까지 각각의 JavaScript 타입에 따라 받습니다. `va_list`를 받는 함수는 바인딩되지 않습니다.',
    'Extra argument': '추가 인자',
    'Passed as': '전달되는 형태',
    'an integer Number, a boolean or an enum member': '정수 Number, 불리언 또는 열거형 멤버',
    'a fractional Number, or `vaDouble(x)`': '소수 Number 또는 `vaDouble(x)`',
    'a BigInt': 'BigInt',
    'a string': '문자열',
    '`const char *` to a copy that lives for the call': '호출 동안 유지되는 복사본을 가리키는 `const char *`',
    'a handle, or `null`': '핸들 또는 `null`',
    'its pointer, or `NULL`': '그 포인터 또는 `NULL`',
    '`vaDouble`, which the module exports beside the function, marks a double whose value is a whole number: `TIFFSetField(tif, TIFFTAG_XRESOLUTION, vaDouble(72))`. A `float` is read as a `double`, as C promotes it. A `long` is 32 bits on wasm32 and Windows, so a larger integer takes a BigInt, which passes its 64 bits whether the function reads them signed or not. Each variadic function adds about 25 KB to a wasm module.':
        '모듈이 함수 옆에 내보내는 `vaDouble`은 값이 정수인 double을 표시합니다: `TIFFSetField(tif, TIFFTAG_XRESOLUTION, vaDouble(72))`. `float`는 C가 승격하듯 `double`로 읽힙니다. `long`은 wasm32와 Windows에서 32비트이므로 더 큰 정수는 BigInt로 넘기며, BigInt는 함수가 부호 있게 읽든 없게 읽든 64비트를 그대로 전달합니다. 가변 인자 함수 하나마다 wasm 모듈이 약 25 KB 커집니다.',
    'A global that is not `const` arrives as a handle to its storage: read and write it with `readNumberAt` and `writeNumberAt`, or `readPointerAt` and `writePointerAt` for a pointer, and keep a handle written into it alive while C uses it.':
        '`const`가 아닌 전역 변수는 그 저장 공간을 가리키는 핸들로 도착합니다. `readNumberAt`과 `writeNumberAt`으로, 포인터라면 `readPointerAt`과 `writePointerAt`으로 읽고 쓰며, 거기에 쓴 핸들은 C가 쓰는 동안 살려 두세요.',
    "The parameters and results of these bindings are numbers, enums, booleans, strings (`const char *`) and pointers; a function taking or returning another type throws when called. An integer out of its parameter's range, a BigInt included, throws instead of wrapping. A string argument is a copy that lives for the call, as in rule 1, so a pointer the function returns into it is not valid afterwards.":
        '이 바인딩의 매개변수와 결과는 숫자, 열거형, 불리언, 문자열(`const char *`), 포인터입니다. 그 밖의 타입을 받거나 반환하는 함수는 호출할 때 예외를 던집니다. 매개변수의 범위를 벗어난 정수는 BigInt를 포함해 값이 순환되는 대신 예외를 던집니다. 문자열 인자는 규칙 1에서처럼 호출 동안만 유지되는 복사본이므로, 함수가 그 안을 가리켜 반환한 포인터는 호출 후에는 유효하지 않습니다.',
    '11. Overloads are told apart by their number of arguments': '11. 오버로드는 인자 개수로 구분됩니다',
    'A call reaches the overload that takes as many arguments as it passes, whatever their types. Of the overloads with the same number of parameters the first one declared binds, and the build prints a line for each of the others:':
        '호출은 인자의 타입과 상관없이 전달한 인자 개수만큼 인자를 받는 오버로드로 연결됩니다. 매개변수 개수가 같은 오버로드 중에서는 먼저 선언된 것이 바인딩되고, 빌드가 나머지 각각에 대해 줄을 출력합니다.',
    'That goes for functions, methods, static methods and constructors. A call meant for an overload that was left out reaches the bound one and fails on its argument with a `TypeError`: `describe(\'seven\')` throws `int takes a number, got "seven"` in a release wasm build, and `Cannot convert "seven" to int` in a debug one and in a Node-API addon. Give that overload another name, in the header or in a wrapper.':
        '함수, 메서드, 정적 메서드, 생성자 모두 마찬가지입니다. 제외된 오버로드를 의도한 호출은 바인딩된 오버로드로 연결되어 인자에서 `TypeError`로 실패합니다. `describe(\'seven\')`은 wasm 릴리스 빌드에서는 `int takes a number, got "seven"`을, 디버그 빌드와 Node-API 애드온에서는 `Cannot convert "seven" to int`를 던집니다. 그 오버로드에는 헤더 파일이나 래퍼에서 다른 이름을 붙이세요.',
    'Advanced: JSPI flag (experimental)': '고급: JSPI 플래그(실험적)',
    'The Emscripten `-sJSPI` flag enables JavaScript Promise Integration, which lets C++ code call into JS-promising code synchronously (the C++ stack suspends on `await`). The living demos are `e2e/backend-nodejs` and `e2e/backend-nodejs-multithread` (Node), where `CurlProbe.run_JSPI` runs curl transfers against a local server.':
        'Emscripten의 `-sJSPI` 플래그는 JavaScript Promise Integration을 켜며, 이를 통해 C++ 코드가 Promise를 반환하는 JS 코드를 동기적으로 호출할 수 있습니다(C++ 스택은 `await`에서 일시 중단됩니다). 실제로 동작하는 데모는 `e2e/backend-nodejs`와 `e2e/backend-nodejs-multithread`(Node)이며, 여기서 `CurlProbe.run_JSPI`가 로컬 서버를 상대로 curl 전송을 실행합니다.',
    "You'd opt in via `targetSpecs[].specs.binary.emccFlags` in `crossbind.config.js`:":
        '`crossbind.config.js`의 `targetSpecs[].specs.binary.emccFlags`로 사용하도록 설정합니다.',
    'Naming rule: _JSPI suffix': '이름 규칙: _JSPI 접미사',
    'Once `-sJSPI` is enabled, **any C++ method or function that should be JSPI-wrapped must end with `_JSPI`**. The crossbind auto-binder detects the suffix and emits `emscripten::async()` on the binding so the call returns a `Promise` on the JS side and the C++ stack can suspend mid-execution.':
        '`-sJSPI`를 켜면 **JSPI로 감싸야 하는 모든 C++ 메서드나 함수의 이름은 `_JSPI`로 끝나야 합니다**. crossbind 자동 바인더가 접미사를 감지해 바인딩에 `emscripten::async()`를 내보내므로, 호출은 JS 쪽에서 `Promise`를 반환하고 C++ 스택은 실행 도중에 일시 중단될 수 있습니다.',
    'The auto-generated bridge becomes:': '자동 생성된 브리지는 다음과 같이 됩니다.',
    'Every async registration is guarded behind `CROSSBIND_JSPI`, which crossbind defines only for targets whose `emccFlags` include `-sJSPI`. One bridge file serves every target of a package, so on a target **without** the flag a `_JSPI` binding is simply absent on the JS side, and the build logs `_JSPI bindings skipped: this target links without -sJSPI`, instead of aborting emsdk DEBUG builds at embind registration time ("Async bindings are only supported with JSPI").':
        '모든 비동기 등록은 `CROSSBIND_JSPI`로 보호되며, crossbind는 `emccFlags`에 `-sJSPI`가 있는 타깃에만 이를 정의합니다. 브리지 파일 하나가 패키지의 모든 타깃에 쓰이므로, 플래그가 **없는** 타깃에서는 `_JSPI` 바인딩이 JS 쪽에 그냥 없으며, 빌드는 embind 등록 시점에 emsdk DEBUG 빌드를 중단("Async bindings are only supported with JSPI")하는 대신 `_JSPI bindings skipped: this target links without -sJSPI`를 기록합니다.',
    'On the JS side, call the function with the suffix preserved and `await` it:':
        'JS 쪽에서는 접미사를 그대로 둔 채 함수를 호출하고 `await`하세요.',
    'If you forget the suffix, the binding stays synchronous; calls into JS promises from inside that C++ function will then crash with `Cannot suspend without JSPI` at runtime.':
        '접미사를 빠뜨리면 바인딩은 동기 상태로 남으며, 그 C++ 함수 안에서 JS Promise를 호출하면 실행 중에 `Cannot suspend without JSPI`로 비정상 종료됩니다.',
    "A module runs its `_JSPI` calls one at a time: a call made while another is pending starts once that one settles. Suspended calls share the module's C stack, so two that resumed out of order would overwrite each other's frames. A `_JSPI` call that a callback of another one starts therefore waits for the outer call to end, and the outer call must not wait for it.":
        '모듈은 `_JSPI` 호출을 한 번에 하나씩 실행합니다. 다른 호출이 대기 중일 때 들어온 호출은 그 호출이 끝난 뒤에 시작됩니다. 일시 중단된 호출은 모듈의 C 스택을 공유하므로, 두 호출이 순서와 다르게 재개되면 서로의 프레임을 덮어쓰게 됩니다. 따라서 다른 호출의 콜백이 시작한 `_JSPI` 호출은 바깥 호출이 끝날 때까지 기다리며, 바깥 호출은 그 호출을 기다려서는 안 됩니다.',
    'Where JSPI actually works (verified against the playgrounds):': 'JSPI가 실제로 동작하는 곳(플레이그라운드로 확인함):',
    '**Node (st and mt)**: works; Node 24.20 and later, which crossbind requires, run JSPI by default, and Node 26 refuses the old `--experimental-wasm-jspi` flag.':
        '**Node(st와 mt)**: 동작합니다. crossbind가 요구하는 Node 24.20 이상은 기본적으로 JSPI를 실행하며, Node 26은 이전의 `--experimental-wasm-jspi` 플래그를 거부합니다.',
    '**Browser, st runtime**: Chromium only. Firefox and WebKit ship no `WebAssembly.Suspending`, and a glue linked with `-sJSPI` refuses to boot there even if nothing ever suspends.':
        '**브라우저, st 런타임**: Chromium만 됩니다. Firefox와 WebKit에는 `WebAssembly.Suspending`이 없으며, `-sJSPI`로 링크한 글루 코드는 아무것도 일시 중단하지 않더라도 그곳에서 시작을 거부합니다.',
    '**Browser, mt (pthreads) runtime**: do NOT combine with `-sJSPI`. The pthread mailbox enters wasm outside a promising export, so Chromium throws `SuspendError: trying to suspend without WebAssembly.promising` at boot. The mt web playgrounds deliberately carry no JSPI flag for this reason.':
        '**브라우저, mt(pthreads) 런타임**: `-sJSPI`와 함께 쓰지 마세요. pthread 메일박스가 promising export 밖에서 wasm에 진입하므로, Chromium이 시작할 때 `SuspendError: trying to suspend without WebAssembly.promising`을 던집니다. 이런 이유로 mt 웹 플레이그라운드에는 일부러 JSPI 플래그를 넣지 않았습니다.',
    "Use cases: callbacks into JS that fetch network data, awaiting JS promises mid-C++. Don't enable it unless you specifically need synchronous cross-boundary `await`. See [Performance and size](/guide/performance/#overrides) for what is safe to override.":
        '사용 사례: 네트워크 데이터를 가져오는 JS로의 콜백, C++ 실행 도중 JS Promise 기다리기. 경계를 넘는 동기 `await`가 꼭 필요한 경우가 아니면 켜지 마세요. 안전하게 재정의할 수 있는 것은 [성능과 크기](/guide/performance/#overrides)를 참고하세요.',
};
