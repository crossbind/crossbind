// The guide's "crates.io" page (src/guide/pages/crates-io.js) in Chinese (Taiwan), keyed by its English.
export default {
    'crates.io': 'crates.io',
    'Import a Rust crate from crates.io into JavaScript with the cargo: scheme, without writing Rust.':
        '用 cargo: 前綴把 crates.io 上的 Rust crate 匯入 JavaScript，不需要撰寫 Rust。',
    "Declare a crate in `cargo({ … })` in `crossbind.config.js` and import it with the `cargo:` prefix. crossbind reads the crate's sources and generates the bridge: you write no Rust and no glue.":
        '在 `crossbind.config.js` 的 `cargo({ … })` 中宣告一個 crate，並以 `cargo:` 前綴匯入它。crossbind 會讀取 crate 的原始碼並產生橋接層：你既不用寫 Rust，也不用寫黏合程式碼。',
    'What you need': '需要準備的環境',
    'The same as for [Rust](/guide/rust/#setup): with the default Docker runner, you need Rust on your machine only for iOS and macOS builds. The first build of a crate needs the network to reach crates.io.':
        '和 [Rust](/guide/rust/#setup) 相同：使用預設的 Docker 執行器時，只有 iOS 和 macOS 建置才需要在你的電腦上安裝 Rust。第一次建置某個 crate 時，需要連上網路存取 crates.io。',
    'Declare the crate': '宣告 crate',
    '`crossbind add @crossbind/extension-cargo` installs cargo, which brings Rust, and lists it. Declare crates in its call: the key is the crate name; the value is a version requirement, as a `Cargo.toml` writes one, or `{ version, features, defaultFeatures }`.':
        '`crossbind add @crossbind/extension-cargo` 會安裝 cargo（它會帶來 Rust）並把它列出。在它的呼叫中宣告 crate：鍵是 crate 名稱；值是版本需求，寫法與 `Cargo.toml` 相同，或是 `{ version, features, defaultFeatures }`。',
    'Import it': '匯入',
    'The prefix keeps a crate apart from an npm package of the same name, as `node:` does. One `initNative()` binds every module. Importing a crate that `cargo({ … })` does not declare fails the build.':
        '和 `node:` 一樣，這個前綴把 crate 與同名的 npm 套件區分開來。一次 `initNative()` 就能綁定所有模組。匯入 `cargo({ … })` 中未宣告的 crate 會讓建置失敗。',
    'In a browser the module runs in a worker by default, so each call returns a promise ([Browser](/guide/browser/#runtime)). Node.js without a bundler resolves `cargo:` imports through the hooks `crossbind build -e node` writes ([Node.js](/guide/node/)).':
        '在瀏覽器中，模組預設在 worker 中執行，因此每次呼叫都會回傳 Promise（[瀏覽器](/guide/browser/#runtime)）。不使用打包工具時，Node.js 會透過 `crossbind build -e node` 寫出的 hook 解析 `cargo:` 匯入（[Node.js](/guide/node/)）。',
    'Two crates may export the same name, as `semver::Version` and `uuid::Version` do. Import each from its `cargo:` module and rename with `as`; on the module object `initNative()` resolves to, they have prefixed names.':
        '兩個 crate 可能匯出相同的名稱，例如 `semver::Version` 和 `uuid::Version`。請從各自的 `cargo:` 模組分別匯入，並用 `as` 重新命名；在 `initNative()` 解析得到的模組物件上，它們會帶有前綴名稱。',
    'One module at a time': '一次一個模組',
    'A crate that keeps its API in modules is imported one public module at a time, with `/` between the crate and each module level. xxhash-rust exports nothing from its root:':
        '把 API 放在模組中的 crate，需要一次匯入一個公開模組，crate 與各層模組之間用 `/` 分隔。xxhash-rust 的根模組不匯出任何內容：',
    'The module must be public all the way from the crate root and enabled by the features you declare; an inline `mod x { ... }` block cannot be imported. All imports of one crate share one bridge, so a type is the same JavaScript class whichever module you reach it through.':
        '這個模組從 crate 根開始的每一層都必須是公開的，並且已由你宣告的 feature 啟用；內嵌的 `mod x { ... }` 區塊無法匯入。同一個 crate 的所有匯入共用一個橋接層，因此無論透過哪個模組存取，同一個型別都是同一個 JavaScript 類別。',
    'Through your own .rs file': '透過你自己的 .rs 檔案',
    'A declared crate is also a dependency of your `.rs` files in `src/native`. Write a small Rust surface over it to reach an API that does not bind as it is, such as a generic one. See [Rust](/guide/rust/#local-rs).':
        '宣告過的 crate 同時也是 `src/native` 中 `.rs` 檔案的依賴。若要使用無法直接綁定的 API（例如泛型 API），請在它之上撰寫一層簡單的 Rust 介面。請參閱 [Rust](/guide/rust/#local-rs)。',
    'What binds': '哪些內容會被綁定',
    "crossbind reads the crate's own sources, following its `mod` trees, `pub use` re-exports and modules declared inside macros, with the features you enabled. An item behind a disabled feature does not bind, and one that only some targets compile (`target_arch`, `target_os`) is left out everywhere, so one bridge builds on every platform.":
        'crossbind 會依你啟用的 feature 讀取 crate 自身的原始碼，沿著它的 `mod` 樹、`pub use` 重新匯出以及在巨集中宣告的模組進行查找。被停用的 feature 背後的項目不會被綁定；只在部分目標上編譯的項目（`target_arch`、`target_os`）在所有平台上都會被略過，這樣同一個橋接層才能在每個平台上建置。',
    'Types map as on the [Rust](/guide/rust/#mapping) page. A crate whose API is generic, or that only re-exports other crates, may have nothing to bind; the build then warns.':
        '型別的對應方式和 [Rust](/guide/rust/#mapping) 頁面相同。API 是泛型的 crate，或只重新匯出其他 crate 的 crate，可能沒有任何可綁定的內容；這時建置會發出警告。',
    'Where it builds': '可建置的平台',
    'Crates download into `~/.crossbind/cache/cargo`, which every project shares, and build for:':
        'crate 會下載到所有專案共用的 `~/.crossbind/cache/cargo` 中，並可建置為：',
    'WebAssembly, wasm32, `st` and `mt`.': 'WebAssembly（wasm32，`st` 和 `mt`）。',
    'React Native on Android and iOS.': 'Android 和 iOS 上的 React Native。',
    'Node.js addons for macOS, Linux (glibc and musl) and Windows.':
        '適用於 macOS、Linux（glibc 和 musl）和 Windows 的 Node.js 附加元件。',
    'Versions and the lockfile': '版本與鎖定檔',
    "The value becomes the crate's line in a generated `Cargo.toml`, so Cargo's rules apply: `'1'` accepts any 1.x release, and `features` and `default-features` work in the inline table.":
        "這個值會成為產生的 `Cargo.toml` 中該 crate 的那一行，所以適用 Cargo 的規則：`'1'` 接受任何 1.x 版本，內嵌表格中也可以使用 `features` 和 `default-features`。",
    'The first build writes `crossbind.cargo.lock` next to `crossbind.config.js`. It pins every crate the build links, dependencies included: commit it. Later builds follow it; delete it to resolve every version again.':
        '第一次建置會在 `crossbind.config.js` 旁寫入 `crossbind.cargo.lock`。它固定了建置所連結的每個 crate（包括依賴）：請提交它。之後的建置都會依照它；刪除它就能重新解析所有版本。',
    TypeScript: 'TypeScript',
    "Each `cargo:` import is typed by an ambient module, `declare module 'cargo:uuid'`, under `.crossbind/rust-crates/types/`, which `@crossbind/typescript-config` includes. A tsconfig that defines its own `include` replaces that list rather than adding to it, so keep the folder in yours:":
        "每個 `cargo:` 匯入的型別由 `.crossbind/rust-crates/types/` 下的環境模組宣告 `declare module 'cargo:uuid'` 提供，`@crossbind/typescript-config` 已包含這個目錄。自行定義 `include` 的 tsconfig 會取代而不是附加這個清單，所以請在你的設定中保留這個資料夾：",
    "For worker mode, set `dts: 'promise'`; see [Runtime API](/reference/js/init-native/#types).":
        "在 worker 模式下，請設定 `dts: 'promise'`；請參閱 [Runtime API](/reference/js/init-native/#types)。",
    Limits: '限制',
    'No WASI builds: there is no `wasm32-wasip3` Rust target yet.': '不支援 WASI 建置：目前還沒有 `wasm32-wasip3` 的 Rust target。',
    'In React Native, Metro learns `cargo:<crate>/<module>` imports by scanning your sources when it starts, so a specifier assembled at run time, or written in a package outside the app, fails at first and is found from the next Metro start.':
        '在 React Native 中，Metro 在啟動時掃描你的原始碼來得知 `cargo:<crate>/<module>` 匯入，因此在執行時組合出來的匯入路徑，或寫在應用程式之外某個套件中的匯入路徑，一開始會失敗，要到下一次 Metro 啟動時才會被找到。',
};
