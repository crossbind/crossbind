// The guide's "C++" page (src/guide/pages/cpp.js) in Vietnamese, keyed by its English.
export default {
    'C++': 'C++',
    'The subset of C++ that binds automatically, the type table, and how to wrap the rest.':
        'Tập con của C++ tự động có binding, bảng kiểu dữ liệu và cách bọc phần còn lại.',
    'There are no binding macros to write: the generator reads your header and writes the bridge. It handles a subset of C++. Inside it everything binds; outside it, wrap the API in something that does.':
        'Không có macro binding nào phải viết: trình tạo binding đọc file header của bạn và viết cầu nối. Nó xử lý một tập con của C++. Bên trong tập đó, mọi thứ đều có binding; bên ngoài, hãy bọc API trong thứ có binding.',
    'The rules': 'Các quy tắc',
    'The public surface belongs in the header': 'Phần công khai thuộc về file header',
    'The binder reads only headers: a class defined only in the `.cpp`, an anonymous namespace around the API or a file-scope `static` function is invisible to it. Public members bind; private ones do not.':
        'Trình tạo binding chỉ đọc file header: một class chỉ được định nghĩa trong file `.cpp`, một anonymous namespace bao quanh API hay một hàm `static` ở phạm vi file đều vô hình với nó. Thành viên public có binding; thành viên private thì không.',
    'A class binds with its first base': 'Một class có binding với class cơ sở đầu tiên',
    'Single-base inheritance works, `virtual` methods included. A class with several bases still binds, but with its first base only: the members of the others are missing in JavaScript, and the object is not accepted where another base is expected. For such a member, give the class a method of its own that calls it, or use composition.':
        'Kế thừa từ một class cơ sở hoạt động, kể cả phương thức `virtual`. Một class có nhiều class cơ sở vẫn có binding, nhưng chỉ với class cơ sở đầu tiên: thành viên của các class còn lại bị thiếu trong JavaScript, và object không được chấp nhận ở nơi cần một class cơ sở khác. Với thành viên như vậy, hãy cho class một phương thức riêng gọi nó, hoặc dùng composition.',
    'Templates bind through a plain class or function': 'Template có binding qua một class hoặc hàm thường',
    'A template does not bind, and an explicit instantiation or an alias does not change that. Put a plain class or function over the instantiation you want in JavaScript:':
        'Một template không có binding, và một explicit instantiation hay một alias cũng không thay đổi điều đó. Hãy đặt một class hoặc hàm thường bọc instantiation mà bạn muốn có trong JavaScript:',
    'To bind `Buffer<int>` itself under a name, register it by hand: [the escape hatch](#escape).':
        'Để tạo binding cho chính `Buffer<int>` dưới một cái tên, hãy đăng ký nó bằng tay: [lối thoát](#escape).',
    'Overloads differ by argument count': 'Overload phân biệt theo số lượng đối số',
    'A call reaches the overload that takes as many arguments as it passes. Of two overloads with the same count the first one declared binds, and the build prints `embind cannot bind another overload of …, ignored.` for the other: give it another name.':
        'Một lời gọi đến overload nhận đúng số đối số mà nó truyền. Trong hai overload có cùng số đối số, overload được khai báo trước có binding, và bản build in ra `embind cannot bind another overload of …, ignored.` cho overload còn lại: hãy đặt cho nó tên khác.',
    'Fields are properties': 'Trường là property',
    'Public fields of numbers, `bool` and `std::string`, in a class or a C struct, read and write as properties. Fields of vector, `shared_ptr` or class type need accessor methods, and arrays are not bound.':
        'Các trường public kiểu số, `bool` và `std::string`, trong một class hoặc một struct C, được đọc và ghi như property. Trường kiểu vector, `shared_ptr` hoặc class cần phương thức truy cập, và mảng thì không có binding.',
    'Three static names are taken': 'Ba tên static đã bị chiếm',
    'A JavaScript class is a function, which already has `length`, `name` and `prototype`. A static method with one of those names is skipped, and the build says so: `Static method length cannot become a property of a JavaScript class, skipped.` Give it another name in a wrapper.':
        'Một class JavaScript là một hàm, vốn đã có `length`, `name` và `prototype`. Một phương thức static mang một trong các tên đó sẽ bị bỏ qua, và bản build báo điều đó: `Static method length cannot become a property of a JavaScript class, skipped.` Hãy đặt cho nó một tên khác trong một wrapper.',
    'unique_ptr parameters': 'Tham số unique_ptr',
    'A function may return a `std::unique_ptr`: JavaScript gets the object and owns it. A function, method or constructor that takes one is left out, and the build prints a line for it: the call would destroy the object the JavaScript handle still holds. Take a reference, or a `std::shared_ptr` when C++ keeps the object.':
        'Một hàm có thể trả về `std::unique_ptr`: JavaScript nhận object và sở hữu nó. Một hàm, phương thức hoặc constructor nhận nó làm tham số sẽ bị bỏ qua, và bản build in một dòng cho nó: lời gọi sẽ hủy object mà handle JavaScript vẫn đang giữ. Hãy nhận một tham chiếu, hoặc một `std::shared_ptr` khi C++ giữ object.',
    'Primitive types': 'Kiểu nguyên thủy',
    JavaScript: 'JavaScript',
    '`true` / `false`': '`true` / `false`',
    '`char`, `short`, `int` and unsigned forms': '`char`, `short`, `int` và các dạng unsigned',
    'a `char` parameter also takes a one-character string': 'tham số `char` cũng nhận một chuỗi một ký tự',
    'takes a `BigInt` or a safe-integer `Number`': 'nhận `BigInt` hoặc một `Number` là số nguyên an toàn',
    '`Number` on wasm32, `BigInt` on React Native': '`Number` trên wasm32, `BigInt` trên React Native',
    'see [pointers](#pointers)': 'xem [con trỏ](#pointers)',
    'the value, or `null` when empty; a parameter also takes `undefined`':
        'giá trị, hoặc `null` khi rỗng; tham số cũng nhận `undefined`',
    "C++17; may be left out as a function's last argument. `T` is a type a [vector](#containers) holds":
        'C++17; có thể bỏ qua khi là đối số cuối của hàm. `T` là kiểu mà một [vector](#containers) chứa',
    anything: 'bất kỳ',
    'the untyped escape hatch': 'lối thoát không định kiểu',
    'An argument of the wrong type throws a `TypeError` instead of crossing as 0. An enum parameter takes a member of the enum or its number.':
        'Một đối số sai kiểu sẽ throw `TypeError` thay vì đi qua dưới dạng 0. Tham số enum nhận một thành viên của enum hoặc số của nó.',
    'Vectors, maps and enums': 'Vector, map và enum',
    'Vectors bind under generated names: `VectorChar`, `VectorUChar`, `VectorShort`, `VectorInt`, `VectorInt64`, `VectorFloat`, `VectorDouble` and `VectorString`. A vector of objects is a `std::vector<std::shared_ptr<MyClass>>`, which becomes `VectorMyClass`; a vector of a class by value does not bind.':
        'Vector có binding dưới các tên được tạo ra: `VectorChar`, `VectorUChar`, `VectorShort`, `VectorInt`, `VectorInt64`, `VectorFloat`, `VectorDouble` và `VectorString`. Một vector chứa object là `std::vector<std::shared_ptr<MyClass>>`, trở thành `VectorMyClass`; vector chứa class theo giá trị thì không có binding.',
    'To work with plain arrays, convert with two module helpers:':
        'Để làm việc với mảng thông thường, hãy chuyển đổi bằng hai hàm hỗ trợ của module:',
    'Maps bind the same way (`MapIntInt`, `MapStringString`, `MapStringInt`, `MapIntString`). Enums, `enum` and `enum class` alike, arrive as objects keyed by their member names.':
        'Map có binding theo cùng cách (`MapIntInt`, `MapStringString`, `MapStringInt`, `MapIntString`). Enum, cả `enum` lẫn `enum class`, đến dưới dạng object có key là tên các thành viên.',
    'A function over another type (`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map`, `std::variant`, a vector of `bool` or of vectors) still binds, and throws when called: `Cannot call … due to unbound types`. Return a struct or one of the containers above, or register the type [by hand](#escape).':
        'Một hàm dùng kiểu khác (`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map`, `std::variant`, vector chứa `bool` hoặc chứa vector) vẫn có binding, và throw khi được gọi: `Cannot call … due to unbound types`. Hãy trả về một struct hoặc một trong các container ở trên, hoặc đăng ký kiểu đó [bằng tay](#escape).',
    'Worker mode returns arrays': 'Chế độ worker trả về mảng',
    'In worker mode a returned `std::vector` arrives as a plain array instead of a vector. `m.toArray()` takes both, so code that uses it works either way.':
        'Trong chế độ worker, một `std::vector` được trả về đến dưới dạng mảng thông thường thay vì vector. `m.toArray()` nhận cả hai, nên code dùng nó hoạt động theo cả hai cách.',
    Pointers: 'Con trỏ',
    'Raw pointers bind. What cannot become an object crosses as a handle: an opaque `NativePointer` that holds the address and owns what crossbind allocated for it.':
        'Con trỏ thô có binding. Những gì không trở thành object được sẽ đi qua dưới dạng handle: một `NativePointer` mờ giữ địa chỉ và sở hữu những gì crossbind đã cấp phát cho nó.',
    '`const char *` parameter': 'Tham số `const char *`',
    'a string, a handle or `null`': 'một chuỗi, một handle hoặc `null`',
    '`const char *` return': 'Giá trị trả về `const char *`',
    'a string or `null`': 'một chuỗi hoặc `null`',
    '`char *`, `void *`, `T **`, pointers to numbers': '`char *`, `void *`, `T **`, con trỏ tới số',
    'a handle': 'một handle',
    '`T *` to a class or struct the header binds': '`T *` tới một class hoặc struct mà file header tạo binding',
    'an instance': 'một instance',
    '`T *` to a type the header only declares (`sqlite3`, `PJ`)':
        '`T *` tới một kiểu mà file header chỉ khai báo (`sqlite3`, `PJ`)',
    '`int &`, `double &`, `std::string &` out-parameters': 'tham số đầu ra `int &`, `double &`, `std::string &`',
    'a handle from `allocPointer` or `allocString`, read back afterwards':
        'một handle từ `allocPointer` hoặc `allocString`, đọc lại sau đó',
    'function pointer': 'con trỏ hàm',
    'a JavaScript function, a handle or `null`': 'một hàm JavaScript, một handle hoặc `null`',
    'Every module that binds a pointer also exports helpers to make and read handles: `cstring` and `readCString`, `allocBuffer` and `allocPointer` (zero-filled), `allocString` and `readString`, `readNumberAt` and `writeNumberAt`, `readPointerAt` and `writePointerAt`, `readBuffer` (a `Uint8Array` copy) and `writeBuffer`, and `releaseCallback`.':
        'Mọi module tạo binding cho con trỏ cũng export các hàm hỗ trợ để tạo và đọc handle: `cstring` và `readCString`, `allocBuffer` và `allocPointer` (được điền 0), `allocString` và `readString`, `readNumberAt` và `writeNumberAt`, `readPointerAt` và `writePointerAt`, `readBuffer` (một bản sao `Uint8Array`) và `writeBuffer`, và `releaseCallback`.',
    "Only `const char *` converts to a string. A `char *` result is memory the library hands over: it stays a handle you read and then free the library's way. A string passed for a `const char *` lives only for the call; if C keeps the pointer, pass a `cstring` handle and keep it until C is done.":
        'Chỉ `const char *` mới được chuyển thành chuỗi. Kết quả `char *` là bộ nhớ mà thư viện trao lại: nó vẫn là một handle mà bạn đọc rồi giải phóng theo cách của thư viện. Một chuỗi được truyền cho `const char *` chỉ tồn tại trong lời gọi đó; nếu C giữ con trỏ, hãy truyền một handle `cstring` và giữ nó cho đến khi C dùng xong.',
    'A JavaScript function passed for a function pointer holds a slot in the module until `releaseCallback(fn)` frees it. With `useWorker: true`, handles are proxies and JavaScript functions cannot cross into the worker.':
        'Một hàm JavaScript được truyền cho con trỏ hàm sẽ giữ một slot trong module cho đến khi `releaseCallback(fn)` giải phóng nó. Với `useWorker: true`, handle là proxy và hàm JavaScript không đi vào worker được.',
    'Constants and macros': 'Hằng số và macro',
    'A `#define` with a number, character, string or boolean value, and a `const` or `constexpr` global of those types, bind as module constants. Only the names you import bind, so thousands of macros cost nothing until you use one:':
        'Một `#define` có giá trị là số, ký tự, chuỗi hoặc boolean, và một biến toàn cục `const` hoặc `constexpr` thuộc các kiểu đó, có binding dưới dạng hằng số của module. Chỉ những tên bạn import mới có binding, nên hàng nghìn macro không tốn gì cho đến khi bạn dùng một cái:',
    'A function-like macro that calls one bound function, a macro that renames one, a variadic function and a mutable global bind as well, but only when you name them in an `import { ... }`; `import * as` reaches none of them. Details: [C++ types](/reference/bindings/cpp/).':
        'Một macro dạng hàm gọi một hàm dùng được trong JavaScript, một macro đổi tên một hàm như thế, một hàm variadic và một biến toàn cục có thể thay đổi cũng dùng được trong JavaScript, nhưng chỉ khi bạn nêu tên chúng trong một `import { ... }`; `import * as` không đến được cái nào trong số đó. Chi tiết: [Kiểu C++](/reference/bindings/cpp/).',
    'What a library header binds': 'File header của thư viện tạo binding cho những gì',
    "Your own headers bind every function and class. A dependency's header (one of crossbind's [libraries](/guide/prebuilt-libraries/) or a [ConanCenter](/guide/conan/) package) binds its enums, the functions you import and the classes they reach, with their bases. What nothing you import reaches is left out, and so is the library code only it uses.":
        'File header của bạn tạo binding cho mọi hàm và class. File header của một dependency (một trong các [thư viện của crossbind](/guide/prebuilt-libraries/) hoặc một package [ConanCenter](/guide/conan/)) tạo binding cho các enum của nó, các hàm bạn import và các class mà chúng chạm tới, cùng class cơ sở của chúng. Những gì không thứ nào bạn import chạm tới sẽ bị bỏ qua, cùng với phần code thư viện chỉ chúng dùng.',
    "`import * as`, `import()`, `require`, a bare `import 'x.h'` and an import of `initNative` alone bind the whole header. Otherwise a function you call through the module object (`m.GDALVersionInfo()`) still needs a named import; without one the call fails with `m.GDALVersionInfo is not a function`. Dev servers bind a newly imported function when you save the file.":
        "`import * as`, `import()`, `require`, một `import 'x.h'` trơn và một import chỉ có `initNative` sẽ tạo binding cho toàn bộ file header. Ngoài các trường hợp đó, một hàm bạn gọi qua object module (`m.GDALVersionInfo()`) vẫn cần một import theo tên; nếu không, lời gọi lỗi với `m.GDALVersionInfo is not a function`. Dev server tạo binding cho một hàm mới được import khi bạn lưu file.",
    Exceptions: 'Exception',
    'Report a failure by throwing in C++ and catching in JavaScript, rather than with status codes or out-parameters.':
        'Hãy báo lỗi bằng cách throw trong C++ và bắt trong JavaScript, thay vì dùng mã trạng thái hoặc tham số đầu ra.',
    'On wasm the message is `"<type>: <what()>"`, with the halves also available as `e.cppType` and `e.cppMessage`. On React Native (JSI) and in a Node-API addon it is the plain `what()` text.':
        'Trên wasm, thông báo là `"<type>: <what()>"`, với hai nửa cũng có sẵn dưới dạng `e.cppType` và `e.cppMessage`. Trên React Native (JSI) và trong addon Node-API, đó là văn bản `what()` thuần.',
    Memory: 'Bộ nhớ',
    'A handle frees only what crossbind allocated for it. When objects are freed, and when to call `.delete()`: [Object lifetime](/guide/object-lifetime/).':
        'Một handle chỉ giải phóng những gì crossbind đã cấp phát cho nó. Khi nào object được giải phóng, và khi nào cần gọi `.delete()`: [Vòng đời object](/guide/object-lifetime/).',
    'Wrapping what does not fit': 'Bọc những gì không phù hợp',
    'For a library full of templates, multiple inheritance or pointer-heavy calls, put a clean class in front of it. The wrapper binds; the upstream type stays inside it.':
        'Với một thư viện đầy template, đa kế thừa hoặc các lời gọi dùng nhiều con trỏ, hãy đặt một class gọn gàng phía trước nó. Wrapper có binding; kiểu gốc nằm bên trong nó.',
    'An app keeps its wrappers in `src/native`. A published package carries its own, so everyone who installs it gets them.':
        'Một ứng dụng giữ các wrapper của nó trong `src/native`. Một package đã phát hành mang theo wrapper riêng, nên ai cài nó cũng có chúng.',
    TypeScript: 'TypeScript',
    "Types for every header and Rust import are generated under `.crossbind/`. Setting them up, and `dts: 'promise'` for worker mode: [Runtime API](/reference/js/init-native/#types).":
        "Kiểu dữ liệu cho mọi file header và import Rust được tạo dưới `.crossbind/`. Cách thiết lập chúng, và `dts: 'promise'` cho chế độ worker: [Runtime API](/reference/js/init-native/#types).",
    'The escape hatch': 'Lối thoát',
    'When neither the rules nor a wrapper fit, hand-write a SWIG interface file next to the header. It binds a template instance under a name, registers a container the generator does not cover, or adds a method a class lacks: see [Custom bindings](/guide/custom-bindings/).':
        'Khi cả quy tắc lẫn wrapper đều không phù hợp, hãy tự viết một file interface SWIG bên cạnh file header. File đó đưa một instance của template sang JavaScript dưới một cái tên, đăng ký một container mà trình tạo không hỗ trợ, hoặc thêm một phương thức mà class còn thiếu: xem [Binding tùy chỉnh](/guide/custom-bindings/).',
    Note: 'Ghi chú',
};
