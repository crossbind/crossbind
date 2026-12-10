// The reference's "rust() and cargo()" page (src/reference/pages/extension-options/rust.js) in Chinese (Taiwan), keyed by its English.
export default {
    'rust() and cargo()': 'rust() 與 cargo()',
    'The options of rust() and cargo(), crossbind.cargo.lock and the licenses of Rust builds.':
        'rust() 與 cargo() 的選項、crossbind.cargo.lock 以及 Rust 建置的授權。',
    '`rust()` builds `.rs` files and Rust crates; `cargo()` gives a project the crates of crates.io. This page lists their options, the lock file and what a build reports of licenses.':
        '`rust()` 會建置 `.rs` 檔案和 Rust crate；`cargo()` 為專案提供 crates.io 上的 crate。本頁列出它們的選項、鎖定檔，以及建置回報的授權資訊。',
    Options: '選項',
    'Builds the `.rs` files under the native paths, each bound as it is. `cargo()` brings it.':
        '建置原生路徑下的 `.rs` 檔案，每個檔案都依原樣綁定。`cargo()` 會帶入它。',
    "In a package's own `extensions`: makes the package a Rust crate's, `crate` being the folder of its `Cargo.toml`, as `'.'`. crossbind runs `cargo build --release --target <triple>` for each platform and stages the `.a` as any prebuilt's, and apps import the package by name, as a C++ package.":
        "在套件自己的 `extensions` 中：讓該套件成為某個 Rust crate 的套件，`crate` 是其 `Cargo.toml` 所在的資料夾，例如 `'.'`。crossbind 會為每個平台執行 `cargo build --release --target <triple>`，並像任何預編譯函式庫那樣暫存 `.a`，應用程式則像使用 C++ 套件那樣依名稱匯入該套件。",
    "The crates `cargo:` imports, by name: a requirement as `Cargo.toml` writes one, as text, `'1'` or `'>=1.2, <2'` (`'0.10'`, never `0.1`), or `{ version, features, defaultFeatures }`.":
        "`cargo:` 匯入的 crate，依名稱給出：以文字寫出的版本需求，與 `Cargo.toml` 的寫法相同，例如 `'1'` 或 `'>=1.2, <2'`（寫成 `'0.10'`，絕不能寫成 `0.1`），或 `{ version, features, defaultFeatures }`。",
    "A library or an extension may declare crates of its own the same way: each crate builds once, with the project's requirement where it declares the crate, else the highest one caret meets, and every feature any declarer turns on. An undeclared `cargo:` import fails the build.":
        '函式庫或擴充功能也可以用同樣的方式宣告它自己的 crate：每個 crate 只建置一次；專案宣告了該 crate 時使用專案的版本需求，否則使用 caret 範圍所滿足的最高版本，並啟用任一宣告者開啟的每個 feature。未宣告的 `cargo:` 匯入會讓建置失敗。',
    'crossbind.cargo.lock': 'crossbind.cargo.lock',
    "The first build that links the app's Rust writes `crossbind.cargo.lock` next to `crossbind.config.js`. It pins every crate the build links, dependencies included: commit it. Later builds follow it and add crates it does not list yet; delete it to resolve every version again. It is not named `Cargo.lock`, which a package with a crate at its root already has.":
        '第一次連結應用程式 Rust 程式碼的建置，會在 `crossbind.config.js` 旁寫入 `crossbind.cargo.lock`。它固定了建置所連結的每個 crate（包括依賴）：請提交它。之後的建置都會依照它，並加入其中尚未列出的 crate；刪除它就能重新解析所有版本。它不叫 `Cargo.lock`，因為根目錄有 crate 的套件已經有一個這樣的檔案了。',
    Licenses: '授權條款',
    "`crossbind licenses --platform <platform>` lists what the build's Rust links on that platform, in its rows, `--notices`, `--sbom`, `--check` and the page's `crossbind/licenses` alike:":
        '`crossbind licenses --platform <platform>` 會列出建置中的 Rust 在該平台上連結的內容，在它的各列、`--notices`、`--sbom`、`--check` 以及頁面的 `crossbind/licenses` 中都是如此：',
    'each crate the module links for its target, with its version, the license its manifest declares (an expression stays one: `MIT OR Apache-2.0`) and the texts of its own license files. A build dependency, a procedural macro and a development dependency only build it, and are not listed;':
        '模組為其目標連結的每個 crate，以及它的版本、其資訊清單宣告的授權（運算式保持為運算式：`MIT OR Apache-2.0`）和它自己授權檔案的文字。建置依賴、程序式巨集和開發依賴只參與建置，不會被列出；',
    "`rust-std`, Rust's standard library, with the notice its toolchain keeps of it and of each crate it carries (`COPYRIGHT-library.html`, kept as text) and the texts of the licenses that notice names.":
        '`rust-std`，即 Rust 的標準函式庫，以及其工具鏈為它和它附帶的每個 crate 保留的聲明（`COPYRIGHT-library.html`，以文字形式保留），還有該聲明中提到的授權文字。',
    "The build knows them where its cargo runs: cargo reports each unit it compiled for the target, and the build writes those crates beside the archive (`rust-licenses.json`, in a Rust package's prebuilt too), each with the texts of regular files inside the source cargo fetched for it, and of none outside it. The rows of `rust-std` come from the toolchain the build used, the image's or this machine's. `crossbind licenses` reads both and runs no cargo. Rust built before crossbind recorded this stops the list, saying what to do: build the project's own Rust again, and take a release of a Rust package it installed that this crossbind or a later one built. `--check` fails on a crate whose source holds no license text, or whose manifest names a license file outside its source.":
        '建置在其 cargo 執行的地方得知這些內容：cargo 會回報它為目標編譯的每個單元，建置會把這些 crate 寫在封存檔旁邊（`rust-licenses.json`，Rust 套件的預編譯產物中也有），每個 crate 都附上 cargo 為它擷取之原始碼內一般檔案的文字，原始碼之外的檔案則一概不包含。`rust-std` 的各列來自建置所用的工具鏈，也就是映像檔中的或這台機器上的工具鏈。`crossbind licenses` 會讀取這兩者，不執行任何 cargo。在 crossbind 記錄這些資訊之前建置的 Rust 會讓清單停止，並說明該怎麼做：重新建置專案自己的 Rust 程式碼，並為它安裝的 Rust 套件改用由目前或更新版本的 crossbind 建置的版本。如果某個 crate 的原始碼中沒有授權文字，或其資訊清單指名了原始碼之外的授權檔案，`--check` 就會失敗。',
};
