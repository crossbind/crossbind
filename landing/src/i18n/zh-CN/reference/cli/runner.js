// The reference's "crossbind runner" page (src/reference/pages/cli/runner.js) in Chinese (China), keyed by its English.
export default {
    'crossbind runner': 'crossbind runner',
    runner: 'runner',
    'Starts, removes or scaffolds a build runner; its versions, limits and protocol.': '启动、移除或生成构建运行器；以及它的版本、限制和协议。',
    '`crossbind runner` starts a build runner in the local Docker, removes it, or writes a folder that deploys one. `RUNNER=REMOTE` sends builds to it.':
        '`crossbind runner` 在本地 Docker 中启动构建运行器、移除它，或写出一个用于部署运行器的文件夹。`RUNNER=REMOTE` 会把构建发送给它。',
    Commands: '命令',
    'Starts `crossbind-local-runner-<role>` in the local Docker and prints the commands that point builds at it.':
        '在本地 Docker 中启动 `crossbind-local-runner-<role>`，并输出让构建指向它的命令。',
    'Stops and removes that container.': '停止并删除该容器。',
    'Writes a deploy folder for `fly`, `cloudflare`, `cloudrun` or `azure` and prints its steps with a new token. It starts nothing.':
        '为 `fly`、`cloudflare`、`cloudrun` 或 `azure` 生成部署文件夹，并输出部署步骤和一个新令牌。它不会启动任何东西。',
    Options: '选项',
    'The toolchain the runner has: `web`, `android`, `linux` or `windows`. Every runner command takes it.':
        '运行器所带的工具链：`web`、`android`、`linux` 或 `windows`。每个 runner 命令都接受它。',
    '`start`: the port it listens on.': '`start`：它监听的端口。',
    '8787 to 8790, by role': '8787 到 8790，取决于角色',
    '`start`: the address it listens on.': '`start`：它监听的地址。',
    '`start`: the token builds send to it.': '`start`：构建发送给它的令牌。',
    '`$CROSSBIND_RUNNER_TOKEN`, else a new one': '`$CROSSBIND_RUNNER_TOKEN`，否则为新生成的令牌',
    '`init`: the folder to write.': '`init`：要生成的文件夹。',
    "`init` for `cloudflare` only: the container's vCPUs, 1 to 4, with the least memory Cloudflare allows them.":
        '仅限 `cloudflare` 的 `init`：容器的 vCPU 数（1 到 4），并使用 Cloudflare 为其允许的最少内存。',
    "Cloudflare's `standard-4` instance": 'Cloudflare 的 `standard-4` 实例',
    '`start` and `init`: a tool image the builds pin to leave out of the runner, as `rust`. The runner holds every other one, and both commands name the ones it holds.':
        '`start` 和 `init`：构建所固定的、要从运行器中排除的工具镜像，例如 `rust`。运行器包含其他所有镜像，两个命令都会列出它所包含的镜像。',
    'How builds use a runner: [Remote builds](/guide/remote-builds/#own-runner).':
        '构建如何使用运行器：[远程构建](/guide/remote-builds/#own-runner)。',
    'A runner serves the image digest pinned by the crossbind that started or generated it. A build whose crossbind pins another digest stops with `toolchain mismatch: runner has <image>, build pins <image>`: after upgrading crossbind, `runner delete` and `runner start` again, or rerun `runner init` and redeploy. Images are compared by digest, so a runner pulled through a registry mirror serves builds that pin the release digest.':
        '运行器提供的是启动或生成它的 crossbind 所固定的镜像摘要。如果构建所用的 crossbind 固定了另一个摘要，构建会停止并报 `toolchain mismatch: runner has <image>, build pins <image>`：升级 crossbind 之后，请再次运行 `runner delete` 和 `runner start`，或者重新运行 `runner init` 并重新部署。镜像按摘要比较，因此通过镜像仓库的镜像站拉取的运行器，也能为固定了发布版摘要的构建服务。',
    Limits: '限制',
    'A runner runs one step at a time; concurrent builds queue.': '运行器一次只运行一个步骤；并发的构建会排队。',
    "A step's `make -jN` and `cmake --build -j N` run as many jobs as the runner has cores: the runner replaces the count the client computed for its own machine. On Cloud Run the container sees more cores than the service has (9 on 4 vCPU).":
        '步骤中的 `make -jN` 和 `cmake --build -j N` 会运行与运行器核心数相同的任务数：运行器会替换客户端按自己机器计算出的数量。在 Cloud Run 上，容器看到的核心数多于服务实际拥有的（4 vCPU 时为 9 个）。',
    "Its disk is a cache. When the platform starts the container fresh from its image, the next step uploads its inputs again. Cloud Run keeps that disk in memory, so it counts against the service's `--memory`.":
        '它的磁盘是一个缓存。当平台从镜像重新启动容器时，下一个步骤会再次上传其输入。Cloud Run 把这个磁盘保存在内存中，因此它会计入服务的 `--memory`。',
    'Cloudflare Workers accept request bodies up to 100 MB on the Free and Pro plans, and Cloud Run 32 MiB per HTTP/1 request, so a large file travels in parts, which resume after a dropped connection. A runner deployed before parts existed (protocol 1) refuses such a file: the build stops naming it, and deploying the runner again with the current crossbind fixes it. Results are not limited.':
        '在 Free 和 Pro 套餐中，Cloudflare Workers 接受最大 100 MB 的请求体，Cloud Run 每个 HTTP/1 请求接受 32 MiB，因此大文件会分段传输，连接中断后可以续传。在分段传输出现之前部署的运行器（协议 1）会拒绝这样的文件：构建会停止并指出该文件，用当前的 crossbind 重新部署运行器即可解决。结果不受限制。',
    'A step answers at once, and heartbeats every 15 seconds while it waits behind another one or runs quietly, so proxies keep the response open.':
        '步骤会立即响应，并在排队等待其他步骤或运行而没有输出时，每 15 秒发送一次心跳，这样代理会保持响应连接。',
    'A request that never reached the runner, such as one whose name lookup failed for a moment, goes again up to twice, a second and then two seconds later. Once a connection opened, a failure stops the build, since the step may have started.':
        '从未到达运行器的请求（例如名称解析暂时失败的请求）最多会重试两次，分别在一秒和两秒之后。一旦连接已经建立，失败就会让构建停止，因为步骤可能已经开始。',
    'Cloudflare stops a container whose Durable Object is idle, and the work inside a container does not count as activity. The generated Worker therefore keeps both up with an alarm while a step streams, and lets the container sleep a minute after the last one. The first start after `wrangler deploy` can take minutes while the image spreads, so the first step may fail; the next one finds the runner up.':
        'Cloudflare 会停止其 Durable Object 处于空闲状态的容器，而容器内部的工作不算作活动。因此，生成的 Worker 会在步骤流式传输期间用 alarm 让两者保持运行，并在最后一个步骤结束一分钟后让容器休眠。`wrangler deploy` 之后的第一次启动可能需要几分钟，因为镜像正在分发，所以第一个步骤可能会失败；下一个步骤就会看到运行器已经启动。',
    "Rust archives built on an amd64 runner (Cloudflare, Fly, Cloud Run, Azure) differ in bytes from ones built on arm64 (Docker on an Apple-silicon Mac), because a crate's metadata hash includes the machine that compiled it. C and C++ outputs match byte for byte.":
        '在 amd64 运行器（Cloudflare、Fly、Cloud Run、Azure）上构建的 Rust 归档，与在 arm64（Apple 芯片 Mac 上的 Docker）上构建的在字节上有所不同，因为 crate 的元数据哈希中包含了编译它的机器。C 和 C++ 的输出逐字节相同。',
    'Protocol (v2)': '协议（v2）',
    'Every route but `/v1/health` needs `authorization: Bearer <token>`.':
        '除 `/v1/health` 之外的每个路由都需要 `authorization: Bearer <token>`。',
    '`GET /v1/health` answers `{ ok, protocol, role, image }`.': '`GET /v1/health` 返回 `{ ok, protocol, role, image }`。',
    '`POST /v1/missing` takes `{ hashes }` and answers `{ missing }`, the hashes the runner lacks.':
        '`POST /v1/missing` 接受 `{ hashes }`，返回 `{ missing }`，即运行器缺少的哈希。',
    '`POST /v1/blobs` takes JSON lines of `{ sha256, data }`, base64, and answers `{ stored }`, how many it stored.':
        '`POST /v1/blobs` 接受 `{ sha256, data }` 形式的 JSON 行（base64），返回 `{ stored }`，即存储的数量。',
    "`PUT /v1/blobs/<sha256>` takes one file's bytes, or, with `content-range: bytes <start>-<end>/<total>` and `x-crossbind-upload: <id>`, the next part of one (v2). It answers `{ stored }` once the file is whole, or at once for a file the runner holds; `202 { received }` after an earlier part; and `409 { received }` for a part that does not start where its upload stands.":
        '`PUT /v1/blobs/<sha256>` 接受一个文件的字节，或者在带有 `content-range: bytes <start>-<end>/<total>` 和 `x-crossbind-upload: <id>` 时，接受文件的下一段（v2）。文件完整后返回 `{ stored }`，对于运行器已有的文件则立即返回；收到中间某一段后返回 `202 { received }`；对于起点与上传当前进度不符的段，返回 `409 { received }`。',
    "`GET /v1/blobs/<sha256>` answers the file's bytes.": '`GET /v1/blobs/<sha256>` 返回文件的字节。',
    '`POST /v1/exec` takes `{ role, image, rules, mounts, cwd, argv, env }`, where each mount lists its roots, output roots, manifest, folders and present store units. It answers JSON lines: `stdout`, `stderr`, `heartbeat`, `file` (outputs up to 8 MB inline), then `{ exit, outputs, removed }`.':
        '`POST /v1/exec` 接受 `{ role, image, rules, mounts, cwd, argv, env }`，其中每个挂载列出它的根目录、输出根目录、清单、文件夹和已有的存储单元。它以 JSON 行返回：`stdout`、`stderr`、`heartbeat`、`file`（不超过 8 MB 的输出内联返回），最后是 `{ exit, outputs, removed }`。',
    'The server is `core/crossbind/src/runner/` and uses only Node.js built-ins, so the Node.js every crossbind image carries runs it.':
        '服务器位于 `core/crossbind/src/runner/`，只使用 Node.js 内置模块，因此每个 crossbind 镜像自带的 Node.js 都能运行它。',
};
