// The guide's "Rust" page (src/guide/pages/rust.js) in Vietnamese, keyed by its English.
export default {
    Rust: 'Rust',
    'Write Rust next to your C++ and import a .rs file from JavaScript, the way you import a header.':
        'Viết Rust bên cạnh code C++ và import một file .rs từ JavaScript, như cách bạn import một file header.',
    'Rust binds the way a C++ header does: `struct`s, `impl` blocks and `pub fn`s become classes and functions, with no macros or glue to write. Write the file next to your other native sources and import it.':
        'Rust tạo binding theo cách một file header C++ làm: các `struct`, khối `impl` và `pub fn` trở thành class và hàm, không cần viết macro hay code kết nối. Hãy viết file bên cạnh các mã nguồn native khác và import nó.',
    Setup: 'Thiết lập',
    'With the default Docker runner, builds for the web, Android, Linux and Windows need no Rust on your machine: cargo runs in the toolchain image. iOS and macOS builds run cargo on your Mac, as every build does under `RUNNER=LOCAL`, so those need `cargo` and the platform targets. Unchanged code does not rebuild.':
        'Với runner Docker mặc định, các bản build cho web, Android, Linux và Windows không cần Rust trên máy của bạn: cargo chạy trong image toolchain. Bản build iOS và macOS chạy cargo trên máy Mac của bạn, như mọi bản build dưới `RUNNER=LOCAL`, nên chúng cần `cargo` và các target của nền tảng. Code không thay đổi thì không build lại.',
    'The binding layer is one dev dependency. The Vite, Rollup, Webpack and React Native plugins already bring it, so most projects have it:':
        'Tầng binding là một dev dependency. Các plugin Vite, Rollup, Webpack và React Native đã mang theo nó, nên phần lớn dự án đã có sẵn:',
    'Two limits': 'Hai giới hạn',
    "`platform: 'wasi'` skips Rust: there is no `wasm32-wasip3` Rust target yet. And under `RUNNER=LOCAL`, the wasm `mt` runtime needs a std built with atomics: with the pinned `rustc`, crossbind downloads one; with any other, it rebuilds std on nightly, which needs `rustup toolchain install nightly --component rust-src` once.":
        "`platform: 'wasi'` bỏ qua Rust: chưa có target Rust `wasm32-wasip3`. Và dưới `RUNNER=LOCAL`, runtime wasm `mt` cần một std được build với atomics: với `rustc` được ghim, crossbind tải về một bản; với bất kỳ phiên bản nào khác, nó build lại std trên nightly, việc này cần chạy `rustup toolchain install nightly --component rust-src` một lần.",
    'Import a .rs file': 'Import một file .rs',
    'Write Rust next to your C++ in `src/native` and import the file like a header:':
        'Viết Rust bên cạnh code C++ trong `src/native` và import file như một file header:',
    "The bridge reads that file's public items. Crates the file uses go in `packages.cargo` in `crossbind.config.js`, the same map that lets you import a crate directly ([crates.io](/guide/crates-io/)):":
        'Bridge đọc các mục công khai của file đó. Các crate mà file dùng được đặt trong `packages.cargo` của `crossbind.config.js`, cũng chính map cho phép bạn import trực tiếp một crate ([crates.io](/guide/crates-io/)):',
    'What plain Rust maps to': 'Rust thuần được ánh xạ sang gì',
    JavaScript: 'JavaScript',
    '`struct` + `impl` methods': '`struct` + các phương thức `impl`',
    'class with methods (`Type::new` becomes the constructor)':
        'class có phương thức (`Type::new` trở thành constructor)',
    '`&str` / `&String` parameters, `String` returns': 'tham số `&str` / `&String`, giá trị trả về `String`',
    strings: 'chuỗi',
    '`i32` / `f64` / `bool`': '`i32` / `f64` / `bool`',
    'number / boolean': 'number / boolean',
    '`i64` / `u64`': '`i64` / `u64`',
    '`BigInt`, both directions': '`BigInt`, theo cả hai chiều',
    '`null` / `undefined` ↔ `None`': '`null` / `undefined` ↔ `None`',
    '`Result<T, E>` returns': 'giá trị trả về `Result<T, E>`',
    'throws an `Error` on `Err`': 'throw một `Error` khi là `Err`',
    'free `pub fn`': '`pub fn` tự do',
    'plain exported function': 'hàm được export thông thường',
    '`&OtherClass` parameters': 'tham số `&OtherClass`',
    "pass the other class's instance": 'truyền instance của class kia',
    'real JS values, deep-copied at the boundary': 'giá trị JS thật, được sao chép sâu tại ranh giới',
    'shared ownership across several JS handles': 'sở hữu chung giữa nhiều handle JS',
    '`embind_rs::JsValue` / `JsFunction`': '`embind_rs::JsValue` / `JsFunction`',
    'live JS values by identity, and callbacks into JS': 'giá trị JS sống theo định danh, và callback vào JS',
    'Slices, collections, serde types and `std::io` streams are in the [full table](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to). A function the bridge cannot carry, such as one with more than six parameters (seven for `new`), is left out.':
        'Slice, collection, kiểu serde và stream `std::io` có trong [bảng đầy đủ](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to). Một hàm mà cầu nối không chuyển tải được, như hàm có hơn sáu tham số (bảy với `new`), sẽ bị bỏ qua.',
    'JsValue and JsFunction need a synchronous runtime': 'JsValue và JsFunction cần một runtime đồng bộ',
    'They work on React Native, in a Node.js addon, and in wasm `st` on the page thread (`useWorker: false` in a browser). Behind a worker, the browser default, use `serde_json::Value`: functions cannot cross and identity is lost.':
        'Chúng hoạt động trên React Native, trong addon Node.js, và trong wasm `st` trên thread của trang (`useWorker: false` trên trình duyệt). Phía sau một worker, mặc định trên trình duyệt, hãy dùng `serde_json::Value`: hàm không đi qua được và định danh bị mất.',
    "A panic reaches JavaScript as an `Error` with the panic message. Treat it as a crash: on wasm the instance is unusable afterwards, so start a fresh module. A wasm build that links Rust gets a 1 MiB stack instead of Emscripten's 64 KiB; for more, set `-sSTACK_SIZE` in `targetSpecs` `binary.emccFlags`.":
        'Một panic đến JavaScript dưới dạng `Error` kèm thông báo của panic. Hãy coi nó như một lần crash: trên wasm, instance không dùng được nữa sau đó, nên hãy khởi động một module mới. Một bản build wasm có link Rust nhận stack 1 MiB thay vì 64 KiB của Emscripten; để có nhiều hơn, hãy đặt `-sSTACK_SIZE` trong `binary.emccFlags` của `targetSpecs`.',
    'To ship Rust for other projects to install, publish the crate as a package: see [Publishing packages](/guide/publishing/#rust).':
        'Để phát hành Rust cho các dự án khác cài, hãy phát hành crate dưới dạng package: xem [Phát hành package](/guide/publishing/#rust).',
    TypeScript: 'TypeScript',
    'A `.rs` import is typed like a header, through `@crossbind/typescript-config`; set it up as in [Runtime API](/guide/runtime-api/#types).':
        'Một import `.rs` có kiểu dữ liệu như một file header, qua `@crossbind/typescript-config`; hãy thiết lập như trong [Runtime API](/guide/runtime-api/#types).',
};
