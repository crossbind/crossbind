// The guide's "Publishing packages" page (src/guide/pages/publishing-a-library.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Publishing packages': '發布套件',
    'A library package exports its descriptor from the package root.': '函式庫套件從套件的根匯出它的描述元。',
    'A library package exports its descriptor from the package root. A project installs it for the build and lists the extension in its config.':
        '函式庫套件從套件的根匯出它的描述元。專案為建置安裝它，並在設定中列出該擴充功能。',
    'Choose the package layout': '選擇套件的結構',
    'Start with `npm create crossbind@beta -- my-lib Library Prebuilt` for a prebuilt library. Use one package if the source and supported architectures fit together. For large archives, put the descriptor in a base package and list [platform packages](/reference/extension-api/libraries/#libraries) in `library.packages`.':
        '預編譯函式庫從 `npm create crossbind@beta -- my-lib Library Prebuilt` 開始。如果原始碼和支援的架構能放在一起，就用一個套件。封存檔較大時，把描述元放在基礎套件中，並在 `library.packages` 中列出[平台套件](/reference/extension-api/libraries/#libraries)。',
    'Write the descriptor': '撰寫描述元',
    'Declare the packages the descriptor imports as dependencies. Set `type` to `module`, export `./index.js` and include the `crossbind-extension` keyword. Include the headers and archives in the published files. Install build tools as development dependencies.':
        '把描述元匯入的套件宣告為依賴套件。把 `type` 設為 `module`，匯出 `./index.js`，並加上 `crossbind-extension` 關鍵字。把標頭檔和封存檔包含在發布的檔案中。把建置工具安裝為開發依賴套件。',
    'Build and try it': '建置並試用',
    'Use `npm pack` to make a tarball. In a clean consumer, run `crossbind add ./paper-1.0.0.tgz` and call one of its functions. Check every architecture you intend to publish.':
        '用 `npm pack` 產生 tarball。在一個乾淨的、使用該函式庫的專案中執行 `crossbind add ./paper-1.0.0.tgz`，並呼叫它的一個函式。檢查你打算發布的每種架構。',
    'Platform packages': '平台套件',
    'The base package tells crossbind where each platform’s archives are available. Build each platform package before packing it. The iOS build links the archives for the requested SDK through the React Native module.':
        '基礎套件告訴 crossbind 每個平台的封存檔在哪裡。每個平台套件都要先建置再封裝。iOS 建置會透過 React Native 模組為所要求的 SDK 連結封存檔。',
    'Building upstream sources': '建置上游原始碼',
    'A [recipe](/reference/config/crossbind-build/) can download, verify and patch a source archive. Pin the upstream version with `nativeVersion` and the download with `sha256`.':
        '[配方](/reference/config/crossbind-build/)可以下載、驗證並修補原始碼壓縮檔。用 `nativeVersion` 固定上游版本，用 `sha256` 固定下載內容。',
    'Native dependencies': '原生依賴套件',
    'Declare the extension dependencies and their npm packages together. The resolved dependency graph determines build order and which archives a consumer links.':
        '同時宣告擴充功能依賴和它們的 npm 套件。解析後的依賴關係圖決定建置順序，以及使用該函式庫的專案會連結哪些封存檔。',
    Licenses: '授權條款',
    'Ship the upstream license, identify the source revision and include notices for bundled code. [Check the licenses](/reference/cli/licenses/) in a consumer build before publishing.':
        '隨套件發布上游的授權條款，註明原始碼的修訂版本，並包含隨附程式碼的授權聲明。發布之前，在使用該函式庫的專案的建置中[檢查授權](/reference/cli/licenses/)。',
    'Rust crates': 'Rust crate',
    "A package that ships a Rust crate lists `rust({ crate: '.' })` in the descriptor. Include its sources and Cargo.toml so consumers can generate bindings.":
        "發布 Rust crate 的套件在描述元中列出 `rust({ crate: '.' })`。請包含它的原始碼和 Cargo.toml，讓使用它的專案能產生綁定。",
};
