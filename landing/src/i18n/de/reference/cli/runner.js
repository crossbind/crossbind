// The reference's "crossbind runner" page (src/reference/pages/cli/runner.js) in German, keyed by its English.
export default {
    'crossbind remote': 'crossbind remote',
    remote: 'remote',
    'Starts, removes or scaffolds a build runner; its versions, limits and protocol.':
        'Startet, entfernt oder legt einen Build-Runner an; seine Versionen, Grenzen und sein Protokoll.',
    'Run your own build service with Docker or prepare a deployment for a hosting provider. Select it with `CROSSBIND_RUNNER=remote`.':
        'Betreibe deinen eigenen Build-Dienst mit Docker oder bereite eine Bereitstellung bei einem Hosting-Anbieter vor. Wähle ihn mit `CROSSBIND_RUNNER=remote`.',
    Commands: 'Befehle',
    'Show the build server commands.': 'Zeigt die Befehle des Build-Servers.',
    'Start the build server in local Docker. Keep the token crossbind generates for it.':
        'Startet den Build-Server im lokalen Docker. Bewahre das Token auf, das crossbind dafür erzeugt.',
    'Stop and remove the local server for this platform.':
        'Stoppt und entfernt den lokalen Server für diese Plattform.',
    'Write deployment files for azure, cloudflare, cloudrun or fly.':
        'Schreibt Bereitstellungsdateien für azure, cloudflare, cloudrun oder fly.',
    Options: 'Optionen',
    'Choose a platform image. Defaults to wasm.': 'Wähle ein Plattform-Image. Standard ist wasm.',
    'Address to listen on. Defaults to 127.0.0.1.': 'Adresse, auf der gelauscht wird. Standard ist 127.0.0.1.',
    'Local port.': 'Lokaler Port.',
    'Omit the named tools.': 'Lass die genannten Tools weg.',
    'Directory to create for deployment.': 'Verzeichnis, das für die Bereitstellung angelegt wird.',
    'CPU count on Cloudflare.': 'CPU-Anzahl bei Cloudflare.',
    'A runner serves the image digest pinned by the crossbind that started or generated it. A build whose crossbind pins another digest stops with `toolchain mismatch: runner has <image>, build pins <image>`: after upgrading crossbind, `runner delete` and `runner start` again, or rerun `runner init` and redeploy. Images are compared by digest, so a runner pulled through a registry mirror serves builds that pin the release digest.':
        'Ein Runner stellt den Image-Digest bereit, den das crossbind festgelegt hat, das ihn gestartet oder erzeugt hat. Ein Build, dessen crossbind einen anderen Digest festlegt, bricht mit `toolchain mismatch: runner has <image>, build pins <image>` ab: Führe nach einem Upgrade von crossbind erneut `runner delete` und `runner start` aus oder führe `runner init` erneut aus und stelle neu bereit. Images werden per Digest verglichen, daher bedient ein über einen Registry-Mirror bezogener Runner Builds, die den Digest der Version festlegen.',
    Limits: 'Grenzen',
    'A runner runs one step at a time; concurrent builds queue.':
        'Ein Runner führt immer nur einen Schritt aus; gleichzeitige Builds reihen sich ein.',
    "A step's `make -jN` and `cmake --build -j N` run as many jobs as the runner has cores: the runner replaces the count the client computed for its own machine. On Cloud Run the container sees more cores than the service has (9 on 4 vCPU).":
        '`make -jN` und `cmake --build -j N` eines Schritts führen so viele Jobs aus, wie der Runner Kerne hat: Der Runner ersetzt die Anzahl, die der Client für seinen eigenen Rechner berechnet hat. Auf Cloud Run sieht der Container mehr Kerne, als der Dienst hat (9 bei 4 vCPU).',
    "Its disk is a cache. When the platform starts the container fresh from its image, the next step uploads its inputs again. Cloud Run keeps that disk in memory, so it counts against the service's `--memory`.":
        'Seine Festplatte ist ein Cache. Wenn die Plattform den Container frisch aus seinem Image startet, lädt der nächste Schritt seine Eingaben erneut hoch. Cloud Run hält diese Festplatte im Speicher, daher zählt sie zum `--memory` des Dienstes.',
    'Cloudflare Workers accept request bodies up to 100 MB on the Free and Pro plans, and Cloud Run 32 MiB per HTTP/1 request, so a large file travels in parts, which resume after a dropped connection. A runner deployed before parts existed (protocol 1) refuses such a file: the build stops naming it, and deploying the runner again with the current crossbind fixes it. Results are not limited.':
        'Cloudflare Workers nehmen in den Tarifen Free und Pro Request-Bodys bis 100 MB an und Cloud Run 32 MiB pro HTTP/1-Anfrage, daher wird eine große Datei in Teilen übertragen, die nach einer abgebrochenen Verbindung fortgesetzt werden. Ein Runner, der bereitgestellt wurde, bevor es Teile gab (Protokoll 1), lehnt eine solche Datei ab: Der Build bricht ab und nennt sie, und eine erneute Bereitstellung des Runners mit dem aktuellen crossbind behebt das. Ergebnisse sind nicht begrenzt.',
    'A step answers at once, and heartbeats every 15 seconds while it waits behind another one or runs quietly, so proxies keep the response open.':
        'Ein Schritt antwortet sofort und sendet alle 15 Sekunden einen Heartbeat, während er hinter einem anderen wartet oder still läuft, damit Proxys die Antwort offen halten.',
    'A request that never reached the runner, such as one whose name lookup failed for a moment, goes again up to twice, a second and then two seconds later. Once a connection opened, a failure stops the build, since the step may have started.':
        'Eine Anfrage, die den Runner nie erreicht hat, etwa eine, deren Namensauflösung kurz fehlschlug, wird bis zu zweimal wiederholt, nach einer Sekunde und dann nach zwei Sekunden. Sobald eine Verbindung geöffnet war, bricht ein Fehler den Build ab, da der Schritt begonnen haben kann.',
    'Cloudflare stops a container whose Durable Object is idle, and the work inside a container does not count as activity. The generated Worker therefore keeps both up with an alarm while a step streams, and lets the container sleep a minute after the last one. The first start after `wrangler deploy` can take minutes while the image spreads, so the first step may fail; the next one finds the runner up.':
        'Cloudflare stoppt einen Container, dessen Durable Object untätig ist, und die Arbeit innerhalb eines Containers zählt nicht als Aktivität. Der generierte Worker hält daher beide mit einem Alarm am Laufen, während ein Schritt streamt, und lässt den Container eine Minute nach dem letzten schlafen. Der erste Start nach `wrangler deploy` kann Minuten dauern, während sich das Image verteilt, daher kann der erste Schritt fehlschlagen; der nächste findet den Runner bereit vor.',
    "Rust archives built on an amd64 runner (Cloudflare, Fly, Cloud Run, Azure) differ in bytes from ones built on arm64 (Docker on an Apple-silicon Mac), because a crate's metadata hash includes the machine that compiled it. C and C++ outputs match byte for byte.":
        'Rust-Archive, die auf einem amd64-Runner gebaut werden (Cloudflare, Fly, Cloud Run, Azure), unterscheiden sich in den Bytes von solchen, die auf arm64 gebaut werden (Docker auf einem Mac mit Apple Silicon), weil der Metadaten-Hash eines Crates den Rechner einschließt, der es kompiliert hat. C- und C++-Ausgaben stimmen Byte für Byte überein.',
    'Protocol (v2)': 'Protokoll (v2)',
    'Every route but `/v1/health` needs `authorization: Bearer <token>`.':
        'Jede Route außer `/v1/health` braucht `authorization: Bearer <token>`.',
    '`GET /v1/health` answers `{ ok, protocol, role, image }`.':
        '`GET /v1/health` antwortet mit `{ ok, protocol, role, image }`.',
    '`POST /v1/missing` takes `{ hashes }` and answers `{ missing }`, the hashes the runner lacks.':
        '`POST /v1/missing` nimmt `{ hashes }` an und antwortet mit `{ missing }`, den Hashes, die dem Runner fehlen.',
    '`POST /v1/blobs` takes JSON lines of `{ sha256, data }`, base64, and answers `{ stored }`, how many it stored.':
        '`POST /v1/blobs` nimmt JSON-Zeilen mit `{ sha256, data }` in base64 an und antwortet mit `{ stored }`, der Anzahl, die er gespeichert hat.',
    "`PUT /v1/blobs/<sha256>` takes one file's bytes, or, with `content-range: bytes <start>-<end>/<total>` and `x-crossbind-upload: <id>`, the next part of one (v2). It answers `{ stored }` once the file is whole, or at once for a file the runner holds; `202 { received }` after an earlier part; and `409 { received }` for a part that does not start where its upload stands.":
        '`PUT /v1/blobs/<sha256>` nimmt die Bytes einer Datei an oder, mit `content-range: bytes <start>-<end>/<total>` und `x-crossbind-upload: <id>`, den nächsten Teil einer Datei (v2). Es antwortet mit `{ stored }`, sobald die Datei vollständig ist, oder sofort bei einer Datei, die der Runner hat; mit `202 { received }` nach einem früheren Teil; und mit `409 { received }` bei einem Teil, der nicht dort beginnt, wo sein Upload steht.',
    "`GET /v1/blobs/<sha256>` answers the file's bytes.": '`GET /v1/blobs/<sha256>` antwortet mit den Bytes der Datei.',
    '`POST /v1/exec` takes `{ role, image, rules, mounts, cwd, argv, env }`, where each mount lists its roots, output roots, manifest, folders and present store units. It answers JSON lines: `stdout`, `stderr`, `heartbeat`, `file` (outputs up to 8 MB inline), then `{ exit, outputs, removed }`.':
        '`POST /v1/exec` nimmt `{ role, image, rules, mounts, cwd, argv, env }` an, wobei jeder Mount seine Wurzeln, Ausgabewurzeln, sein Manifest, seine Ordner und vorhandenen Speichereinheiten aufführt. Es antwortet mit JSON-Zeilen: `stdout`, `stderr`, `heartbeat`, `file` (Ausgaben bis 8 MB inline), dann `{ exit, outputs, removed }`.',
    'The server is `core/crossbind/src/runner/` and uses only Node.js built-ins, so the Node.js every crossbind image carries runs it.':
        'Der Server ist `core/crossbind/src/runner/` und verwendet nur eingebaute Module von Node.js, daher führt ihn das Node.js aus, das jedes Image von crossbind enthält.',
};
