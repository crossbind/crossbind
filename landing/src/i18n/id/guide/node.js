// The guide's "Node.js" page (src/guide/pages/node.js) in Indonesian, keyed by its English.
export default {
    "Bun and Deno":
        "Bun dan Deno",
    "After building the addon, preload the generated hooks to import headers and Rust modules. This example uses an Apple silicon Mac. Give Deno FFI access only to the `.node` file for your machine.":
        "Setelah membangun addon, muat lebih dulu hook yang dihasilkan untuk mengimpor header dan modul Rust. Contoh ini menggunakan Mac dengan Apple silicon. Beri Deno akses FFI hanya ke berkas `.node` untuk mesin Anda.",
    'With an existing addon, use `prebuilt` for [Lambda](/reference/config/crossbind-config/#lambda) or [Vercel](/reference/config/crossbind-config/#vercel). Existing imports from `@crossbind/extension-node-addon/functions` still work.':
        'Jika sudah memiliki addon, gunakan `prebuilt` untuk [Lambda](/reference/config/crossbind-config/#lambda) atau [Vercel](/reference/config/crossbind-config/#vercel). Impor yang sudah ada dari `@crossbind/extension-node-addon/functions` tetap berfungsi.',
    "Run `crossbind doctor` to check the handler and its imports. Lambda also needs `zip` on `PATH`.":
        "Jalankan `crossbind doctor` untuk memeriksa handler dan impornya. Lambda juga memerlukan `zip` di `PATH`.",
    "Lambda and Vercel functions":
        "Fungsi Lambda dan Vercel",
    "Build a Node.js 24 function for Linux with glibc. For each architecture, `crossbind build -b release` writes a Lambda ZIP and a Vercel directory. Choose the files for the CPU that runs the function.":
        "Bangun fungsi Node.js 24 untuk Linux dengan glibc. Untuk setiap arsitektur, `crossbind build -b release` membuat berkas ZIP Lambda dan direktori Vercel. Pilih berkas yang sesuai dengan CPU yang menjalankan fungsi.",
    'Export `handler` from `index.mjs` for Lambda and a default HTTP handler from `serve.mjs` for Vercel. Import local headers and Rust files as usual. Check [which dependencies the build can bundle](/reference/config/crossbind-config/#function-dependencies).':
        'Ekspor `handler` dari `index.mjs` untuk Lambda dan penangan HTTP default dari `serve.mjs` untuk Vercel. Impor header lokal dan berkas Rust seperti biasa. Periksa [dependensi yang dapat dibundel](/reference/config/crossbind-config/#function-dependencies).',
    "For a package that loads files at runtime, declare it as a dependency and list each required file relative to its installed directory. The build includes its `package.json` and replaces `{arch}` with `arm64` or `x64`. Supply a Linux glibc Node-API binary for each CPU. `import(name)` in the handler accepts only listed package names.":
        "Jika suatu paket memuat berkas saat dijalankan, deklarasikan paket tersebut sebagai dependensi dan cantumkan jalur setiap berkas yang diperlukan relatif terhadap direktori instalasi paket. Proses build menyertakan berkas `package.json` paket tersebut dan mengganti `{arch}` dengan `arm64` atau `x64`. Sediakan biner Node-API untuk Linux dengan glibc bagi setiap CPU. Di dalam penangan, `import(name)` hanya menerima nama paket yang tercantum dalam daftar.",
    "The build creates the files locally. It does not deploy them.":
        "Proses build membuat berkas secara lokal tanpa melakukan deployment.",
    'Node.js': 'Node.js',
    'Run C++ in Node.js as WebAssembly or as a native Node-API addon, and import headers directly.':
        'Jalankan C++ di Node.js sebagai WebAssembly atau sebagai addon Node-API native, dan impor file header secara langsung.',
    'Node.js runs your C++ two ways: as WebAssembly, one `.wasm` file for every operating system, or as a Node-API addon, native code built for each platform. Both keep the `initNative()` contract, so the same app code runs on either.':
        'Node.js menjalankan C++ Anda dengan dua cara: sebagai WebAssembly, satu file `.wasm` untuk setiap sistem operasi, atau sebagai addon Node-API, kode native yang dibangun untuk setiap platform. Keduanya mempertahankan kontrak `initNative()`, sehingga kode aplikasi yang sama dapat berjalan di keduanya.',
    'Which one': 'Memilih di antara keduanya',
    WebAssembly: 'WebAssembly',
    'Node-API addon': 'Addon Node-API',
    'one `.wasm` and a loader, for every OS and CPU': 'satu `.wasm` dan pemuat, untuk setiap OS dan CPU',
    'a `.node` file per platform, and a loader that picks one':
        'satu file `.node` per platform, dan pemuat yang memilih salah satunya',
    'Built on': 'Dibangun di',
    'any machine with Docker': 'mesin apa pun dengan Docker',
    'Linux and Windows addons in Docker on any host, macOS addons on a Mac':
        'addon Linux dan Windows di Docker pada mesin apa pun, addon macOS di Mac',
    '`m.FS` reads and writes the host disk': '`m.FS` membaca dan menulis disk host',
    'C++ uses the OS directly; there is no `m.FS`': 'C++ memakai OS secara langsung; tidak ada `m.FS`',
    Threads: 'Thread',
    '`-t mt` runs pthreads, with no setup': '`-t mt` menjalankan pthreads, tanpa penyiapan',
    'one Node environment per process, so no `worker_threads`':
        'satu lingkungan Node per proses, jadi tanpa `worker_threads`',
    "Take the addon for [Electron](/guide/electron/)'s main process, for native memory or system access, or to use a prebuilt library with nothing to build. It is not automatically faster: some calls are quicker as an addon and some on wasm ([measured](/guide/performance/#speed)), so measure your workload before switching.":
        'Pilih addon untuk proses utama [Electron](/guide/electron/), untuk memori native atau akses sistem, atau untuk memakai pustaka siap pakai tanpa perlu membangun apa pun. Addon tidak otomatis lebih cepat: sebagian panggilan lebih cepat sebagai addon dan sebagian lagi di wasm ([hasil pengukuran](/guide/performance/#speed)), jadi ukur beban kerja Anda sebelum beralih.',
    'Install `crossbind`, point `outDir` at `dist` and build with `-o node`:':
        'Instal `crossbind`, arahkan `outDir` ke `dist`, lalu bangun dengan `-o node`:',
    'The loader, `dist/my-app-wasm-wasm32-st-release.node.js`, is CommonJS, so `require` and `import` both load it. Calls are synchronous: Node.js runs the module without a worker. In a module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) they return promises.':
        'Pemuat (loader), `dist/my-app-wasm-wasm32-st-release.node.js`, berformat CommonJS, sehingga `require` dan `import` sama-sama dapat memuatnya. Panggilan bersifat sinkron: Node.js menjalankan modul tanpa worker. Dalam modul yang ditautkan dengan [`-sJSPI`](/reference/bindings/cpp/#jspi), panggilan mengembalikan promise.',
    "The same build writes `dist/node/wasm.mjs`, which exports every bound name directly: `import { initNative, Native } from '../dist/node/wasm.mjs'`.":
        "Build yang sama menulis `dist/node/wasm.mjs`, yang mengekspor setiap nama yang tersedia di JavaScript secara langsung: `import { initNative, Native } from '../dist/node/wasm.mjs'`.",
    'Import headers directly': 'Mengimpor file header secara langsung',
    'A Node.js app can also import its native code the way a bundler app does: its own header, a library header, a `conan:` header, a `.rs` file or a `cargo:` crate.':
        'Aplikasi Node.js juga dapat mengimpor kode native seperti yang dilakukan aplikasi dengan bundler: file header milik aplikasi itu sendiri, file header pustaka (library), file header `conan:`, file `.rs`, atau crate `cargo:`.',
    'While developing, start Node through `crossbind/node/dev`: it builds before the app starts when the native sources, the config or the imports changed. The second line also restarts the app when a file in `src/native` changes:':
        'Selama pengembangan, jalankan Node melalui `crossbind/node/dev`: alat ini membangun sebelum aplikasi dimulai jika kode sumber native, konfigurasi, atau impor berubah. Baris kedua juga memulai ulang aplikasi saat ada file di `src/native` yang berubah:',
    '`crossbind build -o node` finds these imports in your sources, binds them and writes the hooks that serve them, `dist/node/wasm.register.mjs`. A deployed app starts with those and needs no crossbind:':
        '`crossbind build -o node` menemukan impor ini di kode sumber Anda, membuatnya tersedia di JavaScript, dan menulis hook yang menyajikannya, `dist/node/wasm.register.mjs`. Aplikasi yang sudah disebarkan dimulai dengan hook tersebut dan tidak memerlukan crossbind:',
    'An import the build did not see, such as a specifier computed at run time, fails until you build again. `require()` of a header works too; read its names after `initNative()` resolves.':
        'Impor yang tidak terlihat oleh build, seperti jalur impor yang dihitung saat runtime, akan gagal sampai Anda membangun lagi. `require()` terhadap file header juga berfungsi; baca nama-nama yang diekspornya setelah `initNative()` selesai.',
    'The build reads `import`, `export … from`, `import()` and `require()` with a string literal, in your own `.js`, `.mjs`, `.cjs`, `.ts`, `.mts` and `.cts` files, outside `node_modules`, `dist`, `build`, `target`, `ios`, `android`, `Pods` and dot folders. From there:':
        'Build membaca `import`, `export … from`, `import()`, dan `require()` dengan literal string, di file `.js`, `.mjs`, `.cjs`, `.ts`, `.mts`, dan `.cts` milik Anda sendiri, di luar `node_modules`, `dist`, `build`, `target`, `ios`, `android`, `Pods`, dan folder berawalan titik. Dari situ:',
    'A name first imported since the last build, a constant or a function of a dependency, stops Node at the import with `does not provide an export named` until you build again.':
        'Nama yang baru diimpor sejak build terakhir, berupa konstanta atau fungsi dari dependensi, menghentikan Node pada impor tersebut dengan `does not provide an export named` hingga Anda membangun lagi.',
    'A `cargo:` or `conan:` import that the config does not declare fails the build.':
        'Impor `cargo:` atau `conan:` yang tidak dideklarasikan konfigurasi membuat build gagal.',
    'A relative import needs its file on disk when the app runs, since Node checks that it exists; a package, `conan:` or `cargo:` import does not.':
        'Impor relatif memerlukan filenya ada di disk saat aplikasi berjalan, karena Node memeriksa keberadaannya; impor paket, `conan:`, atau `cargo:` tidak memerlukannya.',
    '`require()` takes the whole module, so the header binds every constant and function it has.':
        '`require()` mengambil seluruh modul, sehingga file header menyediakan setiap konstanta dan fungsi yang dimilikinya di JavaScript.',
    'A build whose sources import nothing native writes no hooks, and removes those an earlier build wrote.':
        'Build yang kode sumbernya tidak mengimpor apa pun yang native tidak menulis hook, dan menghapus hook yang ditulis build sebelumnya.',
    '`crossbind/node/dev` writes the build\'s output to stderr, and a build that fails stops the app with its error; a start with nothing changed costs a few tens of milliseconds. A running process cannot swap the binary it loaded: a native import added while the app runs takes a restart, which `--watch` does, and a dependency rebuilt in place takes a `crossbind build`. A command that starts Node itself takes the hooks as `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"`.':
        '`crossbind/node/dev` menulis keluaran build ke stderr, dan build yang gagal menghentikan aplikasi dengan kesalahannya; memulai tanpa ada yang berubah hanya memakan beberapa puluh milidetik. Proses yang sedang berjalan tidak dapat menukar biner yang sudah dimuatnya: impor native yang ditambahkan selagi aplikasi berjalan memerlukan mulai ulang, yang dilakukan `--watch`, dan dependensi yang dibangun ulang di tempat memerlukan `crossbind build`. Perintah yang memulai Node sendiri menerima hook sebagai `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"`.',
    'Files and threads': 'File dan thread',
    '`m.FS` is the host filesystem: C++ opens real paths, relative to `process.cwd()`, and `/memfs/` is in memory. Data files a library reads land in `dist/data`; ship them with the loader. Build with `-t mt` for a multithreaded module, which Node runs with no setup, though its first `initNative()` takes longer while the worker threads start; `dist/node/wasm.mjs` covers the single-threaded build only.':
        '`m.FS` adalah sistem file host: C++ membuka jalur sungguhan, relatif terhadap `process.cwd()`, dan `/memfs/` berada di memori. File data yang dibaca pustaka disimpan di `dist/data`; sertakan file tersebut bersama pemuat. Bangun dengan `-t mt` untuk modul multithread, yang dijalankan Node tanpa penyiapan, meskipun panggilan `initNative()` pertama memerlukan waktu lebih lama selagi thread worker dimulai; `dist/node/wasm.mjs` hanya mencakup build single-thread.',
    'An addon is native code inside the Node process: a `.node` file per platform and architecture, and a CommonJS loader that picks the right one (on Linux, also by C library).':
        'Addon adalah kode native di dalam proses Node: satu file `.node` per platform dan arsitektur, serta pemuat CommonJS yang memilih file yang tepat (di Linux, juga berdasarkan pustaka C).',
    Prebuilt: 'Siap pakai',
    'Each library publishes its addon prebuilt as `@crossbind/extension-<name>-standalone-napi`: no build, no Docker, no crossbind. npm installs only the addon for the machine. These packages need Node.js 22.12 or later.':
        'Setiap pustaka menerbitkan addon siap pakai sebagai `@crossbind/extension-<name>-standalone-napi`: tanpa build, tanpa Docker, tanpa crossbind. npm hanya menginstal addon untuk mesin tersebut. Paket (package) ini memerlukan Node.js 22.12 atau yang lebih baru.',
    'Your own addon': 'Addon Anda sendiri',
    "Build one when the app has C++ of its own. Install the Node-API host next to `crossbind`, keep `outDir: 'dist'` in the config, and build this machine's platform with `-p host`:":
        "Bangun addon sendiri jika aplikasi memiliki kode C++ sendiri. Instal host Node-API di samping `crossbind`, pertahankan `outDir: 'dist'` di konfigurasi, lalu bangun untuk platform mesin ini dengan `-p host`:",
    'That writes an addon per architecture (such as `dist/my-app.darwin-arm64.node`), the loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` with every bound name, and library data files in `dist/data`; a debug build (`-b debug`) writes `my-app.native.debug.cjs` and `.debug.node` addons. A library needs its desktop packages, such as `@crossbind/extension-zlib-linux`, which `crossbind add -p` installs; see [Prebuilt libraries](/guide/prebuilt-libraries/).':
        'Perintah itu menulis addon per arsitektur (seperti `dist/my-app.darwin-arm64.node`), pemuat `dist/my-app.native.cjs`, `dist/node/napi.mjs` dengan setiap nama yang tersedia, dan file data pustaka di `dist/data`; build debug (`-b debug`) menulis `my-app.native.debug.cjs` dan addon `.debug.node`. Pustaka memerlukan paket desktop miliknya, seperti `@crossbind/extension-zlib-linux`, yang diinstal `crossbind add -p`; lihat [Pustaka siap pakai](/guide/prebuilt-libraries/).',
    'The import hooks work the same way: with `@crossbind/core-embind-napi` installed, `crossbind/node/dev` builds the addon instead of the wasm, and a deployed app starts with `--import ./dist/node/napi.register.mjs`.':
        'Hook impor bekerja dengan cara yang sama: dengan `@crossbind/core-embind-napi` terinstal, `crossbind/node/dev` membangun addon alih-alih wasm, dan aplikasi yang sudah disebarkan dimulai dengan `--import ./dist/node/napi.register.mjs`.',
    'Runs on': 'Berjalan di',
    "a Mac with Xcode's command line tools": 'Mac dengan alat baris perintah Xcode',
    'macOS 11 or later': 'macOS 11 atau yang lebih baru',
    'any host, in Docker': 'mesin apa pun, di Docker',
    'glibc 2.28 or later': 'glibc 2.28 atau yang lebih baru',
    'musl 1.2.5 or later (Alpine 3.21 and newer)': 'musl 1.2.5 atau yang lebih baru (Alpine 3.21 ke atas)',
    'Windows 10 or later': 'Windows 10 atau yang lebih baru',
    "`-p host` picks this machine's platform (on Linux, `linux` or `linuxmusl` by its C library); `-p macos,linux,linuxmusl,windows` builds all four, each for arm64 and x64. A Mac builds its own addons without Docker.":
        '`-p host` memilih platform mesin ini (di Linux, `linux` atau `linuxmusl` berdasarkan pustaka C yang dipakainya); `-p macos,linux,linuxmusl,windows` membangun keempatnya, masing-masing untuk arm64 dan x64. Mac membangun addon untuk dirinya sendiri tanpa Docker.',
    "A Linux or Windows addon carries its C++ runtime; a macOS addon uses the system's. A Windows addon also carries parts of the mingw-w64 runtime and winpthreads, whose licenses ask for their notices when you distribute it: `crossbind licenses --platform windows --notices` lists them.":
        'Addon Linux atau Windows membawa runtime C++ sendiri; addon macOS memakai runtime milik sistem. Addon Windows juga membawa sebagian runtime mingw-w64 dan winpthreads, yang lisensinya meminta pemberitahuan masing-masing disertakan saat Anda mendistribusikannya: `crossbind licenses --platform windows --notices` mencantumkannya.',
    "Rust, a `.rs` file or a `cargo:` crate, builds in Docker for Linux and Windows. A macOS addon builds it with this machine's Rust and the cargo target of each architecture, as `rustup target add x86_64-apple-darwin` on an arm64 Mac.":
        'Rust, berupa file `.rs` atau crate `cargo:`, dibangun di Docker untuk Linux dan Windows. Addon macOS membangunnya dengan Rust milik mesin ini dan target cargo untuk setiap arsitektur, seperti `rustup target add x86_64-apple-darwin` di Mac arm64.',
    'Publish addons as packages': 'Menerbitkan addon sebagai paket',
    'To publish a library so that npm installs only the addon a machine needs, split it as the `@crossbind/extension-<name>-standalone-napi` packages are:':
        'Untuk menerbitkan pustaka agar npm hanya menginstal addon yang dibutuhkan suatu mesin, pisahkan pustaka tersebut seperti paket `@crossbind/extension-<name>-standalone-napi`:',
    'One package per platform you publish for, named `<package>-<platform>-<arch>`, as `my-lib-linux-x64`. It sets `os`, `cpu` and, on Linux, `libc`, points `main` at its addon in `dist`, and builds it itself: `crossbind build -p linux -a x64 -o node-addon -b release`. Its `crossbind.config.js` binds what the package users install binds.':
        'Satu paket untuk setiap platform tujuan penerbitan, dengan nama `<package>-<platform>-<arch>`, seperti `my-lib-linux-x64`. Paket ini mengatur `os`, `cpu`, dan, di Linux, `libc`, mengarahkan `main` ke addon miliknya di `dist`, dan membangun addon itu sendiri: `crossbind build -p linux -a x64 -o node-addon -b release`. `crossbind.config.js` miliknya menyediakan di JavaScript apa yang disediakan paket yang diinstal pengguna.',
    'The package users install lists those in `optionalDependencies`. Its build, `crossbind build -p <platforms> -o node-addon -b release`, links no addon: it writes the loader, `dist/node/napi.mjs` with its types, and the data.':
        'Paket yang diinstal pengguna mencantumkan paket-paket tersebut di `optionalDependencies`. Build paket ini, `crossbind build -p <platforms> -o node-addon -b release`, tidak menautkan addon apa pun: build tersebut menulis pemuat, `dist/node/napi.mjs` beserta tipenya, dan data.',
    "List as many platforms as you publish for. On a machine none of them covers, `initNative()` rejects, naming the platforms the package has addons for. `crossbind licenses -o node --package`, with `--platform <platform>` for one platform, writes each package's `LICENSE`, `sbom.cdx.json` and `license` field.":
        'Cantumkan sebanyak platform yang Anda tuju. Di mesin yang tidak tercakup oleh satu pun platform tersebut, `initNative()` ditolak, dengan menyebutkan platform yang memiliki addon di paket tersebut. `crossbind licenses -o node --package`, dengan `--platform <platform>` untuk satu platform, menulis `LICENSE`, `sbom.cdx.json`, dan bidang `license` milik setiap paket.',
    Limits: 'Batasan',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker; `initNative()` there rejects with an error.':
        '**Satu lingkungan Node per proses.** Addon tidak dapat dimuat lagi di worker `worker_threads`; di sana, `initNative()` ditolak dengan kesalahan.',
    '**A Linux addon loads only on the C library it was built for.** Ship both `linux` and `linuxmusl` when the app may run on Alpine; the loader picks between them, while a glibc addon loaded by hand under musl crashes the process.':
        '**Addon Linux hanya dapat dimuat pada pustaka C yang dipakai saat membangunnya.** Rilis `linux` dan `linuxmusl` sekaligus jika aplikasi mungkin berjalan di Alpine; pemuat memilih di antara keduanya, sedangkan addon glibc yang dimuat secara manual di musl membuat proses crash.',
    '**The browser build does not run in Node.** A `-o browser` loader is built for the web only; build with `-o node`.':
        '**Build browser tidak berjalan di Node.** Pemuat `-o browser` hanya dibangun untuk web; bangun dengan `-o node`.',
    'Complete apps: {wasm}, {native} and {standalone}. Each is also a template: `{create} my-app Backend Node.js WebAssembly`, with `Node-API` or `Standalone` as the last word.':
        'Aplikasi lengkap: {wasm}, {native}, dan {standalone}. Masing-masing juga merupakan templat: `{create} my-app Backend Node.js WebAssembly`, dengan `Node-API` atau `Standalone` sebagai kata terakhir.',
    Output: 'Keluaran',
    Files: 'File',
    Platform: 'Platform',
};
