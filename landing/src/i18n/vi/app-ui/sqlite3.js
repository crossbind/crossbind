// The sqlite3 demo apps (src/apps/sqlite3.jsx) in Vietnamese, keyed by the English.
export default {
    '{count} row': '{count} dòng',
    '{count} rows': '{count} dòng',
    'Every guide, reference, library and changelog page of crossbind.dev, split into its sections, goes into a SQLite FTS4 index in this tab. It matches word stems, phrases, prefixes, NEAR and NOT, and a BM25 function written in C++ ranks the results, because FTS4 has no ranking of its own.':
        'Mọi trang hướng dẫn, tham khảo, thư viện và nhật ký thay đổi của crossbind.dev, được chia thành các mục, đi vào một chỉ mục SQLite FTS4 ngay trong tab này. Nó khớp gốc từ, cụm từ, tiền tố, NEAR và NOT, và một hàm BM25 viết bằng C++ xếp hạng kết quả, vì FTS4 không có cơ chế xếp hạng riêng.',
    'FTS QUERY': 'TRUY VẤN FTS',
    'Index this site': 'Lập chỉ mục trang này',
    'The text is the site\'s own page data, the same copy you are reading. Try what substring matching cannot do: `parse` also finds "parsing", quotes make a phrase, `*` a prefix.':
        'Văn bản là dữ liệu trang của chính site này, cũng là nội dung bạn đang đọc. Hãy thử những gì so khớp chuỗi con không làm được: `parse` cũng tìm thấy "parsing", dấu ngoặc kép tạo một cụm từ, `*` tạo một tiền tố.',
    'matching sections': 'mục khớp',
    'to match and rank, in SQLite': 'để khớp và xếp hạng, trong SQLite',
    'Not a complete FTS query yet: {error}': 'Chưa phải một truy vấn FTS hoàn chỉnh: {error}',
    '{sections} sections from {pages} pages, {characters} K characters, indexed in {ms} ms':
        '{sections} mục từ {pages} trang, {characters} nghìn ký tự, được lập chỉ mục trong {ms} ms',
    'Index the site, then search it as you type.': 'Lập chỉ mục trang, rồi tìm kiếm ngay khi bạn gõ.',
    'B-tree index on x': 'Chỉ mục B-tree trên x',
    'No index: every row': 'Không có chỉ mục: mọi dòng',
    corner: 'góc',
    center: 'tâm',
    'wide strip': 'dải rộng',
    '{count} generated point; drag to query a box': '{count} điểm được tạo ra; kéo để truy vấn một khung',
    '{count} generated points; drag to query a box': '{count} điểm được tạo ra; kéo để truy vấn một khung',
    "Drag a box across the points. SQLite's R*Tree finds them through its spatial index; the same query then runs against a B-tree index on x and against a table with no index at all, each timed here in your tab, next to the plan SQLite chose for it.":
        'Kéo một khung qua các điểm. R*Tree của SQLite tìm chúng qua chỉ mục không gian của nó; sau đó cùng truy vấn đó chạy với một chỉ mục B-tree trên x và với một bảng hoàn toàn không có chỉ mục, mỗi lần đều được đo thời gian ngay trong tab của bạn, bên cạnh kế hoạch mà SQLite chọn cho nó.',
    'or try': 'hoặc thử',
    'A B-tree index narrows the search by x alone, so a box that is wide in x can make it slower than reading every row. The R*Tree narrows by both.':
        'Một chỉ mục B-tree chỉ thu hẹp tìm kiếm theo x, nên một khung rộng theo x có thể khiến nó chậm hơn cả việc đọc mọi dòng. R*Tree thu hẹp theo cả hai chiều.',
    'Load {count} point': 'Nạp {count} điểm',
    'Load {count} points': 'Nạp {count} điểm',
    'The module fills three tables with the same generated points; the page draws them from the same xorshift32 sequence, so only the answers cross over.':
        'Module điền cùng các điểm được tạo ra vào ba bảng; trang vẽ chúng từ cùng dãy xorshift32, nên chỉ có câu trả lời đi qua lại.',
    'points in x {x0}–{x1}, y {y0}–{y1}': 'các điểm trong x {x0}–{x1}, y {y0}–{y1}',
    'faster than reading every row': 'nhanh hơn đọc mọi dòng',
    'Release to time the three queries.': 'Thả chuột để đo thời gian ba truy vấn.',
    '{count} point in three tables, generated in {ms} ms · each time is the mean of repeated runs inside the module':
        '{count} điểm trong ba bảng, được tạo trong {ms} ms · mỗi thời gian là trung bình của các lần chạy lặp lại bên trong module',
    '{count} points in three tables, generated in {ms} ms · each time is the mean of repeated runs inside the module':
        '{count} điểm trong ba bảng, được tạo trong {ms} ms · mỗi thời gian là trung bình của các lần chạy lặp lại bên trong module',
    'Load the points, then drag a box over them.': 'Nạp các điểm, rồi kéo một khung qua chúng.',
    'p50 and p95 per route': 'p50 và p95 theo từng route',
    'error spike, 5-minute average': 'đột biến lỗi, trung bình 5 phút',
    'JSON: cache hits by region': 'JSON: cache hit theo vùng',
    schema: 'schema',
    'The statement ran and returned no columns.': 'Câu lệnh đã chạy và không trả về cột nào.',
    'TABLES AND VIEWS': 'BẢNG VÀ VIEW',
    '{count} index or trigger': '{count} chỉ mục hoặc trigger',
    '{count} indexes and triggers': '{count} chỉ mục và trigger',
    'CSV of the last statement: {count} row': 'CSV của câu lệnh gần nhất: {count} dòng',
    'CSV of the last statement: {count} rows': 'CSV của câu lệnh gần nhất: {count} dòng',
    'VACUUM INTO wrote a compacted copy: {size} B, from {original} B':
        'VACUUM INTO đã ghi một bản sao thu gọn: {size} B, từ {original} B',
    "Open a .sqlite or .db file, a GeoPackage or an MBTiles tile set to see its tables, run SQL on it and export the result as CSV. SQLite opens it read-only as an immutable database, so it never writes to your file, and a WAL-mode file opens without its -wal and -shm companions. Or generate a log of 100,000 API requests and ask it for p95 latency with SQLite's percentile().":
        'Mở một file .sqlite hoặc .db, một GeoPackage hoặc một bộ tile MBTiles để xem các bảng của nó, chạy SQL trên nó và xuất kết quả ra CSV. SQLite mở nó ở chế độ chỉ đọc như một cơ sở dữ liệu bất biến, nên nó không bao giờ ghi vào file của bạn, và một file ở chế độ WAL mở được mà không cần các file -wal và -shm đi kèm. Hoặc tạo log của 100.000 request API và hỏi nó độ trễ p95 bằng percentile() của SQLite.',
    'Open the sample log': 'Mở log mẫu',
    'Download CSV': 'Tải CSV về',
    'Save a compacted copy': 'Lưu một bản sao thu gọn',
    'Check integrity': 'Kiểm tra tính toàn vẹn',
    "Your file stays in this tab: it is copied into the module's in-memory filesystem and never uploaded. Changes still waiting in a separate -wal file are not part of what you see.":
        'File của bạn ở lại trong tab này: nó được sao chép vào hệ thống file trong bộ nhớ của module và không bao giờ được tải lên. Các thay đổi còn chờ trong một file -wal riêng không nằm trong những gì bạn thấy.',
    'SQLite database': 'Cơ sở dữ liệu SQLite',
    table: 'bảng',
    tables: 'bảng',
    'journal mode': 'chế độ journal',
    'pages of {size} B': 'trang cỡ {size} B',
    '(the first {count})': '({count} dòng đầu tiên)',
    '{time} in SQLite': '{time} trong SQLite',
    'last written by SQLite {version}': 'được SQLite {version} ghi lần cuối',
    'Open the sample or a SQLite file of your own to see its tables and query it.':
        'Mở file mẫu hoặc một file SQLite của bạn để xem các bảng và truy vấn nó.',
};
