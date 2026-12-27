// The guide's "Troubleshooting" page (src/guide/pages/troubleshooting.js) in Chinese (Taiwan), keyed by its English.
export default {
    Troubleshooting: '疑難排解',
    'The errors people actually hit, and the standard fix for each.': '大家實際遇到的錯誤，以及每個錯誤的標準解法。',
    'Most failures have a standard fix that does not touch generated files. Read the error, find its layer (build, link, binding, runtime or hosting) and apply the smallest fix that layer offers.':
        '大多數失敗都有不必修改產生檔案的標準解法。閱讀錯誤訊息，找出它所在的層級（建置、連結、綁定、執行階段或託管），然後套用該層級所提供的最小修正。',
    'Build errors': '建置錯誤',
    'ENOENT: no such file or directory … /dist/…': 'ENOENT: no such file or directory … /dist/…',
    'A dependency is not built yet. Build the whole graph (`npm install && npm run build`), or that dependency first: a filtered build of one package skips its dependencies.':
        '某個依賴套件還沒有建置。請建置整個依賴關係圖（`npm install && npm run build`），或先建置該依賴套件：只篩選建置一個套件時，會略過它的依賴套件。',
    'undefined symbol: <name>': 'undefined symbol: <name>',
    '**A missing library.** No library in `extensions` provides the symbol, or its package for this platform is not installed: `crossbind add` it, with `-p` for a platform the project does not build by default.':
        '**缺少函式庫。** `extensions` 中沒有任何函式庫提供該符號，或者它在這個平台的套件沒有安裝：用 `crossbind add` 加入它，對於專案預設不建置的平台加上 `-p`。',
    '**A symbol clash.** When two libraries export the same name, use an `edits` entry in the recipe to rename one set, or change the libraries selected for that platform.':
        '**符號衝突。**兩個函式庫匯出同一個名稱時，在配方中用一個 `edits` 項目重新命名其中一組，或改換為該平台選擇的函式庫。',
    'cannot find -l<libname>': 'cannot find -l<libname>',
    'The dependency built, but produced a different `.a` name than expected. Check `export.libName` in that package and confirm the file exists under its `dist/.../lib/`.':
        '依賴套件已經建置，但產生的 `.a` 檔名和預期不同。請檢查該套件中的 `export.libName`，並確認檔案確實存在於它的 `dist/.../lib/` 下。',
    'CPU intrinsics that will not compile': '無法編譯的 CPU 內建函式',
    'Upstream code using `__asm__`, `CPL_CPUID` or `<immintrin.h>` has no wasm equivalent. Gate it behind `#ifdef __wasm__` through a `edits` entry:':
        '使用 `__asm__`、`CPL_CPUID` 或 `<immintrin.h>` 的上游程式碼在 wasm 中沒有對應的實作。請透過 `edits` 項目，用 `#ifdef __wasm__` 為它加上條件編譯：',
    'shared-memory is disallowed … not compiled with atomics':
        'shared-memory is disallowed … not compiled with atomics',
    "A multithreaded link pulled in a Rust archive built without atomics, almost always an old prebuilt of a Rust package. Rebuild that package's wasm output (after `rustup toolchain install nightly --component rust-src`), or update to a version whose `mt` prebuilt has them.":
        '多執行緒的連結引入了一個建置時未啟用 atomics 的 Rust 封存檔，這幾乎都是某個 Rust 套件的舊預編譯檔。請重新建置該套件的 wasm 產物（先執行 `rustup toolchain install nightly --component rust-src`），或更新到 `mt` 預編譯檔已啟用 atomics 的版本。',
    'RuntimeError: index out of bounds during the build': '建置時出現 RuntimeError: index out of bounds',
    "Emscripten itself ran out of memory while linking. Raise it with `linkFlags: ['-sINITIAL_MEMORY=512MB']`.":
        "Emscripten 本身在連結時耗盡了記憶體。請用 `linkFlags: ['-sINITIAL_MEMORY=512MB']` 調高記憶體。",
    'configure: error: cannot find … (an autotools library)': 'configure: error: cannot find …（autotools 函式庫）',
    "A `configure` build of a package cannot find a dependency's header or library. List the dependency, and pass its folders from `getBuildParams`, as `--with-x=${depPaths.x.header}`. Check that the key is the dependency's short name: with a wrong one CMake and configure fall back to the system's headers without a word.":
        '套件的 `configure` 建置找不到某個依賴套件的標頭檔或函式庫。請列出該依賴套件，並透過 `getBuildParams` 傳入它的資料夾，例如 `--with-x=${depPaths.x.header}`。請確認鍵是依賴套件的短名稱：鍵不對時，CMake 和 configure 會不發一語地退回使用系統的標頭檔。',
    'Code signing fails on a build utility (iOS)': '建置工具的程式碼簽署失敗（iOS）',
    "An upstream project builds and signs a tool of its own, and there is no developer certificate. For iOS targets, return `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO` and `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO` from the recipe's `getBuildParams`, as libjpeg-turbo's does for its SIMD coverage tool.":
        '上游專案會建置並簽署它自己的工具，但沒有開發者憑證。對於 iOS 目標，請在配方的 `getBuildParams` 中回傳 `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO` 和 `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO`，libjpeg-turbo 的配方就是這樣處理它的 SIMD 覆蓋率工具。',
    'Binding errors': '綁定錯誤',
    'Cannot call … due to unbound types': 'Cannot call … due to unbound types',
    'The function binds, but its signature names a type the bridge does not know, so the call throws. The [binding rules](/guide/cpp/#rules) have the details:':
        '函式已經綁定，但它的簽章中有橋接層不認得的型別，所以呼叫會拋出例外。詳情請見[綁定規則](/guide/cpp/#rules)：',
    'A template instantiation such as `Buffer<int>`: put a plain class over it.':
        '像 `Buffer<int>` 這樣的樣板具現化：在它外面包一個一般類別。',
    '`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map` or `std::variant`: return a struct, or one of the [vectors and maps](/guide/cpp/#containers) that bind.':
        '`std::pair`、`std::tuple`、`std::array`、`std::set`、`std::unordered_map` 或 `std::variant`：改為回傳結構，或回傳可以綁定的 [vector 和 map](/guide/cpp/#containers) 之一。',
    'A vector of a class by value: return `std::vector<std::shared_ptr<MyClass>>`.':
        '以值保存類別實例的 vector：改為回傳 `std::vector<std::shared_ptr<MyClass>>`。',
    '… is not a function': '… is not a function',
    'The name is missing from the object or from the module:': '這個名稱不在物件或模組中：',
    'A method of a second base class: a class binds with its first base only.': '第二個基底類別的方法：類別只會連同它的第一個基底類別一起綁定。',
    'A template, or a method inherited from one.': '樣板，或從樣板繼承的方法。',
    'A private member or an operator.': '私有成員或運算子。',
    'A function or class declared only in the `.cpp` or in an anonymous namespace: the public surface has to be in the header.':
        '只在 `.cpp` 中或匿名命名空間中宣告的函式或類別：公開的介面必須放在標頭檔中。',
    'A function of a library header that the app does not import by name: see [what a library header binds](/guide/cpp/#imports).':
        '應用程式沒有依名稱匯入的函式庫標頭檔函式：請參閱[函式庫的標頭檔會綁定什麼](/guide/cpp/#imports)。',
    'An overload answers with an argument error': '多載回報引數錯誤',
    'Overloads are told apart by their number of arguments, so of two with the same number only the first one declared binds, and a call meant for the other throws a `TypeError` such as `int takes a number, got "…"`. The build names each overload it left out: give it another name.':
        '多載是依引數的數量區分的，所以引數數量相同的兩個多載中，只有先宣告的那一個會被綁定，原本要呼叫另一個的呼叫會拋出 `TypeError`，例如 `int takes a number, got "…"`。建置會列出它略過的每個多載：請為它取另一個名稱。',
    "BindingError: Cannot register public name '<Name>' twice":
        "BindingError: Cannot register public name '<Name>' twice",
    'Two registrations share one name in JavaScript. Every language registers into one namespace, so a C++ `class Counter` in one header and a Rust `pub struct Counter` in a `.rs` import collide, and the page stops as it starts. Rename one side. The other registration is often not where you expect: search every imported header, `.rs` file and `cargo:` crate for the name in the message.':
        '兩個註冊在 JavaScript 中使用了同一個名稱。所有語言都註冊到同一個命名空間中，因此一個標頭檔中的 C++ `class Counter` 和一個 `.rs` 匯入中的 Rust `pub struct Counter` 會發生衝突，頁面在啟動時就會停止。請重新命名其中一方。另一個註冊往往不在你預期的地方：請在每個匯入的標頭檔、`.rs` 檔案和 `cargo:` crate 中搜尋訊息裡的名稱。',
    'SWIG fails to generate a binding': 'SWIG 無法產生綁定',
    'A `%feature` error or `Unable to find …` means the generated interface does not fit the header: write the `.i` file yourself, as [Custom bindings](/guide/custom-bindings/) shows.':
        '`%feature` 錯誤或 `Unable to find …` 表示產生的介面與標頭檔不相符：請依照[自訂綁定](/guide/custom-bindings/)中的說明自行撰寫 `.i` 檔案。',
    'Runtime errors': '執行階段錯誤',
    'A multithreaded build on a host that does not send the isolation headers. Add COOP/COEP; see [Threads and workers](/guide/threads/#coop-coep).':
        '多執行緒建置所在的伺服器沒有傳送隔離標頭。請加上 COOP/COEP；請參閱[執行緒與 worker](/guide/threads/#coop-coep)。',
    'Mounting `/opfs/...` on the page thread. Use `initNative({ useWorker: true })`.':
        '在頁面執行緒上掛載了 `/opfs/...`。請使用 `initNative({ useWorker: true })`。',
    'OPFS is off: the default in `st` builds, or `fs: { opfs: false }`. Turn it on with `fs: { opfs: true }`, or write under `/memfs/...`.':
        'OPFS 已關閉：這是 `st` 建置的預設，或設定了 `fs: { opfs: false }`。請用 `fs: { opfs: true }` 開啟它，或改寫到 `/memfs/...` 下。',
    'The C++ needed the network, a file under `/opfs`, a timer or a promise where it cannot wait: in a property, in `m.FS`, or in C++ that other C++ calls through JavaScript. Move that work into a function or a method that you `await`; see [C++ that waits](/reference/bindings/cpp/#jspi).':
        'C++ 在不能等待的地方需要網路、`/opfs` 下的檔案、計時器或 Promise：在屬性中、在 `m.FS` 中，或在其他 C++ 透過 JavaScript 呼叫的 C++ 中。請把這項工作移到用 `await` 呼叫的函式或方法中；請參閱[會等待的 C++](/reference/bindings/cpp/#jspi)。',
    'They were written under `/memfs/`, which lasts for the session. Write them under `/opfs/<app>/` to keep them, in a worker with OPFS on; see [Files](/guide/files/).':
        '它們被寫在 `/memfs/` 下，只在工作階段期間存在。若要保留它們，請在開啟了 OPFS 的 worker 中把它們寫到 `/opfs/<app>/` 下；請參閱[檔案](/guide/files/)。',
    'The wasm heap hit its ceiling. Raise `-sINITIAL_MEMORY` or `-sMAXIMUM_MEMORY`, or stream the input instead of holding it all. Memory grows by default, so this usually means the design holds too much at once.':
        'wasm 的堆積達到了上限。請調高 `-sINITIAL_MEMORY` 或 `-sMAXIMUM_MEMORY`，或以串流方式處理輸入，而不是一次全部保存。記憶體預設會成長，所以這通常表示設計上一次保存了太多內容。',
    'A [binding rule](/guide/cpp/#rules) is broken, or the call came before `initNative()` resolved. Check the rules first, then the order.':
        '違反了某條[綁定規則](/guide/cpp/#rules)，或呼叫發生在 `initNative()` 完成之前。請先檢查規則，再檢查順序。',
    "In worker mode, construction returned a promise. Write `const c = await new X(...)`, and set `dts: 'promise'`. A module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) needs the `await` everywhere.":
        "在 worker 模式下，建構回傳的是 Promise。請寫成 `const c = await new X(...)`，並設定 `dts: 'promise'`。以 [`-sJSPI`](/reference/bindings/cpp/#jspi) 連結的模組處處都需要 `await`。",
    'Calls hang forever with useWorker: true': '使用 useWorker: true 時呼叫一直沒有回應',
    'Either the worker never started (check the Network tab for the worker script), or the C++ in it is stuck in a loop (the Sources tab shows the worker).':
        '要麼 worker 根本沒有啟動（請在「網路」（Network）面板中查看 worker 腳本），要麼其中的 C++ 陷入了迴圈（「來源」（Sources）面板會顯示這個 worker）。',
    'Cross-cutting symptoms': '跨層級的症狀',
    '**The streaming compile fails.** `wasm streaming compile failed` means either the host serves `.wasm` as `application/octet-stream` instead of `application/wasm`, or `mt` and `st` builds got mixed: clean and rebuild after switching.':
        '**串流編譯失敗。**`wasm streaming compile failed` 表示伺服器以 `application/octet-stream` 而不是 `application/wasm` 提供 `.wasm`，或是混用了 `mt` 和 `st` 建置：切換之後請清除並重新建置。',
    '**The build succeeds but produces nothing.** Check that `platforms` and `output` select a compatible target and that the command line selects it too.':
        '**建置成功但沒有產出任何內容。**檢查 `platforms` 和 `output` 是否選擇了相容的目標，以及命令列是否也選擇了它。',
    '**Hot reload ignores a C++ change.** Restart the dev server, then check where `nativeDir` points: the plugins watch exactly those files.':
        '**熱重新載入沒有反映 C++ 的修改。**請重新啟動開發伺服器，然後檢查 `nativeDir` 指向哪裡：外掛監看的正是這些檔案。',
    'When nothing above matches': '以上都不符合時',
    'Check the [prerequisites](/guide/quick-start/#prerequisites): most odd build failures are a missing tool.':
        '檢查[必要條件](/guide/quick-start/#prerequisites)：大多數奇怪的建置失敗都是因為缺少某個工具。',
    'Rerun the `crossbind` command with `DEBUG=1`: a failure prints its full error, stack and cause chain, which usually names the failing step.':
        '加上 `DEBUG=1` 重新執行 `crossbind` 指令：失敗時會印出完整的錯誤、呼叫堆疊和原因鏈，其中通常會指出失敗的步驟。',
    'Reduce to the smallest reproducer: a fresh project with only the failing dependency.':
        '縮小到最小的重現範例：一個只包含出錯依賴套件的全新專案。',
    'Search the error text in the source - error messages are unique enough to find where they are thrown.':
        '在原始碼中搜尋錯誤文字——錯誤訊息夠獨特，足以找到它們被拋出的位置。',
    'File an issue when the error comes from the toolchain itself rather than from your configuration or the upstream library.':
        '如果錯誤來自工具鏈本身，而不是你的設定或上游函式庫，請回報 issue。',
};
