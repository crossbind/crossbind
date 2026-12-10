// The reference's "crossbind runner" page (src/reference/pages/cli/runner.js) in Vietnamese, keyed by its English.
export default {
    'crossbind runner': 'crossbind runner',
    runner: 'runner',
    'Starts, removes or scaffolds a build runner; its versions, limits and protocol.':
        'Khởi động, xóa hoặc tạo khung một build runner; các phiên bản, giới hạn và giao thức của nó.',
    '`crossbind runner` starts a build runner in the local Docker, removes it, or writes a folder that deploys one. `RUNNER=REMOTE` sends builds to it.':
        '`crossbind runner` khởi động một build runner trong Docker cục bộ, xóa nó, hoặc ghi một thư mục để triển khai runner. `RUNNER=REMOTE` gửi các bản build tới runner đó.',
    Commands: 'Lệnh',
    'Starts `crossbind-local-runner-<role>` in the local Docker and prints the commands that point builds at it.':
        'Khởi động `crossbind-local-runner-<role>` trong Docker cục bộ và in ra các lệnh để trỏ các bản build tới nó.',
    'Stops and removes that container.': 'Dừng và xóa container đó.',
    'Writes a deploy folder for `fly`, `cloudflare`, `cloudrun` or `azure` and prints its steps with a new token. It starts nothing.':
        'Ghi một thư mục triển khai cho `fly`, `cloudflare`, `cloudrun` hoặc `azure` và in ra các bước của nó cùng một token mới. Nó không khởi động gì.',
    Options: 'Tùy chọn',
    'The toolchain the runner has: `web`, `android`, `linux` or `windows`. Every runner command takes it.':
        'Toolchain mà runner có: `web`, `android`, `linux` hoặc `windows`. Mọi lệnh runner đều nhận nó.',
    '`start`: the port it listens on.': '`start`: cổng mà nó lắng nghe.',
    '8787 to 8790, by role': '8787 đến 8790, theo vai trò',
    '`start`: the address it listens on.': '`start`: địa chỉ mà nó lắng nghe.',
    '`start`: the token builds send to it.': '`start`: token mà các bản build gửi tới nó.',
    '`$CROSSBIND_RUNNER_TOKEN`, else a new one': '`$CROSSBIND_RUNNER_TOKEN`, hoặc nếu không thì một token mới',
    '`init`: the folder to write.': '`init`: thư mục cần ghi.',
    "`init` for `cloudflare` only: the container's vCPUs, 1 to 4, with the least memory Cloudflare allows them.":
        'Chỉ `init` cho `cloudflare`: số vCPU của container, từ 1 đến 4, với mức bộ nhớ thấp nhất mà Cloudflare cho phép với số vCPU đó.',
    "Cloudflare's `standard-4` instance": 'instance `standard-4` của Cloudflare',
    '`start` and `init`: a tool image the builds pin to leave out of the runner, as `rust`. The runner holds every other one, and both commands name the ones it holds.':
        '`start` và `init`: một image công cụ mà các bản build ghim, cần bỏ ra khỏi runner, như `rust`. Runner chứa mọi image còn lại, và cả hai lệnh đều nêu các image mà runner chứa.',
    'How builds use a runner: [Remote builds](/guide/remote-builds/#own-runner).':
        'Cách các bản build dùng runner: [Build từ xa](/guide/remote-builds/#own-runner).',
    'A runner serves the image digest pinned by the crossbind that started or generated it. A build whose crossbind pins another digest stops with `toolchain mismatch: runner has <image>, build pins <image>`: after upgrading crossbind, `runner delete` and `runner start` again, or rerun `runner init` and redeploy. Images are compared by digest, so a runner pulled through a registry mirror serves builds that pin the release digest.':
        'Một runner phục vụ image digest được ghim bởi phiên bản crossbind đã khởi động hoặc tạo ra nó. Một bản build có crossbind ghim digest khác sẽ dừng với `toolchain mismatch: runner has <image>, build pins <image>`: sau khi nâng cấp crossbind, chạy `runner delete` rồi `runner start` lại, hoặc chạy lại `runner init` rồi triển khai lại. Image được so sánh theo digest, nên một runner được pull qua một registry mirror vẫn phục vụ các bản build ghim digest của bản phát hành.',
    Limits: 'Giới hạn',
    'A runner runs one step at a time; concurrent builds queue.':
        'Một runner chạy mỗi lúc một bước; các bản build đồng thời phải xếp hàng.',
    "A step's `make -jN` and `cmake --build -j N` run as many jobs as the runner has cores: the runner replaces the count the client computed for its own machine. On Cloud Run the container sees more cores than the service has (9 on 4 vCPU).":
        '`make -jN` và `cmake --build -j N` của một bước chạy số job bằng số lõi của runner: runner thay thế con số mà client đã tính cho máy của nó. Trên Cloud Run, container thấy nhiều lõi hơn số mà dịch vụ có (9 lõi trên 4 vCPU).',
    "Its disk is a cache. When the platform starts the container fresh from its image, the next step uploads its inputs again. Cloud Run keeps that disk in memory, so it counts against the service's `--memory`.":
        'Ổ đĩa của nó là một cache. Khi nền tảng khởi động container mới từ image của nó, bước kế tiếp sẽ tải lại dữ liệu đầu vào. Cloud Run giữ ổ đĩa đó trong bộ nhớ, nên nó được tính vào `--memory` của dịch vụ.',
    'Cloudflare Workers accept request bodies up to 100 MB on the Free and Pro plans, and Cloud Run 32 MiB per HTTP/1 request, so a large file travels in parts, which resume after a dropped connection. A runner deployed before parts existed (protocol 1) refuses such a file: the build stops naming it, and deploying the runner again with the current crossbind fixes it. Results are not limited.':
        'Cloudflare Workers nhận body của request tối đa 100 MB trên gói Free và Pro, còn Cloud Run nhận 32 MiB mỗi request HTTP/1, nên một file lớn được gửi theo từng phần, có thể tiếp tục sau khi kết nối bị ngắt. Một runner được triển khai trước khi có cơ chế chia phần (giao thức 1) sẽ từ chối file như vậy: bản build dừng lại và nêu tên file, và triển khai lại runner bằng crossbind hiện tại sẽ khắc phục điều đó. Kết quả không bị giới hạn.',
    'A step answers at once, and heartbeats every 15 seconds while it waits behind another one or runs quietly, so proxies keep the response open.':
        'Một bước phản hồi ngay, và gửi heartbeat mỗi 15 giây trong lúc nó chờ sau một bước khác hoặc chạy mà không có đầu ra, để các proxy giữ phản hồi mở.',
    'A request that never reached the runner, such as one whose name lookup failed for a moment, goes again up to twice, a second and then two seconds later. Once a connection opened, a failure stops the build, since the step may have started.':
        'Một request chưa từng đến được runner, như request có lần tra cứu tên thất bại trong chốc lát, được gửi lại tối đa hai lần, sau một giây rồi sau hai giây. Khi kết nối đã mở, một lỗi sẽ làm dừng bản build, vì bước đó có thể đã bắt đầu.',
    'Cloudflare stops a container whose Durable Object is idle, and the work inside a container does not count as activity. The generated Worker therefore keeps both up with an alarm while a step streams, and lets the container sleep a minute after the last one. The first start after `wrangler deploy` can take minutes while the image spreads, so the first step may fail; the next one finds the runner up.':
        'Cloudflare dừng một container khi Durable Object của nó không hoạt động, và công việc bên trong container không được tính là hoạt động. Vì vậy, Worker được tạo ra giữ cả hai chạy bằng một alarm trong lúc một bước đang stream, và để container ngủ một phút sau bước cuối cùng. Lần khởi động đầu tiên sau `wrangler deploy` có thể mất vài phút trong lúc image được phân phối, nên bước đầu tiên có thể thất bại; bước kế tiếp sẽ thấy runner đã chạy.',
    "Rust archives built on an amd64 runner (Cloudflare, Fly, Cloud Run, Azure) differ in bytes from ones built on arm64 (Docker on an Apple-silicon Mac), because a crate's metadata hash includes the machine that compiled it. C and C++ outputs match byte for byte.":
        'Các archive Rust build trên runner amd64 (Cloudflare, Fly, Cloud Run, Azure) khác về byte so với archive build trên arm64 (Docker trên máy Mac dùng Apple silicon), vì hash metadata của một crate bao gồm cả máy đã biên dịch nó. Đầu ra C và C++ khớp từng byte.',
    'Protocol (v2)': 'Giao thức (v2)',
    'Every route but `/v1/health` needs `authorization: Bearer <token>`.':
        'Mọi route ngoại trừ `/v1/health` đều cần `authorization: Bearer <token>`.',
    '`GET /v1/health` answers `{ ok, protocol, role, image }`.':
        '`GET /v1/health` trả lời `{ ok, protocol, role, image }`.',
    '`POST /v1/missing` takes `{ hashes }` and answers `{ missing }`, the hashes the runner lacks.':
        '`POST /v1/missing` nhận `{ hashes }` và trả lời `{ missing }`, các hash mà runner còn thiếu.',
    '`POST /v1/blobs` takes JSON lines of `{ sha256, data }`, base64, and answers `{ stored }`, how many it stored.':
        '`POST /v1/blobs` nhận các dòng JSON dạng `{ sha256, data }`, mã hóa base64, và trả lời `{ stored }`, số lượng đã lưu.',
    "`PUT /v1/blobs/<sha256>` takes one file's bytes, or, with `content-range: bytes <start>-<end>/<total>` and `x-crossbind-upload: <id>`, the next part of one (v2). It answers `{ stored }` once the file is whole, or at once for a file the runner holds; `202 { received }` after an earlier part; and `409 { received }` for a part that does not start where its upload stands.":
        '`PUT /v1/blobs/<sha256>` nhận các byte của một file, hoặc, với `content-range: bytes <start>-<end>/<total>` và `x-crossbind-upload: <id>`, phần tiếp theo của một file (v2). Nó trả lời `{ stored }` khi file đã đầy đủ, hoặc ngay lập tức với file mà runner đã có; `202 { received }` sau một phần chưa phải phần cuối; và `409 { received }` với một phần không bắt đầu đúng vị trí mà lần tải lên đang đứng.',
    "`GET /v1/blobs/<sha256>` answers the file's bytes.": '`GET /v1/blobs/<sha256>` trả lời các byte của file.',
    '`POST /v1/exec` takes `{ role, image, rules, mounts, cwd, argv, env }`, where each mount lists its roots, output roots, manifest, folders and present store units. It answers JSON lines: `stdout`, `stderr`, `heartbeat`, `file` (outputs up to 8 MB inline), then `{ exit, outputs, removed }`.':
        '`POST /v1/exec` nhận `{ role, image, rules, mounts, cwd, argv, env }`, trong đó mỗi mount liệt kê các thư mục gốc, thư mục gốc đầu ra, manifest, các thư mục và các store unit hiện có của nó. Nó trả lời bằng các dòng JSON: `stdout`, `stderr`, `heartbeat`, `file` (đầu ra tối đa 8 MB được gửi kèm trực tiếp), rồi `{ exit, outputs, removed }`.',
    'The server is `core/crossbind/src/runner/` and uses only Node.js built-ins, so the Node.js every crossbind image carries runs it.':
        'Máy chủ là `core/crossbind/src/runner/` và chỉ dùng các module có sẵn của Node.js, nên Node.js mà mọi image của crossbind mang theo đều chạy được nó.',
};
