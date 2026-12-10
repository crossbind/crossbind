// The reference's "crossbind runner" page (src/reference/pages/cli/runner.js) in French, keyed by its English.
export default {
    'crossbind runner': 'crossbind runner',
    runner: 'runner',
    'Starts, removes or scaffolds a build runner; its versions, limits and protocol.':
        'Démarre, supprime ou génère un runner de build\u202f; ses versions, ses limites et son protocole.',
    '`crossbind runner` starts a build runner in the local Docker, removes it, or writes a folder that deploys one. `RUNNER=REMOTE` sends builds to it.':
        '`crossbind runner` démarre un runner de build dans le Docker local, le supprime, ou écrit un dossier qui en déploie un. `RUNNER=REMOTE` lui envoie les builds.',
    Commands: 'Commandes',
    'Starts `crossbind-local-runner-<role>` in the local Docker and prints the commands that point builds at it.':
        'Démarre `crossbind-local-runner-<role>` dans le Docker local et affiche les commandes qui y dirigent les builds.',
    'Stops and removes that container.': 'Arrête et supprime ce conteneur.',
    'Writes a deploy folder for `fly`, `cloudflare`, `cloudrun` or `azure` and prints its steps with a new token. It starts nothing.':
        'Écrit un dossier à déployer sur `fly`, `cloudflare`, `cloudrun` ou `azure` et affiche ses étapes avec un nouveau jeton. Elle ne démarre rien.',
    Options: 'Options',
    'The toolchain the runner has: `web`, `android`, `linux` or `windows`. Every runner command takes it.':
        'La toolchain du runner\u00a0: `web`, `android`, `linux` ou `windows`. Toutes les commandes runner l’acceptent.',
    '`start`: the port it listens on.': '`start`\u00a0: le port sur lequel il écoute.',
    '8787 to 8790, by role': 'de 8787 à 8790, selon le rôle',
    '`start`: the address it listens on.': '`start`\u00a0: l’adresse sur laquelle il écoute.',
    '`start`: the token builds send to it.': '`start`\u00a0: le jeton que les builds lui envoient.',
    '`$CROSSBIND_RUNNER_TOKEN`, else a new one': '`$CROSSBIND_RUNNER_TOKEN`, sinon un nouveau jeton',
    '`init`: the folder to write.': '`init`\u00a0: le dossier à écrire.',
    "`init` for `cloudflare` only: the container's vCPUs, 1 to 4, with the least memory Cloudflare allows them.":
        '`init` pour `cloudflare` uniquement\u00a0: les vCPU du conteneur, de 1 à 4, avec la mémoire minimale que Cloudflare leur accorde.',
    "Cloudflare's `standard-4` instance": 'l’instance `standard-4` de Cloudflare',
    '`start` and `init`: a tool image the builds pin to leave out of the runner, as `rust`. The runner holds every other one, and both commands name the ones it holds.':
        '`start` et `init`\u00a0: une image d’outil, épinglée par les builds, à laisser hors du runner, comme `rust`. Le runner contient toutes les autres, et les deux commandes nomment celles qu’il contient.',
    'How builds use a runner: [Remote builds](/guide/remote-builds/#own-runner).':
        'Comment les builds utilisent un runner\u00a0: [Builds distants](/guide/remote-builds/#own-runner).',
    'A runner serves the image digest pinned by the crossbind that started or generated it. A build whose crossbind pins another digest stops with `toolchain mismatch: runner has <image>, build pins <image>`: after upgrading crossbind, `runner delete` and `runner start` again, or rerun `runner init` and redeploy. Images are compared by digest, so a runner pulled through a registry mirror serves builds that pin the release digest.':
        'Un runner sert le digest d’image épinglé par le crossbind qui l’a démarré ou généré. Un build dont le crossbind épingle un autre digest s’arrête avec `toolchain mismatch: runner has <image>, build pins <image>`\u00a0: après une mise à jour de crossbind, exécutez `runner delete` puis de nouveau `runner start`, ou relancez `runner init` et redéployez. Les images sont comparées par digest\u00a0: un runner récupéré via un miroir de registre sert donc les builds qui épinglent le digest de la version publiée.',
    Limits: 'Limites',
    'A runner runs one step at a time; concurrent builds queue.':
        'Un runner exécute une étape à la fois\u202f; les builds simultanés sont mis en file d’attente.',
    "A step's `make -jN` and `cmake --build -j N` run as many jobs as the runner has cores: the runner replaces the count the client computed for its own machine. On Cloud Run the container sees more cores than the service has (9 on 4 vCPU).":
        'Les `make -jN` et `cmake --build -j N` d’une étape exécutent autant de tâches que le runner a de cœurs\u00a0: le runner remplace le nombre que le client a calculé pour sa propre machine. Sur Cloud Run, le conteneur voit plus de cœurs que n’en a le service (9 pour 4 vCPU).',
    "Its disk is a cache. When the platform starts the container fresh from its image, the next step uploads its inputs again. Cloud Run keeps that disk in memory, so it counts against the service's `--memory`.":
        'Son disque est un cache. Quand la plateforme redémarre le conteneur à neuf depuis son image, l’étape suivante envoie de nouveau ses entrées. Cloud Run conserve ce disque en mémoire\u00a0: il est donc décompté du `--memory` du service.',
    'Cloudflare Workers accept request bodies up to 100 MB on the Free and Pro plans, and Cloud Run 32 MiB per HTTP/1 request, so a large file travels in parts, which resume after a dropped connection. A runner deployed before parts existed (protocol 1) refuses such a file: the build stops naming it, and deploying the runner again with the current crossbind fixes it. Results are not limited.':
        'Cloudflare Workers accepte des corps de requête jusqu’à 100\u00a0MB avec les forfaits Free et Pro, et Cloud Run 32\u00a0MiB par requête HTTP/1\u00a0: un gros fichier voyage donc en plusieurs parties, qui reprennent après une connexion interrompue. Un runner déployé avant l’existence des parties (protocole 1) refuse un tel fichier\u00a0: le build s’arrête en le nommant, et redéployer le runner avec le crossbind actuel corrige le problème. Les résultats ne sont pas limités.',
    'A step answers at once, and heartbeats every 15 seconds while it waits behind another one or runs quietly, so proxies keep the response open.':
        'Une étape répond immédiatement, puis envoie un signal de vie toutes les 15 secondes tant qu’elle attend derrière une autre ou s’exécute sans rien afficher, afin que les proxys gardent la réponse ouverte.',
    'A request that never reached the runner, such as one whose name lookup failed for a moment, goes again up to twice, a second and then two seconds later. Once a connection opened, a failure stops the build, since the step may have started.':
        'Une requête qui n’a jamais atteint le runner, comme une requête dont la résolution de nom a échoué un instant, est renvoyée jusqu’à deux fois, une seconde puis deux secondes plus tard. Une fois une connexion ouverte, un échec arrête le build, puisque l’étape a pu démarrer.',
    'Cloudflare stops a container whose Durable Object is idle, and the work inside a container does not count as activity. The generated Worker therefore keeps both up with an alarm while a step streams, and lets the container sleep a minute after the last one. The first start after `wrangler deploy` can take minutes while the image spreads, so the first step may fail; the next one finds the runner up.':
        'Cloudflare arrête un conteneur dont le Durable Object est inactif, et le travail à l’intérieur d’un conteneur ne compte pas comme une activité. Le Worker généré maintient donc les deux en marche avec une alarme pendant qu’une étape transmet sa sortie, et laisse le conteneur se mettre en veille une minute après la dernière. Le premier démarrage après `wrangler deploy` peut prendre plusieurs minutes, le temps que l’image se propage\u00a0: la première étape peut donc échouer\u202f; la suivante trouve le runner en marche.',
    "Rust archives built on an amd64 runner (Cloudflare, Fly, Cloud Run, Azure) differ in bytes from ones built on arm64 (Docker on an Apple-silicon Mac), because a crate's metadata hash includes the machine that compiled it. C and C++ outputs match byte for byte.":
        'Les archives Rust compilées sur un runner amd64 (Cloudflare, Fly, Cloud Run, Azure) ne sont pas identiques octet pour octet à celles compilées sur arm64 (Docker sur un Mac Apple silicon), car l’empreinte des métadonnées d’une crate inclut la machine qui l’a compilée. Les sorties C et C++, elles, sont identiques octet pour octet.',
    'Protocol (v2)': 'Protocole (v2)',
    'Every route but `/v1/health` needs `authorization: Bearer <token>`.':
        'Toutes les routes sauf `/v1/health` demandent `authorization: Bearer <token>`.',
    '`GET /v1/health` answers `{ ok, protocol, role, image }`.':
        '`GET /v1/health` répond `{ ok, protocol, role, image }`.',
    '`POST /v1/missing` takes `{ hashes }` and answers `{ missing }`, the hashes the runner lacks.':
        '`POST /v1/missing` accepte `{ hashes }` et répond `{ missing }`, les empreintes qui manquent au runner.',
    '`POST /v1/blobs` takes JSON lines of `{ sha256, data }`, base64, and answers `{ stored }`, how many it stored.':
        '`POST /v1/blobs` accepte des lignes JSON de `{ sha256, data }`, en base64, et répond `{ stored }`, le nombre de fichiers qu’il a stockés.',
    "`PUT /v1/blobs/<sha256>` takes one file's bytes, or, with `content-range: bytes <start>-<end>/<total>` and `x-crossbind-upload: <id>`, the next part of one (v2). It answers `{ stored }` once the file is whole, or at once for a file the runner holds; `202 { received }` after an earlier part; and `409 { received }` for a part that does not start where its upload stands.":
        '`PUT /v1/blobs/<sha256>` accepte les octets d’un fichier ou, avec `content-range: bytes <start>-<end>/<total>` et `x-crossbind-upload: <id>`, la partie suivante d’un fichier (v2). Il répond `{ stored }` une fois le fichier complet, ou immédiatement pour un fichier que le runner possède déjà\u202f; `202 { received }` après une partie antérieure\u202f; et `409 { received }` pour une partie qui ne commence pas là où en est son envoi.',
    "`GET /v1/blobs/<sha256>` answers the file's bytes.": '`GET /v1/blobs/<sha256>` répond avec les octets du fichier.',
    '`POST /v1/exec` takes `{ role, image, rules, mounts, cwd, argv, env }`, where each mount lists its roots, output roots, manifest, folders and present store units. It answers JSON lines: `stdout`, `stderr`, `heartbeat`, `file` (outputs up to 8 MB inline), then `{ exit, outputs, removed }`.':
        '`POST /v1/exec` accepte `{ role, image, rules, mounts, cwd, argv, env }`, où chaque montage liste ses racines, ses racines de sortie, son manifeste, ses dossiers et les unités de stockage déjà présentes. Il répond par des lignes JSON\u00a0: `stdout`, `stderr`, `heartbeat`, `file` (sorties jusqu’à 8\u00a0MB incluses directement), puis `{ exit, outputs, removed }`.',
    'The server is `core/crossbind/src/runner/` and uses only Node.js built-ins, so the Node.js every crossbind image carries runs it.':
        'Le serveur est `core/crossbind/src/runner/` et n’utilise que les modules intégrés de Node.js\u00a0: le Node.js que porte chaque image crossbind suffit donc à l’exécuter.',
};
