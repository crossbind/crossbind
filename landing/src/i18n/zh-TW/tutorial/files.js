// The tutorial's "Files" lesson (tooling/learn/src/tutorial.js) in Chinese (Taiwan), keyed by its English.
export default {
    Runtime: '執行階段',
    Files: '檔案',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教學第 {number} 課。',
    "Read and write files from C++ and from JavaScript in the module's file system.":
        '在模組的檔案系統中，從 C++ 和 JavaScript 讀寫檔案。',
    "C++ reads and writes files with its own library. On the web they live in the module's file system, which JavaScript reaches too.":
        'C++ 用自己的標準函式庫讀寫檔案。在 Web 上，這些檔案位於模組的檔案系統中，JavaScript 也可以存取。',
    '`m.FS` is that file system. `main.js` writes a file under `/memfs`, the folder kept in memory, and C++ then opens the same path with `std::ifstream` and `std::ofstream`, as it would on a disk.':
        '`m.FS` 就是這個檔案系統。`main.js` 在 `/memfs`（保存在記憶體中的資料夾）下寫入一個檔案，然後 C++ 用 `std::ifstream` 和 `std::ofstream` 開啟同一個路徑，就像在磁碟上一樣。',
    'A file under `/memfs` lasts as long as the page. A browser app that needs it after a reload writes under `/opfs`, which needs the Web Worker. On Node.js the same C++ opens real paths. [Files](/guide/filesystem/) has the details.':
        '`/memfs` 下的檔案只會在頁面存在期間保留。需要在重新載入後仍保留檔案的瀏覽器應用程式，要寫入 `/opfs` 下，而這需要 Web Worker。在 Node.js 上，同樣的 C++ 開啟的是真實的路徑。詳情請參閱[檔案](/guide/filesystem/)。',
    'Try it': '試試看',
    'Append two more lines from JavaScript and count again.': '從 JavaScript 再附加兩行，然後重新計算。',
    'Tutorial: {title}': '教學：{title}',
};
