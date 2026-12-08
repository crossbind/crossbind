// The guide's "CLI" page (src/guide/pages/cli.js) in Indonesian, keyed by its English.
export default {
    CLI: 'CLI',
    'Every crossbind command and its options.': 'Setiap perintah crossbind beserta opsinya.',
    'The `crossbind` command builds native code, builds and opens apps, and manages extensions, licenses, build containers and settings. Bundler plugins and React Native run `crossbind build` for you.':
        'Perintah `crossbind` membangun kode native, membangun dan membuka aplikasi, dan mengelola ekstensi, lisensi, kontainer build, dan pengaturan. Plugin bundler dan React Native menjalankan `crossbind build` untuk Anda.',
    'Commands at a glance': 'Ringkasan perintah',
    Command: 'Perintah',
    Does: 'Kegunaan',
    'compiles the project': 'mengompilasi proyek',
    'builds an app, opens it on the dev server, or makes the key pair for its updates':
        'membangun aplikasi, membukanya di server pengembangan, atau membuat pasangan kunci untuk pembaruannya',
    'installs an extension and adds it to `crossbind.config.js`':
        'menginstal ekstensi dan menambahkannya ke `crossbind.config.js`',
    'lists the licenses of the native dependencies': 'mencantumkan lisensi dependensi native',
    'deletes the dependencies built from source': 'menghapus dependensi yang dibangun dari kode sumber',
    'manages the toolchain containers': 'mengelola kontainer toolchain',
    'starts, removes or scaffolds build runners': 'memulai, menghapus, atau membuat kerangka runner build',
    'checks this machine and the project for what a build needs':
        'memeriksa apakah mesin ini dan proyek memiliki yang dibutuhkan build',
    'your crossbind cloud account': 'akun crossbind cloud Anda',
    'the machine settings in `~/.crossbind/config.json`': 'pengaturan mesin di `~/.crossbind/config.json`',
    'Run it from a package script or with `npx crossbind`. `doctor`, `login`, `logout`, `usage`, `account`, `config` and `--version` (`-V`) work anywhere; the other commands need a project in the current folder. `--help` after a command lists its options. Set `DEBUG=1` to see the whole error of a failure.':
        'Jalankan dari skrip paket (package) atau dengan `npx crossbind`. `doctor`, `login`, `logout`, `usage`, `account`, `config`, dan `--version` (`-V`) berfungsi di mana saja; perintah lainnya memerlukan proyek di folder saat ini. `--help` setelah sebuah perintah mencantumkan opsinya. Atur `DEBUG=1` untuk melihat kesalahan lengkap dari sebuah kegagalan.',
    build: 'build',
    "`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, or `host` for this machine's desktop platform.":
        '`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, atau `host` untuk platform desktop mesin ini.',
    '`wasm`, `wasi`, `android` and `ios`; desktop platforms build only when named':
        '`wasm`, `wasi`, `android`, dan `ios`; platform desktop hanya dibangun jika disebutkan',
    '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` or `x64`.':
        '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64`, atau `x64`.',
    'every arch but `wasm64`': 'semua arsitektur kecuali `wasm64`',
    '`st` (single-threaded) or `mt` (multithreaded).': '`st` (single-thread) atau `mt` (multithread).',
    both: 'keduanya',
    '`release` or `debug`.': '`release` atau `debug`.',
    'The binaries to make: `browser`, `edge`, `node`, `native`, `wasi`, `http` or `app`. See below.':
        'Biner yang dibuat: `browser`, `edge`, `node`, `native`, `wasi`, `http`, atau `app`. Lihat di bawah.',
    '`target.runtimeEnv` from `crossbind.config.js`; without it, only the archives':
        '`target.runtimeEnv` dari `crossbind.config.js`; tanpa itu, hanya arsip',
    'Builds `all` dependencies, or the ones named (comma-separated), from source into `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` does the same.':
        'Membangun semua dependensi (`all`), atau dependensi yang disebutkan (dipisahkan koma), dari kode sumber ke `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` melakukan hal yang sama.',
    'the prebuilt dependencies': 'dependensi siap pakai',
    "Also binds what the app's JavaScript imports into a `browser` module and writes `browser/imports.json`, for a page that resolves its imports itself, as the playground does. With a bundler, the plugin does this.":
        'Juga menyediakan di JavaScript apa yang diimpor JavaScript aplikasi ke dalam modul `browser` dan menulis `browser/imports.json`, untuk halaman yang menyelesaikan impornya sendiri, seperti yang dilakukan playground. Dengan bundler, plugin yang melakukannya.',
    'a `browser` module binds only the headers in `paths.native`':
        'modul `browser` hanya menyediakan file header di `paths.native`',
    'A list option takes commas or repeats: `-p darwin,linux` or `-p darwin -p linux`. Not every combination exists: `android`, `ios` and the desktop platforms build `mt` only, `wasi` and `edge` are single-threaded, and `ios` and `darwin` build only on a Mac (elsewhere they are skipped).':
        'Opsi berupa daftar menerima koma atau pengulangan: `-p darwin,linux` atau `-p darwin -p linux`. Tidak semua kombinasi tersedia: `android`, `ios`, dan platform desktop hanya dibangun sebagai `mt`, `wasi` dan `edge` bersifat single-thread, dan `ios` serta `darwin` hanya dibangun di Mac (di tempat lain dilewati).',
    'What `-e` makes on each platform:': 'Apa yang dibuat `-e` di setiap platform:',
    'On `wasm`: `browser`, `edge` and `node` each make a module and its loader.':
        'Di `wasm`: `browser`, `edge`, dan `node` masing-masing membuat sebuah modul dan pemuat (loader) untuk modul tersebut.',
    'On a desktop platform: `node` makes a Node-API addon, `native` an executable.':
        'Di platform desktop: `node` membuat addon Node-API, `native` membuat program native.',
    'On `wasi`: `wasi` makes a command, `http` a wasi:http component.':
        'Di `wasi`: `wasi` membuat perintah, `http` membuat komponen wasi:http.',
    'On any app platform: `app` makes the app without its page, which `app build` adds. That is the app itself on `darwin`, `linux` and `win32`, and an Xcode or Gradle project on `ios` and `android`.':
        'Di platform aplikasi mana pun: `app` membuat aplikasi tanpa halamannya, yang ditambahkan oleh `app build`. Hasilnya adalah aplikasi itu sendiri di `darwin`, `linux`, dan `win32`, serta proyek Xcode atau Gradle di `ios` dan `android`.',
    'Android and iOS take no other value: React Native links their archives.':
        'Android dan iOS tidak menerima nilai lain: React Native menautkan arsipnya.',
    'More in [Browser](/guide/browser/), [Node.js](/guide/node/) and [Executables](/guide/executables/).':
        'Selengkapnya di [Browser](/guide/browser/), [Node.js](/guide/node/), dan [Program native](/guide/executables/).',
    '**What it touches:**': '**Yang terdampak:**',
    'Each step runs in a container of the pinned toolchain image, or where [Remote builds](/guide/remote-builds/) sends it. `ios` and `darwin` compile with Xcode on the Mac.':
        'Setiap langkah berjalan di kontainer dari image toolchain dengan versi terkunci, atau di tempat yang dituju [Build jarak jauh](/guide/remote-builds/). `ios` dan `darwin` dikompilasi dengan Xcode di Mac.',
    'It writes the cache in `.crossbind/`, the output folder (`paths.output`, by default `.crossbind/build`) and shared caches in `~/.crossbind/cache/`, which can be deleted whenever no build runs; a `DOCKER_EXEC` container is made again after.':
        'Perintah ini menulis cache di `.crossbind/`, folder keluaran (`paths.output`, secara default `.crossbind/build`), dan cache bersama di `~/.crossbind/cache/`, yang dapat dihapus kapan saja selama tidak ada build yang berjalan; kontainer `DOCKER_EXEC` dibuat ulang setelahnya.',
    'A project with Conan packages or crates gets `conan.lock` and `crossbind.cargo.lock` next to its config.':
        'Proyek dengan paket Conan atau crate mendapatkan `conan.lock` dan `crossbind.cargo.lock` di samping konfigurasinya.',
    'It downloads the crates, Conan packages and sources a build needs.':
        'Perintah ini mengunduh crate, paket Conan, dan sumber yang dibutuhkan build.',
    app: 'app',
    'Opens the app on the dev server. Editing the page reloads it; editing native code rebuilds the host and opens the app again.':
        'Membuka aplikasi di server pengembangan. Mengedit halaman akan memuat ulang aplikasi; mengedit kode native akan membangun ulang host dan membuka aplikasi lagi.',
    'Opens an iOS app on the connected iPhone or iPad, or the one named, instead of the Simulator.':
        'Membuka aplikasi iOS di iPhone atau iPad yang terhubung, atau perangkat yang disebutkan, alih-alih di Simulator.',
    'Builds the page and the host and writes the app to `dist/`.':
        'Membangun halaman dan host, lalu menulis aplikasi ke `dist/`.',
    "Says which keys sign the app and where each is kept. `app key upload` makes this machine's upload key for Google Play; `app key updater` prints a new key pair for a desktop app's updates: the public key for `updater({ publicKey })`, the private key for `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built.":
        'Menunjukkan kunci mana yang menandatangani aplikasi dan tempat masing-masing disimpan. `app key upload` membuat kunci unggahan mesin ini untuk Google Play; `app key updater` mencetak pasangan kunci baru untuk pembaruan aplikasi desktop: kunci umum untuk `updater({ publicKey })`, kunci privat untuk `CROSSBIND_UPDATER_PRIVATE_KEY` di tempat aplikasi dibangun.',
    "`app` runs the project's tool, with `crossbind()` in its config: Vite, Rsbuild, Rspack, webpack, Next.js, Rollup or Rolldown, or the command `app({ build })` names in `crossbind.config.js`, as an esbuild or Bun script. `-p` is `macos`, `linux`, `windows`, `ios` or `android`; without it, crossbind takes `CROSSBIND_APP_PLATFORM`, else this machine's desktop platform. The tool's own options, such as `--port` or `--mode`, pass through to it.":
        '`app` menjalankan alat proyek, dengan `crossbind()` di konfigurasinya: Vite, Rsbuild, Rspack, webpack, Next.js, Rollup, atau Rolldown, atau perintah yang disebutkan `app({ build })` di `crossbind.config.js`, seperti skrip esbuild atau Bun. `-p` bernilai `macos`, `linux`, `windows`, `ios`, atau `android`; tanpa opsi itu, crossbind memakai `CROSSBIND_APP_PLATFORM`, atau jika tidak ada, platform desktop mesin ini. Opsi milik alat tersebut, seperti `--port` atau `--mode`, diteruskan ke alat itu.',
    "What each platform's build writes is listed in [Apps](/guide/apps/#develop). `app build -p android` signs with this machine's debug key, or with the upload key `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS` and `CROSSBIND_ANDROID_KEYSTORE_PASSWORD` name, and then also writes `dist/<name>-android.aab`, the bundle Google Play takes.":
        'Apa yang ditulis build setiap platform tercantum di [Aplikasi](/guide/apps/#develop). `app build -p android` menandatangani dengan kunci debug mesin ini, atau dengan kunci unggahan yang disebutkan `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS`, dan `CROSSBIND_ANDROID_KEYSTORE_PASSWORD`, lalu juga menulis `dist/<name>-android.aab`, bundel yang diterima Google Play.',
    "**What it touches:** Linux, Windows and Android apps build in the pinned Docker images, so they need `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`. Android's Gradle caches stay in `~/.crossbind/cache/android/` and its debug key in `~/.crossbind/android/`. An Android app opens through this machine's `adb`, which crossbind does not install. With `--device`, Xcode signs the app for its team with an account Xcode is signed in to, and registers the device with that team.":
        '**Yang terdampak:** Aplikasi Linux, Windows, dan Android dibangun di image Docker dengan versi terkunci, sehingga memerlukan `RUNNER=DOCKER_RUN` atau `DOCKER_EXEC`. Cache Gradle Android disimpan di `~/.crossbind/cache/android/` dan kunci debug Android di `~/.crossbind/android/`. Aplikasi Android dibuka melalui `adb` mesin ini, yang tidak diinstal oleh crossbind. Dengan `--device`, Xcode menandatangani aplikasi untuk tim aplikasi tersebut dengan akun yang sudah masuk di Xcode, dan mendaftarkan perangkat ke tim itu.',
    add: 'add',
    "Installs an extension package (a name, `name@version` or a path) with your project's package manager and adds it to `extensions` in `crossbind.config.js`. A library comes with its packages for the platforms the project builds, or those `-p` names. Running it again for the same package changes nothing. On Windows, the name or path cannot hold spaces, quotes or other characters the shell reads.":
        'Menginstal paket ekstensi (nama, `name@version`, atau path) dengan pengelola paket proyek Anda dan menambahkannya ke `extensions` di `crossbind.config.js`. Pustaka datang bersama paketnya untuk platform yang di-build proyek, atau yang disebutkan `-p`. Menjalankannya lagi untuk paket yang sama tidak mengubah apa pun. Di Windows, nama atau path tidak boleh berisi spasi, tanda kutip, atau karakter lain yang dibaca shell.',
    licenses: 'licenses',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        'Mencetak setiap dependensi native yang dibundel beserta lisensi SPDX, versi native, dan URL sumbernya, lalu menandai yang berlisensi copyleft dengan `!`. Perintah ini hanya menulis file jika sebuah opsi memintanya.',
    'Writes a third-party notices file in Markdown.': 'Menulis file pemberitahuan pihak ketiga dalam format Markdown.',
    'Writes a CycloneDX SBOM.': 'Menulis SBOM CycloneDX.',
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json`, atau jalur di `crossbind.provenance.sbom` milik paket',
    'Writes the list with each license text.': 'Menulis daftar beserta setiap teks lisensi.',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        'Keluar dengan kode bukan nol jika bidang (field) lisensi tidak ada atau bukan SPDX yang valid. Dengan `-e`, juga jika biner tidak memiliki pemberitahuan yang diminta lisensi runtime yang dibundel.',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        'Menambahkan apa yang ditautkan secara statis oleh biner platform tersebut di luar grafik paket: salinan yang disertakan (vendored) dan runtime toolchain.',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        'Menambahkan runtime crossbind yang dikompilasi ke dalam addon untuk `--platform`; tanpa `--platform`, runtime yang dibundel pemuat addon tersebut.',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        'Menambahkan apa yang dibawa aplikasi selain paketnya: runtime crossbind, Hermes, `jsi.cpp` milik JSI, dan webview/webview, untuk aplikasi yang disebutkan `--platform`.',
    "Adds musl's libc, which a static musl executable links.":
        'Menambahkan libc milik musl, yang ditautkan oleh program musl statis.',
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        'Dengan `-e node`: menulis `LICENSE`, `sbom.cdx.json`, dan bidang lisensi di `package.json` milik paket Node-API.',
    'clean-deps': 'clean-deps',
    '`crossbind clean-deps [names...]` deletes the dependencies `--rebuild-deps` built from source (`.crossbind/deps/`), or only the ones named. The next build uses their prebuilt archives again.':
        '`crossbind clean-deps [names...]` menghapus dependensi yang dibangun `--rebuild-deps` dari kode sumber (`.crossbind/deps/`), atau hanya dependensi yang disebutkan. Build berikutnya kembali memakai arsip siap pakai dependensi tersebut.',
    docker: 'docker',
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        'Satu kontainer per image toolchain dan proyek. `[image]` bernilai `web` (default), `android`, `android-app`, `linux`, atau `windows`.',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in':
        'membuat kontainer berumur panjang tempat `RUNNER=DOCKER_EXEC` menjalankan langkah build',
    'starts it': 'memulainya',
    'stops it': 'menghentikannya',
    'removes it': 'menghapusnya',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        'menjalankan satu program di image web seperti yang dilakukan langkah build, di `.crossbind/build`',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        'Nilai default, `RUNNER=DOCKER_RUN`, tidak memerlukan semua ini: nilai ini memulai kontainer baru dari image dengan versi terkunci untuk setiap langkah.',
    runner: 'runner',
    'Starts `crossbind-local-runner-<role>` in the local Docker and prints the commands that point builds at it.':
        'Memulai `crossbind-local-runner-<role>` di Docker lokal dan mencetak perintah yang mengarahkan build ke runner tersebut.',
    'Stops and removes that container.': 'Menghentikan dan menghapus kontainer tersebut.',
    'Writes a deploy folder for `fly`, `cloudflare`, `cloudrun` or `azure` and prints its steps with a new token. It starts nothing.':
        'Menulis folder penyebaran untuk `fly`, `cloudflare`, `cloudrun`, atau `azure` dan mencetak langkah-langkahnya beserta token baru. Perintah ini tidak memulai apa pun.',
    'Their options:': 'Opsinya:',
    'The toolchain the runner has: `web`, `android`, `linux` or `windows`. Every runner command takes it.':
        'Toolchain yang dimiliki runner: `web`, `android`, `linux`, atau `windows`. Setiap perintah runner menerima opsi ini.',
    '`start`: the port it listens on.': '`start`: port tempat runner mendengarkan.',
    '8787 to 8790, by role': '8787 sampai 8790, menurut peran',
    '`start`: the address it listens on.': '`start`: alamat tempat runner mendengarkan.',
    '`start`: the token builds send to it.': '`start`: token yang dikirim build ke runner.',
    '`$CROSSBIND_RUNNER_TOKEN`, else a new one': '`$CROSSBIND_RUNNER_TOKEN`, atau token baru jika tidak ada',
    '`init`: the folder to write.': '`init`: folder yang ditulis.',
    '`init` for `cloudflare` only: 1 to 4 vCPUs.': '`init` khusus untuk `cloudflare`: 1 sampai 4 vCPU.',
    'How builds use a runner: [Remote builds](/guide/remote-builds/#own-runner).':
        'Cara build memakai runner: [Build jarak jauh](/guide/remote-builds/#own-runner).',
    doctor: 'doctor',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        'Memeriksa apakah mesin ini dan proyek di folder saat ini memiliki yang dibutuhkan build crossbind: Node; Docker, atau runner dari `RUNNER=REMOTE`; di Mac, Xcode, CMake, dan `@crossbind/bridge-tools`; apakah konfigurasi dan ekstensi proyek dapat dimuat; dan untuk aplikasi, alatnya, `adb`, dan yang dibutuhkan setiap penginstal. Ekstensi dapat menambahkan pemeriksaannya sendiri, seperti `@crossbind/extension-conan` yang memeriksa `conan` di `PATH`.',
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        'Setiap pemeriksaan mencetak satu baris: `✓` jika berhasil, `!` untuk peringatan, yang menghentikan sebagian build, atau `✗` untuk masalah, yang menghentikan build, beserta langkah yang perlu diambil. Perintah ini keluar dengan kode 1 jika ada masalah. Perintah ini tidak menanyakan apa pun dan tidak mengubah apa pun, sehingga CI juga dapat menjalankannya; di luar proyek, perintah ini hanya memeriksa mesin. Untuk toko aplikasi dan kunci yang menandatangani aplikasi, jalankan `crossbind app store` dan `crossbind app key`.',
    'login, logout, usage, account': 'login, logout, usage, account',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        'Masuk ke crossbind cloud: masukkan kode yang dicetak di crossbind.dev/device, setelah masuk di sana dengan Apple, Google, atau GitHub, lalu ketik angka yang ditampilkan halaman tersebut; karena itu perintah ini memerlukan terminal. Token disimpan di `~/.crossbind/credentials.json`.',
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        'Melupakan dan mencabut token mesin ini. `--all` mencabut token setiap mesin yang masuk ke akun tersebut.',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        'Waktu build cloud bulan ini per image beserta sisanya, dan sisa kompilasi playground hari ini.',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        'Menghapus akun dan mengeluarkan setiap mesin dari akun. Tanpa `--yes`, perintah ini tidak menghapus apa pun.',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        'Perintah-perintah ini berkomunikasi dengan `CLOUD_URL`: `https://api.crossbind.dev`, kecuali `~/.crossbind/config.json` atau `CROSSBIND_CLOUD_URL` menyebutkan alamat lain. Batasan, dan apa yang disimpan cloud: [Build jarak jauh](/guide/remote-builds/#cloud).',
    config: 'config',
    'Prints the value and default of `<key>` and of every key whose name contains it.':
        'Mencetak nilai dan nilai default `<key>` serta setiap kunci yang namanya mengandung teks tersebut.',
    'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.':
        'Mengatur kunci di `~/.crossbind/config.json`. Kunci yang tidak dikenal akan ditolak.',
    'Removes a key, so its default applies again.':
        'Menghapus kunci, sehingga nilai default kunci tersebut berlaku lagi.',
    "Prints the machine settings (`system`, the default). `all` adds the project's resolved configuration and `project` prints only that, so both need a project.":
        'Mencetak pengaturan mesin (`system`, default). `all` menambahkan konfigurasi proyek hasil resolusi dan `project` hanya mencetak konfigurasi itu, sehingga keduanya memerlukan proyek.',
    'Lists every key with its description and default.':
        'Mencantumkan setiap kunci beserta deskripsi dan nilai default masing-masing.',
    'The keys:': 'Daftar kunci:',
    'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.':
        'Tempat langkah toolchain dijalankan: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL`, atau `REMOTE`. Variabel lingkungan: `CROSSBIND_RUNNER`.',
    'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.':
        'Alamat runner untuk `RUNNER=REMOTE`. Variabel lingkungan: nama yang sama dengan awalan `CROSSBIND_`.',
    'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.':
        'crossbind cloud untuk perintah akun dan build cloud. Variabel lingkungan: `CROSSBIND_CLOUD_URL`.',
    'The Xcode development team iOS builds sign with.':
        'Tim pengembangan Xcode yang dipakai build iOS untuk menandatangani.',
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        'wasi-sdk lokal, versi 34 atau yang lebih baru, untuk build WASI dengan `RUNNER=LOCAL`. Variabel lingkungan: `CROSSBIND_WASI_SDK_PATH`.',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        'Awalan registri untuk menarik image dengan versi terkunci; digest rilis tetap dipakai. Variabel lingkungan: `CROSSBIND_REGISTRY_MIRROR`.',
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        'Image yang dipakai sebagai pengganti image dengan versi terkunci. Tanpa digest rilis, build tidak lagi dapat direproduksi. Variabel lingkungan: `CROSSBIND_IMAGE_WEB` dan sejenisnya.',
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        'Token runner bukan kunci konfigurasi: `CROSSBIND_TOKEN` dan `CROSSBIND_TOKEN_<IMAGE>` hanya diambil dari variabel lingkungan.',
    'npm create crossbind': 'npm create crossbind',
    'A separate package, `create-crossbind`, scaffolds a project from a template. It asks for a name, a folder and a template, and arguments answer in order: `<dir> <group> <framework|variant> [<variant>]`. The groups are Web, Mobile, Desktop, Backend, Cloud, Native, Library and Extension; `-- --help` lists every template. It writes the folder and prints the next steps; it installs nothing.':
        'Paket terpisah, `create-crossbind`, membuat kerangka proyek dari templat. Paket ini menanyakan nama, folder, dan templat, dan argumen menjawabnya secara berurutan: `<dir> <group> <framework|variant> [<variant>]`. Grupnya adalah “Web”, “Mobile”, “Desktop”, “Backend”, “Cloud”, “Native”, “Library”, dan “Extension”; `-- --help` mencantumkan setiap templat. Paket ini menulis folder dan mencetak langkah berikutnya; paket ini tidak menginstal apa pun.',
};
