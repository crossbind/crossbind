// The reference's "crossbind runner" page (src/reference/pages/cli/runner.js) in Chinese (Taiwan), keyed by its English.
export default {
    'crossbind runner': 'crossbind runner',
    runner: 'runner',
    'Starts, removes or scaffolds a build runner; its versions, limits and protocol.': '啟動、移除或產生建置執行器；以及它的版本、限制和協定。',
    '`crossbind runner` starts a build runner in the local Docker, removes it, or writes a folder that deploys one. `RUNNER=REMOTE` sends builds to it.':
        '`crossbind runner` 會在本機 Docker 中啟動建置執行器、移除它，或寫出一個用來部署執行器的資料夾。`RUNNER=REMOTE` 會把建置送到它那裡。',
    Commands: '指令',
    'Starts `crossbind-local-runner-<role>` in the local Docker and prints the commands that point builds at it.':
        '在本機的 Docker 中啟動 `crossbind-local-runner-<role>`，並印出讓建置指向它的指令。',
    'Stops and removes that container.': '停止並移除該容器。',
    'Writes a deploy folder for `fly`, `cloudflare`, `cloudrun` or `azure` and prints its steps with a new token. It starts nothing.':
        '為 `fly`、`cloudflare`、`cloudrun` 或 `azure` 寫出部署資料夾，並印出部署步驟和一個新的權杖。它不會啟動任何東西。',
    Options: '選項',
    'The toolchain the runner has: `web`, `android`, `linux` or `windows`. Every runner command takes it.':
        '執行器所帶的工具鏈：`web`、`android`、`linux` 或 `windows`。每個 runner 指令都接受它。',
    '`start`: the port it listens on.': '`start`：它監聽的連接埠。',
    '8787 to 8790, by role': '8787 到 8790，依角色而定',
    '`start`: the address it listens on.': '`start`：它監聽的位址。',
    '`start`: the token builds send to it.': '`start`：建置傳送給它的權杖。',
    '`$CROSSBIND_RUNNER_TOKEN`, else a new one': '`$CROSSBIND_RUNNER_TOKEN`，否則為新產生的權杖',
    '`init`: the folder to write.': '`init`：要寫出的資料夾。',
    "`init` for `cloudflare` only: the container's vCPUs, 1 to 4, with the least memory Cloudflare allows them.":
        '僅限 `cloudflare` 的 `init`：容器的 vCPU 數（1 到 4），並使用 Cloudflare 為其允許的最少記憶體。',
    "Cloudflare's `standard-4` instance": 'Cloudflare 的 `standard-4` 執行個體',
    '`start` and `init`: a tool image the builds pin to leave out of the runner, as `rust`. The runner holds every other one, and both commands name the ones it holds.':
        '`start` 和 `init`：建置所固定、要從執行器中排除的工具映像檔，例如 `rust`。執行器包含其他所有映像檔，兩個指令都會列出它所包含的映像檔。',
    'How builds use a runner: [Remote builds](/guide/remote-builds/#own-runner).':
        '建置如何使用執行器：[遠端建置](/guide/remote-builds/#own-runner)。',
    'A runner serves the image digest pinned by the crossbind that started or generated it. A build whose crossbind pins another digest stops with `toolchain mismatch: runner has <image>, build pins <image>`: after upgrading crossbind, `runner delete` and `runner start` again, or rerun `runner init` and redeploy. Images are compared by digest, so a runner pulled through a registry mirror serves builds that pin the release digest.':
        '執行器提供的是啟動或產生它的 crossbind 所固定的映像檔摘要。如果建置所用的 crossbind 固定了另一個摘要，建置會停止並回報 `toolchain mismatch: runner has <image>, build pins <image>`：升級 crossbind 之後，請再次執行 `runner delete` 和 `runner start`，或重新執行 `runner init` 並重新部署。映像檔依摘要比較，因此透過映像檔 registry 的鏡像拉取的執行器，也能為固定了發行版摘要的建置提供服務。',
    Limits: '限制',
    'A runner runs one step at a time; concurrent builds queue.': '執行器一次只執行一個步驟；同時進行的建置會排隊。',
    "A step's `make -jN` and `cmake --build -j N` run as many jobs as the runner has cores: the runner replaces the count the client computed for its own machine. On Cloud Run the container sees more cores than the service has (9 on 4 vCPU).":
        '步驟中的 `make -jN` 和 `cmake --build -j N` 會執行與執行器核心數相同的工作數：執行器會取代用戶端依自己機器計算出的數量。在 Cloud Run 上，容器看到的核心數多於服務實際擁有的（4 vCPU 時為 9 個）。',
    "Its disk is a cache. When the platform starts the container fresh from its image, the next step uploads its inputs again. Cloud Run keeps that disk in memory, so it counts against the service's `--memory`.":
        '它的磁碟是一個快取。當平台從映像檔全新啟動容器時，下一個步驟會再次上傳其輸入。Cloud Run 把這個磁碟保存在記憶體中，因此它會計入服務的 `--memory`。',
    'Cloudflare Workers accept request bodies up to 100 MB on the Free and Pro plans, and Cloud Run 32 MiB per HTTP/1 request, so a large file travels in parts, which resume after a dropped connection. A runner deployed before parts existed (protocol 1) refuses such a file: the build stops naming it, and deploying the runner again with the current crossbind fixes it. Results are not limited.':
        '在 Free 和 Pro 方案中，Cloudflare Workers 接受最大 100 MB 的請求主體，Cloud Run 每個 HTTP/1 請求接受 32 MiB，因此大檔案會分段傳輸，連線中斷後可以續傳。在分段傳輸出現之前部署的執行器（協定 1）會拒絕這樣的檔案：建置會停止並指出該檔案，用目前的 crossbind 重新部署執行器即可解決。結果不受限制。',
    'A step answers at once, and heartbeats every 15 seconds while it waits behind another one or runs quietly, so proxies keep the response open.':
        '步驟會立即回應，並在排隊等待其他步驟或執行而沒有輸出時，每 15 秒傳送一次心跳訊號，讓代理伺服器保持回應連線。',
    'A request that never reached the runner, such as one whose name lookup failed for a moment, goes again up to twice, a second and then two seconds later. Once a connection opened, a failure stops the build, since the step may have started.':
        '從未到達執行器的請求（例如名稱解析暫時失敗的請求）最多會重試兩次，分別在一秒和兩秒之後。一旦連線已經建立，失敗就會讓建置停止，因為步驟可能已經開始。',
    'Cloudflare stops a container whose Durable Object is idle, and the work inside a container does not count as activity. The generated Worker therefore keeps both up with an alarm while a step streams, and lets the container sleep a minute after the last one. The first start after `wrangler deploy` can take minutes while the image spreads, so the first step may fail; the next one finds the runner up.':
        'Cloudflare 會停止其 Durable Object 處於閒置狀態的容器，而容器內部的工作不算是活動。因此，產生的 Worker 會在步驟串流傳輸期間用 alarm 讓兩者保持運作，並在最後一個步驟結束一分鐘後讓容器休眠。`wrangler deploy` 之後的第一次啟動可能需要幾分鐘，因為映像檔正在分發，所以第一個步驟可能會失敗；下一個步驟就會看到執行器已經啟動。',
    "Rust archives built on an amd64 runner (Cloudflare, Fly, Cloud Run, Azure) differ in bytes from ones built on arm64 (Docker on an Apple-silicon Mac), because a crate's metadata hash includes the machine that compiled it. C and C++ outputs match byte for byte.":
        '在 amd64 執行器（Cloudflare、Fly、Cloud Run、Azure）上建置的 Rust 封存檔，與在 arm64（Apple 晶片 Mac 上的 Docker）上建置的在位元組上有所不同，因為 crate 的中繼資料雜湊值包含了編譯它的機器。C 和 C++ 的輸出逐位元組相同。',
    'Protocol (v2)': '協定（v2）',
    'Every route but `/v1/health` needs `authorization: Bearer <token>`.':
        '除了 `/v1/health` 之外，每個路由都需要 `authorization: Bearer <token>`。',
    '`GET /v1/health` answers `{ ok, protocol, role, image }`.': '`GET /v1/health` 回應 `{ ok, protocol, role, image }`。',
    '`POST /v1/missing` takes `{ hashes }` and answers `{ missing }`, the hashes the runner lacks.':
        '`POST /v1/missing` 接受 `{ hashes }`，回應 `{ missing }`，也就是執行器缺少的雜湊值。',
    '`POST /v1/blobs` takes JSON lines of `{ sha256, data }`, base64, and answers `{ stored }`, how many it stored.':
        '`POST /v1/blobs` 接受 `{ sha256, data }` 形式的 JSON 行（base64），回應 `{ stored }`，也就是儲存的數量。',
    "`PUT /v1/blobs/<sha256>` takes one file's bytes, or, with `content-range: bytes <start>-<end>/<total>` and `x-crossbind-upload: <id>`, the next part of one (v2). It answers `{ stored }` once the file is whole, or at once for a file the runner holds; `202 { received }` after an earlier part; and `409 { received }` for a part that does not start where its upload stands.":
        '`PUT /v1/blobs/<sha256>` 接受一個檔案的位元組，或在帶有 `content-range: bytes <start>-<end>/<total>` 和 `x-crossbind-upload: <id>` 時，接受檔案的下一段（v2）。檔案完整後回應 `{ stored }`，對於執行器已有的檔案則立即回應；收到中間某一段後回應 `202 { received }`；對於起點與上傳目前進度不符的段，回應 `409 { received }`。',
    "`GET /v1/blobs/<sha256>` answers the file's bytes.": '`GET /v1/blobs/<sha256>` 回應檔案的位元組。',
    '`POST /v1/exec` takes `{ role, image, rules, mounts, cwd, argv, env }`, where each mount lists its roots, output roots, manifest, folders and present store units. It answers JSON lines: `stdout`, `stderr`, `heartbeat`, `file` (outputs up to 8 MB inline), then `{ exit, outputs, removed }`.':
        '`POST /v1/exec` 接受 `{ role, image, rules, mounts, cwd, argv, env }`，其中每個掛載會列出它的根目錄、輸出根目錄、資訊清單、資料夾和已有的存放單元。它以 JSON 行回應：`stdout`、`stderr`、`heartbeat`、`file`（不超過 8 MB 的輸出會內嵌傳回），最後是 `{ exit, outputs, removed }`。',
    'The server is `core/crossbind/src/runner/` and uses only Node.js built-ins, so the Node.js every crossbind image carries runs it.':
        '伺服器位於 `core/crossbind/src/runner/`，只使用 Node.js 的內建模組，因此每個 crossbind 映像檔附帶的 Node.js 都能執行它。',
};
