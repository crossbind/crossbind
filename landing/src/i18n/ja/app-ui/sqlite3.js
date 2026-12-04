// The sqlite3 demo apps (src/apps/sqlite3.jsx) in Japanese, keyed by the English.
export default {
    '{count} row': '{count} 行',
    '{count} rows': '{count} 行',
    'Every guide, reference, library and changelog page of crossbind.dev, split into its sections, goes into a SQLite FTS4 index in this tab. It matches word stems, phrases, prefixes, NEAR and NOT, and a BM25 function written in C++ ranks the results, because FTS4 has no ranking of its own.':
        'crossbind.dev のガイド、リファレンス、ライブラリ、変更履歴のすべてのページを、セクションごとに分けて、このタブの SQLite FTS4 インデックスに入れます。語幹、フレーズ、前方一致、NEAR、NOT で検索でき、FTS4 には独自のランキングがないため、C++ で書いた BM25 関数が結果を順位付けします。',
    'FTS QUERY': 'FTS クエリ',
    'Index this site': 'このサイトをインデックス化',
    'The text is the site\'s own page data, the same copy you are reading. Try what substring matching cannot do: `parse` also finds "parsing", quotes make a phrase, `*` a prefix.':
        'テキストはこのサイト自身のページデータで、今読んでいるページの英語の原文です。部分文字列の一致ではできないことを試してください：`parse` は「parsing」も見つけ、引用符はフレーズを、`*` は前方一致を表します。',
    'matching sections': '一致したセクション',
    'to match and rank, in SQLite': 'SQLite での一致検索と順位付け',
    'Not a complete FTS query yet: {error}': 'まだ完全な FTS クエリではありません：{error}',
    '{sections} sections from {pages} pages, {characters} K characters, indexed in {ms} ms':
        '{pages} ページの {sections} セクション、{characters} K 文字を {ms} ms でインデックス化',
    'Index the site, then search it as you type.': 'サイトをインデックス化すると、入力しながら検索できます。',
    'B-tree index on x': 'x の B-tree インデックス',
    'No index: every row': 'インデックスなし：全行',
    corner: '隅',
    center: '中央',
    'wide strip': '横長の帯',
    '{count} generated point; drag to query a box': '生成した {count} 個の点。ドラッグすると矩形の範囲を検索します',
    '{count} generated points; drag to query a box': '生成した {count} 個の点。ドラッグすると矩形の範囲を検索します',
    "Drag a box across the points. SQLite's R*Tree finds them through its spatial index; the same query then runs against a B-tree index on x and against a table with no index at all, each timed here in your tab, next to the plan SQLite chose for it.":
        '点の上をドラッグして矩形を描いてください。SQLite の R*Tree が空間インデックスを使って点を見つけます。続いて同じクエリを、x の B-tree インデックスに対して、さらにインデックスのないテーブルに対して実行し、それぞれの時間をこのタブで測って、SQLite が選んだ実行計画と並べて表示します。',
    'or try': 'または',
    'A B-tree index narrows the search by x alone, so a box that is wide in x can make it slower than reading every row. The R*Tree narrows by both.':
        'B-tree インデックスは x だけで検索を絞り込むので、x 方向に広い矩形では全行を読むより遅くなることがあります。R*Tree は両方で絞り込みます。',
    'Load {count} point': '{count} 個の点を読み込む',
    'Load {count} points': '{count} 個の点を読み込む',
    'The module fills three tables with the same generated points; the page draws them from the same xorshift32 sequence, so only the answers cross over.':
        'モジュールは生成した同じ点で 3 つのテーブルを埋めます。ページも同じ xorshift32 の数列から点を描くので、やり取りするのは答えだけです。',
    'points in x {x0}–{x1}, y {y0}–{y1}': 'x {x0}～{x1}、y {y0}～{y1} の点',
    'faster than reading every row': '全行を読むより高速',
    'Release to time the three queries.': 'ドラッグを終えると、3 つのクエリの時間を測ります。',
    '{count} point in three tables, generated in {ms} ms · each time is the mean of repeated runs inside the module':
        '3 つのテーブルに {count} 個の点、{ms} ms で生成 · 各時間はモジュール内で繰り返した実行の平均です',
    '{count} points in three tables, generated in {ms} ms · each time is the mean of repeated runs inside the module':
        '3 つのテーブルに {count} 個の点、{ms} ms で生成 · 各時間はモジュール内で繰り返した実行の平均です',
    'Load the points, then drag a box over them.': '点を読み込んでから、その上をドラッグして矩形を描いてください。',
    'p50 and p95 per route': 'ルートごとの p50 と p95',
    'error spike, 5-minute average': 'エラーの急増、5 分間の平均',
    'JSON: cache hits by region': 'JSON：リージョン別のキャッシュヒット',
    schema: 'スキーマ',
    'The statement ran and returned no columns.': '文は実行されましたが、列を返しませんでした。',
    'TABLES AND VIEWS': 'テーブルとビュー',
    '{count} index or trigger': '{count} 個のインデックスとトリガー',
    '{count} indexes and triggers': '{count} 個のインデックスとトリガー',
    'CSV of the last statement: {count} row': '最後の文の CSV：{count} 行',
    'CSV of the last statement: {count} rows': '最後の文の CSV：{count} 行',
    'VACUUM INTO wrote a compacted copy: {size} B, from {original} B':
        'VACUUM INTO が圧縮したコピーを書き出しました：{original} B → {size} B',
    "Open a .sqlite or .db file, a GeoPackage or an MBTiles tile set to see its tables, run SQL on it and export the result as CSV. SQLite opens it read-only as an immutable database, so it never writes to your file, and a WAL-mode file opens without its -wal and -shm companions. Or generate a log of 100,000 API requests and ask it for p95 latency with SQLite's percentile().":
        '.sqlite や .db のファイル、GeoPackage、MBTiles のタイルセットを開くと、そのテーブルを表示し、SQL を実行して結果を CSV に書き出せます。SQLite はそれを読み取り専用の immutable データベースとして開くので、ファイルに書き込むことはありません。WAL モードのファイルも、付随する -wal と -shm のファイルなしで開けます。また、10 万件の API リクエストのログを生成し、SQLite の percentile() で p95 レイテンシを求めることもできます。',
    'Open the sample log': 'サンプルのログを開く',
    'Download CSV': 'CSV をダウンロード',
    'Save a compacted copy': '圧縮したコピーを保存',
    'Check integrity': '整合性を確認',
    "Your file stays in this tab: it is copied into the module's in-memory filesystem and never uploaded. Changes still waiting in a separate -wal file are not part of what you see.":
        '手元のファイルはこのタブの中にとどまります。モジュールのメモリ上のファイルシステムにコピーされ、アップロードされることはありません。別の -wal ファイルにまだ残っている変更は、表示される内容に含まれません。',
    'SQLite database': 'SQLite データベース',
    table: 'テーブル',
    tables: 'テーブル',
    'journal mode': 'ジャーナルモード',
    'pages of {size} B': '{size} B のページ',
    '(the first {count})': '（最初の {count} 行）',
    '{time} in SQLite': 'SQLite で {time}',
    'last written by SQLite {version}': '最後に書き込んだのは SQLite {version}',
    'Open the sample or a SQLite file of your own to see its tables and query it.':
        'サンプルか手元の SQLite ファイルを開くと、そのテーブルを表示し、クエリを実行できます。',
};
