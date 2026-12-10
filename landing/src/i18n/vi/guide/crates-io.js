// The guide's "crates.io" page (src/guide/pages/crates-io.js) in Vietnamese, keyed by its English.
export default {
    'crates.io': 'crates.io',
    'Import a Rust crate from crates.io into JavaScript with the cargo: scheme, without writing Rust.':
        'Import một crate Rust từ crates.io vào JavaScript bằng scheme cargo:, không cần viết Rust.',
    "Declare a crate in `cargo({ … })` in `crossbind.config.js` and import it with the `cargo:` prefix. crossbind reads the crate's sources and generates the bridge: you write no Rust and no glue.":
        'Khai báo một crate trong `cargo({ … })` trong `crossbind.config.js` và import nó với tiền tố `cargo:`. crossbind đọc mã nguồn của crate và tạo cầu nối: bạn không viết Rust hay mã kết nối nào.',
    'What you need': 'Những gì bạn cần',
    'The same as for [Rust](/guide/rust/#setup): with the default Docker runner, you need Rust on your machine only for iOS and macOS builds. The first build of a crate needs the network to reach crates.io.':
        'Giống như với [Rust](/guide/rust/#setup): với runner Docker mặc định, bạn chỉ cần Rust trên máy cho bản build iOS và macOS. Lần build đầu tiên của một crate cần mạng để truy cập crates.io.',
    'Declare the crate': 'Khai báo crate',
    '`crossbind add @crossbind/extension-cargo` installs cargo, which brings Rust, and lists it. Declare crates in its call: the key is the crate name; the value is a version requirement, as a `Cargo.toml` writes one, or `{ version, features, defaultFeatures }`.':
        '`crossbind add @crossbind/extension-cargo` cài cargo, thứ mang theo Rust, và khai báo nó. Khai báo crate trong lời gọi của nó: khóa là tên crate; giá trị là một yêu cầu phiên bản, như cách `Cargo.toml` viết, hoặc `{ version, features, defaultFeatures }`.',
    'Import it': 'Import nó',
    'The prefix keeps a crate apart from an npm package of the same name, as `node:` does. One `initNative()` binds every module. Importing a crate that `cargo({ … })` does not declare fails the build.':
        'Tiền tố giữ cho một crate tách biệt với một package npm cùng tên, như `node:` làm. Một lời gọi `initNative()` tạo binding cho mọi module. Import một crate mà `cargo({ … })` không khai báo sẽ làm bản build lỗi.',
    'In a browser the module runs in a worker by default, so each call returns a promise ([Browser](/guide/browser/#runtime)). Node.js without a bundler resolves `cargo:` imports through the hooks `crossbind build -e node` writes ([Node.js](/guide/node/)).':
        'Trong trình duyệt, theo mặc định module chạy trong một worker, nên mỗi lời gọi trả về một promise ([Trình duyệt](/guide/browser/#runtime)). Node.js không có bundler resolve các import `cargo:` qua các hook mà `crossbind build -e node` ghi ra ([Node.js](/guide/node/)).',
    'Two crates may export the same name, as `semver::Version` and `uuid::Version` do. Import each from its `cargo:` module and rename with `as`; on the module object `initNative()` resolves to, they have prefixed names.':
        'Hai crate có thể export cùng một tên, như `semver::Version` và `uuid::Version`. Hãy import từng cái từ module `cargo:` của nó và đổi tên bằng `as`; trên object module mà `initNative()` resolve thành, chúng có tên kèm tiền tố.',
    'One module at a time': 'Mỗi lần một module',
    'A crate that keeps its API in modules is imported one public module at a time, with `/` between the crate and each module level. xxhash-rust exports nothing from its root:':
        'Một crate giữ API của nó trong các module được import từng module công khai một, với `/` giữa crate và mỗi cấp module. xxhash-rust không export gì từ thư mục gốc của nó:',
    'The module must be public all the way from the crate root and enabled by the features you declare; an inline `mod x { ... }` block cannot be imported. All imports of one crate share one bridge, so a type is the same JavaScript class whichever module you reach it through.':
        'Module phải công khai suốt từ thư mục gốc của crate và được bật bởi các feature bạn khai báo; một khối `mod x { ... }` inline không import được. Mọi import của một crate dùng chung một cầu nối, nên một kiểu luôn là cùng một class JavaScript dù bạn đến nó qua module nào.',
    'Through your own .rs file': 'Qua file .rs của riêng bạn',
    'A declared crate is also a dependency of your `.rs` files in `src/native`. Write a small Rust surface over it to reach an API that does not bind as it is, such as a generic one. See [Rust](/guide/rust/#local-rs).':
        'Một crate đã khai báo cũng là dependency của các file `.rs` của bạn trong `src/native`. Hãy viết một lớp Rust nhỏ bao quanh nó để dùng một API không có binding nguyên như vậy, như một API generic. Xem [Rust](/guide/rust/#local-rs).',
    'What binds': 'Những gì có binding',
    "crossbind reads the crate's own sources, following its `mod` trees, `pub use` re-exports and modules declared inside macros, with the features you enabled. An item behind a disabled feature does not bind, and one that only some targets compile (`target_arch`, `target_os`) is left out everywhere, so one bridge builds on every platform.":
        'crossbind đọc chính mã nguồn của crate, theo các cây `mod`, các re-export `pub use` và các module được khai báo bên trong macro, với các feature bạn đã bật. Một mục nằm sau một feature bị tắt sẽ không dùng được trong JavaScript, và một mục chỉ một số target biên dịch (`target_arch`, `target_os`) sẽ bị bỏ qua ở mọi nơi, để một cầu nối build được trên mọi nền tảng.',
    'Types map as on the [Rust](/guide/rust/#mapping) page. A crate whose API is generic, or that only re-exports other crates, may have nothing to bind; the build then warns.':
        'Các kiểu được ánh xạ như trên trang [Rust](/guide/rust/#mapping). Một crate có API generic, hoặc chỉ re-export các crate khác, có thể không có gì để tạo binding; khi đó bản build sẽ cảnh báo.',
    'Where it builds': 'Nơi nó được build',
    'Crates download into `~/.crossbind/cache/cargo`, which every project shares, and build for:':
        'Các crate được tải về `~/.crossbind/cache/cargo`, dùng chung cho mọi dự án, và được build cho:',
    'WebAssembly, wasm32, `st` and `mt`.': 'WebAssembly, wasm32, `st` và `mt`.',
    'React Native on Android and iOS.': 'React Native trên Android và iOS.',
    'Node.js addons for macOS, Linux (glibc and musl) and Windows.':
        'Addon Node.js cho macOS, Linux (glibc và musl) và Windows.',
    'Versions and the lockfile': 'Phiên bản và lockfile',
    "The value becomes the crate's line in a generated `Cargo.toml`, so Cargo's rules apply: `'1'` accepts any 1.x release, and `features` and `default-features` work in the inline table.":
        "Value trở thành dòng của crate trong một `Cargo.toml` được tạo ra, nên các quy tắc của Cargo được áp dụng: `'1'` chấp nhận mọi bản phát hành 1.x, và `features` cùng `default-features` hoạt động trong inline table.",
    'The first build writes `crossbind.cargo.lock` next to `crossbind.config.js`. It pins every crate the build links, dependencies included: commit it. Later builds follow it; delete it to resolve every version again.':
        'Lần build đầu tiên ghi `crossbind.cargo.lock` bên cạnh `crossbind.config.js`. Nó ghim mọi crate mà bản build link, kể cả dependency: hãy commit nó. Các lần build sau tuân theo nó; xóa nó để resolve lại mọi phiên bản.',
    TypeScript: 'TypeScript',
    "Each `cargo:` import is typed by an ambient module, `declare module 'cargo:uuid'`, under `.crossbind/rust-crates/types/`, which `@crossbind/typescript-config` includes. A tsconfig that defines its own `include` replaces that list rather than adding to it, so keep the folder in yours:":
        "Mỗi import `cargo:` có kiểu dữ liệu nhờ một ambient module, `declare module 'cargo:uuid'`, dưới `.crossbind/rust-crates/types/`, thư mục mà `@crossbind/typescript-config` bao gồm. Một tsconfig tự định nghĩa `include` sẽ thay thế danh sách đó thay vì bổ sung vào, nên hãy giữ thư mục này trong tsconfig của bạn:",
    "For worker mode, set `dts: 'promise'`; see [Runtime API](/reference/js/init-native/#types).":
        "Với chế độ worker, hãy đặt `dts: 'promise'`; xem [Runtime API](/reference/js/init-native/#types).",
    Limits: 'Giới hạn',
    'No WASI builds: there is no `wasm32-wasip3` Rust target yet.':
        'Không có bản build WASI: chưa có target Rust `wasm32-wasip3`.',
    'In React Native, Metro learns `cargo:<crate>/<module>` imports by scanning your sources when it starts, so a specifier assembled at run time, or written in a package outside the app, fails at first and is found from the next Metro start.':
        'Trong React Native, Metro biết các import `cargo:<crate>/<module>` bằng cách quét mã nguồn của bạn khi nó khởi động, nên một đường dẫn import được ghép lúc chạy, hoặc được viết trong một package nằm ngoài ứng dụng, sẽ lỗi lần đầu và được tìm thấy từ lần khởi động Metro tiếp theo.',
};
