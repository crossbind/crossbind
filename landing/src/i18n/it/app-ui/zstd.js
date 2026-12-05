// The zstd demo apps (src/apps/zstd.jsx) in Italian, keyed by the English.
export default {
    file: 'file',
    directory: 'directory',
    symlink: 'collegamento simbolico',
    hardlink: 'collegamento fisico',
    other: 'altro',
    'Per-record compressed sizes': 'Dimensioni compresse per record',
    'The first {count} held-out records: raw size (outline), zstd alone (grey), zstd with the dictionary (green).':
        'I primi {count} record esclusi dall’addestramento: dimensione grezza (contorno), solo zstd (grigio), zstd con il dizionario (verde).',
    'A single JSON record barely compresses: there is too little of it to learn from. Train a dictionary on a thousand records and every new record compresses about four times further. The training runs here, in this tab; none of the JavaScript zstd packages we checked can train one.':
        'Un singolo record JSON si comprime appena: è troppo poco per imparare qualcosa. Addestra un dizionario su mille record e ogni nuovo record si comprime circa quattro volte di più. L’addestramento avviene qui, in questa scheda; nessuno dei pacchetti zstd JavaScript che abbiamo controllato sa addestrarne uno.',
    'TRAIN ON': 'ADDESTRA SU',
    DICTIONARY: 'DIZIONARIO',
    LEVEL: 'LIVELLO',
    'Drop the content size and dictionary ID from each frame':
        'Togli da ogni frame la dimensione del contenuto e l’ID del dizionario',
    'Train and compress': 'Addestra e comprimi',
    "The records look like a public API's user objects and are generated in the module, so the numbers are the same on every machine.":
        'I record assomigliano agli oggetti utente di un’API pubblica e sono generati nel modulo, quindi i numeri sono gli stessi su ogni macchina.',
    'smaller, with the dictionary': 'più piccolo, con il dizionario',
    'smaller, zstd alone': 'più piccolo, solo zstd',
    '{count} record, raw': '{count} record, grezzo',
    '{count} records, raw': '{count} record, grezzi',
    'zstd, one frame per record': 'zstd, un frame per record',
    'zstd + the {size}-byte dictionary': 'zstd + il dizionario da {size} byte',
    'WHAT THE TRAINER KEPT': 'COSA HA TENUTO L’ADDESTRAMENTO',
    'Download the .zdict': 'Scarica il .zdict',
    'Works with `zstd -D` and every zstd binding.': 'Funziona con `zstd -D` e con ogni binding di zstd.',
    'dictionary ID {id}': 'ID del dizionario {id}',
    'trained in {ms} ms': 'addestrato in {ms} ms',
    'every record decoded back byte for byte': 'ogni record decodificato identico byte per byte',
    'ROUND TRIP FAILED': 'ANDATA E RITORNO NON RIUSCITA',
    'Train a dictionary to compare zstd with and without it, record by record.':
        'Addestra un dizionario per confrontare zstd con e senza, record per record.',
    'Version two of a 1 MB dataset changes a few numbers and adds twenty records. zstd compresses it with version one as its dictionary, and the page wraps the result in RFC 9842 dcz framing: the Compression Dictionary Transport format Chrome decodes natively over HTTP.':
        'La versione due di un insieme di dati da 1 MB cambia alcuni numeri e aggiunge venti record. zstd la comprime con la versione uno come dizionario, e la pagina avvolge il risultato nel framing dcz della RFC 9842: il formato Compression Dictionary Transport che Chrome decodifica nativamente su HTTP.',
    '{value} (fast)': '{value} (veloce)',
    '{value} (smallest)': '{value} (il più piccolo)',
    'Long-distance matching': 'Corrispondenze a lunga distanza',
    'Build the update': 'Crea l’aggiornamento',
    'Both versions are generated in the module: v1 is 2,000 records, and v2 raises every fiftieth follower count and appends 20 records.':
        'Entrambe le versioni sono generate nel modulo: v1 è di 2000 record, e v2 aumenta un numero di follower ogni cinquanta e aggiunge 20 record.',
    'to ship {size} B of v2': 'per inviare {size} B di v2',
    'smaller than zstd alone': 'più piccolo del solo zstd',
    "v2 with this browser's gzip": 'v2 con il gzip di questo browser',
    'v2 with zstd -{level}': 'v2 con zstd -{level}',
    'v2 with zstd -{level}, v1 as the dictionary': 'v2 con zstd -{level}, v1 come dizionario',
    'dcz = 40-byte header (v1 sha-256 {sha}…) + {size}-byte zstd frame':
        'dcz = intestazione da 40 byte (sha-256 di v1 {sha}…) + frame zstd da {size} byte',
    'decoded back to v2 byte for byte': 'decodificato di nuovo in v2 byte per byte',
    'VERIFY FAILED': 'VERIFICA NON RIUSCITA',
    'Build the update to compare gzip, zstd, and zstd with the previous version as its dictionary.':
        'Crea l’aggiornamento per confrontare gzip, zstd e zstd con la versione precedente come dizionario.',
    'Open a Linux package, a backup or a dataset archive and list what is inside. zstd streams the file in 128 KB steps while the tar headers are read as they pass, so nothing is unpacked, and windows up to 1 GiB decode, far past the 32 MB that fzstd, the popular pure-JavaScript decoder, supports.':
        'Apri un pacchetto Linux, un backup o un archivio di dati ed elenca cosa contiene. zstd legge il file in streaming a passi di 128 KB mentre le intestazioni tar vengono lette al loro passaggio, quindi nulla viene estratto, e si decodificano finestre fino a 1 GiB, ben oltre i 32 MB supportati da fzstd, il popolare decodificatore in puro JavaScript.',
    'Open your own .zst': 'Apri un tuo .zst',
    "The sample is a three-file .tar.zst the module writes itself. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'L’esempio è un .tar.zst di tre file che il modulo scrive da sé. Il tuo file resta in questa scheda: viene montato nel filesystem in memoria del modulo, mai caricato.',
    window: 'finestra',
    'not stored': 'non memorizzata',
    'content size': 'dimensione del contenuto',
    checksum: 'checksum',
    plain: 'semplice',
    'files inside': 'file contenuti',
    'not a tar archive': 'non è un archivio tar',
    'Show the first 2 KB': 'Mostra i primi 2 KB',
    'FIRST 2 KB OF {name}': 'PRIMI 2 KB DI {name}',
    'FIRST 2 KB': 'PRIMI 2 KB',
    '{size} B decoded in a stream': '{size} B decodificati in streaming',
    'Open the sample, or a .zst or .tar.zst of your own, to see its frame header and what is inside.':
        'Apri l’esempio, o un tuo .zst o .tar.zst, per vederne l’intestazione del frame e cosa contiene.',
};
