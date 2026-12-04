// The sqlite3 demo apps (src/apps/sqlite3.jsx) in Korean, keyed by the English.
export default {
    '{count} row': '행 {count}개',
    '{count} rows': '행 {count}개',
    'Every guide, reference, library and changelog page of crossbind.dev, split into its sections, goes into a SQLite FTS4 index in this tab. It matches word stems, phrases, prefixes, NEAR and NOT, and a BM25 function written in C++ ranks the results, because FTS4 has no ranking of its own.':
        'crossbind.dev의 모든 가이드, 레퍼런스, 라이브러리, 변경 로그 페이지를 섹션별로 나누어 이 탭의 SQLite FTS4 인덱스에 넣습니다. 어간, 구문, 접두사, NEAR, NOT으로 일치시키며, FTS4에는 자체 순위가 없으므로 C++로 작성한 BM25 함수가 결과의 순위를 매깁니다.',
    'FTS QUERY': 'FTS 쿼리',
    'Index this site': '이 사이트 인덱싱하기',
    'The text is the site\'s own page data, the same copy you are reading. Try what substring matching cannot do: `parse` also finds "parsing", quotes make a phrase, `*` a prefix.':
        '텍스트는 사이트 자체의 페이지 데이터로, 지금 읽고 있는 바로 그 문구입니다. 부분 문자열 일치로는 할 수 없는 것을 해 보세요. `parse`는 "parsing"도 찾고, 따옴표는 구문을, `*` 기호는 접두사를 만듭니다.',
    'matching sections': '일치하는 섹션',
    'to match and rank, in SQLite': 'SQLite에서 일치 검사와 순위 매기기에 걸린 시간',
    'Not a complete FTS query yet: {error}': '아직 완전한 FTS 쿼리가 아닙니다: {error}',
    '{sections} sections from {pages} pages, {characters} K characters, indexed in {ms} ms':
        '페이지 {pages}개의 섹션 {sections}개, {characters}K자, {ms} ms 만에 인덱싱됨',
    'Index the site, then search it as you type.': '사이트를 인덱싱한 다음, 입력하는 대로 검색하세요.',
    'B-tree index on x': 'x의 B-tree 인덱스',
    'No index: every row': '인덱스 없음: 모든 행',
    corner: '모서리',
    center: '가운데',
    'wide strip': '넓은 띠',
    '{count} generated point; drag to query a box': '생성된 점 {count}개, 드래그해서 상자 영역을 조회하세요',
    '{count} generated points; drag to query a box': '생성된 점 {count}개, 드래그해서 상자 영역을 조회하세요',
    "Drag a box across the points. SQLite's R*Tree finds them through its spatial index; the same query then runs against a B-tree index on x and against a table with no index at all, each timed here in your tab, next to the plan SQLite chose for it.":
        '점들 위로 상자를 드래그하세요. SQLite의 R*Tree가 공간 인덱스로 점을 찾고, 같은 쿼리를 x의 B-tree 인덱스와 인덱스가 전혀 없는 테이블에도 실행합니다. 각각 이 탭에서 시간을 재며, SQLite가 고른 실행 계획도 함께 보여 줍니다.',
    'or try': '또는 해 보기',
    'A B-tree index narrows the search by x alone, so a box that is wide in x can make it slower than reading every row. The R*Tree narrows by both.':
        'B-tree 인덱스는 x만으로 검색 범위를 좁히므로, x 방향으로 넓은 상자에서는 모든 행을 읽는 것보다 느려질 수 있습니다. R*Tree는 두 축 모두로 좁힙니다.',
    'Load {count} point': '점 {count}개 불러오기',
    'Load {count} points': '점 {count}개 불러오기',
    'The module fills three tables with the same generated points; the page draws them from the same xorshift32 sequence, so only the answers cross over.':
        '모듈은 생성한 같은 점으로 테이블 세 개를 채우고, 페이지는 같은 xorshift32 수열에서 점을 그리므로 답만 넘어옵니다.',
    'points in x {x0}–{x1}, y {y0}–{y1}': 'x {x0}–{x1}, y {y0}–{y1} 범위의 점',
    'faster than reading every row': '모든 행을 읽을 때보다 빠름',
    'Release to time the three queries.': '놓으면 세 쿼리의 시간을 잽니다.',
    '{count} point in three tables, generated in {ms} ms · each time is the mean of repeated runs inside the module':
        '테이블 세 개에 점 {count}개, {ms} ms 만에 생성 · 각 시간은 모듈 안에서 반복 실행한 평균',
    '{count} points in three tables, generated in {ms} ms · each time is the mean of repeated runs inside the module':
        '테이블 세 개에 점 {count}개, {ms} ms 만에 생성 · 각 시간은 모듈 안에서 반복 실행한 평균',
    'Load the points, then drag a box over them.': '점을 불러온 다음, 그 위로 상자를 드래그하세요.',
    'p50 and p95 per route': '경로별 p50, p95',
    'error spike, 5-minute average': '오류 급증, 5분 평균',
    'JSON: cache hits by region': 'JSON: 지역별 캐시 적중',
    schema: '스키마',
    'The statement ran and returned no columns.': '문이 실행되었으며 열을 반환하지 않았습니다.',
    'TABLES AND VIEWS': '테이블과 뷰',
    '{count} index or trigger': '인덱스 또는 트리거 {count}개',
    '{count} indexes and triggers': '인덱스와 트리거 {count}개',
    'CSV of the last statement: {count} row': '마지막 문의 CSV: 행 {count}개',
    'CSV of the last statement: {count} rows': '마지막 문의 CSV: 행 {count}개',
    'VACUUM INTO wrote a compacted copy: {size} B, from {original} B':
        'VACUUM INTO가 공간을 줄인 사본을 썼습니다: {original} B에서 {size} B로',
    "Open a .sqlite or .db file, a GeoPackage or an MBTiles tile set to see its tables, run SQL on it and export the result as CSV. SQLite opens it read-only as an immutable database, so it never writes to your file, and a WAL-mode file opens without its -wal and -shm companions. Or generate a log of 100,000 API requests and ask it for p95 latency with SQLite's percentile().":
        '.sqlite나 .db 파일, GeoPackage, MBTiles 타일 세트를 열어 테이블을 보고, SQL을 실행하고, 결과를 CSV로 내보내세요. SQLite는 파일을 변경 불가능한 데이터베이스로 읽기 전용으로 열므로 파일에 절대 쓰지 않으며, WAL 모드 파일은 -wal, -shm 파일 없이도 열립니다. 또는 API 요청 100,000개의 로그를 생성하고 SQLite의 percentile()로 p95 지연 시간을 물어보세요.',
    'Open the sample log': '샘플 로그 열기',
    'Download CSV': 'CSV 내려받기',
    'Save a compacted copy': '공간을 줄인 사본 저장하기',
    'Check integrity': '무결성 검사',
    "Your file stays in this tab: it is copied into the module's in-memory filesystem and never uploaded. Changes still waiting in a separate -wal file are not part of what you see.":
        '내 파일은 이 탭 안에 머뭅니다. 모듈의 메모리 내 파일 시스템에 복사될 뿐, 업로드되지 않습니다. 별도의 -wal 파일에 아직 남아 있는 변경 사항은 보이는 내용에 포함되지 않습니다.',
    'SQLite database': 'SQLite 데이터베이스',
    table: '테이블',
    tables: '테이블',
    'journal mode': '저널 모드',
    'pages of {size} B': '{size} B 크기 페이지',
    '(the first {count})': '(처음 {count}개)',
    '{time} in SQLite': 'SQLite에서 {time}',
    'last written by SQLite {version}': '마지막으로 SQLite {version} 버전이 씀',
    'Open the sample or a SQLite file of your own to see its tables and query it.':
        '샘플이나 내 SQLite 파일을 열어 테이블을 보고 쿼리해 보세요.',
};
