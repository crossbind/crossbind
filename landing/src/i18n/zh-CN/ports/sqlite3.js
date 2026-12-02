// The SQLite library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Chinese (China),
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    'Insert and query with prepared statements': '用预处理语句插入和查询',
    'The calls behind most SQLite code: `sqlite3_prepare_v2`, `sqlite3_bind_text`, `sqlite3_step` and `sqlite3_column_*`. Values go in as bound parameters, so the apostrophe in "parser\'s" is data, not SQL.':
        "大多数 SQLite 代码背后的调用：`sqlite3_prepare_v2`、`sqlite3_bind_text`、`sqlite3_step` 和 `sqlite3_column_*`。值以绑定参数的形式传入，因此“parser's”中的撇号是数据，而不是 SQL。",
    'The same calls on `sqlite3.h` as SQLite ships it. The result codes are imported by name and read once with `await`; `SQLITE_TRANSIENT`, `((sqlite3_destructor_type)-1)`, is a macro whose value is a pointer, so it has no binding and is read from a slot holding -1. `null` (`SQLITE_STATIC`) is no stand-in: the binding frees its copy of a JavaScript string when the call returns, and a test that allocated before `sqlite3_step` stored other text. Text columns come back as handles for `readCString`, and every statement is finalized by hand.':
        '直接在 SQLite 原样提供的 `sqlite3.h` 上进行同样的调用。结果码按名称导入，并用 `await` 读取一次；`SQLITE_TRANSIENT`（即 `((sqlite3_destructor_type)-1)`）是一个值为指针的宏，所以没有绑定，要从一个存放 -1 的槽位中读取。`null`（`SQLITE_STATIC`）不能代替它：绑定会在调用返回时释放它为 JavaScript 字符串创建的副本，一个在 `sqlite3_step` 之前分配了内存的测试就存入了别的文本。文本列以句柄的形式返回，供 `readCString` 读取，每条语句都要手动 finalize。',
    'Apply a batch in one transaction': '在一个事务中应用一批更改',
    '`BEGIN`, one prepared upsert (`ON CONFLICT DO UPDATE`) reset and re-bound for every row, then `COMMIT`. A row that breaks a `CHECK` constraint makes the wrapper `ROLLBACK`, which undoes the rows before it as well.':
        '`BEGIN`，然后对每一行重置并重新绑定同一条预处理的 upsert 语句（`ON CONFLICT DO UPDATE`），最后 `COMMIT`。违反 `CHECK` 约束的行会让包装代码执行 `ROLLBACK`，它之前的行也会一并撤销。',
    'The same `BEGIN`, reset-and-rebind loop and `COMMIT`; the failing row now makes the code finalize and `ROLLBACK` by hand, and the rows stay JavaScript arrays instead of one "account,amount" string. `sqlite3_column_int64` returns a BigInt. Each call is its own round trip to the worker, so the 10000 rows take about 40000 of them (0.85 s in headless Chromium when this was checked) where the C++ version crossed once.':
        '同样的 `BEGIN`、重置并重新绑定的循环和 `COMMIT`；现在，出错的行会让代码手动 finalize 并执行 `ROLLBACK`，这些行也保持为 JavaScript 数组，而不是一个“account,amount”字符串。`sqlite3_column_int64` 返回 BigInt。每次调用都是一次与 worker 之间的往返，所以 10000 行大约需要 40000 次往返（检查时在无头 Chromium 中用时 0.85 秒），而 C++ 版本只跨越一次边界。',
    'Query JSON documents with SQL': '用 SQL 查询 JSON 文档',
    'Keep JSON as it arrives and ask questions in SQL: `->>` reads a field, `json_each` turns an array into rows, and `json_group_object` and `json_group_array` build JSON answers.':
        '按原样保存收到的 JSON，再用 SQL 提问：`->>` 读取字段，`json_each` 把数组变成多行，`json_group_object` 和 `json_group_array` 则构造 JSON 形式的答案。',
    'The SQL does all the JSON work, so nothing changes but the plumbing: each query is prepared, bound, stepped once and finalized by hand, and its one text column is read with `readCString` before `sqlite3_finalize` frees it.':
        '所有 JSON 处理都由 SQL 完成，所以除了外围的调用代码之外什么都不用改：每个查询都要手动 prepare、bind、step 一次再 finalize，它唯一的文本列要在 `sqlite3_finalize` 释放之前用 `readCString` 读取。',
    'Search text with FTS4': '用 FTS4 搜索文本',
    'A full-text index with `CREATE VIRTUAL TABLE … USING fts4`, queried with `MATCH` and cut into `snippet()`s. Stemming, phrases, prefixes, `NOT` and `NEAR` come with it. This build has FTS3 and FTS4 but not FTS5.':
        '用 `CREATE VIRTUAL TABLE … USING fts4` 建立全文索引，用 `MATCH` 查询，并用 `snippet()` 截取摘要片段。词干提取、短语、前缀、`NOT` 和 `NEAR` 都随之支持。这个构建包含 FTS3 和 FTS4，但不包含 FTS5。',
    'FTS4, `MATCH` and `snippet()` are SQL, so the search is the same; JavaScript binds the query, steps through the matches and reads each snippet with `readCString`. Errors come back as codes: a malformed query ends the loop, `sqlite3_finalize` returns 1 and `sqlite3_errmsg` says "malformed MATCH expression", which the code throws itself where the C++ wrapper threw.':
        'FTS4、`MATCH` 和 `snippet()` 都是 SQL，所以搜索方式相同；JavaScript 绑定查询，逐条遍历匹配结果，并用 `readCString` 读取每个摘要片段。错误以错误码的形式返回：格式错误的查询会结束循环，`sqlite3_finalize` 返回 1，`sqlite3_errmsg` 给出“malformed MATCH expression”，代码会在 C++ 包装代码抛出异常的地方自行抛出它。',
    'Save a database to bytes and open it again': '把数据库保存为字节，再重新打开',
    '`sqlite3_serialize` copies a database out as the bytes of its file, and `sqlite3_deserialize` opens such bytes as a database: the way to download, upload or cache a whole database. The copy is then listed with `sqlite_schema` and `pragma_table_info`.':
        '`sqlite3_serialize` 把数据库复制为其文件的字节，`sqlite3_deserialize` 则把这样的字节作为数据库打开：这就是下载、上传或缓存整个数据库的方法。之后用 `sqlite_schema` 和 `pragma_table_info` 列出副本的内容。',
    'The memory handling the C++ wrapper hid is written out: `sqlite3_serialize` returns a handle to memory that JavaScript copies with `readBytes` and frees with `sqlite3_free`, and writes the size through a `sqlite3_int64 *`, here an 8-byte `allocBuffer` read as `int64`. `sqlite3_deserialize` takes its bytes in memory from `sqlite3_malloc64`, which SQLite frees with the connection, and its `SQLITE_DESERIALIZE_*` flags are imported by name like the result codes.':
        'C++ 包装代码隐藏的内存处理，在这里都明确写了出来：`sqlite3_serialize` 返回一个指向内存的句柄，JavaScript 用 `readBytes` 复制它，再用 `sqlite3_free` 释放；它还通过 `sqlite3_int64 *` 写出大小，这里是一个作为 `int64` 读取的 8 字节 `allocBuffer`。`sqlite3_deserialize` 接受的字节要位于 `sqlite3_malloc64` 分配的内存中，SQLite 会在关闭连接时释放这块内存；它的 `SQLITE_DESERIALIZE_*` 标志和结果码一样按名称导入。',
    'A SQL command-line tool': 'SQL 命令行工具',
    'WASI has no JavaScript bindings: the program is a main() that links SQLite, built into one .wasm and run with wasmtime. This one runs SQL against a database file in the current directory and prints rows the way the sqlite3 shell does, so the file it writes opens in any SQLite tool.':
        'WASI 没有 JavaScript 绑定：程序就是一个链接了 SQLite 的 main()，构建成一个 .wasm，再用 wasmtime 运行。这个程序对当前目录中的数据库文件执行 SQL，并像 sqlite3 shell 那样输出各行，所以它写出的文件可以在任何 SQLite 工具中打开。',
};
