// The sqlite3 demo apps (src/apps/sqlite3.jsx) in Brazilian Portuguese, keyed by the English.
export default {
    '{count} row': '{count} linha',
    '{count} rows': '{count} linhas',
    'Every guide, reference, library and changelog page of crossbind.dev, split into its sections, goes into a SQLite FTS4 index in this tab. It matches word stems, phrases, prefixes, NEAR and NOT, and a BM25 function written in C++ ranks the results, because FTS4 has no ranking of its own.':
        'Cada página de guia, de referência, de biblioteca e de notas de versão do crossbind.dev, dividida nas seções dela, entra em um índice FTS4 do SQLite nesta aba. Ele encontra radicais de palavras, frases, prefixos, NEAR e NOT, e uma função BM25 escrita em C++ ordena os resultados, porque o FTS4 não tem ranking próprio.',
    'FTS QUERY': 'CONSULTA FTS',
    'Index this site': 'Indexar este site',
    'The text is the site\'s own page data, the same copy you are reading. Try what substring matching cannot do: `parse` also finds "parsing", quotes make a phrase, `*` a prefix.':
        'O texto são os próprios dados das páginas do site: os originais em inglês das páginas que você lê. Experimente o que uma busca por substring não consegue: `parse` também encontra “parsing”, aspas formam uma frase, e `*`, um prefixo.',
    'matching sections': 'seções correspondentes',
    'to match and rank, in SQLite': 'para encontrar e ordenar, no SQLite',
    'Not a complete FTS query yet: {error}': 'Ainda não é uma consulta FTS completa: {error}',
    '{sections} sections from {pages} pages, {characters} K characters, indexed in {ms} ms':
        '{sections} seções de {pages} páginas, {characters} mil caracteres, indexadas em {ms} ms',
    'Index the site, then search it as you type.': 'Indexe o site e depois pesquise nele enquanto digita.',
    'B-tree index on x': 'Índice B-tree em x',
    'No index: every row': 'Sem índice: todas as linhas',
    corner: 'canto',
    center: 'centro',
    'wide strip': 'faixa larga',
    '{count} generated point; drag to query a box': '{count} ponto gerado; arraste para consultar uma caixa',
    '{count} generated points; drag to query a box': '{count} pontos gerados; arraste para consultar uma caixa',
    "Drag a box across the points. SQLite's R*Tree finds them through its spatial index; the same query then runs against a B-tree index on x and against a table with no index at all, each timed here in your tab, next to the plan SQLite chose for it.":
        'Arraste uma caixa sobre os pontos. A R*Tree do SQLite os encontra pelo índice espacial dela; a mesma consulta roda então com um índice B-tree em x e com uma tabela sem nenhum índice, cada uma cronometrada aqui na sua aba, ao lado do plano que o SQLite escolheu para ela.',
    'or try': 'ou experimente',
    'A B-tree index narrows the search by x alone, so a box that is wide in x can make it slower than reading every row. The R*Tree narrows by both.':
        'Um índice B-tree restringe a busca só por x, então uma caixa larga em x pode deixá-la mais lenta do que ler todas as linhas. A R*Tree restringe pelos dois eixos.',
    'Load {count} point': 'Carregar {count} ponto',
    'Load {count} points': 'Carregar {count} pontos',
    'The module fills three tables with the same generated points; the page draws them from the same xorshift32 sequence, so only the answers cross over.':
        'O módulo preenche três tabelas com os mesmos pontos gerados; a página os desenha a partir da mesma sequência xorshift32, então só as respostas atravessam.',
    'points in x {x0}–{x1}, y {y0}–{y1}': 'pontos em x {x0}–{x1}, y {y0}–{y1}',
    'faster than reading every row': 'mais rápido do que ler todas as linhas',
    'Release to time the three queries.': 'Solte para cronometrar as três consultas.',
    '{count} point in three tables, generated in {ms} ms · each time is the mean of repeated runs inside the module':
        '{count} ponto em três tabelas, gerado em {ms} ms · cada tempo é a média de execuções repetidas dentro do módulo',
    '{count} points in three tables, generated in {ms} ms · each time is the mean of repeated runs inside the module':
        '{count} pontos em três tabelas, gerados em {ms} ms · cada tempo é a média de execuções repetidas dentro do módulo',
    'Load the points, then drag a box over them.': 'Carregue os pontos e depois arraste uma caixa sobre eles.',
    'p50 and p95 per route': 'p50 e p95 por rota',
    'error spike, 5-minute average': 'pico de erros, média de 5 minutos',
    'JSON: cache hits by region': 'JSON: acertos de cache por região',
    schema: 'esquema',
    'The statement ran and returned no columns.': 'A instrução rodou e não retornou nenhuma coluna.',
    'TABLES AND VIEWS': 'TABELAS E VIEWS',
    '{count} index or trigger': '{count} índice ou trigger',
    '{count} indexes and triggers': '{count} índices e triggers',
    'CSV of the last statement: {count} row': 'CSV da última instrução: {count} linha',
    'CSV of the last statement: {count} rows': 'CSV da última instrução: {count} linhas',
    'VACUUM INTO wrote a compacted copy: {size} B, from {original} B':
        'O VACUUM INTO escreveu uma cópia compactada: {size} B, de {original} B',
    "Open a .sqlite or .db file, a GeoPackage or an MBTiles tile set to see its tables, run SQL on it and export the result as CSV. SQLite opens it read-only as an immutable database, so it never writes to your file, and a WAL-mode file opens without its -wal and -shm companions. Or generate a log of 100,000 API requests and ask it for p95 latency with SQLite's percentile().":
        'Abra um arquivo .sqlite ou .db, um GeoPackage ou um conjunto de tiles MBTiles para ver as tabelas dele, rodar SQL nele e exportar o resultado como CSV. O SQLite o abre somente para leitura, como um banco de dados imutável, então nunca escreve no seu arquivo, e um arquivo em modo WAL abre sem os arquivos -wal e -shm que o acompanham. Ou gere um log de 100.000 requisições de API e peça a ele a latência p95 com o percentile() do SQLite.',
    'Open the sample log': 'Abrir o log de exemplo',
    'Download CSV': 'Baixar CSV',
    'Save a compacted copy': 'Salvar uma cópia compactada',
    'Check integrity': 'Verificar integridade',
    "Your file stays in this tab: it is copied into the module's in-memory filesystem and never uploaded. Changes still waiting in a separate -wal file are not part of what you see.":
        'Seu arquivo fica nesta aba: ele é copiado para o sistema de arquivos em memória do módulo e nunca é enviado. As alterações que ainda esperam em um arquivo -wal separado não fazem parte do que você vê.',
    'SQLite database': 'Banco de dados SQLite',
    table: 'tabela',
    tables: 'tabelas',
    'journal mode': 'modo de journal',
    'pages of {size} B': 'páginas de {size} B',
    '(the first {count})': '(as primeiras {count})',
    '{time} in SQLite': '{time} no SQLite',
    'last written by SQLite {version}': 'escrito pela última vez pelo SQLite {version}',
    'Open the sample or a SQLite file of your own to see its tables and query it.':
        'Abra o exemplo ou um arquivo SQLite seu para ver as tabelas dele e consultá-lo.',
};
