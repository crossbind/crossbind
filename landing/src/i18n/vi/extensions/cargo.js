// The cargo extension's page, its README (extensions/cargo/README.md), in Vietnamese, keyed by its English.
export default {
    cargo: 'cargo',
    "Crates from crates.io, which a project's Rust uses and imports with the `cargo:` prefix, as `cargo:uuid`.":
        'Các crate từ crates.io mà mã Rust của một dự án dùng và import với tiền tố `cargo:`, như `cargo:uuid`.',
    npm: 'npm',
    Source: 'Mã nguồn',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the crates the project uses:":
        'Lệnh này cài nó bằng trình quản lý package của dự án và khai báo nó trong `crossbind.config.js`, nơi nó nhận các crate mà dự án dùng:',
    Use: 'Cách dùng',
    "A crate takes a version as text, as Cargo.toml does (`'0.10'`, never `0.1`), or `{ version, features, defaultFeatures }`. A library may declare crates too: the build takes each crate once, at the version the project declares, else the highest one caret meets, with every feature any of them turns on. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) has the three ways to import Rust and the license rows.":
        "Một crate nhận phiên bản dưới dạng văn bản, như Cargo.toml (`'0.10'`, không bao giờ là `0.1`), hoặc `{ version, features, defaultFeatures }`. Một thư viện cũng có thể khai báo crate: bản build lấy mỗi crate một lần, ở phiên bản dự án khai báo, nếu không thì ở phiên bản cao nhất mà caret chấp nhận, cùng mọi feature mà bất kỳ khai báo nào bật. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) có ba cách import Rust và các dòng giấy phép.",
};
