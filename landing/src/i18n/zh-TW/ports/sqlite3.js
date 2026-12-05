// The SQLite library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Chinese (Taiwan),
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    'Insert and query with prepared statements': '用預備陳述式插入和查詢',
    'The calls behind most SQLite code: `sqlite3_prepare_v2`, `sqlite3_bind_text`, `sqlite3_step` and `sqlite3_column_*`. Values go in as bound parameters, so the apostrophe in "parser\'s" is data, not SQL.':
        "大多數 SQLite 程式碼背後的呼叫：`sqlite3_prepare_v2`、`sqlite3_bind_text`、`sqlite3_step` 和 `sqlite3_column_*`。值會以綁定參數的形式傳入，所以「parser's」中的撇號是資料，而不是 SQL。",
    'The same calls on `sqlite3.h` as SQLite ships it. The result codes are imported by name and read once with `await`; `SQLITE_TRANSIENT`, `((sqlite3_destructor_type)-1)`, is a macro whose value is a pointer, so it has no binding and is read from a slot holding -1. `null` (`SQLITE_STATIC`) is no stand-in: the binding frees its copy of a JavaScript string when the call returns, and a test that allocated before `sqlite3_step` stored other text. Text columns come back as handles for `readCString`, and every statement is finalized by hand.':
        '直接在 SQLite 原樣提供的 `sqlite3.h` 上進行同樣的呼叫。結果碼依名稱匯入，並用 `await` 讀取一次；`SQLITE_TRANSIENT`（`((sqlite3_destructor_type)-1)`）是一個值為指標的巨集，所以沒有綁定，要從存放 -1 的槽位讀取。`null`（`SQLITE_STATIC`）無法代替它：綁定會在呼叫結束時釋放它為 JavaScript 字串建立的副本，而一個在 `sqlite3_step` 之前配置記憶體的測試，存入的是另一段文字。文字欄會以 handle 的形式回傳，交給 `readCString` 讀取，每個陳述式都要手動 finalize。',
    'Apply a batch in one transaction': '在一個交易中套用一批資料',
    '`BEGIN`, one prepared upsert (`ON CONFLICT DO UPDATE`) reset and re-bound for every row, then `COMMIT`. A row that breaks a `CHECK` constraint makes the wrapper `ROLLBACK`, which undoes the rows before it as well.':
        '`BEGIN`，一個預備好的 upsert（`ON CONFLICT DO UPDATE`），每一列都重設並重新綁定，然後 `COMMIT`。違反 `CHECK` 條件約束的列會讓包裝函式執行 `ROLLBACK`，連它之前的列也一起復原。',
    'The same `BEGIN`, reset-and-rebind loop and `COMMIT`; the failing row now makes the code finalize and `ROLLBACK` by hand, and the rows stay JavaScript arrays instead of one "account,amount" string. `sqlite3_column_int64` returns a BigInt. Each call is its own round trip to the worker, so the 10000 rows take about 40000 of them (0.85 s in headless Chromium when this was checked) where the C++ version crossed once.':
        '同樣的 `BEGIN`、重設並重新綁定的迴圈和 `COMMIT`；現在失敗的列會讓程式碼手動 finalize 並執行 `ROLLBACK`，而且各列仍是 JavaScript 陣列，而不是一個「account,amount」字串。`sqlite3_column_int64` 會回傳 BigInt。每次呼叫都是一次和 worker 之間的往返，所以這 10000 列大約需要 40000 次往返（檢查時在無頭 Chromium 中花了 0.85 秒），而 C++ 版本只跨越一次。',
    'Query JSON documents with SQL': '用 SQL 查詢 JSON 文件',
    'Keep JSON as it arrives and ask questions in SQL: `->>` reads a field, `json_each` turns an array into rows, and `json_group_object` and `json_group_array` build JSON answers.':
        'JSON 以收到的樣子保存，再用 SQL 提問：`->>` 讀取欄位，`json_each` 把陣列轉換成多列，`json_group_object` 和 `json_group_array` 則會建構 JSON 答案。',
    'The SQL does all the JSON work, so nothing changes but the plumbing: each query is prepared, bound, stepped once and finalized by hand, and its one text column is read with `readCString` before `sqlite3_finalize` frees it.':
        '所有 JSON 的工作都由 SQL 完成，所以只有串接的部分不同：每個查詢都要手動 prepare、綁定、step 一次並 finalize，它唯一的文字欄要在 `sqlite3_finalize` 釋放之前，先用 `readCString` 讀取。',
    'Search text with FTS4': '用 FTS4 搜尋文字',
    'A full-text index with `CREATE VIRTUAL TABLE … USING fts4`, queried with `MATCH` and cut into `snippet()`s. Stemming, phrases, prefixes, `NOT` and `NEAR` come with it. This build has FTS3 and FTS4 but not FTS5.':
        '用 `CREATE VIRTUAL TABLE … USING fts4` 建立全文索引，以 `MATCH` 查詢，再切成 `snippet()` 摘錄。詞幹分析、片語、前綴、`NOT` 和 `NEAR` 都包含在內。這個建置有 FTS3 和 FTS4，但沒有 FTS5。',
    'FTS4, `MATCH` and `snippet()` are SQL, so the search is the same; JavaScript binds the query, steps through the matches and reads each snippet with `readCString`. Errors come back as codes: a malformed query ends the loop, `sqlite3_finalize` returns 1 and `sqlite3_errmsg` says "malformed MATCH expression", which the code throws itself where the C++ wrapper threw.':
        'FTS4、`MATCH` 和 `snippet()` 都是 SQL，所以搜尋本身相同；JavaScript 負責綁定查詢、逐一走過符合的結果，並用 `readCString` 讀取每段摘錄。錯誤會以代碼的形式回傳：格式不正確的查詢會結束迴圈，`sqlite3_finalize` 回傳 1，`sqlite3_errmsg` 則顯示「malformed MATCH expression」；在 C++ 包裝函式拋出錯誤的地方，這段程式碼會自己拋出。',
    'Save a database to bytes and open it again': '把資料庫存成位元組，再重新開啟',
    '`sqlite3_serialize` copies a database out as the bytes of its file, and `sqlite3_deserialize` opens such bytes as a database: the way to download, upload or cache a whole database. The copy is then listed with `sqlite_schema` and `pragma_table_info`.':
        '`sqlite3_serialize` 會把資料庫複製成其檔案的位元組，`sqlite3_deserialize` 則會把這樣的位元組當成資料庫開啟：這是下載、上傳或快取整個資料庫的方式。接著再用 `sqlite_schema` 和 `pragma_table_info` 列出副本的內容。',
    'The memory handling the C++ wrapper hid is written out: `sqlite3_serialize` returns a handle to memory that JavaScript copies with `readBytes` and frees with `sqlite3_free`, and writes the size through a `sqlite3_int64 *`, here an 8-byte `allocBuffer` read as `int64`. `sqlite3_deserialize` takes its bytes in memory from `sqlite3_malloc64`, which SQLite frees with the connection, and its `SQLITE_DESERIALIZE_*` flags are imported by name like the result codes.':
        'C++ 包裝函式隱藏的記憶體處理，在這裡都寫了出來：`sqlite3_serialize` 會回傳一個指向記憶體的 handle，JavaScript 用 `readBytes` 複製它，再用 `sqlite3_free` 釋放；大小則透過 `sqlite3_int64 *` 寫出，這裡是一個以 `int64` 讀取的 8 位元組 `allocBuffer`。`sqlite3_deserialize` 接受來自 `sqlite3_malloc64` 的記憶體中的位元組，SQLite 會在連線關閉時釋放它；它的 `SQLITE_DESERIALIZE_*` 旗標和結果碼一樣依名稱匯入。',
    'A SQL command-line tool': 'SQL 命令列工具',
    'WASI has no JavaScript bindings: the program is a main() that links SQLite, built into one .wasm and run with wasmtime. This one runs SQL against a database file in the current directory and prints rows the way the sqlite3 shell does, so the file it writes opens in any SQLite tool.':
        'WASI 沒有 JavaScript 綁定：程式就是一個連結了 SQLite 的 main()，建置成一個 .wasm，再用 wasmtime 執行。這個程式會對目前目錄中的資料庫檔案執行 SQL，並像 sqlite3 shell 一樣印出各列，所以它寫出的檔案可以用任何 SQLite 工具開啟。',
};
