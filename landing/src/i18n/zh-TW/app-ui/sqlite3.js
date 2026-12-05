// The sqlite3 demo apps (src/apps/sqlite3.jsx) in Chinese (Taiwan), keyed by the English.
export default {
    '{count} row': '{count} 列',
    '{count} rows': '{count} 列',
    'Every guide, reference, library and changelog page of crossbind.dev, split into its sections, goes into a SQLite FTS4 index in this tab. It matches word stems, phrases, prefixes, NEAR and NOT, and a BM25 function written in C++ ranks the results, because FTS4 has no ranking of its own.':
        'crossbind.dev 的每個指南、參考、函式庫和更新紀錄頁面，都會依區段切開，放進這個分頁中的 SQLite FTS4 索引。它能比對詞幹、片語、前綴、NEAR 和 NOT，並由一個以 C++ 撰寫的 BM25 函式為結果排序，因為 FTS4 本身沒有排序功能。',
    'FTS QUERY': 'FTS 查詢',
    'Index this site': '為這個網站建立索引',
    'The text is the site\'s own page data, the same copy you are reading. Try what substring matching cannot do: `parse` also finds "parsing", quotes make a phrase, `*` a prefix.':
        '文字來自網站自己的頁面資料，也就是你正在閱讀的這份內容。試試子字串比對做不到的事：`parse` 也會找到「parsing」，引號可以組成片語，`*` 則表示前綴。',
    'matching sections': '符合的區段',
    'to match and rank, in SQLite': '在 SQLite 中比對並排序的耗時',
    'Not a complete FTS query yet: {error}': '還不是完整的 FTS 查詢：{error}',
    '{sections} sections from {pages} pages, {characters} K characters, indexed in {ms} ms':
        '{sections} 個區段，來自 {pages} 個頁面，共 {characters} K 個字元，建立索引耗時 {ms} ms',
    'Index the site, then search it as you type.': '為網站建立索引，然後邊輸入邊搜尋。',
    'B-tree index on x': 'x 上的 B 樹索引',
    'No index: every row': '無索引：讀取每一列',
    corner: '角落',
    center: '中央',
    'wide strip': '寬條帶',
    '{count} generated point; drag to query a box': '{count} 個產生的點；拖曳以查詢一個方框',
    '{count} generated points; drag to query a box': '{count} 個產生的點；拖曳以查詢一個方框',
    "Drag a box across the points. SQLite's R*Tree finds them through its spatial index; the same query then runs against a B-tree index on x and against a table with no index at all, each timed here in your tab, next to the plan SQLite chose for it.":
        '在這些點上拖曳出一個方框。SQLite 的 R*Tree 會透過它的空間索引找出這些點；接著，同樣的查詢會再對 x 上的 B 樹索引，以及完全沒有索引的資料表各執行一次，每次都在你的分頁中計時，旁邊還會列出 SQLite 為它選擇的查詢計畫。',
    'or try': '或試試',
    'A B-tree index narrows the search by x alone, so a box that is wide in x can make it slower than reading every row. The R*Tree narrows by both.':
        'B 樹索引只依 x 縮小搜尋範圍，所以在 x 方向很寬的方框，可能讓它比讀取每一列還慢。R*Tree 則會同時依兩個方向縮小範圍。',
    'Load {count} point': '載入 {count} 個點',
    'Load {count} points': '載入 {count} 個點',
    'The module fills three tables with the same generated points; the page draws them from the same xorshift32 sequence, so only the answers cross over.':
        '模組會在三個資料表中填入相同的產生點；頁面則從同一個 xorshift32 序列畫出它們，所以只有答案需要傳遞過來。',
    'points in x {x0}–{x1}, y {y0}–{y1}': 'x {x0}–{x1}、y {y0}–{y1} 範圍內的點',
    'faster than reading every row': '比讀取每一列更快',
    'Release to time the three queries.': '放開即可為三個查詢計時。',
    '{count} point in three tables, generated in {ms} ms · each time is the mean of repeated runs inside the module':
        '三個資料表中的 {count} 個點，產生耗時 {ms} ms · 每個時間都是在模組內重複執行的平均值',
    '{count} points in three tables, generated in {ms} ms · each time is the mean of repeated runs inside the module':
        '三個資料表中的 {count} 個點，產生耗時 {ms} ms · 每個時間都是在模組內重複執行的平均值',
    'Load the points, then drag a box over them.': '載入這些點，然後在上面拖曳出一個方框。',
    'p50 and p95 per route': '每條路由的 p50 和 p95',
    'error spike, 5-minute average': '錯誤高峰，5 分鐘平均',
    'JSON: cache hits by region': 'JSON：依地區統計的快取命中',
    schema: '結構描述',
    'The statement ran and returned no columns.': '陳述式已執行，但沒有回傳任何欄。',
    'TABLES AND VIEWS': '資料表和檢視',
    '{count} index or trigger': '{count} 個索引或觸發程序',
    '{count} indexes and triggers': '{count} 個索引和觸發程序',
    'CSV of the last statement: {count} row': '最後一個陳述式的 CSV：{count} 列',
    'CSV of the last statement: {count} rows': '最後一個陳述式的 CSV：{count} 列',
    'VACUUM INTO wrote a compacted copy: {size} B, from {original} B':
        'VACUUM INTO 寫出了壓縮後的副本：{size} B，原本是 {original} B',
    "Open a .sqlite or .db file, a GeoPackage or an MBTiles tile set to see its tables, run SQL on it and export the result as CSV. SQLite opens it read-only as an immutable database, so it never writes to your file, and a WAL-mode file opens without its -wal and -shm companions. Or generate a log of 100,000 API requests and ask it for p95 latency with SQLite's percentile().":
        '開啟 .sqlite 或 .db 檔案、GeoPackage 或 MBTiles 圖磚集，查看它的資料表、對它執行 SQL，並把結果匯出成 CSV。SQLite 會以唯讀方式把它當成不可變的資料庫開啟，所以永遠不會寫入你的檔案；WAL 模式的檔案即使沒有附帶的 -wal 和 -shm 檔案也能開啟。你也可以產生 100,000 筆 API 請求的日誌，再用 SQLite 的 percentile() 查詢 p95 延遲。',
    'Open the sample log': '開啟範例日誌',
    'Download CSV': '下載 CSV',
    'Save a compacted copy': '儲存壓縮後的副本',
    'Check integrity': '檢查完整性',
    "Your file stays in this tab: it is copied into the module's in-memory filesystem and never uploaded. Changes still waiting in a separate -wal file are not part of what you see.":
        '你的檔案會留在這個分頁中：它會複製到模組的記憶體內檔案系統，永遠不會上傳。仍在獨立 -wal 檔案中等待寫入的變更，不包含在你看到的內容中。',
    'SQLite database': 'SQLite 資料庫',
    table: '資料表',
    tables: '資料表',
    'journal mode': '日誌模式',
    'pages of {size} B': '頁，每頁 {size} B',
    '(the first {count})': '（前 {count} 列）',
    '{time} in SQLite': '在 SQLite 中耗時 {time}',
    'last written by SQLite {version}': '最後由 SQLite {version} 寫入',
    'Open the sample or a SQLite file of your own to see its tables and query it.': '開啟範例或你自己的 SQLite 檔案，查看它的資料表並進行查詢。',
};
