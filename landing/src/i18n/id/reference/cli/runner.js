// The reference's "crossbind runner" page (src/reference/pages/cli/runner.js) in Indonesian, keyed by its English.
export default {
    'crossbind runner': 'crossbind runner',
    runner: 'runner',
    'Starts, removes or scaffolds a build runner; its versions, limits and protocol.':
        'Memulai, menghapus, atau membuat kerangka runner build; versi, batasan, dan protokolnya.',
    '`crossbind runner` starts a build runner in the local Docker, removes it, or writes a folder that deploys one. `RUNNER=REMOTE` sends builds to it.':
        '`crossbind runner` memulai runner build di Docker lokal, menghapusnya, atau menulis folder untuk menyebarkan runner. `RUNNER=REMOTE` mengirim build ke runner tersebut.',
    Commands: 'Perintah',
    'Starts `crossbind-local-runner-<role>` in the local Docker and prints the commands that point builds at it.':
        'Memulai `crossbind-local-runner-<role>` di Docker lokal dan mencetak perintah yang mengarahkan build ke runner tersebut.',
    'Stops and removes that container.': 'Menghentikan dan menghapus kontainer tersebut.',
    'Writes a deploy folder for `fly`, `cloudflare`, `cloudrun` or `azure` and prints its steps with a new token. It starts nothing.':
        'Menulis folder penyebaran untuk `fly`, `cloudflare`, `cloudrun`, atau `azure` dan mencetak langkah-langkahnya beserta token baru. Perintah ini tidak memulai apa pun.',
    Options: 'Opsi',
    'The toolchain the runner has: `web`, `android`, `linux` or `windows`. Every runner command takes it.':
        'Toolchain yang dimiliki runner: `web`, `android`, `linux`, atau `windows`. Setiap perintah runner menerima opsi ini.',
    '`start`: the port it listens on.': '`start`: port tempat runner mendengarkan.',
    '8787 to 8790, by role': '8787 sampai 8790, menurut peran',
    '`start`: the address it listens on.': '`start`: alamat tempat runner mendengarkan.',
    '`start`: the token builds send to it.': '`start`: token yang dikirim build ke runner.',
    '`$CROSSBIND_RUNNER_TOKEN`, else a new one': '`$CROSSBIND_RUNNER_TOKEN`, atau token baru jika tidak ada',
    '`init`: the folder to write.': '`init`: folder yang ditulis.',
    "`init` for `cloudflare` only: the container's vCPUs, 1 to 4, with the least memory Cloudflare allows them.":
        '`init` khusus untuk `cloudflare`: jumlah vCPU kontainer, 1 hingga 4, dengan memori paling kecil yang diizinkan Cloudflare untuk jumlah tersebut.',
    "Cloudflare's `standard-4` instance": 'instans `standard-4` milik Cloudflare',
    '`start` and `init`: a tool image the builds pin to leave out of the runner, as `rust`. The runner holds every other one, and both commands name the ones it holds.':
        '`start` dan `init`: image alat yang dikunci build, yang tidak disertakan di runner, seperti `rust`. Runner menyimpan semua image lainnya, dan kedua perintah tersebut menyebutkan image yang disimpannya.',
    'How builds use a runner: [Remote builds](/guide/remote-builds/#own-runner).':
        'Cara build memakai runner: [Build jarak jauh](/guide/remote-builds/#own-runner).',
    'A runner serves the image digest pinned by the crossbind that started or generated it. A build whose crossbind pins another digest stops with `toolchain mismatch: runner has <image>, build pins <image>`: after upgrading crossbind, `runner delete` and `runner start` again, or rerun `runner init` and redeploy. Images are compared by digest, so a runner pulled through a registry mirror serves builds that pin the release digest.':
        'Runner menyajikan digest image yang dikunci oleh crossbind yang memulai atau menghasilkannya. Build dengan crossbind yang mengunci digest lain berhenti dengan `toolchain mismatch: runner has <image>, build pins <image>`: setelah memperbarui crossbind, jalankan `runner delete` dan `runner start` lagi, atau jalankan ulang `runner init` lalu sebarkan ulang. Image dibandingkan berdasarkan digest, sehingga runner yang ditarik melalui mirror registry tetap melayani build yang mengunci digest rilis.',
    Limits: 'Batasan',
    'A runner runs one step at a time; concurrent builds queue.':
        'Runner menjalankan satu langkah pada satu waktu; build yang berjalan bersamaan akan mengantre.',
    "A step's `make -jN` and `cmake --build -j N` run as many jobs as the runner has cores: the runner replaces the count the client computed for its own machine. On Cloud Run the container sees more cores than the service has (9 on 4 vCPU).":
        '`make -jN` dan `cmake --build -j N` dalam sebuah langkah menjalankan job sebanyak core yang dimiliki runner: runner mengganti jumlah yang dihitung klien untuk mesinnya sendiri. Di Cloud Run, kontainer melihat lebih banyak core daripada yang dimiliki layanan (9 pada 4 vCPU).',
    "Its disk is a cache. When the platform starts the container fresh from its image, the next step uploads its inputs again. Cloud Run keeps that disk in memory, so it counts against the service's `--memory`.":
        'Disknya adalah cache. Saat platform memulai kontainer dari awal dari image kontainer tersebut, langkah berikutnya mengunggah masukannya lagi. Cloud Run menyimpan disk tersebut di memori, sehingga disk itu dihitung terhadap `--memory` milik layanan.',
    'Cloudflare Workers accept request bodies up to 100 MB on the Free and Pro plans, and Cloud Run 32 MiB per HTTP/1 request, so a large file travels in parts, which resume after a dropped connection. A runner deployed before parts existed (protocol 1) refuses such a file: the build stops naming it, and deploying the runner again with the current crossbind fixes it. Results are not limited.':
        'Cloudflare Workers menerima isi permintaan hingga 100 MB pada paket Free dan Pro, dan Cloud Run 32 MiB per permintaan HTTP/1, sehingga file besar dikirim dalam beberapa bagian, yang dilanjutkan setelah koneksi terputus. Runner yang disebarkan sebelum adanya pengiriman per bagian (protokol 1) menolak file semacam itu: build berhenti dengan menyebutkan file tersebut, dan menyebarkan ulang runner dengan crossbind terbaru akan memperbaikinya. Hasil tidak dibatasi.',
    'A step answers at once, and heartbeats every 15 seconds while it waits behind another one or runs quietly, so proxies keep the response open.':
        'Langkah langsung menjawab, dan mengirim heartbeat setiap 15 detik selagi menunggu di belakang langkah lain atau berjalan tanpa keluaran, sehingga proxy tetap membiarkan respons terbuka.',
    'A request that never reached the runner, such as one whose name lookup failed for a moment, goes again up to twice, a second and then two seconds later. Once a connection opened, a failure stops the build, since the step may have started.':
        'Permintaan yang tidak pernah sampai ke runner, seperti permintaan yang pencarian namanya gagal sesaat, dikirim ulang hingga dua kali, satu detik lalu dua detik kemudian. Setelah koneksi terbuka, kegagalan menghentikan build, karena langkah tersebut mungkin sudah dimulai.',
    'Cloudflare stops a container whose Durable Object is idle, and the work inside a container does not count as activity. The generated Worker therefore keeps both up with an alarm while a step streams, and lets the container sleep a minute after the last one. The first start after `wrangler deploy` can take minutes while the image spreads, so the first step may fail; the next one finds the runner up.':
        'Cloudflare menghentikan kontainer jika Durable Object miliknya sedang diam, dan pekerjaan di dalam kontainer tidak dihitung sebagai aktivitas. Karena itu, Worker yang dihasilkan menjaga keduanya tetap aktif dengan alarm selagi sebuah langkah mengalirkan keluaran, dan membiarkan kontainer tidur satu menit setelah langkah terakhir. Mulai pertama setelah `wrangler deploy` dapat memakan waktu beberapa menit selagi image disebarkan, sehingga langkah pertama mungkin gagal; langkah berikutnya mendapati runner sudah aktif.',
    "Rust archives built on an amd64 runner (Cloudflare, Fly, Cloud Run, Azure) differ in bytes from ones built on arm64 (Docker on an Apple-silicon Mac), because a crate's metadata hash includes the machine that compiled it. C and C++ outputs match byte for byte.":
        'Arsip Rust yang dibangun di runner amd64 (Cloudflare, Fly, Cloud Run, Azure) berbeda secara byte dari arsip yang dibangun di arm64 (Docker di Mac Apple silicon), karena hash metadata crate menyertakan mesin yang mengompilasinya. Keluaran C dan C++ sama persis byte demi byte.',
    'Protocol (v2)': 'Protokol (v2)',
    'Every route but `/v1/health` needs `authorization: Bearer <token>`.':
        'Setiap rute selain `/v1/health` memerlukan `authorization: Bearer <token>`.',
    '`GET /v1/health` answers `{ ok, protocol, role, image }`.':
        '`GET /v1/health` menjawab `{ ok, protocol, role, image }`.',
    '`POST /v1/missing` takes `{ hashes }` and answers `{ missing }`, the hashes the runner lacks.':
        '`POST /v1/missing` menerima `{ hashes }` dan menjawab `{ missing }`, yaitu hash yang tidak dimiliki runner.',
    '`POST /v1/blobs` takes JSON lines of `{ sha256, data }`, base64, and answers `{ stored }`, how many it stored.':
        '`POST /v1/blobs` menerima baris JSON berisi `{ sha256, data }`, dalam base64, dan menjawab `{ stored }`, yaitu jumlah yang disimpannya.',
    "`PUT /v1/blobs/<sha256>` takes one file's bytes, or, with `content-range: bytes <start>-<end>/<total>` and `x-crossbind-upload: <id>`, the next part of one (v2). It answers `{ stored }` once the file is whole, or at once for a file the runner holds; `202 { received }` after an earlier part; and `409 { received }` for a part that does not start where its upload stands.":
        '`PUT /v1/blobs/<sha256>` menerima byte satu file, atau, dengan `content-range: bytes <start>-<end>/<total>` dan `x-crossbind-upload: <id>`, bagian berikutnya dari sebuah file (v2). Rute ini menjawab `{ stored }` setelah file lengkap, atau langsung untuk file yang sudah dimiliki runner; `202 { received }` setelah bagian sebelumnya; dan `409 { received }` untuk bagian yang tidak dimulai di posisi unggahannya saat itu.',
    "`GET /v1/blobs/<sha256>` answers the file's bytes.":
        '`GET /v1/blobs/<sha256>` menjawab dengan byte file tersebut.',
    '`POST /v1/exec` takes `{ role, image, rules, mounts, cwd, argv, env }`, where each mount lists its roots, output roots, manifest, folders and present store units. It answers JSON lines: `stdout`, `stderr`, `heartbeat`, `file` (outputs up to 8 MB inline), then `{ exit, outputs, removed }`.':
        '`POST /v1/exec` menerima `{ role, image, rules, mounts, cwd, argv, env }`, dengan setiap mount mencantumkan root, root keluaran, manifes, folder, dan unit penyimpanan yang ada. Rute ini menjawab dengan baris JSON: `stdout`, `stderr`, `heartbeat`, `file` (keluaran hingga 8 MB secara inline), lalu `{ exit, outputs, removed }`.',
    'The server is `core/crossbind/src/runner/` and uses only Node.js built-ins, so the Node.js every crossbind image carries runs it.':
        'Kode server ada di `core/crossbind/src/runner/` dan hanya memakai modul bawaan Node.js, sehingga Node.js yang dibawa setiap image crossbind dapat menjalankannya.',
};
