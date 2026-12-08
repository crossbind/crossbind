// The guide's "Node.js" page (src/guide/pages/node.js) in Indonesian, keyed by its English.
export default {
    'Node.js': 'Node.js',
    'Run C++ in Node.js as WebAssembly or as a native Node-API addon, and import headers directly.':
        'Jalankan C++ di Node.js sebagai WebAssembly atau sebagai addon Node-API native, dan impor file header secara langsung.',
    'Node.js runs your C++ two ways: as WebAssembly, one `.wasm` file for every operating system, or as a Node-API addon, native code built for each platform. Both keep the `initNative()` contract, so the same app code runs on either.':
        'Node.js menjalankan C++ Anda dengan dua cara: sebagai WebAssembly, satu file `.wasm` untuk setiap sistem operasi, atau sebagai addon Node-API, kode native yang dibangun untuk setiap platform. Keduanya mempertahankan kontrak `initNative()`, sehingga kode aplikasi yang sama dapat berjalan di keduanya.',
    'Which one': 'Memilih di antara keduanya',
    WebAssembly: 'WebAssembly',
    'Node-API addon': 'Addon Node-API',
    Output: 'Keluaran',
    'one `.wasm` and a loader, for every OS and CPU': 'satu `.wasm` dan pemuat, untuk setiap OS dan CPU',
    'a `.node` file per platform, and a loader that picks one':
        'satu file `.node` per platform, dan pemuat yang memilih salah satunya',
    'Built on': 'Dibangun di',
    'any machine with Docker': 'mesin apa pun dengan Docker',
    'Linux and Windows addons in Docker on any host, macOS addons on a Mac':
        'addon Linux dan Windows di Docker pada mesin apa pun, addon macOS di Mac',
    Files: 'File',
    '`m.FS` reads and writes the host disk': '`m.FS` membaca dan menulis disk host',
    'C++ uses the OS directly; there is no `m.FS`': 'C++ memakai OS secara langsung; tidak ada `m.FS`',
    Threads: 'Thread',
    '`-r mt` runs pthreads, with no setup': '`-r mt` menjalankan pthreads, tanpa penyiapan',
    'one Node environment per process, so no `worker_threads`':
        'satu lingkungan Node per proses, jadi tanpa `worker_threads`',
    "Take the addon for [Electron](/guide/electron/)'s main process, for native memory or system access, or to use a prebuilt library with nothing to build. It is not automatically faster: some calls are quicker as an addon and some on wasm ([measured](/guide/performance/#speed)), so measure your workload before switching.":
        'Pilih addon untuk proses utama [Electron](/guide/electron/), untuk memori native atau akses sistem, atau untuk memakai pustaka siap pakai tanpa perlu membangun apa pun. Addon tidak otomatis lebih cepat: sebagian panggilan lebih cepat sebagai addon dan sebagian lagi di wasm ([hasil pengukuran](/guide/performance/#speed)), jadi ukur beban kerja Anda sebelum beralih.',
    'Install `crossbind`, point `paths.output` at `dist` and build with `-e node`:':
        'Instal `crossbind`, arahkan `paths.output` ke `dist`, lalu bangun dengan `-e node`:',
    'The loader, `dist/my-app-wasm-wasm32-st-release.node.js`, is CommonJS, so `require` and `import` both load it. Calls are synchronous: Node.js runs the module without a worker.':
        'Pemuat (loader), `dist/my-app-wasm-wasm32-st-release.node.js`, berformat CommonJS, sehingga `require` dan `import` sama-sama dapat memuatnya. Panggilan bersifat sinkron: Node.js menjalankan modul tanpa worker.',
    "The same build writes `dist/node/wasm.mjs`, which exports every bound name directly: `import { initNative, Native } from '../dist/node/wasm.mjs'`.":
        "Build yang sama menulis `dist/node/wasm.mjs`, yang mengekspor setiap nama yang tersedia di JavaScript secara langsung: `import { initNative, Native } from '../dist/node/wasm.mjs'`.",
    'Import headers directly': 'Mengimpor file header secara langsung',
    'A Node.js app can also import its native code the way a bundler app does: its own header, a library header, a `conan:` header, a `.rs` file or a `cargo:` crate.':
        'Aplikasi Node.js juga dapat mengimpor kode native seperti yang dilakukan aplikasi dengan bundler: file header milik aplikasi itu sendiri, file header pustaka (library), file header `conan:`, file `.rs`, atau crate `cargo:`.',
    'While developing, start Node through `crossbind/node/dev`: it builds before the app starts when the native sources, the config or the imports changed. The second line also restarts the app when a file in `src/native` changes:':
        'Selama pengembangan, jalankan Node melalui `crossbind/node/dev`: alat ini membangun sebelum aplikasi dimulai jika kode sumber native, konfigurasi, atau impor berubah. Baris kedua juga memulai ulang aplikasi saat ada file di `src/native` yang berubah:',
    '`crossbind build -e node` finds these imports in your sources, binds them and writes the hooks that serve them, `dist/node/wasm.register.mjs`. A deployed app starts with those and needs no crossbind:':
        '`crossbind build -e node` menemukan impor ini di kode sumber Anda, membuatnya tersedia di JavaScript, dan menulis hook yang menyajikannya, `dist/node/wasm.register.mjs`. Aplikasi yang sudah disebarkan dimulai dengan hook tersebut dan tidak memerlukan crossbind:',
    'An import the build did not see, such as a specifier computed at run time, fails until you build again. `require()` of a header works too; read its names after `initNative()` resolves.':
        'Impor yang tidak terlihat oleh build, seperti jalur impor yang dihitung saat runtime, akan gagal sampai Anda membangun lagi. `require()` terhadap file header juga berfungsi; baca nama-nama yang diekspornya setelah `initNative()` selesai.',
    'Files and threads': 'File dan thread',
    '`m.FS` is the host filesystem: C++ opens real paths, relative to `process.cwd()`, and `/memfs/` is in memory. Data files a library reads land in `dist/data`; ship them with the loader. Build with `-r mt` for a multithreaded module, which Node runs with no setup; `dist/node/wasm.mjs` covers the single-threaded build only.':
        '`m.FS` adalah sistem file host: C++ membuka jalur sungguhan, relatif terhadap `process.cwd()`, dan `/memfs/` berada di memori. File data yang dibaca pustaka disimpan di `dist/data`; sertakan file tersebut bersama pemuat. Bangun dengan `-r mt` untuk modul multithread, yang dijalankan Node tanpa penyiapan; `dist/node/wasm.mjs` hanya mencakup build single-thread.',
    'An addon is native code inside the Node process: a `.node` file per platform and architecture, and a CommonJS loader that picks the right one (on Linux, also by C library).':
        'Addon adalah kode native di dalam proses Node: satu file `.node` per platform dan arsitektur, serta pemuat CommonJS yang memilih file yang tepat (di Linux, juga berdasarkan pustaka C).',
    Prebuilt: 'Siap pakai',
    'Each library publishes its addon prebuilt as `@crossbind/extension-<name>-standalone-napi`: no build, no Docker, no crossbind. npm installs only the addon for the machine. These packages need Node.js 22.12 or later.':
        'Setiap pustaka menerbitkan addon siap pakai sebagai `@crossbind/extension-<name>-standalone-napi`: tanpa build, tanpa Docker, tanpa crossbind. npm hanya menginstal addon untuk mesin tersebut. Paket (package) ini memerlukan Node.js 22.12 atau yang lebih baru.',
    'Your own addon': 'Addon Anda sendiri',
    "Build one when the app has C++ of its own. Install the Node-API host next to `crossbind`, keep `output: 'dist'` in the config, and build this machine's platform with `-p host`:":
        "Bangun addon sendiri jika aplikasi memiliki kode C++ sendiri. Instal host Node-API di samping `crossbind`, pertahankan `output: 'dist'` di konfigurasi, lalu bangun untuk platform mesin ini dengan `-p host`:",
    'That writes an addon per architecture (such as `dist/my-app.darwin-arm64.node`), the loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` with every bound name, and library data files in `dist/data`. A library needs its desktop packages, such as `@crossbind/extension-zlib-linux`, which `crossbind add -p` installs; see [Prebuilt libraries](/guide/libraries/).':
        'Perintah itu menulis addon per arsitektur (seperti `dist/my-app.darwin-arm64.node`), loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` dengan setiap nama yang tersedia, dan file data pustaka di `dist/data`. Pustaka memerlukan paket desktop-nya, seperti `@crossbind/extension-zlib-linux`, yang diinstal `crossbind add -p`; lihat [Pustaka siap pakai](/guide/libraries/).',
    'The import hooks work the same way: with `@crossbind/core-embind-napi` installed, `crossbind/node/dev` builds the addon instead of the wasm, and a deployed app starts with `--import ./dist/node/napi.register.mjs`.':
        'Hook impor bekerja dengan cara yang sama: dengan `@crossbind/core-embind-napi` terinstal, `crossbind/node/dev` membangun addon alih-alih wasm, dan aplikasi yang sudah disebarkan dimulai dengan `--import ./dist/node/napi.register.mjs`.',
    Platform: 'Platform',
    'Runs on': 'Berjalan di',
    "a Mac with Xcode's command line tools": 'Mac dengan alat baris perintah Xcode',
    'macOS 11 or later': 'macOS 11 atau yang lebih baru',
    'any host, in Docker': 'mesin apa pun, di Docker',
    'glibc 2.28 or later': 'glibc 2.28 atau yang lebih baru',
    'musl 1.2.5 or later (Alpine 3.21 and newer)': 'musl 1.2.5 atau yang lebih baru (Alpine 3.21 ke atas)',
    'Windows 10 or later': 'Windows 10 atau yang lebih baru',
    "`-p host` picks this machine's platform (on Linux, `linux` or `linuxmusl` by its C library); `-p darwin,linux,linuxmusl,win32` builds all four, each for arm64 and x64. A Mac builds its own addons without Docker. To publish addons so npm installs only the one a machine needs, see [Publishing packages](/guide/publishing/#package-types).":
        '`-p host` memilih platform mesin ini (di Linux, `linux` atau `linuxmusl` berdasarkan pustaka C yang dipakainya); `-p darwin,linux,linuxmusl,win32` membangun keempatnya, masing-masing untuk arm64 dan x64. Mac membangun addon untuk dirinya sendiri tanpa Docker. Untuk menerbitkan addon agar npm hanya menginstal addon yang dibutuhkan suatu mesin, lihat [Menerbitkan paket](/guide/publishing/#package-types).',
    Limits: 'Batasan',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker; `initNative()` there rejects with an error.':
        '**Satu lingkungan Node per proses.** Addon tidak dapat dimuat lagi di worker `worker_threads`; di sana, `initNative()` ditolak dengan kesalahan.',
    '**A Linux addon loads only on the C library it was built for.** Ship both `linux` and `linuxmusl` when the app may run on Alpine; the loader picks between them.':
        '**Addon Linux hanya dapat dimuat pada pustaka C yang dipakai saat membangunnya.** Rilis `linux` dan `linuxmusl` sekaligus jika aplikasi mungkin berjalan di Alpine; pemuat akan memilih di antara keduanya.',
    '**The browser build does not run in Node.** A `-e browser` loader is built for the web only; build with `-e node`.':
        '**Build browser tidak berjalan di Node.** Pemuat `-e browser` hanya dibangun untuk web; bangun dengan `-e node`.',
    'Complete apps: {wasm}, {native} and {standalone}. Each is also a template: `{create} my-app Backend Node.js WebAssembly`, with `Node-API` or `Standalone` as the last word.':
        'Aplikasi lengkap: {wasm}, {native}, dan {standalone}. Masing-masing juga merupakan templat: `{create} my-app Backend Node.js WebAssembly`, dengan `Node-API` atau `Standalone` sebagai kata terakhir.',
};
