// The reference's "crossbind runner" page (src/reference/pages/cli/runner.js) in Indonesian, keyed by its English.
export default {
    'crossbind remote': 'crossbind remote',
    remote: 'remote',
    'Starts, removes or scaffolds a build runner; its versions, limits and protocol.':
        'Memulai, menghapus, atau membuat kerangka runner build; versi, batasan, dan protokolnya.',
    'Run your own build service with Docker or prepare a deployment for a hosting provider. Select it with `CROSSBIND_RUNNER=remote`.':
        'Jalankan layanan build Anda sendiri dengan Docker atau siapkan penyebaran untuk penyedia hosting. Pilih dengan `CROSSBIND_RUNNER=remote`.',
    Commands: 'Perintah',
    'Show the build server commands.': 'Menampilkan perintah server build.',
    'Start the build server in local Docker. Keep the token crossbind generates for it.':
        'Memulai server build di Docker lokal. Simpan token yang dibuat crossbind untuknya.',
    'Stop and remove the local server for this platform.':
        'Menghentikan dan menghapus server lokal untuk platform ini.',
    'Write deployment files for azure, cloudflare, cloudrun or fly.':
        'Menulis file penyebaran untuk azure, cloudflare, cloudrun, atau fly.',
    Options: 'Opsi',
    'Choose a platform image. Defaults to wasm.': 'Pilih image platform. Default-nya wasm.',
    'Address to listen on. Defaults to 127.0.0.1.': 'Alamat yang didengarkan. Default-nya 127.0.0.1.',
    'Local port.': 'Port lokal.',
    'Omit the named tools.': 'Hilangkan alat yang disebutkan.',
    'Directory to create for deployment.': 'Direktori yang akan dibuat untuk penyebaran.',
    'CPU count on Cloudflare.': 'Jumlah CPU di Cloudflare.',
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
