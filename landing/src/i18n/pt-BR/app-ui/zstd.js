// The zstd demo apps (src/apps/zstd.jsx) in Brazilian Portuguese, keyed by the English.
export default {
    file: 'arquivo',
    directory: 'diretório',
    symlink: 'link simbólico',
    hardlink: 'hard link',
    other: 'outro',
    'Per-record compressed sizes': 'Tamanhos comprimidos por registro',
    'The first {count} held-out records: raw size (outline), zstd alone (grey), zstd with the dictionary (green).':
        'Os primeiros {count} registros separados para teste: tamanho bruto (contorno), só zstd (cinza), zstd com o dicionário (verde).',
    'A single JSON record barely compresses: there is too little of it to learn from. Train a dictionary on a thousand records and every new record compresses about four times further. The training runs here, in this tab; none of the JavaScript zstd packages we checked can train one.':
        'Um único registro JSON mal se comprime: há muito pouco dele para aprender. Treine um dicionário com mil registros, e cada registro novo se comprime cerca de quatro vezes mais. O treinamento roda aqui, nesta aba; nenhum dos pacotes zstd em JavaScript que verificamos consegue treinar um.',
    'TRAIN ON': 'TREINAR COM',
    DICTIONARY: 'DICIONÁRIO',
    LEVEL: 'NÍVEL',
    'Drop the content size and dictionary ID from each frame':
        'Tirar de cada quadro o tamanho do conteúdo e o ID do dicionário',
    'Train and compress': 'Treinar e comprimir',
    "The records look like a public API's user objects and are generated in the module, so the numbers are the same on every machine.":
        'Os registros imitam os objetos de usuário de uma API pública e são gerados no módulo, então os números são os mesmos em qualquer máquina.',
    'smaller, with the dictionary': 'menor, com o dicionário',
    'smaller, zstd alone': 'menor, só com zstd',
    '{count} record, raw': '{count} registro, bruto',
    '{count} records, raw': '{count} registros, brutos',
    'zstd, one frame per record': 'zstd, um quadro por registro',
    'zstd + the {size}-byte dictionary': 'zstd + o dicionário de {size} bytes',
    'WHAT THE TRAINER KEPT': 'O QUE O TREINAMENTO GUARDOU',
    'Download the .zdict': 'Baixar o .zdict',
    'Works with `zstd -D` and every zstd binding.': 'Funciona com `zstd -D` e com qualquer binding de zstd.',
    'dictionary ID {id}': 'ID do dicionário {id}',
    'trained in {ms} ms': 'treinado em {ms} ms',
    'every record decoded back byte for byte': 'cada registro decodificado de volta byte a byte',
    'ROUND TRIP FAILED': 'A IDA E VOLTA FALHOU',
    'Train a dictionary to compare zstd with and without it, record by record.':
        'Treine um dicionário para comparar o zstd com e sem ele, registro por registro.',
    'Version two of a 1 MB dataset changes a few numbers and adds twenty records. zstd compresses it with version one as its dictionary, and the page wraps the result in RFC 9842 dcz framing: the Compression Dictionary Transport format Chrome decodes natively over HTTP.':
        'A versão dois de um conjunto de dados de 1 MB muda alguns números e acrescenta vinte registros. O zstd a comprime com a versão um como dicionário, e a página envolve o resultado no enquadramento dcz da RFC 9842: o formato Compression Dictionary Transport que o Chrome decodifica nativamente via HTTP.',
    '{value} (fast)': '{value} (rápido)',
    '{value} (smallest)': '{value} (menor)',
    'Long-distance matching': 'Correspondência de longa distância',
    'Build the update': 'Gerar a atualização',
    'Both versions are generated in the module: v1 is 2,000 records, and v2 raises every fiftieth follower count and appends 20 records.':
        'As duas versões são geradas no módulo: a v1 tem 2.000 registros, e a v2 aumenta a contagem de seguidores de um a cada cinquenta registros e acrescenta 20 registros.',
    'to ship {size} B of v2': 'para enviar {size} B da v2',
    'smaller than zstd alone': 'menor do que só com zstd',
    "v2 with this browser's gzip": 'v2 com o gzip deste navegador',
    'v2 with zstd -{level}': 'v2 com zstd -{level}',
    'v2 with zstd -{level}, v1 as the dictionary': 'v2 com zstd -{level}, v1 como dicionário',
    'dcz = 40-byte header (v1 sha-256 {sha}…) + {size}-byte zstd frame':
        'dcz = cabeçalho de 40 bytes (sha-256 da v1 {sha}…) + quadro zstd de {size} bytes',
    'decoded back to v2 byte for byte': 'decodificado de volta para a v2 byte a byte',
    'VERIFY FAILED': 'A VERIFICAÇÃO FALHOU',
    'Build the update to compare gzip, zstd, and zstd with the previous version as its dictionary.':
        'Gere a atualização para comparar gzip, zstd e zstd com a versão anterior como dicionário.',
    'Open a Linux package, a backup or a dataset archive and list what is inside. zstd streams the file in 128 KB steps while the tar headers are read as they pass, so nothing is unpacked, and windows up to 1 GiB decode, far past the 32 MB that fzstd, the popular pure-JavaScript decoder, supports.':
        'Abra um pacote de Linux, um backup ou um arquivo compactado de conjunto de dados e liste o que tem dentro. O zstd lê o arquivo em streaming, em passos de 128 KB, enquanto os cabeçalhos tar são lidos à medida que passam, então nada é descompactado, e janelas de até 1 GiB são decodificadas, muito além dos 32 MB que o fzstd, o popular decodificador em JavaScript puro, suporta.',
    'Open your own .zst': 'Abrir um .zst seu',
    "The sample is a three-file .tar.zst the module writes itself. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'O exemplo é um .tar.zst de três arquivos que o próprio módulo escreve. Seu arquivo fica nesta aba: ele é montado no sistema de arquivos em memória do módulo e nunca é enviado.',
    window: 'janela',
    'not stored': 'não armazenado',
    'content size': 'tamanho do conteúdo',
    checksum: 'soma de verificação',
    plain: 'simples',
    'files inside': 'arquivos contidos',
    'not a tar archive': 'não é um arquivo tar',
    'Show the first 2 KB': 'Mostrar os primeiros 2 KB',
    'FIRST 2 KB OF {name}': 'PRIMEIROS 2 KB DE {name}',
    'FIRST 2 KB': 'PRIMEIROS 2 KB',
    '{size} B decoded in a stream': '{size} B decodificados em streaming',
    'Open the sample, or a .zst or .tar.zst of your own, to see its frame header and what is inside.':
        'Abra o exemplo, ou um .zst ou .tar.zst seu, para ver o cabeçalho do quadro e o que tem dentro.',
};
