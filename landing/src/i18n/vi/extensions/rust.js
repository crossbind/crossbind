// The rust extension's page, its README (extensions/rust/README.md), in Vietnamese, keyed by its English.
export default {
    rust: 'rust',
    'Rust, as crossbind binds it: `.rs` files, the crates `@crossbind/extension-cargo` declares, `cargo:` imports and cargo packages.':
        'Rust theo cách crossbind đưa sang JavaScript: file `.rs`, các crate mà `@crossbind/extension-cargo` khai báo, import `cargo:` và package cargo.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind có sẵn nó dưới dạng dependency: không cần cài đặt hay khai báo gì.',
    Use: 'Cách dùng',
    '[The guide](/guide/rust/) has the three ways to import Rust, and the reference [what plain Rust maps to](/reference/bindings/rust/) and [the license rows](/reference/extension-options/rust/#licenses).':
        '[Hướng dẫn](/guide/rust/) có ba cách import Rust, còn tài liệu tham khảo có [những gì Rust thuần được ánh xạ sang](/reference/bindings/rust/) và [các dòng giấy phép](/reference/extension-options/rust/#licenses).',
    Platforms: 'Nền tảng',
    "Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows; `platforms: ['wasi']` skips Rust. A build in a toolchain image runs Rust's tool image beside it, and iOS and macOS builds, as every build under `RUNNER=local`, use the Rust on your machine. [The guide](/guide/rust/#setup) says what that takes.":
        "Bản build web, Android và iOS, và addon Node.js cho Linux, macOS và Windows; `platforms: ['wasi']` bỏ qua Rust. Một bản build trong image toolchain chạy image công cụ của Rust bên cạnh nó, còn bản build iOS và macOS, như mọi bản build dưới `RUNNER=local`, dùng Rust trên máy của bạn. [Hướng dẫn](/guide/rust/#setup) nêu những gì cần có.",
    "Only crossbind's own extensions give a language, so no extension `crossbind.config.js` lists takes this one's place.":
        'Chỉ các extension của chính crossbind mới cung cấp ngôn ngữ, nên không extension nào mà `crossbind.config.js` khai báo thế chỗ được extension này.',
    'A `.rs` file under `src/native` binds as it is. Crates come from `cargo({ … })`:':
        'Một file `.rs` trong `src/native` dùng được trong JavaScript ngay như vậy. Các crate đến từ `cargo({ … })`:',
};
