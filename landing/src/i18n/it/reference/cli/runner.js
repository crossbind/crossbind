// The reference's "crossbind runner" page (src/reference/pages/cli/runner.js) in Italian, keyed by its English.
export default {
    'crossbind remote': 'crossbind remote',
    remote: 'remote',
    'Starts, removes or scaffolds a build runner; its versions, limits and protocol.':
        'Avvia, rimuove o genera un runner di build; le sue versioni, i limiti e il protocollo.',
    'Run your own build service with Docker or prepare a deployment for a hosting provider. Select it with `CROSSBIND_RUNNER=remote`.':
        'Esegui il tuo servizio di build con Docker o prepara una distribuzione per un provider di hosting. Selezionalo con `CROSSBIND_RUNNER=remote`.',
    Commands: 'Comandi',
    'Show the build server commands.': 'Mostra i comandi del server di build.',
    'Start the build server in local Docker. Keep the token crossbind generates for it.':
        'Avvia il server di build nel Docker locale. Conserva il token che crossbind genera per esso.',
    'Stop and remove the local server for this platform.': 'Ferma e rimuove il server locale per questa piattaforma.',
    'Write deployment files for azure, cloudflare, cloudrun or fly.':
        'Scrive i file di distribuzione per azure, cloudflare, cloudrun o fly.',
    Options: 'Opzioni',
    'Choose a platform image. Defaults to wasm.': 'Scegli un’immagine di piattaforma. Predefinita: wasm.',
    'Address to listen on. Defaults to 127.0.0.1.': 'Indirizzo su cui restare in ascolto. Predefinito: 127.0.0.1.',
    'Local port.': 'Porta locale.',
    'Omit the named tools.': 'Ometti gli strumenti indicati.',
    'Directory to create for deployment.': 'Directory da creare per la distribuzione.',
    'CPU count on Cloudflare.': 'Numero di CPU su Cloudflare.',
    'A runner serves the image digest pinned by the crossbind that started or generated it. A build whose crossbind pins another digest stops with `toolchain mismatch: runner has <image>, build pins <image>`: after upgrading crossbind, `runner delete` and `runner start` again, or rerun `runner init` and redeploy. Images are compared by digest, so a runner pulled through a registry mirror serves builds that pin the release digest.':
        'Un runner serve il digest dell’immagine fissato dal crossbind che lo ha avviato o generato. Una build il cui crossbind fissa un altro digest si ferma con `toolchain mismatch: runner has <image>, build pins <image>`: dopo aver aggiornato crossbind, esegui di nuovo `runner delete` e `runner start`, oppure riesegui `runner init` e ripeti il deploy. Le immagini vengono confrontate per digest, quindi un runner scaricato tramite un mirror del registro serve le build che fissano il digest della release.',
    Limits: 'Limiti',
    'A runner runs one step at a time; concurrent builds queue.':
        'Un runner esegue un passaggio alla volta; le build simultanee si mettono in coda.',
    "A step's `make -jN` and `cmake --build -j N` run as many jobs as the runner has cores: the runner replaces the count the client computed for its own machine. On Cloud Run the container sees more cores than the service has (9 on 4 vCPU).":
        '`make -jN` e `cmake --build -j N` di un passaggio eseguono tanti job quanti sono i core del runner: il runner sostituisce il numero che il client ha calcolato per la propria macchina. Su Cloud Run il container vede più core di quanti ne abbia il servizio (9 su 4 vCPU).',
    "Its disk is a cache. When the platform starts the container fresh from its image, the next step uploads its inputs again. Cloud Run keeps that disk in memory, so it counts against the service's `--memory`.":
        'Il suo disco è una cache. Quando la piattaforma avvia il container da zero dalla sua immagine, il passaggio successivo carica di nuovo i suoi input. Cloud Run tiene quel disco in memoria, quindi conta nel `--memory` del servizio.',
    'Cloudflare Workers accept request bodies up to 100 MB on the Free and Pro plans, and Cloud Run 32 MiB per HTTP/1 request, so a large file travels in parts, which resume after a dropped connection. A runner deployed before parts existed (protocol 1) refuses such a file: the build stops naming it, and deploying the runner again with the current crossbind fixes it. Results are not limited.':
        'Cloudflare Workers accetta corpi di richiesta fino a 100 MB nei piani Free e Pro, e Cloud Run 32 MiB per richiesta HTTP/1, quindi un file grande viaggia in parti, che riprendono dopo una connessione caduta. Un runner distribuito prima che esistessero le parti (protocollo 1) rifiuta un file del genere: la build si ferma indicandolo, e ridistribuire il runner con il crossbind attuale risolve il problema. I risultati non hanno limiti.',
    'A step answers at once, and heartbeats every 15 seconds while it waits behind another one or runs quietly, so proxies keep the response open.':
        'Un passaggio risponde subito, e invia un heartbeat ogni 15 secondi mentre attende dietro un altro o è in esecuzione senza output, così i proxy mantengono aperta la risposta.',
    'A request that never reached the runner, such as one whose name lookup failed for a moment, goes again up to twice, a second and then two seconds later. Once a connection opened, a failure stops the build, since the step may have started.':
        'Una richiesta che non ha mai raggiunto il runner, come una la cui risoluzione del nome non è riuscita per un istante, viene ripetuta fino a due volte, dopo un secondo e poi dopo due secondi. Una volta aperta una connessione, un errore ferma la build, perché il passaggio potrebbe essere già partito.',
    'Cloudflare stops a container whose Durable Object is idle, and the work inside a container does not count as activity. The generated Worker therefore keeps both up with an alarm while a step streams, and lets the container sleep a minute after the last one. The first start after `wrangler deploy` can take minutes while the image spreads, so the first step may fail; the next one finds the runner up.':
        'Cloudflare ferma un container il cui Durable Object è inattivo, e il lavoro dentro un container non conta come attività. Il Worker generato quindi li mantiene entrambi attivi con un allarme mentre un passaggio trasmette in streaming, e lascia dormire il container un minuto dopo l’ultimo. Il primo avvio dopo `wrangler deploy` può richiedere minuti mentre l’immagine si propaga, quindi il primo passaggio può non riuscire; il successivo trova il runner attivo.',
    "Rust archives built on an amd64 runner (Cloudflare, Fly, Cloud Run, Azure) differ in bytes from ones built on arm64 (Docker on an Apple-silicon Mac), because a crate's metadata hash includes the machine that compiled it. C and C++ outputs match byte for byte.":
        'Gli archivi Rust compilati su un runner amd64 (Cloudflare, Fly, Cloud Run, Azure) differiscono nei byte da quelli compilati su arm64 (Docker su un Mac con Apple silicon), perché l’hash dei metadati di un crate include la macchina che lo ha compilato. Gli output C e C++ corrispondono byte per byte.',
    'Protocol (v2)': 'Protocollo (v2)',
    'Every route but `/v1/health` needs `authorization: Bearer <token>`.':
        'Ogni route tranne `/v1/health` richiede `authorization: Bearer <token>`.',
    '`GET /v1/health` answers `{ ok, protocol, role, image }`.':
        '`GET /v1/health` risponde `{ ok, protocol, role, image }`.',
    '`POST /v1/missing` takes `{ hashes }` and answers `{ missing }`, the hashes the runner lacks.':
        '`POST /v1/missing` accetta `{ hashes }` e risponde `{ missing }`, gli hash che mancano al runner.',
    '`POST /v1/blobs` takes JSON lines of `{ sha256, data }`, base64, and answers `{ stored }`, how many it stored.':
        '`POST /v1/blobs` accetta righe JSON di `{ sha256, data }`, in base64, e risponde `{ stored }`, quanti ne ha memorizzati.',
    "`PUT /v1/blobs/<sha256>` takes one file's bytes, or, with `content-range: bytes <start>-<end>/<total>` and `x-crossbind-upload: <id>`, the next part of one (v2). It answers `{ stored }` once the file is whole, or at once for a file the runner holds; `202 { received }` after an earlier part; and `409 { received }` for a part that does not start where its upload stands.":
        '`PUT /v1/blobs/<sha256>` accetta i byte di un file, oppure, con `content-range: bytes <start>-<end>/<total>` e `x-crossbind-upload: <id>`, la parte successiva di uno (v2). Risponde `{ stored }` una volta che il file è completo, o subito per un file che il runner ha già; `202 { received }` dopo una parte precedente; e `409 { received }` per una parte che non inizia dove si trova il suo caricamento.',
    "`GET /v1/blobs/<sha256>` answers the file's bytes.": '`GET /v1/blobs/<sha256>` risponde con i byte del file.',
    '`POST /v1/exec` takes `{ role, image, rules, mounts, cwd, argv, env }`, where each mount lists its roots, output roots, manifest, folders and present store units. It answers JSON lines: `stdout`, `stderr`, `heartbeat`, `file` (outputs up to 8 MB inline), then `{ exit, outputs, removed }`.':
        '`POST /v1/exec` accetta `{ role, image, rules, mounts, cwd, argv, env }`, dove ogni mount elenca le sue radici, le radici di output, il manifest, le cartelle e le unità dell’archivio presenti. Risponde con righe JSON: `stdout`, `stderr`, `heartbeat`, `file` (output fino a 8 MB inline), poi `{ exit, outputs, removed }`.',
    'The server is `core/crossbind/src/runner/` and uses only Node.js built-ins, so the Node.js every crossbind image carries runs it.':
        'Il server è `core/crossbind/src/runner/` e usa solo moduli integrati di Node.js, quindi lo esegue il Node.js contenuto in ogni immagine di crossbind.',
};
