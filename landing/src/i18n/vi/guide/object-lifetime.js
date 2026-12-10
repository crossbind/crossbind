// The guide's "Object lifetime" page (src/guide/pages/object-lifetime.js) in Vietnamese, keyed by its English.
export default {
    'Object lifetime': 'Vòng đời object',
    'When the C++ and Rust objects JavaScript holds are freed, when to free one yourself, and what stays for C++ to free.':
        'Khi nào các object C++ và Rust mà JavaScript giữ được giải phóng, khi nào nên tự giải phóng, và những gì C++ phải tự giải phóng.',
    "An object crossbind hands to JavaScript is freed when the garbage collector reclaims its last handle, and `.delete()` frees it at once. Most objects need nothing more: call `.delete()` for the few that hold a lot of memory or a resource, and free what a library returns through a raw pointer with the library's own function.":
        'Một object mà crossbind trao cho JavaScript được giải phóng khi bộ thu gom rác (garbage collector) thu hồi handle cuối cùng của nó, và `.delete()` giải phóng nó ngay lập tức. Hầu hết object không cần gì thêm: hãy gọi `.delete()` cho số ít object giữ nhiều bộ nhớ hoặc một tài nguyên, và giải phóng những gì một thư viện trả về qua con trỏ thô bằng hàm riêng của thư viện đó.',
    'What the collector frees': 'Những gì bộ thu gom rác giải phóng',
    'Where the runtime has `FinalizationRegistry` (browsers, on the page thread and in a worker; Node.js, in wasm and Node-API builds; React Native 0.88 and later), the collector frees:':
        'Khi runtime có `FinalizationRegistry` (trình duyệt, trên thread của trang và trong worker; Node.js, trong bản build wasm và Node-API; React Native 0.88 trở lên), bộ thu gom rác giải phóng:',
    'an instance of a C++ class made with `new`, which C++ holds through a `std::shared_ptr`;':
        'một instance của class C++ được tạo bằng `new`, mà C++ giữ qua một `std::shared_ptr`;',
    'a value a function or a method returns, a struct, a class or a `std::vector`, which crosses as a copy;':
        'một giá trị mà hàm hoặc phương thức trả về, một struct, một class hoặc một `std::vector`, được chuyển qua dưới dạng bản sao;',
    'a vector `toVector` builds, and an instance of a Rust struct made with `new`;':
        'một vector do `toVector` tạo, và một instance của struct Rust được tạo bằng `new`;',
    "in worker mode, the worker's object behind each handle the main thread lets go of. A vector the worker returns arrives as a plain array, and its C++ copy is freed as it crosses.":
        'ở chế độ worker, object của worker đằng sau mỗi handle mà main thread buông ra. Một vector mà worker trả về đến dưới dạng mảng thường, và bản sao C++ của nó được giải phóng khi chuyển qua.',
    "The collector runs when it chooses, and it weighs only a handle's small JavaScript object, not the C++ memory behind it. Call `.delete()` on an object that holds a lot of memory or a resource, and on objects made in a loop; the handle cannot be used after it. On React Native before 0.88, whose Hermes engine has no `FinalizationRegistry`, `.delete()` is the only way to free an object.":
        'Bộ thu gom rác chạy khi nó muốn, và nó chỉ tính đến object JavaScript nhỏ của handle, không tính bộ nhớ C++ đằng sau. Hãy gọi `.delete()` trên object giữ nhiều bộ nhớ hoặc một tài nguyên, và trên các object được tạo trong vòng lặp; handle không dùng được sau đó. Trên React Native trước 0.88, có engine Hermes không có `FinalizationRegistry`, `.delete()` là cách duy nhất để giải phóng một object.',
    'What stays with C++': 'Những gì C++ giữ lại',
    "An object a function returns through a raw pointer (`T *`): the instance points at it and frees nothing, and nor does a `NativePointer` handle for memory a library returns ([rule 1](/reference/bindings/cpp/#1-pointers-cross-as-handles-const-char-as-strings)). Free that memory with the library's own function. A handle does free what crossbind allocated for it (`allocBuffer`, `allocPointer`, `allocString`, `cstring`).":
        'Một object mà hàm trả về qua con trỏ thô (`T *`): instance trỏ đến nó và không giải phóng gì, handle `NativePointer` cho bộ nhớ mà thư viện trả về cũng vậy ([quy tắc 1](/reference/bindings/cpp/#1-pointers-cross-as-handles-const-char-as-strings)). Hãy giải phóng bộ nhớ đó bằng hàm riêng của thư viện. Handle thì có giải phóng những gì crossbind đã cấp phát cho nó (`allocBuffer`, `allocPointer`, `allocString`, `cstring`).',
    'An object C++ keeps: a C++ function that stores an object it gets from JavaScript takes it as a `std::shared_ptr`, or the object goes when JavaScript lets go of it.':
        'Một object mà C++ giữ: một hàm C++ lưu object nhận từ JavaScript phải nhận nó dưới dạng `std::shared_ptr`, nếu không object sẽ mất khi JavaScript buông nó ra.',
    'The handle a mutable global arrives as ([rule 10](/reference/bindings/cpp/#10-macros-variadic-functions-and-mutable-globals-bind-when-the-app-imports-them-by-name)): the module keeps it while it runs, so letting go of it frees nothing.':
        'Handle của một biến toàn cục có thể thay đổi ([quy tắc 10](/reference/bindings/cpp/#10-macros-variadic-functions-and-mutable-globals-bind-when-the-app-imports-them-by-name)): module giữ nó trong khi chạy, nên buông nó ra không giải phóng gì.',
    'Pointers into an object': 'Con trỏ vào bên trong object',
    "A pointer a method or a field hands out can point into the object it came from: a raw pointer or a reference to an object that cannot be copied, a member behind a `std::unique_ptr`, the object itself from a fluent call, or a `NativePointer` into its memory. The pointer's handle keeps that object alive, so the object goes once nothing reaches either handle, and `.delete()` on the object's own handle frees it only after the pointer's handle goes too:":
        'Một con trỏ mà phương thức hoặc field trao ra có thể trỏ vào bên trong object mà nó xuất phát: một con trỏ thô hoặc tham chiếu đến một object không thể sao chép, một thành viên nằm sau `std::unique_ptr`, chính object đó từ một lời gọi fluent, hoặc một `NativePointer` vào bộ nhớ của nó. Handle của con trỏ giữ object đó tồn tại, nên object chỉ mất khi không còn gì tham chiếu đến cả hai handle, và `.delete()` trên handle riêng của object chỉ giải phóng nó sau khi handle của con trỏ cũng mất:',
    'A pointer a free function or a static method returns keeps nothing alive: hold the object it points into for as long as you use the pointer.':
        'Một con trỏ mà hàm tự do hoặc phương thức static trả về không giữ gì tồn tại: hãy giữ object mà nó trỏ vào trong suốt thời gian bạn dùng con trỏ.',
    'Files, sockets and other resources': 'File, socket và các tài nguyên khác',
    'A C++ class that wraps a file, a GPU buffer or a socket releases it in its destructor (RAII), so `.delete()` closes it at once:':
        'Một class C++ bọc một file, một buffer GPU hoặc một socket sẽ giải phóng nó trong destructor (RAII), nên `.delete()` đóng nó ngay lập tức:',
    'Reference cycles': 'Tham chiếu vòng',
    "Handles follow JavaScript's rules. A handle of a C++ `shared_ptr` held by a closure that the same object keeps makes a cycle the collector does not break: capture no such handle in a long-lived closure, or break the cycle when you are done. The full rules of pointers and handles: [C++ types](/reference/bindings/cpp/).":
        'Handle tuân theo quy tắc của JavaScript. Một handle của `shared_ptr` C++ được giữ bởi một closure mà chính object đó giữ sẽ tạo một vòng mà bộ thu gom rác không phá được: đừng giữ handle như vậy trong một closure sống lâu, hoặc hãy phá vòng khi bạn dùng xong. Toàn bộ quy tắc về con trỏ và handle: [Kiểu C++](/reference/bindings/cpp/).',
};
