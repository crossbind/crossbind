// The reference's "Module" page (src/reference/pages/js/module.js) in Vietnamese, keyed by its English.
export default {
    Module: 'Module',
    'The object initNative resolves with: its bound names and its helpers.':
        'Object mà initNative resolve với: các tên có binding và các hàm hỗ trợ của nó.',
    'What `initNative()` resolves with: the bound functions and classes, and helpers to move data and files in and out.':
        'Những gì `initNative()` resolve với: các hàm và class có binding, và các hàm hỗ trợ để đưa dữ liệu và file vào và ra.',
    'The promise of `initNative()` resolves to the module: the bound classes, functions, enums and constants, the same values the named imports get, with these helpers. In a wasm build it is the Emscripten module.':
        'Promise của `initNative()` resolve thành module: các class, hàm, enum và hằng số có binding, cùng các giá trị mà import theo tên nhận được, kèm các hàm hỗ trợ này. Trong bản build wasm, nó là module Emscripten.',
    Helpers: 'Hàm hỗ trợ',
    'Returns a bound `std::vector` as an array. Every runtime.':
        'Trả về một `std::vector` có binding dưới dạng mảng. Mọi runtime.',
    'Returns an array as a bound vector; takes the class or its name. Every runtime.':
        'Trả về một mảng dưới dạng vector có binding; nhận class hoặc tên của nó. Mọi runtime.',
    'The Emscripten virtual file system, as `FS.mkdir` and `FS.writeFile`, in memory on the edge. Wasm builds only: browser, Node.js and edge. In an `st` build it does not reach `/opfs`, which C++ and the helpers below do.':
        'Hệ thống file ảo của Emscripten, như `FS.mkdir` và `FS.writeFile`, nằm trong bộ nhớ trên edge. Chỉ bản build wasm: trình duyệt, Node.js và edge. Trong bản build `st`, nó không tới được `/opfs`; C++ và các hàm hỗ trợ bên dưới thì tới được.',
    'A file as a `Uint8Array`. Browser and Node.js wasm builds.':
        'Một file dưới dạng `Uint8Array`. Bản build wasm cho trình duyệt và Node.js.',
    'Every file under `start`, as `[{ path, size }]`. Browser and Node.js wasm builds.':
        'Mọi file dưới `start`, dạng `[{ path, size }]`. Bản build wasm cho trình duyệt và Node.js.',
    "`'/opfs'` or `'/memfs'`, as the options say. Browser only.":
        "`'/opfs'` hoặc `'/memfs'`, theo các tùy chọn. Chỉ trình duyệt.",
    'Checks a path, and moves it to `/memfs` where OPFS is not available. Browser only.':
        'Kiểm tra một đường dẫn, và chuyển nó sang `/memfs` ở nơi không có OPFS. Chỉ trình duyệt.',
    'Makes a new folder, `<start>/<app>/automounted/<random>`, with its parents, and returns its path. Browser only.':
        'Tạo một thư mục mới, `<start>/<app>/automounted/<random>`, cùng các thư mục cha, và trả về đường dẫn của nó. Chỉ trình duyệt.',
    'Streams `File` objects, as an `<input type=file>` gives them, into the file system, under `parent` or else a `getRandomPath()`, and resolves with the path of each. Browser only; see [Files](/guide/files/).':
        'Ghi dần các object `File`, như một `<input type=file>` đưa ra, vào hệ thống file, dưới `parent` hoặc nếu không thì dưới một `getRandomPath()`, và resolve với đường dẫn của từng file. Chỉ trình duyệt; xem [File](/guide/files/).',
    Calls: 'Lời gọi',
    'Where C++ takes a `std::vector`, a plain array converts on every call in worker mode. Elsewhere it converts only for functions and constructors, so pass `toVector(...)` to a method.':
        'Ở nơi C++ nhận một `std::vector`, một mảng thông thường được chuyển đổi trong mọi lời gọi ở chế độ worker. Ở nơi khác nó chỉ được chuyển đổi cho hàm và constructor, nên hãy truyền `toVector(...)` cho phương thức.',
    'A module that binds a pointer also exports the pointer helpers (`cstring`, `allocBuffer`, `readBuffer` and the rest); see [C++](/guide/cpp/#pointers). Every header module also exports `AllSymbols`, the started module itself; importing it binds every function of that header.':
        'Một module tạo binding cho con trỏ cũng export các hàm hỗ trợ con trỏ (`cstring`, `allocBuffer`, `readBuffer` và các hàm khác); xem [C++](/guide/cpp/#pointers). Mọi module file header cũng export `AllSymbols`, chính module đã khởi động; import nó sẽ tạo binding cho mọi hàm của file header đó.',
    'A C++ exception thrown by a call reaches JavaScript as an `Error`; see [Exceptions](/guide/cpp/#exceptions).':
        'Một exception C++ được throw bởi một lời gọi sẽ đến JavaScript dưới dạng `Error`; xem [Exception](/guide/cpp/#exceptions).',
    'In [worker mode](/reference/js/init-native/#worker) the module is a proxy of the one in the worker, and so is each bound object. Every call returns a promise, even where the C++ is synchronous, and `toArray` takes a returned vector as on the page thread.':
        'Trong [chế độ worker](/reference/js/init-native/#worker), module là proxy của module trong worker, và mỗi object có binding cũng vậy. Mọi lời gọi đều trả về một promise, kể cả khi code C++ là đồng bộ, và `toArray` nhận một vector được trả về như trên thread của trang.',
};
