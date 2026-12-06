// The rust extension's page, its README (extensions/rust/README.md), in Turkish, keyed by its English.
export default {
    rust: 'rust',
    'Rust, as crossbind binds it: `.rs` files, the crates [`@crossbind/extension-cargo`](../cargo/README.md) declares, `cargo:` imports and cargo packages.':
        "crossbind'ın JavaScript'e açtığı haliyle Rust: `.rs` dosyaları, [`@crossbind/extension-cargo`](../cargo/README.md) uzantısının bildirdiği crate'ler, `cargo:` içe aktarmaları ve cargo paketleri.",
    npm: 'npm',
    Source: 'Kaynak',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind onu bağımlılık olarak içerir: kurulacak ya da listelenecek bir şey yoktur.',
    Use: 'Kullanım',
    '[rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) has the three ways to import Rust, what plain Rust maps to and the license rows.':
        "Rust'ı içe aktarmanın üç yolu, sade Rust'ın neye karşılık geldiği ve lisans satırları [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) içinde.",
    Platforms: 'Platformlar',
    "Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows; `platform: 'wasi'` skips Rust. A build in a toolchain image runs Rust's tool image beside it, and iOS and macOS builds, as every build under `RUNNER=LOCAL`, use the Rust on your machine. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#requirement) says what that takes.":
        "Web, Android ve iOS derlemeleri ile Linux, macOS ve Windows için Node.js eklentileri; `platform: 'wasi'` Rust'ı atlar. Araç zinciri imajında yapılan bir derleme, Rust'ın araç imajını yanında çalıştırır; iOS ve macOS derlemeleri ise `RUNNER=LOCAL` altındaki her derleme gibi makinenizdeki Rust'ı kullanır. Bunun neler gerektirdiğini [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#requirement) söyler.",
    "Only crossbind's own extensions give a language, so no extension `crossbind.config.js` lists takes this one's place.":
        "Bir dili yalnızca crossbind'ın kendi uzantıları verir; bu yüzden `crossbind.config.js` içinde listelenen hiçbir uzantı bunun yerine geçmez.",
    'A `.rs` file under `src/native` binds as it is. Crates come from `cargo({ … })`:':
        "`src/native` altındaki bir `.rs` dosyası olduğu gibi JavaScript'e açılır. Crate'ler `cargo({ … })` çağrısından gelir:",
};
