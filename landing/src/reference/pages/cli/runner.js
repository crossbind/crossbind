export default {
    slug: 'cli/runner',
    title: 'crossbind runner',
    label: 'runner',
    description: 'Starts, removes or scaffolds a build runner; its versions, limits and protocol.',
    lede: '`crossbind runner` starts a build runner in the local Docker, removes it, or writes a folder that deploys one. `RUNNER=REMOTE` sends builds to it.',
    blocks: [
        { type: 'h2', id: 'commands', text: 'Commands' },
        {
            type: 'entries',
            items: [
                {
                    name: '`runner start`',
                    text: 'Starts `crossbind-local-runner-<role>` in the local Docker and prints the commands that point builds at it.',
                },
                { name: '`runner delete`', text: 'Stops and removes that container.' },
                {
                    name: '`runner init <platform>`',
                    text: 'Writes a deploy folder for `fly`, `cloudflare`, `cloudrun` or `azure` and prints its steps with a new token. It starts nothing.',
                },
            ],
        },

        { type: 'h2', id: 'options', text: 'Options' },
        {
            type: 'entries',
            items: [
                {
                    name: '`--role`',
                    text: 'The toolchain the runner has: `web`, `android`, `linux` or `windows`. Every runner command takes it.',
                    default: '`web`',
                },
                {
                    name: '`--port`',
                    text: '`start`: the port it listens on.',
                    default: '8787 to 8790, by role',
                },
                { name: '`--host`', text: '`start`: the address it listens on.', default: '`127.0.0.1`' },
                {
                    name: '`--token`',
                    text: '`start`: the token builds send to it.',
                    default: '`$CROSSBIND_RUNNER_TOKEN`, else a new one',
                },
                {
                    name: '`--dir`',
                    text: '`init`: the folder to write.',
                    default: '`crossbind-runner-<platform>-<role>`',
                },
                {
                    name: '`--vcpu`',
                    text: '`init` for `cloudflare` only: the container\'s vCPUs, 1 to 4, with the least memory Cloudflare allows them.',
                    default: 'Cloudflare\'s `standard-4` instance',
                },
                {
                    name: '`--without`',
                    text: '`start` and `init`: a tool image the builds pin to leave out of the runner, as `rust`. The runner holds every other one, and both commands name the ones it holds.',
                },
            ],
        },
        { type: 'p', text: 'How builds use a runner: [Remote builds](/guide/remote-builds/#own-runner).' },

        { type: 'h2', id: 'versions', text: 'Versions' },
        {
            type: 'p',
            text: 'A runner serves the image digest pinned by the crossbind that started or generated it. A build whose crossbind pins another digest stops with `toolchain mismatch: runner has <image>, build pins <image>`: after upgrading crossbind, `runner delete` and `runner start` again, or rerun `runner init` and redeploy. Images are compared by digest, so a runner pulled through a registry mirror serves builds that pin the release digest.',
        },

        { type: 'h2', id: 'limits', text: 'Limits' },
        {
            type: 'ul',
            items: [
                'A runner runs one step at a time; concurrent builds queue.',
                'A step\'s `make -jN` and `cmake --build -j N` run as many jobs as the runner has cores: the runner replaces the count the client computed for its own machine. On Cloud Run the container sees more cores than the service has (9 on 4 vCPU).',
                'Its disk is a cache. When the platform starts the container fresh from its image, the next step uploads its inputs again. Cloud Run keeps that disk in memory, so it counts against the service\'s `--memory`.',
                'Cloudflare Workers accept request bodies up to 100 MB on the Free and Pro plans, and Cloud Run 32 MiB per HTTP/1 request, so a large file travels in parts, which resume after a dropped connection. A runner deployed before parts existed (protocol 1) refuses such a file: the build stops naming it, and deploying the runner again with the current crossbind fixes it. Results are not limited.',
                'A step answers at once, and heartbeats every 15 seconds while it waits behind another one or runs quietly, so proxies keep the response open.',
                'A request that never reached the runner, such as one whose name lookup failed for a moment, goes again up to twice, a second and then two seconds later. Once a connection opened, a failure stops the build, since the step may have started.',
                'Cloudflare stops a container whose Durable Object is idle, and the work inside a container does not count as activity. The generated Worker therefore keeps both up with an alarm while a step streams, and lets the container sleep a minute after the last one. The first start after `wrangler deploy` can take minutes while the image spreads, so the first step may fail; the next one finds the runner up.',
                'Rust archives built on an amd64 runner (Cloudflare, Fly, Cloud Run, Azure) differ in bytes from ones built on arm64 (Docker on an Apple-silicon Mac), because a crate\'s metadata hash includes the machine that compiled it. C and C++ outputs match byte for byte.',
            ],
        },

        { type: 'h2', id: 'protocol-v2', text: 'Protocol (v2)' },
        { type: 'p', text: 'Every route but `/v1/health` needs `authorization: Bearer <token>`.' },
        {
            type: 'ul',
            items: [
                '`GET /v1/health` answers `{ ok, protocol, role, image }`.',
                '`POST /v1/missing` takes `{ hashes }` and answers `{ missing }`, the hashes the runner lacks.',
                '`POST /v1/blobs` takes JSON lines of `{ sha256, data }`, base64, and answers `{ stored }`, how many it stored.',
                '`PUT /v1/blobs/<sha256>` takes one file\'s bytes, or, with `content-range: bytes <start>-<end>/<total>` and `x-crossbind-upload: <id>`, the next part of one (v2). It answers `{ stored }` once the file is whole, or at once for a file the runner holds; `202 { received }` after an earlier part; and `409 { received }` for a part that does not start where its upload stands.',
                '`GET /v1/blobs/<sha256>` answers the file\'s bytes.',
                '`POST /v1/exec` takes `{ role, image, rules, mounts, cwd, argv, env }`, where each mount lists its roots, output roots, manifest, folders and present store units. It answers JSON lines: `stdout`, `stderr`, `heartbeat`, `file` (outputs up to 8 MB inline), then `{ exit, outputs, removed }`.',
            ],
        },
        {
            type: 'p',
            text: 'The server is `core/crossbind/src/runner/` and uses only Node.js built-ins, so the Node.js every crossbind image carries runs it.',
        },
    ],
};
