// The reference's "TypeScript" page (src/reference/pages/js/typescript.js) in Chinese (Taiwan), keyed by its English.
export default {
    TypeScript: 'TypeScript',
    'The .d.ts files crossbind writes for the headers and crates you import, and what they leave as any.':
        'crossbind 為你匯入的標頭檔和 crate 寫出的 .d.ts 檔案，以及其中保留為 any 的內容。',
    'crossbind writes a `.d.ts` for each header and crate you import, so an editor knows every bound function and class.':
        'crossbind 會為你匯入的每個標頭檔和 crate 寫出一個 `.d.ts`，讓編輯器知道每個已綁定的函式和類別。',
    'Declarations of every native import, C++ headers, app-local `.rs` files, `cargo:` crates and `conan:` headers, go under `.crossbind/types/`, `.crossbind/rust-crates/types/` and `.crossbind/conan/types/`, never next to your sources. Install the shared config and extend it once (TypeScript 5.5 or later):':
        '每個原生匯入（C++ 標頭檔、應用程式自己的 `.rs` 檔案、`cargo:` crate 和 `conan:` 標頭檔）的宣告都放在 `.crossbind/types/`、`.crossbind/rust-crates/types/` 和 `.crossbind/conan/types/` 下，絕不會放在你的原始碼旁邊。安裝共用的設定並繼承一次即可（需要 TypeScript 5.5 或更新版本）：',
    'It overlays `.crossbind/types/` on the project with `rootDirs`, so `./native/x.h` and `./native/x.rs` find their declarations, and includes those of `cargo:` and `conan:`. A tsconfig with an `include` of its own replaces that list: keep `.crossbind/rust-crates/types/**/*.d.ts` and `.crossbind/conan/types/**/*.d.ts` in yours. With another `paths.cache`, write both settings with that folder in place of `.crossbind`; when you extend another config too, give `extends` both, as an array.':
        '它以 `rootDirs` 把 `.crossbind/types/` 疊加到專案上，讓 `./native/x.h` 和 `./native/x.rs` 找到各自的宣告，並包含 `cargo:` 和 `conan:` 的宣告。帶有自己 `include` 的 tsconfig 會取代這份清單：請在你的清單中保留 `.crossbind/rust-crates/types/**/*.d.ts` 和 `.crossbind/conan/types/**/*.d.ts`。若使用其他 `paths.cache`，請在這兩項設定中以該資料夾取代 `.crossbind`；如果你也繼承了其他設定，請以陣列形式把兩者都交給 `extends`。',
    'What an import gets': '匯入會得到什麼',
    "From a C++ header, classes get typed constructors, fields and methods, for what the bindings take: primitives, `std::string` and `shared_ptr<Class>`. A Rust import's types follow [Rust types](/reference/bindings/rust/). `initNative` returns `Promise<unknown>`.":
        '從 C++ 標頭檔產生時，類別會取得有型別的建構子、欄位和方法，涵蓋綁定所接受的內容：基本型別、`std::string` 和 `shared_ptr<Class>`。Rust 匯入的型別遵循 [Rust 型別](/reference/bindings/rust/)。`initNative` 回傳 `Promise<unknown>`。',
    'What the parser does not understand is left out with a log line, and its name typed `any`, as vector classes are: the list of names always comes from the bridge, so none is missing. Wrap one in a typed facade where it matters.':
        '解析器無法理解的內容會被略過並記錄一行日誌，其名稱的型別為 `any`，vector 類別就是如此：名稱清單一律來自橋接層，因此不會缺少任何名稱。在重要的地方，請用有型別的包裝層把它包起來。',
    'Worker mode': 'Worker 模式',
    "The declarations describe the module as it is called on the page thread. In worker mode every call returns a promise: set `dts: 'promise'` in `crossbind.config.js` so every generated return type is a `Promise` too. A module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) gets such types by itself.":
        "這些宣告描述的是在頁面執行緒上呼叫時的模組。在 worker 模式下，每個呼叫都會回傳 Promise：請在 `crossbind.config.js` 中設定 `dts: 'promise'`，讓產生的每個回傳型別也都是 `Promise`。以 [`-sJSPI`](/reference/bindings/cpp/#jspi) 連結的模組會自動得到這樣的型別。",
    'Constructors stay typed as synchronous, since TypeScript has no async constructor: write `await new X(...)` anyway, which does nothing on a sync runtime and is needed under a worker.':
        '建構子的型別仍是同步的，因為 TypeScript 沒有非同步建構子：無論如何都寫成 `await new X(...)`，它在同步的執行階段中不起作用，在 worker 下則是必要的。',
    "A package's types": '套件的型別',
    "An app does not type the headers of the packages it uses: each package publishes its own. `cpp({ types: true })` in the package's `crossbind.config.js` writes one declaration over every public header, in `dist/types/index.d.ts`, and sets `types` and `typesVersions` in its `package.json`; a package meant for worker mode adds `dts: 'promise'`. Only the module's own helpers, as `FS`, still need typings by hand.":
        "應用程式不必為它使用的套件的標頭檔產生型別：每個套件都會發布自己的型別。套件 `crossbind.config.js` 中的 `cpp({ types: true })` 會寫出一個涵蓋所有公開標頭檔的宣告，位於 `dist/types/index.d.ts`，並在其 `package.json` 中設定 `types` 和 `typesVersions`；供 worker 模式使用的套件要加上 `dts: 'promise'`。只有模組自己的輔助函式（例如 `FS`）仍需手寫型別。",
};
