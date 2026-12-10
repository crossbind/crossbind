// The guide's "C++" page (src/guide/pages/cpp.js) in Korean, keyed by its English.
export default {
    'C++': 'C++',
    'The subset of C++ that binds automatically, the type table, and how to wrap the rest.':
        '자동으로 바인딩되는 C++의 범위, 타입 표, 그리고 나머지를 감싸는 방법.',
    'There are no binding macros to write: the generator reads your header and writes the bridge. It handles a subset of C++. Inside it everything binds; outside it, wrap the API in something that does.':
        '작성할 바인딩 매크로가 없습니다. 생성기가 헤더 파일을 읽고 브리지를 작성합니다. 생성기는 C++의 일부를 처리하며, 그 안에서는 모든 것이 바인딩됩니다. 그 밖의 API는 바인딩되는 형태로 감싸세요.',
    'The rules': '규칙',
    'The public surface belongs in the header': '공개 인터페이스는 헤더 파일에 둡니다',
    'The binder reads only headers: a class defined only in the `.cpp`, an anonymous namespace around the API or a file-scope `static` function is invisible to it. Public members bind; private ones do not.':
        '바인더는 헤더 파일만 읽습니다. `.cpp`에만 정의된 클래스, API를 감싼 익명 네임스페이스, 파일 범위의 `static` 함수는 바인더에 보이지 않습니다. public 멤버는 바인딩되고 private 멤버는 바인딩되지 않습니다.',
    'A class binds with its first base': '클래스는 첫 번째 기반 클래스와 함께 바인딩됩니다',
    'Single-base inheritance works, `virtual` methods included. A class with several bases still binds, but with its first base only: the members of the others are missing in JavaScript, and the object is not accepted where another base is expected. For such a member, give the class a method of its own that calls it, or use composition.':
        '단일 상속은 `virtual` 메서드까지 동작합니다. 기반 클래스가 여러 개인 클래스도 바인딩되지만 첫 번째 기반 클래스만 함께 바인딩됩니다. 다른 기반 클래스의 멤버는 JavaScript에 없고, 다른 기반 클래스를 기대하는 곳에 그 객체를 넘길 수 없습니다. 그런 멤버는 그것을 호출하는 메서드를 클래스에 따로 두거나 컴포지션을 사용하세요.',
    'Templates bind through a plain class or function': '템플릿은 일반 클래스나 함수를 통해 바인딩됩니다',
    'A template does not bind, and an explicit instantiation or an alias does not change that. Put a plain class or function over the instantiation you want in JavaScript:':
        '템플릿은 바인딩되지 않으며, 명시적 인스턴스화나 별칭도 이를 바꾸지 못합니다. JavaScript에서 쓰려는 인스턴스화 위에 일반 클래스나 함수를 두세요.',
    'To bind `Buffer<int>` itself under a name, register it by hand: [the escape hatch](#escape).':
        '`Buffer<int>` 자체를 이름을 붙여 바인딩하려면 직접 등록하세요: [탈출구](#escape).',
    'Overloads differ by argument count': '오버로드는 인수 개수로 구분됩니다',
    'A call reaches the overload that takes as many arguments as it passes. Of two overloads with the same count the first one declared binds, and the build prints `embind cannot bind another overload of …, ignored.` for the other: give it another name.':
        '호출은 전달한 인수 개수만큼 인수를 받는 오버로드로 연결됩니다. 인수 개수가 같은 두 오버로드 중에서는 먼저 선언된 것이 바인딩되고, 다른 하나에 대해서는 빌드가 `embind cannot bind another overload of …, ignored.`를 출력합니다. 그 오버로드에는 다른 이름을 붙이세요.',
    'Fields are properties': '필드는 프로퍼티입니다',
    'Public fields of numbers, `bool` and `std::string`, in a class or a C struct, read and write as properties. Fields of vector, `shared_ptr` or class type need accessor methods, and arrays are not bound.':
        '클래스나 C 구조체에 있는 숫자, `bool`, `std::string` 타입의 public 필드는 프로퍼티로 읽고 쓸 수 있습니다. 벡터, `shared_ptr`, 클래스 타입의 필드에는 접근자 메서드가 필요하고, 배열은 바인딩되지 않습니다.',
    'Three static names are taken': '이미 쓰이는 정적 이름 세 가지',
    'A JavaScript class is a function, which already has `length`, `name` and `prototype`. A static method with one of those names is skipped, and the build says so: `Static method length cannot become a property of a JavaScript class, skipped.` Give it another name in a wrapper.':
        'JavaScript 클래스는 함수이며, 함수에는 이미 `length`, `name`, `prototype`이 있습니다. 이 이름 중 하나를 가진 정적 메서드는 건너뛰며, 빌드가 이를 알립니다. `Static method length cannot become a property of a JavaScript class, skipped.` 래퍼에서 다른 이름을 붙이세요.',
    'unique_ptr parameters': 'unique_ptr 매개변수',
    'A function may return a `std::unique_ptr`: JavaScript gets the object and owns it. A function, method or constructor that takes one is left out, and the build prints a line for it: the call would destroy the object the JavaScript handle still holds. Take a reference, or a `std::shared_ptr` when C++ keeps the object.':
        '함수는 `std::unique_ptr`를 반환할 수 있으며, JavaScript가 그 객체를 받아 소유합니다. 이를 매개변수로 받는 함수, 메서드, 생성자는 제외되고 빌드가 그에 대한 줄을 출력합니다. 호출하면 JavaScript 핸들이 아직 가지고 있는 객체가 파괴되기 때문입니다. 참조를 받거나, C++가 객체를 보관한다면 `std::shared_ptr`를 받으세요.',
    'Primitive types': '기본 타입',
    JavaScript: 'JavaScript',
    '`true` / `false`': '`true` / `false`',
    '`char`, `short`, `int` and unsigned forms': '`char`, `short`, `int`와 부호 없는 형태',
    'a `char` parameter also takes a one-character string': '`char` 매개변수는 한 글자 문자열도 받습니다',
    'takes a `BigInt` or a safe-integer `Number`': '`BigInt` 또는 안전한 정수 범위의 `Number`를 받습니다',
    '`Number` on wasm32, `BigInt` on React Native': 'wasm32에서는 `Number`, React Native에서는 `BigInt`',
    'see [pointers](#pointers)': '[포인터](#pointers) 참고',
    'the value, or `null` when empty; a parameter also takes `undefined`': '값, 비어 있으면 `null`. 매개변수는 `undefined`도 받습니다',
    "C++17; may be left out as a function's last argument. `T` is a type a [vector](#containers) holds":
        'C++17. 함수의 마지막 인수라면 생략할 수 있습니다. `T`는 [벡터](#containers)가 담는 타입입니다',
    anything: '무엇이든',
    'the untyped escape hatch': '타입이 없는 탈출구',
    'An argument of the wrong type throws a `TypeError` instead of crossing as 0. An enum parameter takes a member of the enum or its number.':
        '타입이 잘못된 인수는 0으로 넘어가는 대신 `TypeError`를 던집니다. 열거형 매개변수는 열거형의 멤버나 그 숫자를 받습니다.',
    'Vectors, maps and enums': '벡터, 맵, 열거형',
    'Vectors bind under generated names: `VectorChar`, `VectorUChar`, `VectorShort`, `VectorInt`, `VectorInt64`, `VectorFloat`, `VectorDouble` and `VectorString`. A vector of objects is a `std::vector<std::shared_ptr<MyClass>>`, which becomes `VectorMyClass`; a vector of a class by value does not bind.':
        '벡터는 생성된 이름으로 바인딩됩니다: `VectorChar`, `VectorUChar`, `VectorShort`, `VectorInt`, `VectorInt64`, `VectorFloat`, `VectorDouble`, `VectorString`. 객체의 벡터는 `std::vector<std::shared_ptr<MyClass>>`이며 `VectorMyClass`가 됩니다. 클래스를 값으로 담는 벡터는 바인딩되지 않습니다.',
    'To work with plain arrays, convert with two module helpers:': '일반 배열로 다루려면 모듈의 도우미 함수 두 개로 변환하세요.',
    'Maps bind the same way (`MapIntInt`, `MapStringString`, `MapStringInt`, `MapIntString`). Enums, `enum` and `enum class` alike, arrive as objects keyed by their member names.':
        '맵도 같은 방식으로 바인딩됩니다(`MapIntInt`, `MapStringString`, `MapStringInt`, `MapIntString`). 열거형은 `enum`이든 `enum class`든 멤버 이름을 키로 하는 객체로 전달됩니다.',
    'A function over another type (`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map`, `std::variant`, a vector of `bool` or of vectors) still binds, and throws when called: `Cannot call … due to unbound types`. Return a struct or one of the containers above, or register the type [by hand](#escape).':
        '그 밖의 타입(`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map`, `std::variant`, `bool`의 벡터나 벡터의 벡터)을 쓰는 함수도 바인딩은 되지만, 호출하면 `Cannot call … due to unbound types`를 던집니다. 구조체나 위의 컨테이너 중 하나를 반환하거나, 그 타입을 [직접](#escape) 등록하세요.',
    'Worker mode returns arrays': '워커 모드는 배열을 반환합니다',
    'In worker mode a returned `std::vector` arrives as a plain array instead of a vector. `m.toArray()` takes both, so code that uses it works either way.':
        '워커 모드에서는 반환된 `std::vector`가 벡터 대신 일반 배열로 전달됩니다. `m.toArray()`는 둘 다 받으므로, 이를 쓰는 코드는 어느 쪽에서든 동작합니다.',
    Pointers: '포인터',
    'Raw pointers bind. What cannot become an object crosses as a handle: an opaque `NativePointer` that holds the address and owns what crossbind allocated for it.':
        '원시 포인터도 바인딩됩니다. 객체가 될 수 없는 것은 핸들로 전달됩니다. 핸들은 주소를 담고, crossbind가 그 핸들을 위해 할당한 메모리를 소유하는 불투명한 `NativePointer`입니다.',
    '`const char *` parameter': '`const char *` 매개변수',
    'a string, a handle or `null`': '문자열, 핸들 또는 `null`',
    '`const char *` return': '`const char *` 반환값',
    'a string or `null`': '문자열 또는 `null`',
    '`char *`, `void *`, `T **`, pointers to numbers': '`char *`, `void *`, `T **`, 숫자를 가리키는 포인터',
    'a handle': '핸들',
    '`T *` to a class or struct the header binds': '헤더 파일이 바인딩하는 클래스나 구조체를 가리키는 `T *`',
    'an instance': '인스턴스',
    '`T *` to a type the header only declares (`sqlite3`, `PJ`)': '헤더 파일이 선언만 하는 타입(`sqlite3`, `PJ`)을 가리키는 `T *`',
    '`int &`, `double &`, `std::string &` out-parameters': '`int &`, `double &`, `std::string &` 출력 매개변수',
    'a handle from `allocPointer` or `allocString`, read back afterwards':
        '`allocPointer`나 `allocString`으로 만든 핸들. 호출 후에 값을 읽습니다',
    'function pointer': '함수 포인터',
    'a JavaScript function, a handle or `null`': 'JavaScript 함수, 핸들 또는 `null`',
    'Every module that binds a pointer also exports helpers to make and read handles: `cstring` and `readCString`, `allocBuffer` and `allocPointer` (zero-filled), `allocString` and `readString`, `readNumberAt` and `writeNumberAt`, `readPointerAt` and `writePointerAt`, `readBuffer` (a `Uint8Array` copy) and `writeBuffer`, and `releaseCallback`.':
        '포인터를 바인딩하는 모든 모듈은 핸들을 만들고 읽는 도우미 함수도 내보냅니다: `cstring`과 `readCString`, `allocBuffer`와 `allocPointer`(0으로 채움), `allocString`과 `readString`, `readNumberAt`과 `writeNumberAt`, `readPointerAt`과 `writePointerAt`, `readBuffer`(`Uint8Array` 복사본)와 `writeBuffer`, 그리고 `releaseCallback`.',
    "Only `const char *` converts to a string. A `char *` result is memory the library hands over: it stays a handle you read and then free the library's way. A string passed for a `const char *` lives only for the call; if C keeps the pointer, pass a `cstring` handle and keep it until C is done.":
        '문자열로 변환되는 것은 `const char *`뿐입니다. `char *` 결과는 라이브러리가 넘겨주는 메모리이므로 핸들로 남으며, 읽은 다음 라이브러리의 방식대로 해제합니다. `const char *`에 넘긴 문자열은 호출하는 동안만 유효합니다. C가 포인터를 보관한다면 `cstring` 핸들을 넘기고 C가 다 쓸 때까지 유지하세요.',
    'A JavaScript function passed for a function pointer holds a slot in the module until `releaseCallback(fn)` frees it. With `useWorker: true`, handles are proxies and JavaScript functions cannot cross into the worker.':
        '함수 포인터에 넘긴 JavaScript 함수는 `releaseCallback(fn)`으로 해제할 때까지 모듈의 슬롯 하나를 차지합니다. `useWorker: true`에서는 핸들이 프록시이고, JavaScript 함수는 워커로 넘어갈 수 없습니다.',
    'Constants and macros': '상수와 매크로',
    'A `#define` with a number, character, string or boolean value, and a `const` or `constexpr` global of those types, bind as module constants. Only the names you import bind, so thousands of macros cost nothing until you use one:':
        '숫자, 문자, 문자열, 불리언 값을 가진 `#define`과 그런 타입의 `const` 또는 `constexpr` 전역 변수는 모듈 상수로 바인딩됩니다. 가져오는 이름만 바인딩되므로, 매크로가 수천 개 있어도 하나를 쓰기 전까지는 비용이 들지 않습니다.',
    'A function-like macro that calls one bound function, a macro that renames one, a variadic function and a mutable global bind as well, but only when you name them in an `import { ... }`; `import * as` reaches none of them. Details: [C++ types](/reference/bindings/cpp/).':
        '바인딩된 함수 하나를 호출하는 함수형 매크로, 함수 하나의 이름을 바꾸는 매크로, 가변 인자 함수, 변경 가능한 전역 변수도 바인딩되지만, `import { ... }`에서 이름을 지정할 때만 바인딩됩니다. `import * as`로는 어느 것에도 닿지 않습니다. 자세한 내용: [C++ 타입](/reference/bindings/cpp/).',
    'What a library header binds': '라이브러리 헤더 파일이 바인딩하는 것',
    "Your own headers bind every function and class. A dependency's header (one of crossbind's [libraries](/guide/prebuilt-libraries/) or a [ConanCenter](/guide/conan/) package) binds its enums, the functions you import and the classes they reach, with their bases. What nothing you import reaches is left out, and so is the library code only it uses.":
        '내 헤더 파일은 모든 함수와 클래스를 바인딩합니다. 의존성의 헤더 파일(crossbind [라이브러리](/guide/prebuilt-libraries/) 또는 [ConanCenter](/guide/conan/) 패키지)은 열거형, 가져오는 함수, 그 함수가 닿는 클래스를 기반 클래스와 함께 바인딩합니다. 가져오는 것 중 어느 것도 닿지 않는 것은 제외되고, 그것만 쓰는 라이브러리 코드도 제외됩니다.',
    "`import * as`, `import()`, `require`, a bare `import 'x.h'` and an import of `initNative` alone bind the whole header. Otherwise a function you call through the module object (`m.GDALVersionInfo()`) still needs a named import; without one the call fails with `m.GDALVersionInfo is not a function`. Dev servers bind a newly imported function when you save the file.":
        "`import * as`, `import()`, `require`, 단순한 `import 'x.h'`, 그리고 `initNative`만 가져오는 import는 헤더 파일 전체를 바인딩합니다. 그렇지 않으면 모듈 객체를 통해 호출하는 함수(`m.GDALVersionInfo()`)에도 이름 있는 import가 필요하며, 없으면 호출이 `m.GDALVersionInfo is not a function`으로 실패합니다. 개발 서버는 파일을 저장할 때 새로 가져온 함수를 바인딩합니다.",
    Exceptions: '예외',
    'Report a failure by throwing in C++ and catching in JavaScript, rather than with status codes or out-parameters.':
        '실패는 상태 코드나 출력 매개변수 대신 C++에서 예외를 던지고 JavaScript에서 잡아서 알리세요.',
    'On wasm the message is `"<type>: <what()>"`, with the halves also available as `e.cppType` and `e.cppMessage`. On React Native (JSI) and in a Node-API addon it is the plain `what()` text.':
        'wasm에서 메시지는 `"<type>: <what()>"`이며, 두 부분은 `e.cppType`과 `e.cppMessage`로도 읽을 수 있습니다. React Native(JSI)와 Node-API 애드온에서는 `what()` 텍스트 그대로입니다.',
    Memory: '메모리',
    'A handle frees only what crossbind allocated for it. When objects are freed, and when to call `.delete()`: [Object lifetime](/guide/object-lifetime/).':
        '핸들은 crossbind가 그 핸들을 위해 할당한 것만 해제합니다. 객체가 해제되는 시점과 `.delete()`를 호출할 때: [객체 수명](/guide/object-lifetime/).',
    'Wrapping what does not fit': '맞지 않는 것 감싸기',
    'For a library full of templates, multiple inheritance or pointer-heavy calls, put a clean class in front of it. The wrapper binds; the upstream type stays inside it.':
        '템플릿, 다중 상속, 포인터가 많은 호출로 가득한 라이브러리에는 그 앞에 깔끔한 클래스를 두세요. 래퍼는 바인딩되고, 업스트림 타입은 그 안에 머뭅니다.',
    'An app keeps its wrappers in `src/native`. A published package carries its own, so everyone who installs it gets them.':
        '앱은 래퍼를 `src/native`에 둡니다. 게시된 패키지는 자체 래퍼를 포함하므로, 설치하는 모든 사람이 이를 받습니다.',
    TypeScript: 'TypeScript',
    "Types for every header and Rust import are generated under `.crossbind/`. Setting them up, and `dts: 'promise'` for worker mode: [Runtime API](/reference/js/init-native/#types).":
        "모든 헤더 파일과 Rust import의 타입은 `.crossbind/` 아래에 생성됩니다. 설정 방법과 워커 모드용 `dts: 'promise'`: [Runtime API](/reference/js/init-native/#types).",
    'The escape hatch': '탈출구',
    'When neither the rules nor a wrapper fit, hand-write a SWIG interface file next to the header. It binds a template instance under a name, registers a container the generator does not cover, or adds a method a class lacks: see [Custom bindings](/guide/custom-bindings/).':
        '규칙도 래퍼도 맞지 않을 때는 헤더 파일 옆에 SWIG 인터페이스 파일을 직접 작성하세요. 이 파일로 템플릿 인스턴스를 이름을 붙여 바인딩하거나, 생성기가 다루지 않는 컨테이너를 등록하거나, 클래스에 없는 메서드를 추가합니다. [사용자 지정 바인딩](/guide/custom-bindings/)을 참고하세요.',
    Note: '참고',
};
