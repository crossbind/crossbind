// The rust extension's page, its README (extensions/rust/README.md), in Turkish, keyed by its English.
export default {
    rust: 'rust',
    'Rust, as crossbind binds it: `.rs` files, the crates `@crossbind/extension-cargo` declares, `cargo:` imports and cargo packages.':
        "crossbind'ın JavaScript'e açtığı haliyle Rust: `.rs` dosyaları, `@crossbind/extension-cargo` uzantısının bildirdiği crate'ler, `cargo:` içe aktarmaları ve cargo paketleri.",
    npm: 'npm',
    Source: 'Kaynak',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind onu bağımlılık olarak içerir: kurulacak ya da listelenecek bir şey yoktur.',
    Use: 'Kullanım',
    '[The guide](/guide/rust/) has the three ways to import Rust, and the reference [what plain Rust maps to](/reference/bindings/rust/) and [the license rows](/reference/extension-options/rust/#licenses).':
        "Rust'ı içe aktarmanın üç yolu [rehberde](/guide/rust/); referansta da [sade Rust'ın neye karşılık geldiği](/reference/bindings/rust/) ve [lisans satırları](/reference/extension-options/rust/#licenses).",
    Platforms: 'Platformlar',
    "Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows; `platforms: ['wasi']` skips Rust. A build in a toolchain image runs Rust's tool image beside it, and iOS and macOS builds, as every build under `RUNNER=local`, use the Rust on your machine. [The guide](/guide/rust/#setup) says what that takes.":
        "Web, Android ve iOS derlemeleri ile Linux, macOS ve Windows için Node.js eklentileri; `platforms: ['wasi']` Rust'ı atlar. Araç zinciri imajında yapılan bir derleme, Rust'ın araç imajını yanında çalıştırır; iOS ve macOS derlemeleri ise `RUNNER=local` altındaki her derleme gibi makinenizdeki Rust'ı kullanır. Bunun neler gerektirdiğini [rehber](/guide/rust/#setup) söyler.",
    "Only crossbind's own extensions give a language, so no extension `crossbind.config.js` lists takes this one's place.":
        "Bir dili yalnızca crossbind'ın kendi uzantıları verir; bu yüzden `crossbind.config.js` içinde listelenen hiçbir uzantı bunun yerine geçmez.",
    'A `.rs` file under `src/native` binds as it is. Crates come from `cargo({ … })`:':
        "`src/native` altındaki bir `.rs` dosyası olduğu gibi JavaScript'e açılır. Crate'ler `cargo({ … })` çağrısından gelir:",
};
