// The rust extension's page, its README (extensions/rust/README.md), in Vietnamese, keyed by its English.
export default {
    rust: 'rust',
    'Rust, as crossbind binds it: `.rs` files, the crates [`@crossbind/extension-cargo`](../cargo/README.md) declares, `cargo:` imports and cargo packages.':
        'Rust theo cách crossbind đưa sang JavaScript: file `.rs`, các crate mà [`@crossbind/extension-cargo`](../cargo/README.md) khai báo, import `cargo:` và package cargo.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind có sẵn nó dưới dạng dependency: không cần cài đặt hay khai báo gì.',
    Use: 'Cách dùng',
    '[rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) has the three ways to import Rust, what plain Rust maps to and the license rows.':
        '[rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) có ba cách import Rust, những gì Rust thuần được ánh xạ sang và các dòng giấy phép.',
    Platforms: 'Nền tảng',
    "Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows; `platform: 'wasi'` skips Rust. A build in a toolchain image runs Rust's tool image beside it, and iOS and macOS builds, as every build under `RUNNER=LOCAL`, use the Rust on your machine. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#requirement) says what that takes.":
        "Bản build web, Android và iOS, và addon Node.js cho Linux, macOS và Windows; `platform: 'wasi'` bỏ qua Rust. Một bản build trong image toolchain chạy image công cụ của Rust bên cạnh nó, còn bản build iOS và macOS, như mọi bản build dưới `RUNNER=LOCAL`, dùng Rust trên máy của bạn. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#requirement) nêu những gì cần có.",
    "Only crossbind's own extensions give a language, so no extension `crossbind.config.js` lists takes this one's place.":
        'Chỉ các extension của chính crossbind mới cung cấp ngôn ngữ, nên không extension nào mà `crossbind.config.js` khai báo thế chỗ được extension này.',
    'A `.rs` file under `src/native` binds as it is. Crates come from `cargo({ … })`:':
        'Một file `.rs` trong `src/native` dùng được trong JavaScript ngay như vậy. Các crate đến từ `cargo({ … })`:',
};
