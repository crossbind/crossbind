// The reference's "The api and doctor" page (src/reference/pages/extension-api/api.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Outputs and build services': '輸出和建置服務',
    'An output declares how to make its files and what kind of file each one is.': '輸出宣告如何產生它的檔案，以及每個檔案是什麼類型。',
    'An output declares how to make its files and what kind of file each one is. An extension uses the services passed into its callbacks.':
        '輸出宣告如何產生它的檔案，以及每個檔案是什麼類型。擴充功能使用傳入其回呼函式的服務。',
    'Output callbacks': '輸出回呼函式',
    'The `outputs` map keys are the names selected by `-o`. An output that needs a web page sets `page: true`. The core asks the selected tool for the page before calling `assemble`. A development session serves the page separately.':
        '`outputs` 對應表的鍵就是 `-o` 選擇的名稱。需要網頁的輸出會設定 `page: true`。核心在呼叫 `assemble` 之前向所選的工具要求頁面。開發工作階段會單獨提供頁面。',
    'Return `true` from `optIn(target)` to require an explicit `arch` selection. Set `optIn: false` to also build by default the machines that their platform leaves to an explicit selection, as Android’s 32-bit `arm`. Set `native: false` on an output that handles its own native inputs. This requires `product` and excludes `binding` and `compiles`.':
        '從 `optIn(target)` 傳回 `true` 可要求明確選取 `arch`。設定 `optIn: false` 後，平台留待明確選取的機器（例如 Android 的 32 位元 `arm`）也會預設建置。對於自行處理原生輸入的輸出，請設定 `native: false`。此選項需要 `product`，且不能與 `binding` 或 `compiles` 並用。',
    '`build` and `assemble` return a map from produced files to their publication names. A plain name copies files individually into the output directory. Use this for an editable project where Xcode or Gradle adds files. This mode cannot publish symbolic links.':
        '`build` 和 `assemble` 傳回從產生的檔案到其發布名稱的對應。一般名稱會把檔案逐一複製到輸出目錄中。可編輯的專案（由 Xcode 或 Gradle 在其中加入檔案）請使用這種方式。這種模式無法發布符號連結。',
    'An object such as `{ name, form, arch }` publishes the item as a unit. It preserves symbolic links. An unrelated file in an existing directory prevents replacement. Choose this for a self-contained bundle such as a macOS app.':
        '`{ name, form, arch }` 這樣的物件會把該項目作為一個整體發布，並保留符號連結。現有目錄中的無關檔案會阻止取代。macOS 應用程式這類自成一體的 bundle 請選擇這種方式。',
    'The output’s `product` describes properties such as the app identity. The [publisher](/reference/extension-api/publishers/) receives shared properties once and platform-specific values on each file.':
        '輸出的 `product` 描述應用程式身分等屬性。[發布器](/reference/extension-api/publishers/)只接收一次共用屬性，並在每個檔案上接收平台專用的值。',
    'An output with a `product` or a `page` can write a folder of the project, such as a game engine’s plugin folder. `into.folder` names it relative to the project. It lies outside `node_modules`, `.git`, `.crossbind` and the output directory, and no symbolic link leads to it.':
        '帶有 `product` 或 `page` 的輸出可以寫入專案的一個資料夾，例如遊戲引擎的外掛資料夾。`into.folder` 以相對於專案的路徑指定該資料夾。它位於 `node_modules`、`.git`、`.crossbind` 和輸出目錄之外，且不經過任何符號連結。',
    'The core calls `into.files` once, after all of a run’s builds and before `assemble`. The call receives every target of the config as `targets`, each with the files of its latest build: from this run, from an earlier one, or none. `into.files` returns a map from files to their paths in the folder. The core writes them in that order and skips those already in place. It removes a file it wrote earlier, unchanged since, that the map no longer names.':
        '核心在一次執行的所有建置完成之後、`assemble` 之前，呼叫 `into.files` 一次。該呼叫透過 `targets` 收到設定中的每個目標，每個目標都帶有其最新建置的檔案：來自本次執行、來自先前的執行，或者沒有檔案。`into.files` 傳回從檔案到其在資料夾中路徑的對應。核心依此順序寫入這些檔案，並略過已就位的檔案。對於它先前寫入且此後未更動的檔案，如果對應不再列出，核心會將其刪除。',
    Diagnostics: '診斷',
    'Use `crossbind doctor` to check the project. A custom command receives its declared arguments and options. Use the supplied `run` service for programs and `settings` for machine settings. Shared build utilities are available from [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).':
        '用 `crossbind doctor` 檢查專案。自訂指令會接收它宣告的參數和選項。執行程式請使用提供的 `run` 服務，本機設定請使用 `settings`。共用的建置工具函式可從 [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) 取得。',
};
