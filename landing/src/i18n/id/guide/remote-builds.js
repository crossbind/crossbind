// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in Indonesian, keyed by its English.
export default {
    'Remote builds': 'Build jarak jauh',
    'Run the toolchain steps on crossbind cloud or on a runner of your own instead of the local Docker.':
        'Jalankan langkah toolchain di crossbind cloud atau di runner Anda sendiri, bukan di Docker lokal.',
    'Each toolchain step of a build (compile, link, bindings, cargo, Conan) normally runs in a pinned Docker image on your machine. With `RUNNER=REMOTE` those steps run on a runner instead, crossbind cloud or one of your own, and your machine needs no Docker.':
        'Setiap langkah toolchain dalam build (kompilasi, penautan, binding, cargo, Conan) biasanya berjalan di image Docker dengan versi terkunci di mesin Anda. Dengan `RUNNER=REMOTE`, langkah-langkah tersebut justru berjalan di runner, yaitu crossbind cloud atau runner Anda sendiri, dan mesin Anda tidak memerlukan Docker.',
    'When it helps': 'Kapan ini berguna',
    '**A machine without Docker.** The build runs as usual; only its toolchain steps run elsewhere.':
        '**Mesin tanpa Docker.** Build berjalan seperti biasa; hanya langkah toolchain yang berjalan di tempat lain.',
    '**One build machine for several people.** `crossbind runner start --host 0.0.0.0` serves the other machines on a network you trust.':
        '**Satu mesin build untuk beberapa orang.** `crossbind runner start --host 0.0.0.0` melayani mesin lain di jaringan yang Anda percayai.',
    '**CI.** Environment variables choose the runner per job, with nothing written to `~/.crossbind/config.json`.':
        '**CI.** Variabel lingkungan memilih runner untuk setiap job, tanpa menulis apa pun ke `~/.crossbind/config.json`.',
    'iOS and macOS builds still compile with Xcode on the Mac under every runner; only their bridge steps go to the web runner. Your JavaScript never leaves the machine.':
        'Build iOS dan macOS tetap dikompilasi dengan Xcode di Mac dengan runner apa pun; hanya langkah bridge build tersebut yang dikirim ke runner web. JavaScript Anda tidak pernah meninggalkan mesin.',
    'Apps for Android, Linux and Windows are the exception: `crossbind app` builds them only in the local Docker, under `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`.':
        'Aplikasi untuk Android, Linux, dan Windows adalah pengecualian: `crossbind app` hanya membangunnya di Docker lokal, dengan `RUNNER=DOCKER_RUN` atau `DOCKER_EXEC`.',
    'crossbind cloud': 'crossbind cloud',
    'Sign in with Apple, Google or GitHub, and every toolchain image (web, android, linux and windows) builds on crossbind cloud:':
        'Masuk dengan Apple, Google, atau GitHub, dan build dengan setiap image toolchain (web, android, linux, dan windows) berjalan di crossbind cloud:',
    "`crossbind login` shows a code to enter on crossbind cloud's device page, [crossbind.dev/device](https://crossbind.dev/device/), where you sign in with Apple, Google or GitHub. Once you approve the code, the page shows a number to type at the terminal, which gets one try, so `crossbind login` needs a terminal. None of them is asked for a permission, and a GitHub account younger than 30 days signs in as a new account, with no build minutes until it is 30 days old. The token is kept in `~/.crossbind/credentials.json`, readable only by you, and stops working after 90 days unused. The cloud is used only while no runner address is set: setting one, for any image, keeps every image off the cloud.":
        '`crossbind login` menampilkan kode untuk dimasukkan di halaman perangkat crossbind cloud, [crossbind.dev/device](https://crossbind.dev/device/), tempat Anda masuk dengan Apple, Google, atau GitHub. Setelah Anda menyetujui kode tersebut, halaman menampilkan angka untuk diketik di terminal, yang hanya dapat dicoba satu kali, sehingga `crossbind login` memerlukan terminal. Tidak satu pun dari mereka dimintai izin apa pun, dan akun GitHub yang berumur kurang dari 30 hari masuk sebagai akun baru, tanpa menit build hingga berumur 30 hari. Token disimpan di `~/.crossbind/credentials.json`, yang hanya dapat dibaca oleh Anda, dan berhenti berfungsi setelah 90 hari tidak digunakan. Cloud hanya digunakan selama alamat runner belum diatur: mengatur satu alamat, untuk image mana pun, membuat semua image tidak menggunakan cloud.',
    "**Time.** 60 build minutes a month per account, counted from a build's first step until a minute after its last. They reset on the 1st (UTC); `crossbind usage` shows them by image. An account made by signing in with Apple or Google gets them 30 days after it was made, or as soon as it links a GitHub account on its page.":
        '**Waktu.** 60 menit build per bulan untuk setiap akun, dihitung dari langkah pertama build hingga satu menit setelah langkah terakhirnya. Menit tersebut diatur ulang setiap tanggal 1 (UTC); `crossbind usage` menampilkannya per image. Akun yang dibuat dengan masuk menggunakan Apple atau Google mendapatkannya 30 hari setelah dibuat, atau segera setelah akun tersebut menautkan akun GitHub di halamannya.',
    "**Shared caps.** Everyone's build time together is capped per day and per month. When your minutes or a cap run out, steps stop with a message; `CROSSBIND_RUNNER=DOCKER_RUN` builds in the local Docker instead.":
        '**Batas bersama.** Total waktu build semua orang dibatasi per hari dan per bulan. Jika menit Anda atau batas tersebut habis, langkah berhenti dengan pesan; `CROSSBIND_RUNNER=DOCKER_RUN` membangun di Docker lokal sebagai gantinya.',
    '**Isolation.** Each account gets a microVM of its own per image, stopped and wiped a minute after its last step.':
        '**Isolasi.** Setiap akun mendapatkan microVM sendiri untuk setiap image, yang dihentikan dan dihapus bersih satu menit setelah langkah terakhirnya.',
    '**Network.** A cloud runner downloads from crates.io, ConanCenter and GitHub and reaches nothing else, so a Conan recipe whose sources live on another host, or a step that uploads, fails there.':
        '**Jaringan.** Runner cloud mengunduh dari crates.io, ConanCenter, dan GitHub, tanpa menjangkau apa pun selain itu, sehingga resep Conan yang kode sumbernya berada di server lain, atau langkah yang mengunggah, akan gagal di sana.',
    '**Versions.** The cloud runs the toolchain images of the current crossbind release; a crossbind that pins other images stops with `toolchain mismatch` until you upgrade.':
        '**Versi.** Cloud menjalankan image toolchain dari rilis crossbind saat ini; crossbind yang mengunci image lain berhenti dengan `toolchain mismatch` sampai Anda meningkatkan versinya.',
    "The cloud keeps your GitHub id and name, or Apple's or Google's id for you, when you signed in, your tokens' hashes and how long your runners were up: no email, and none of your sources once a runner stops. `crossbind logout` revokes this machine's token (`--all` every machine's), and `crossbind account delete --yes` deletes the account; see [Privacy](/privacy/).":
        'Cloud menyimpan ID dan nama GitHub Anda, atau ID yang diberikan Apple atau Google untuk Anda, waktu Anda masuk, hash token Anda, dan berapa lama runner Anda aktif: tanpa email, dan tanpa kode sumber Anda setelah runner berhenti. `crossbind logout` mencabut token mesin ini (`--all` untuk token semua mesin), dan `crossbind account delete --yes` menghapus akun; lihat [Privasi](/privacy/).',
    'A runner of your own': 'Runner Anda sendiri',
    'A runner is the toolchain image your crossbind pins, plus a small server that ships inside the CLI. Start one in the local Docker to try it, or to build for other machines:':
        'Runner adalah image toolchain yang dikunci oleh crossbind Anda, ditambah server kecil yang disertakan di dalam CLI. Mulai runner di Docker lokal untuk mencobanya, atau untuk membangun bagi mesin lain:',
    '`runner start` prints the next three commands, with its token. It listens on `127.0.0.1`; `--host 0.0.0.0` opens it to other machines over plain HTTP, so keep it on a network you trust or put TLS in front of it. `--role android`, `linux` or `windows` starts the other images, on ports 8788 to 8790; `runner delete` removes a runner.':
        '`runner start` mencetak tiga perintah berikutnya, beserta tokennya. Runner mendengarkan di `127.0.0.1`; `--host 0.0.0.0` membukanya untuk mesin lain melalui HTTP biasa, jadi simpan runner di jaringan yang Anda percayai atau pasang TLS di depannya. `--role android`, `linux`, atau `windows` memulai image lainnya, di port 8788 hingga 8790; `runner delete` menghapus runner.',
    'To run one elsewhere, `crossbind runner init <platform>` writes a deploy folder and prints its steps with a new token:':
        'Untuk menjalankan runner di tempat lain, `crossbind runner init <platform>` menulis folder penyebaran dan mencetak langkah-langkahnya dengan token baru:',
    'Writes `Dockerfile` and `fly.toml`. One `performance-4x` machine with 16 GB, stopped when idle.':
        'Menulis `Dockerfile` dan `fly.toml`. Satu mesin `performance-4x` dengan 16 GB, yang dihentikan saat diam.',
    'Writes `Dockerfile`, `wrangler.jsonc` and `src/worker.js`. A `standard-4` container, or 1 to 4 vCPUs with `--vcpu`; it sleeps a minute after the last step.':
        'Menulis `Dockerfile`, `wrangler.jsonc`, dan `src/worker.js`. Kontainer `standard-4`, atau 1 hingga 4 vCPU dengan `--vcpu`; kontainer tidur satu menit setelah langkah terakhir.',
    'Writes `env.yaml`. 4 vCPU and 8 GiB, one instance, scaled to zero when idle.':
        'Menulis `env.yaml`. 4 vCPU dan 8 GiB, satu instans, diskalakan ke nol saat diam.',
    'Writes `containerapp.yaml`. 4 vCPU and 8 GiB, one replica, scaled to zero about five minutes after the last request; it wakes slower than the others.':
        'Menulis `containerapp.yaml`. 4 vCPU dan 8 GiB, satu replika, diskalakan ke nol sekitar lima menit setelah permintaan terakhir; aktif kembali lebih lambat daripada yang lain.',
    'Only the Cloudflare deploy needs the local Docker: `wrangler deploy` builds the image there. Fly, Cloud Run and Azure start a machine for any request, even one without the token, so keep the address private; the Cloudflare Worker refuses such a request before the container wakes.':
        'Hanya penyebaran Cloudflare yang memerlukan Docker lokal: `wrangler deploy` membangun image di sana. Fly, Cloud Run, dan Azure memulai mesin untuk permintaan apa pun, bahkan yang tidak membawa token, jadi rahasiakan alamatnya; Cloudflare Worker menolak permintaan seperti itu sebelum kontainer aktif.',
    'How a build picks its runner': 'Cara build memilih runner',
    '`RUNNER` in `~/.crossbind/config.json` decides where every toolchain step runs, and the `CROSSBIND_RUNNER` environment variable overrides it for one shell or CI job. `crossbind.config.js` has no runner setting; a project that should always build remotely sets the variables in the script that runs the build.':
        '`RUNNER` di `~/.crossbind/config.json` menentukan tempat setiap langkah toolchain berjalan, dan variabel lingkungan `CROSSBIND_RUNNER` menggantikannya untuk satu shell atau job CI. `crossbind.config.js` tidak memiliki pengaturan runner; proyek yang harus selalu dibangun dari jarak jauh mengatur variabel tersebut di skrip yang menjalankan build.',
    'The default: a fresh container of the pinned image for each step.':
        'Default: kontainer baru dari image yang dikunci untuk setiap langkah.',
    'In the long-lived container `crossbind docker create` made.':
        'Di kontainer berumur panjang yang dibuat oleh `crossbind docker create`.',
    'With the toolchain installed on the machine.': 'Dengan toolchain yang terinstal di mesin.',
    "On a runner: the image's own address, else the shared one; with no address set at all, crossbind cloud.":
        'Di runner: alamat milik image tersebut, atau jika tidak ada, alamat bersama; jika tidak ada alamat sama sekali, crossbind cloud.',
    "Under `REMOTE` each toolchain image has its own address: a key of `~/.crossbind/config.json`, overridden by the environment variable of the same name with a `CROSSBIND_` prefix (`CROSSBIND_REMOTE_URL_WEB`). Tokens are secrets and never live in the file: each comes only from the variable paired with its address, so one image's token never reaches another image's runner.":
        'Dengan `REMOTE`, setiap image toolchain memiliki alamatnya sendiri: kunci di `~/.crossbind/config.json`, yang digantikan oleh variabel lingkungan dengan nama yang sama berawalan `CROSSBIND_` (`CROSSBIND_REMOTE_URL_WEB`). Token bersifat rahasia dan tidak pernah disimpan di file: setiap token hanya berasal dari variabel yang dipasangkan dengan alamatnya, sehingga token suatu image tidak pernah sampai ke runner image lain.',
    Address: 'Alamat',
    Token: 'Token',
    'Steps it takes': 'Langkah yang ditangani',
    'wasm and wasi builds, and the bridge steps of every platform but android':
        'build wasm dan wasi, serta langkah bridge untuk semua platform kecuali android',
    'android builds and their bridge steps': 'build android dan langkah bridge untuk build tersebut',
    'linux and linuxmusl builds': 'build linux dan linuxmusl',
    'win32 builds': 'build win32',
    'every image without an address of its own': 'setiap image tanpa alamat sendiri',
    'A step whose image has no address stops before anything is sent; it never falls back to the local Docker or to the cloud.':
        'Langkah dengan image yang tidak memiliki alamat berhenti sebelum apa pun dikirim; langkah tersebut tidak pernah beralih ke Docker lokal atau ke cloud.',
    'A desktop build takes its bridges from the web image, so `-p linux` needs a web runner and a linux runner.':
        'Build desktop mengambil bridge dari image web, sehingga `-p linux` memerlukan runner web dan runner linux.',
    'Once per image, the build prints which runner its steps go to and which settings chose it.':
        'Sekali untuk setiap image, build mencetak runner tujuan langkah-langkahnya dan pengaturan mana yang memilih runner tersebut.',
    'For a single build, the environment does the same without touching `~/.crossbind/config.json`:':
        'Untuk satu build, variabel lingkungan melakukan hal yang sama tanpa mengubah `~/.crossbind/config.json`:',
    'What travels': 'Apa yang dikirim',
    'Each step is its own request, made only when the build runs that step; a step skipped because nothing changed sends nothing.':
        'Setiap langkah adalah permintaan tersendiri, yang dibuat hanya saat build menjalankan langkah tersebut; langkah yang dilewati karena tidak ada yang berubah tidak mengirim apa pun.',
    "**Up:** the folders the step reads under `paths.base`: native sources and headers, the `.crossbind` cache, the output folder, the dependencies' prebuilt and header folders, crossbind's assets, and any file the command line names. JavaScript and TypeScript files, `.env` and `.env.*`, `.npmrc`, `.yarnrc`, `.yarnrc.yml`, `.netrc`, `node_modules` and `.git` never leave.":
        '**Unggah:** folder yang dibaca langkah tersebut di bawah `paths.base`: kode sumber dan file header native, cache `.crossbind`, folder keluaran, folder siap pakai dan folder header milik dependensi, aset crossbind, dan file apa pun yang disebutkan baris perintah. File JavaScript dan TypeScript, `.env` dan `.env.*`, `.npmrc`, `.yarnrc`, `.yarnrc.yml`, `.netrc`, `node_modules`, dan `.git` tidak pernah meninggalkan mesin.',
    '**Once:** the runner keeps files by their hash and asks only for what it lacks, so an unchanged file never travels twice, and a cut-off upload resumes.':
        '**Sekali saja:** runner menyimpan file berdasarkan hash dan hanya meminta yang belum dimilikinya, sehingga file yang tidak berubah tidak pernah dikirim dua kali, dan unggahan yang terputus dapat dilanjutkan.',
    '**Down:** what the step created or changed in the cache and output folders, checked by hash; files it deleted are deleted locally too. Cargo `target` folders stay on the runner; only the release static libraries come back.':
        '**Unduh:** apa yang dibuat atau diubah langkah tersebut di folder cache dan folder keluaran, yang diperiksa berdasarkan hash; file yang dihapusnya juga dihapus secara lokal. Folder `target` Cargo tetap berada di runner; hanya pustaka (library) statis rilis yang dikembalikan.',
    'Versions, security and limits': 'Versi, keamanan, dan batasan',
    'A runner serves the toolchain of the crossbind that started or generated it. After upgrading crossbind, run `runner delete` and `runner start` again, or rerun `runner init` and redeploy; until then builds stop with `toolchain mismatch`.':
        'Runner menyajikan toolchain dari crossbind yang memulai atau membuatnya. Setelah meningkatkan versi crossbind, jalankan `runner delete` dan `runner start` lagi, atau jalankan ulang `runner init` lalu sebarkan ulang; sampai saat itu, build berhenti dengan `toolchain mismatch`.',
    'A runner runs any command a token holder sends, with internet access, and keeps what earlier builds left: treat the token like a deploy key, and restart the runner after building something you do not trust.':
        'Runner menjalankan perintah apa pun yang dikirim pemegang token, dengan akses internet, dan menyimpan apa yang ditinggalkan build sebelumnya: perlakukan token seperti deploy key, dan mulai ulang runner setelah membangun sesuatu yang tidak Anda percayai.',
    'A runner token has at least 16 characters. The client follows no redirect and warns when an address is plain http to another machine.':
        'Token runner memiliki paling sedikit 16 karakter. Klien tidak mengikuti pengalihan apa pun dan memberi peringatan jika alamat berupa http biasa ke mesin lain.',
    'A runner runs one step at a time, so concurrent builds queue. Its disk is a cache: a container started fresh takes its inputs again.':
        'Runner menjalankan satu langkah pada satu waktu, sehingga build yang berjalan bersamaan akan mengantre. Disknya adalah cache: kontainer yang baru dimulai menerima masukannya lagi.',
    "C and C++ outputs match a local build byte for byte. Rust archives built on an amd64 runner differ from ones built on arm64: a crate's metadata hash includes the machine that compiled it.":
        'Keluaran C dan C++ sama persis byte demi byte dengan build lokal. Arsip Rust yang dibangun di runner amd64 berbeda dari arsip yang dibangun di arm64: hash metadata crate menyertakan mesin yang mengompilasinya.',
    'Full reference, with the protocol: [remote-runner.md](https://github.com/crossbind/crossbind/blob/main/docs/api/remote-runner.md).':
        'Referensi lengkap, beserta protokolnya: [remote-runner.md](https://github.com/crossbind/crossbind/blob/main/docs/api/remote-runner.md).',
};
