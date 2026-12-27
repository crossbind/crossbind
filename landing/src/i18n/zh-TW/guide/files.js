// The guide's "Files" page (src/guide/pages/files.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Where files live per runtime (OPFS, memory, the host disk) and how to open the files a user picks.':
        '各執行環境中檔案存放在哪裡（OPFS、記憶體、主機磁碟），以及如何開啟使用者選取的檔案。',
    "C++ wants paths. What a path means depends on where the module runs: the real disk in Node.js, an origin-private store or memory in the browser, and the isolate's memory on the edge.":
        'C++ 需要路徑。路徑的意義取決於模組在哪裡執行：在 Node.js 中是真正的磁碟，在瀏覽器中是來源私有的儲存空間或記憶體，在邊緣執行環境中則是隔離環境（isolate）的記憶體。',
    'The two browser roots': '瀏覽器中的兩個根目錄',
    'The Origin Private File System: files survive a reload. It needs `fs.opfs` on (the default in `mt` builds), the module in a worker, and a browser that supports it. An `st` build also needs [`-sJSPI`](/reference/bindings/cpp/#jspi).':
        '來源私有檔案系統（Origin Private File System）：檔案在頁面重新載入後仍會保留。它需要開啟 `fs.opfs`（`mt` 建置中預設開啟）、模組在 worker 中執行，以及支援它的瀏覽器。`st` 建置還需要 [`-sJSPI`](/reference/bindings/cpp/#jspi)。',
    "Memory: files last for the tab's session. Always there.": '記憶體：檔案會在分頁的工作階段期間保留。永遠可用。',
    '`<app>` is `name` from `crossbind.config.js`. Browsers give OPFS its synchronous file access only in workers, so:':
        '`<app>` 是 `crossbind.config.js` 中的 `name`。瀏覽器只在 worker 中提供 OPFS 的同步檔案存取，所以：',
    'OPFS requires useWorker: true': 'OPFS 需要 useWorker: true',
    'Mounting `/opfs/...` on the page thread throws. Where the browser has no OPFS, blocks it, or lacks the JSPI an `st` build needs, the path falls back to `/memfs/` and the reason is logged: writes keep working but no longer persist.':
        '在頁面執行緒上掛載 `/opfs/...` 會拋出例外。如果瀏覽器沒有 OPFS、封鎖了它，或缺少 `st` 建置所需的 JSPI，路徑會改用 `/memfs/`，並把原因寫入日誌：寫入仍然可以進行，但不會再永久保存。',
    'Module helpers': '模組輔助函式',
    'The virtual filesystem: `mkdirTree`, `writeFile`, `readFile` and the rest.':
        '虛擬檔案系統：`mkdirTree`、`writeFile`、`readFile` 等。',
    'Returns `/opfs` or `/memfs`, for the current configuration.': '依目前的設定回傳 `/opfs` 或 `/memfs`。',
    'Checks a path, falling back when OPFS is unavailable.': '檢查路徑，OPFS 無法使用時改用替代路徑。',
    'Creates `<start>/<app>/automounted/<random>` and returns it.': '建立 `<start>/<app>/automounted/<random>` 並回傳它。',
    'Streams `File[]` into the filesystem and returns their paths.': '把 `File[]` 以串流方式寫入檔案系統，並回傳它們的路徑。',
    "A file's contents as a `Uint8Array`.": '以 `Uint8Array` 回傳檔案內容。',
    'A recursive listing as `[{ path, size }]`.': '以 `[{ path, size }]` 回傳遞迴列出的清單。',
    'm.FS exists only after init': 'm.FS 只在初始化之後存在',
    'Use it after `initNative()` resolves, or in `onRuntimeInitialized`.':
        '請在 `initNative()` 完成之後，或在 `onRuntimeInitialized` 中使用它。',
    'Files the user picked': '使用者選取的檔案',
    'A `File` from an `<input type=file>` has no path your C++ can open. `autoMountFiles` streams it in and returns paths that work, with no size limit beyond storage.':
        '來自 `<input type=file>` 的 `File` 沒有可讓你的 C++ 開啟的路徑。`autoMountFiles` 會以串流方式把它寫入，並回傳可用的路徑，除了儲存空間之外沒有大小限制。',
    "Pass a second argument to mount into a known folder instead of a random one: `await m.autoMountFiles(files, '/opfs/myapp/uploads')`.":
        "傳入第二個引數，就能掛載到指定的資料夾，而不是隨機的資料夾：`await m.autoMountFiles(files, '/opfs/myapp/uploads')`。",
    'Getting results back to JavaScript': '把結果傳回 JavaScript',
    'C++ writes to a path; JavaScript reads the bytes back:': 'C++ 寫入一個路徑；JavaScript 再讀回位元組：',
    'Per-runtime cheat sheet': '各執行環境速查表',
    "`/opfs` throws; `/memfs` lasts for the tab's session.": '`/opfs` 會拋出例外；`/memfs` 會在分頁的工作階段期間保留。',
    "`/opfs` persists in `mt` builds and in `st` ones with `-sJSPI`, or falls back to `/memfs`; `/memfs` lasts for the tab's session.":
        '`/opfs` 在 `mt` 建置和使用 `-sJSPI` 的 `st` 建置中會永久保存，否則改用 `/memfs`；`/memfs` 會在分頁的工作階段期間保留。',
    '`m.FS` reads and writes the real disk; `/memfs` is a folder in memory. `fsync` on a file of the disk returns once the system has the data, without forcing it to disk.':
        '`m.FS` 讀寫真實的磁碟；`/memfs` 是記憶體中的一個資料夾。對磁碟上的檔案呼叫 `fsync` 時，系統一收到資料就會回傳，而不會強制寫入磁碟。',
    '`m.FS` lives in memory and is gone with the isolate; there is no `/opfs`.': '`m.FS` 位於記憶體中，會隨隔離環境一起消失；沒有 `/opfs`。',
    "C++ opens real files in the app's sandbox; there is no `m.FS`.": 'C++ 開啟的是應用程式沙箱中的真實檔案；沒有 `m.FS`。',
    Pitfalls: '常見陷阱',
    '**No worker, no OPFS.** Mounting `/opfs` on the page thread throws: keep the worker on (the browser default), or write under `/memfs/`.':
        '**沒有 worker，就沒有 OPFS。**在頁面執行緒上掛載 `/opfs` 會拋出例外：請保持 worker 開啟（瀏覽器的預設），或寫到 `/memfs/` 下。',
    '**OPFS off.** An `/opfs/...` path throws too while OPFS is off, the default in `st` builds or with `fs: { opfs: false }`: `OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.`':
        '**OPFS 已關閉。**OPFS 關閉時（`st` 建置的預設，或設定了 `fs: { opfs: false }`），`/opfs/...` 路徑同樣會拋出例外：`OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.`',
    '**A path outside the app folder.** Writes to `/memfs/foo` work but sit outside `/memfs/<app>/`, which is cleaned up on terminate.':
        '**應用程式資料夾之外的路徑。**寫入 `/memfs/foo` 可以成功，但它位於終止時會清除的 `/memfs/<app>/` 之外。',
    '**Expecting OPFS to cross origins.** It does not: files written by one origin are invisible to another.':
        '**以為 OPFS 可以跨來源。**它不能：一個來源寫入的檔案，另一個來源看不到。',
    Files: '檔案',
};
