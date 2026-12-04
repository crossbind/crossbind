// The sqlite3 demo apps (src/apps/sqlite3.jsx) in Chinese (China), keyed by the English.
export default {
    '{count} row': '{count} 行',
    '{count} rows': '{count} 行',
    'Every guide, reference, library and changelog page of crossbind.dev, split into its sections, goes into a SQLite FTS4 index in this tab. It matches word stems, phrases, prefixes, NEAR and NOT, and a BM25 function written in C++ ranks the results, because FTS4 has no ranking of its own.':
        'crossbind.dev 的每个指南、参考、库和更新日志页面都会按小节拆分，放入这个标签页中的 SQLite FTS4 索引。它支持匹配词干、短语、前缀、NEAR 和 NOT，并由一个用 C++ 编写的 BM25 函数对结果排序，因为 FTS4 本身没有排序功能。',
    'FTS QUERY': 'FTS 查询',
    'Index this site': '为本站建立索引',
    'The text is the site\'s own page data, the same copy you are reading. Try what substring matching cannot do: `parse` also finds "parsing", quotes make a phrase, `*` a prefix.':
        '这些文本就是本站自己的页面数据：你正在阅读的这些页面的英文原文。试试子字符串匹配做不到的事：`parse` 也能找到“parsing”，加引号表示短语，`*` 表示前缀。',
    'matching sections': '匹配的小节',
    'to match and rank, in SQLite': '在 SQLite 中匹配并排序的用时',
    'Not a complete FTS query yet: {error}': '还不是完整的 FTS 查询：{error}',
    '{sections} sections from {pages} pages, {characters} K characters, indexed in {ms} ms':
        '{sections} 个小节，来自 {pages} 个页面，共 {characters} K 个字符，索引用时 {ms} ms',
    'Index the site, then search it as you type.': '先为本站建立索引，然后边输入边搜索。',
    'B-tree index on x': 'x 上的 B 树索引',
    'No index: every row': '无索引：逐行读取',
    corner: '角落',
    center: '中心',
    'wide strip': '宽条带',
    '{count} generated point; drag to query a box': '{count} 个生成的点；拖动即可框选查询',
    '{count} generated points; drag to query a box': '{count} 个生成的点；拖动即可框选查询',
    "Drag a box across the points. SQLite's R*Tree finds them through its spatial index; the same query then runs against a B-tree index on x and against a table with no index at all, each timed here in your tab, next to the plan SQLite chose for it.":
        '在这些点上拖出一个框。SQLite 的 R*Tree 通过它的空间索引找到这些点；随后同样的查询还会分别在 x 上的 B 树索引和完全没有索引的表上运行，每次都在你的标签页中计时，并与 SQLite 为它选择的查询计划并排显示。',
    'or try': '或者试试',
    'A B-tree index narrows the search by x alone, so a box that is wide in x can make it slower than reading every row. The R*Tree narrows by both.':
        'B 树索引只按 x 缩小搜索范围，所以一个在 x 方向很宽的框，可能会让它比逐行读取还慢。R*Tree 则同时按两个方向缩小范围。',
    'Load {count} point': '加载 {count} 个点',
    'Load {count} points': '加载 {count} 个点',
    'The module fills three tables with the same generated points; the page draws them from the same xorshift32 sequence, so only the answers cross over.':
        '模块用同样的生成点填充三个表；页面用同一个 xorshift32 序列绘制这些点，所以只有查询结果需要跨越边界传递。',
    'points in x {x0}–{x1}, y {y0}–{y1}': 'x {x0}–{x1}、y {y0}–{y1} 范围内的点',
    'faster than reading every row': '比逐行读取更快',
    'Release to time the three queries.': '松开即可为三个查询计时。',
    '{count} point in three tables, generated in {ms} ms · each time is the mean of repeated runs inside the module':
        '三个表中的 {count} 个点，生成用时 {ms} ms · 每个时间都是在模块内重复运行的平均值',
    '{count} points in three tables, generated in {ms} ms · each time is the mean of repeated runs inside the module':
        '三个表中的 {count} 个点，生成用时 {ms} ms · 每个时间都是在模块内重复运行的平均值',
    'Load the points, then drag a box over them.': '先加载这些点，然后在它们上面拖出一个框。',
    'p50 and p95 per route': '各路由的 p50 和 p95',
    'error spike, 5-minute average': '错误激增，5 分钟平均值',
    'JSON: cache hits by region': 'JSON：按区域统计的缓存命中',
    schema: '表结构',
    'The statement ran and returned no columns.': '语句已执行，但没有返回任何列。',
    'TABLES AND VIEWS': '表和视图',
    '{count} index or trigger': '{count} 个索引和触发器',
    '{count} indexes and triggers': '{count} 个索引和触发器',
    'CSV of the last statement: {count} row': '上一条语句的 CSV：{count} 行',
    'CSV of the last statement: {count} rows': '上一条语句的 CSV：{count} 行',
    'VACUUM INTO wrote a compacted copy: {size} B, from {original} B':
        'VACUUM INTO 写出了一个压缩后的副本：{size} B，原为 {original} B',
    "Open a .sqlite or .db file, a GeoPackage or an MBTiles tile set to see its tables, run SQL on it and export the result as CSV. SQLite opens it read-only as an immutable database, so it never writes to your file, and a WAL-mode file opens without its -wal and -shm companions. Or generate a log of 100,000 API requests and ask it for p95 latency with SQLite's percentile().":
        '打开一个 .sqlite 或 .db 文件、GeoPackage 或 MBTiles 瓦片集，查看它的表，对它运行 SQL，并把结果导出为 CSV。SQLite 以只读方式把它作为不可变数据库打开，所以绝不会写入你的文件；WAL 模式的文件也可以在没有配套的 -wal 和 -shm 文件的情况下打开。或者生成一份包含 100,000 个 API 请求的日志，用 SQLite 的 percentile() 查询 p95 延迟。',
    'Open the sample log': '打开示例日志',
    'Download CSV': '下载 CSV',
    'Save a compacted copy': '保存压缩后的副本',
    'Check integrity': '检查完整性',
    "Your file stays in this tab: it is copied into the module's in-memory filesystem and never uploaded. Changes still waiting in a separate -wal file are not part of what you see.":
        '你的文件只保留在这个标签页中：它会被复制到模块的内存文件系统中，绝不会上传。仍在单独的 -wal 文件中等待写入的更改，不包含在你看到的内容里。',
    'SQLite database': 'SQLite 数据库',
    table: '表',
    tables: '表',
    'journal mode': '日志模式',
    'pages of {size} B': '页，每页 {size} B',
    '(the first {count})': '（前 {count} 行）',
    '{time} in SQLite': 'SQLite 中用时 {time}',
    'last written by SQLite {version}': '最后由 SQLite {version} 写入',
    'Open the sample or a SQLite file of your own to see its tables and query it.': '打开示例或你自己的 SQLite 文件，查看它的表并进行查询。',
};
