// The reference's "crossbind runner" page (src/reference/pages/cli/runner.js) in Korean, keyed by its English.
export default {
    'crossbind runner': 'crossbind runner',
    runner: 'runner',
    'Starts, removes or scaffolds a build runner; its versions, limits and protocol.':
        '빌드 러너를 시작하거나 제거하거나, 러너를 배포하는 폴더를 만듭니다. 러너의 버전, 제한, 프로토콜.',
    '`crossbind runner` starts a build runner in the local Docker, removes it, or writes a folder that deploys one. `RUNNER=REMOTE` sends builds to it.':
        '`crossbind runner`는 로컬 Docker에서 빌드 러너를 시작하거나, 제거하거나, 러너를 배포하는 폴더를 작성합니다. `RUNNER=REMOTE`는 빌드를 러너로 보냅니다.',
    Commands: '명령',
    'Starts `crossbind-local-runner-<role>` in the local Docker and prints the commands that point builds at it.':
        '로컬 Docker에서 `crossbind-local-runner-<role>`을 시작하고, 빌드가 이를 가리키게 하는 명령을 출력합니다.',
    'Stops and removes that container.': '그 컨테이너를 멈추고 제거합니다.',
    'Writes a deploy folder for `fly`, `cloudflare`, `cloudrun` or `azure` and prints its steps with a new token. It starts nothing.':
        '`fly`, `cloudflare`, `cloudrun`, `azure`용 배포 폴더를 작성하고 새 토큰과 함께 단계를 출력합니다. 아무것도 시작하지 않습니다.',
    Options: '옵션',
    'The toolchain the runner has: `web`, `android`, `linux` or `windows`. Every runner command takes it.':
        '러너가 가진 툴체인: `web`, `android`, `linux`, `windows`. 모든 runner 명령이 받습니다.',
    '`start`: the port it listens on.': '`start`: 수신할 포트.',
    '8787 to 8790, by role': '역할에 따라 8787~8790',
    '`start`: the address it listens on.': '`start`: 수신할 주소.',
    '`start`: the token builds send to it.': '`start`: 빌드가 러너에 보내는 토큰.',
    '`$CROSSBIND_RUNNER_TOKEN`, else a new one': '`$CROSSBIND_RUNNER_TOKEN`, 없으면 새 토큰',
    '`init`: the folder to write.': '`init`: 작성할 폴더.',
    "`init` for `cloudflare` only: the container's vCPUs, 1 to 4, with the least memory Cloudflare allows them.":
        '`cloudflare`용 `init`에만 해당: 컨테이너의 vCPU 수(1~4)이며, 메모리는 Cloudflare가 그 vCPU에 허용하는 최솟값입니다.',
    "Cloudflare's `standard-4` instance": 'Cloudflare의 `standard-4` 인스턴스',
    '`start` and `init`: a tool image the builds pin to leave out of the runner, as `rust`. The runner holds every other one, and both commands name the ones it holds.':
        '`start`와 `init`: `rust`처럼 빌드가 고정한 도구 이미지 중 러너에서 뺄 것. 러너는 나머지를 모두 갖추며, 두 명령 모두 러너가 갖춘 이미지를 알려 줍니다.',
    'How builds use a runner: [Remote builds](/guide/remote-builds/#own-runner).':
        '빌드가 러너를 쓰는 방법: [원격 빌드](/guide/remote-builds/#own-runner).',
    'A runner serves the image digest pinned by the crossbind that started or generated it. A build whose crossbind pins another digest stops with `toolchain mismatch: runner has <image>, build pins <image>`: after upgrading crossbind, `runner delete` and `runner start` again, or rerun `runner init` and redeploy. Images are compared by digest, so a runner pulled through a registry mirror serves builds that pin the release digest.':
        '러너는 자신을 시작하거나 생성한 crossbind가 고정한 이미지 다이제스트를 제공합니다. crossbind가 다른 다이제스트를 고정한 빌드는 `toolchain mismatch: runner has <image>, build pins <image>`로 멈춥니다. crossbind를 업그레이드한 뒤에는 `runner delete`와 `runner start`를 다시 실행하거나, `runner init`을 다시 실행하고 다시 배포하세요. 이미지는 다이제스트로 비교하므로, 레지스트리 미러를 통해 가져온 러너도 릴리스 다이제스트를 고정한 빌드를 처리합니다.',
    Limits: '제한',
    'A runner runs one step at a time; concurrent builds queue.': '러너는 한 번에 한 단계만 실행하며, 동시에 들어온 빌드는 대기열에 들어갑니다.',
    "A step's `make -jN` and `cmake --build -j N` run as many jobs as the runner has cores: the runner replaces the count the client computed for its own machine. On Cloud Run the container sees more cores than the service has (9 on 4 vCPU).":
        '단계의 `make -jN`과 `cmake --build -j N`은 러너의 코어 수만큼 작업을 실행합니다. 러너는 클라이언트가 자기 컴퓨터 기준으로 계산한 수를 바꿉니다. Cloud Run에서는 컨테이너가 서비스보다 많은 코어를 봅니다(4 vCPU에서 9개).',
    "Its disk is a cache. When the platform starts the container fresh from its image, the next step uploads its inputs again. Cloud Run keeps that disk in memory, so it counts against the service's `--memory`.":
        '러너의 디스크는 캐시입니다. 플랫폼이 이미지에서 컨테이너를 새로 시작하면 다음 단계가 입력을 다시 업로드합니다. Cloud Run은 그 디스크를 메모리에 두므로, 디스크는 서비스의 `--memory`에 포함됩니다.',
    'Cloudflare Workers accept request bodies up to 100 MB on the Free and Pro plans, and Cloud Run 32 MiB per HTTP/1 request, so a large file travels in parts, which resume after a dropped connection. A runner deployed before parts existed (protocol 1) refuses such a file: the build stops naming it, and deploying the runner again with the current crossbind fixes it. Results are not limited.':
        'Cloudflare Workers는 Free와 Pro 플랜에서 최대 100 MB의 요청 본문을, Cloud Run은 HTTP/1 요청당 32 MiB를 받으므로, 큰 파일은 조각으로 나뉘어 전송되며 연결이 끊겨도 이어서 보냅니다. 조각 전송이 생기기 전에 배포한 러너(프로토콜 1)는 그런 파일을 거부합니다. 빌드는 그 파일의 이름을 알리며 멈추고, 현재 crossbind로 러너를 다시 배포하면 해결됩니다. 결과에는 제한이 없습니다.',
    'A step answers at once, and heartbeats every 15 seconds while it waits behind another one or runs quietly, so proxies keep the response open.':
        '단계는 즉시 응답하고, 다른 단계 뒤에서 기다리거나 출력 없이 실행되는 동안 15초마다 하트비트를 보내므로 프록시가 응답을 열어 둡니다.',
    'A request that never reached the runner, such as one whose name lookup failed for a moment, goes again up to twice, a second and then two seconds later. Once a connection opened, a failure stops the build, since the step may have started.':
        '이름 조회가 잠시 실패한 경우처럼 러너에 닿지 못한 요청은 1초 뒤, 그다음 2초 뒤로 최대 두 번 다시 보냅니다. 연결이 열린 뒤에는 단계가 이미 시작되었을 수 있으므로 실패하면 빌드가 멈춥니다.',
    'Cloudflare stops a container whose Durable Object is idle, and the work inside a container does not count as activity. The generated Worker therefore keeps both up with an alarm while a step streams, and lets the container sleep a minute after the last one. The first start after `wrangler deploy` can take minutes while the image spreads, so the first step may fail; the next one finds the runner up.':
        'Cloudflare는 Durable Object가 유휴 상태인 컨테이너를 멈추며, 컨테이너 안의 작업은 활동으로 치지 않습니다. 그래서 생성된 Worker는 단계가 스트리밍하는 동안 알람으로 둘 다 깨워 두고, 마지막 단계 1분 뒤에 컨테이너가 잠들게 합니다. `wrangler deploy` 뒤 첫 시작은 이미지가 퍼지는 동안 몇 분이 걸릴 수 있어 첫 단계가 실패할 수 있으며, 다음 단계에서는 러너가 올라와 있습니다.',
    "Rust archives built on an amd64 runner (Cloudflare, Fly, Cloud Run, Azure) differ in bytes from ones built on arm64 (Docker on an Apple-silicon Mac), because a crate's metadata hash includes the machine that compiled it. C and C++ outputs match byte for byte.":
        'amd64 러너(Cloudflare, Fly, Cloud Run, Azure)에서 빌드한 Rust 아카이브는 arm64(Apple Silicon Mac의 Docker)에서 빌드한 것과 바이트가 다릅니다. 크레이트의 메타데이터 해시에 컴파일한 컴퓨터가 포함되기 때문입니다. C와 C++ 출력은 바이트 단위로 일치합니다.',
    'Protocol (v2)': '프로토콜(v2)',
    'Every route but `/v1/health` needs `authorization: Bearer <token>`.':
        '`/v1/health`를 제외한 모든 경로에는 `authorization: Bearer <token>`이 필요합니다.',
    '`GET /v1/health` answers `{ ok, protocol, role, image }`.':
        '`GET /v1/health`는 `{ ok, protocol, role, image }`로 응답합니다.',
    '`POST /v1/missing` takes `{ hashes }` and answers `{ missing }`, the hashes the runner lacks.':
        '`POST /v1/missing`은 `{ hashes }`를 받아, 러너에 없는 해시인 `{ missing }`으로 응답합니다.',
    '`POST /v1/blobs` takes JSON lines of `{ sha256, data }`, base64, and answers `{ stored }`, how many it stored.':
        '`POST /v1/blobs`는 base64인 `{ sha256, data }`의 JSON 줄을 받아, 저장한 개수인 `{ stored }`로 응답합니다.',
    "`PUT /v1/blobs/<sha256>` takes one file's bytes, or, with `content-range: bytes <start>-<end>/<total>` and `x-crossbind-upload: <id>`, the next part of one (v2). It answers `{ stored }` once the file is whole, or at once for a file the runner holds; `202 { received }` after an earlier part; and `409 { received }` for a part that does not start where its upload stands.":
        '`PUT /v1/blobs/<sha256>`은 파일 하나의 바이트를 받거나, `content-range: bytes <start>-<end>/<total>`과 `x-crossbind-upload: <id>`가 있으면 파일의 다음 조각을 받습니다(v2). 파일이 완성되면, 또는 러너가 이미 가진 파일이면 즉시 `{ stored }`로 응답하고, 앞 조각 뒤에는 `202 { received }`로, 업로드가 진행된 위치에서 시작하지 않는 조각에는 `409 { received }`로 응답합니다.',
    "`GET /v1/blobs/<sha256>` answers the file's bytes.": '`GET /v1/blobs/<sha256>`은 파일의 바이트로 응답합니다.',
    '`POST /v1/exec` takes `{ role, image, rules, mounts, cwd, argv, env }`, where each mount lists its roots, output roots, manifest, folders and present store units. It answers JSON lines: `stdout`, `stderr`, `heartbeat`, `file` (outputs up to 8 MB inline), then `{ exit, outputs, removed }`.':
        '`POST /v1/exec`는 `{ role, image, rules, mounts, cwd, argv, env }`를 받으며, 각 마운트에는 루트, 출력 루트, 매니페스트, 폴더, 이미 있는 저장소 단위가 나열됩니다. 응답은 JSON 줄로 `stdout`, `stderr`, `heartbeat`, `file`(최대 8 MB의 출력은 인라인), 그리고 마지막에 `{ exit, outputs, removed }`입니다.',
    'The server is `core/crossbind/src/runner/` and uses only Node.js built-ins, so the Node.js every crossbind image carries runs it.':
        '서버는 `core/crossbind/src/runner/`이며 Node.js 내장 모듈만 쓰므로, 모든 crossbind 이미지에 있는 Node.js로 실행됩니다.',
};
