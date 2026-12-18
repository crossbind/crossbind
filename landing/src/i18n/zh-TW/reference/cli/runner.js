// The reference's "crossbind runner" page (src/reference/pages/cli/runner.js) in Chinese (Taiwan), keyed by its English.
export default {
    'crossbind remote': 'crossbind remote',
    remote: 'remote',
    'Starts, removes or scaffolds a build runner; its versions, limits and protocol.': '啟動、移除或產生建置執行器；以及它的版本、限制和協定。',
    'Run your own build service with Docker or prepare a deployment for a hosting provider. Select it with `CROSSBIND_RUNNER=remote`.':
        '用 Docker 執行你自己的建置服務，或為託管服務供應商準備部署。用 `CROSSBIND_RUNNER=remote` 選擇它。',
    Commands: '指令',
    'Show the build server commands.': '顯示建置伺服器的指令。',
    'Start the build server in local Docker. Keep the token crossbind generates for it.':
        '在本機 Docker 中啟動建置伺服器。請保留 crossbind 為它產生的權杖。',
    'Stop and remove the local server for this platform.': '停止並刪除該平台的本機伺服器。',
    'Write deployment files for azure, cloudflare, cloudrun or fly.': '為 azure、cloudflare、cloudrun 或 fly 寫出部署檔案。',
    Options: '選項',
    'Choose a platform image. Defaults to wasm.': '選擇平台映像檔，預設為 wasm。',
    'Address to listen on. Defaults to 127.0.0.1.': '要監聽的位址，預設為 127.0.0.1。',
    'Local port.': '本機連接埠。',
    'Omit the named tools.': '省略指定的工具。',
    'Directory to create for deployment.': '為部署建立的目錄。',
    'CPU count on Cloudflare.': 'Cloudflare 上的 CPU 數量。',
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
