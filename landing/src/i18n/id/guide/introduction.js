// The guide's "Introduction" page (src/guide/pages/introduction.js) in Indonesian, keyed by its English.
export default {
    Introduction: 'Pengantar',
    'What crossbind does, what one import buys you, and where the output runs.':
        'Apa yang dilakukan crossbind, apa yang Anda dapatkan dari satu impor, dan di mana hasilnya berjalan.',
    'crossbind compiles C++ and Rust into WebAssembly, Node-API addons and native iOS and Android libraries, and hands them to JavaScript as an ordinary module. You import a header; the bindings are generated from it. The same sources also build into apps around a page of yours, and into executables that need no JavaScript.':
        'crossbind mengompilasi C++ dan Rust menjadi WebAssembly, addon Node-API, dan pustaka (library) native iOS dan Android, lalu menyerahkannya ke JavaScript sebagai modul biasa. Anda mengimpor file header; binding dihasilkan darinya. Sumber yang sama juga dapat dibangun menjadi aplikasi yang membungkus halaman Anda, dan menjadi program yang tidak memerlukan JavaScript.',
    'No glue code, no second build system. Whatever the header declares (functions, classes, inheritance, overloads, vectors, maps, enums) shows up in JavaScript under the same names.':
        'Tanpa kode perekat (glue code), tanpa sistem build kedua. Apa pun yang dideklarasikan file header (fungsi, kelas, pewarisan, overload, vector, map, enum) muncul di JavaScript dengan nama yang sama.',
    'One import, no glue': 'Satu impor, tanpa kode perekat',
    'Put your C++ in `src/native` and import the header from JavaScript. Call `initNative()` once; after it resolves, everything the header declares is callable. In a browser the module runs in a Web Worker by default, so calls return promises.':
        'Letakkan C++ Anda di `src/native` dan impor file header dari JavaScript. Panggil `initNative()` sekali; setelah selesai, semua yang dideklarasikan file header dapat dipanggil. Di browser, modul berjalan di Web Worker secara default, sehingga panggilan mengembalikan promise.',
    'Rust works the same way: import a `.rs` file of the app, or a crates.io crate with `cargo:`. See [Rust](/guide/rust/).':
        'Rust bekerja dengan cara yang sama: impor file `.rs` milik aplikasi, atau crate dari crates.io dengan `cargo:`. Lihat [Rust](/guide/rust/).',
    'Libraries you do not have to build': 'Pustaka yang tidak perlu Anda bangun',
    '16 C and C++ libraries ship prebuilt as `@crossbind/extension-<name>`: GDAL, OpenSSL, SQLite, GEOS, PROJ and more, built from upstream sources at pinned versions. Install the variant for your platform and import its header; only your own code, the bindings and the final link are compiled.':
        '16 pustaka C dan C++ dirilis dalam bentuk siap pakai sebagai `@crossbind/extension-<name>`: GDAL, OpenSSL, SQLite, GEOS, PROJ, dan lainnya, yang dibangun dari sumber upstream dengan versi terkunci. Instal varian untuk platform Anda, lalu impor file header pustaka tersebut; hanya kode Anda sendiri dan binding yang dikompilasi, sebelum penautan akhir.',
    'One `initNative()` covers every header you import. More in [Prebuilt libraries](/guide/prebuilt-libraries/); every library is listed under [Libraries](/extensions/#libraries).':
        'Satu `initNative()` mencakup setiap file header yang Anda impor. Selengkapnya di [Pustaka siap pakai](/guide/prebuilt-libraries/); setiap pustaka tercantum di [Pustaka](/extensions/#libraries).',
    'The same import reaches two registries: a Rust crate from [crates.io](/guide/crates-io/) with `cargo:`, and a C or C++ package from [ConanCenter](/guide/conan/) with `conan:`.':
        'Impor yang sama menjangkau dua registri: crate Rust dari [crates.io](/guide/crates-io/) dengan `cargo:`, dan paket (package) C atau C++ dari [ConanCenter](/guide/conan/) dengan `conan:`.',
    'Where the output runs': 'Tempat hasil build berjalan',
    'What is produced': 'Yang dihasilkan',
    '[Browser](/guide/browser/)': '[Browser](/guide/browser/)',
    'WebAssembly and a JavaScript loader, through your bundler':
        'WebAssembly dan pemuat JavaScript, melalui bundler Anda',
    '[Node.js](/guide/node/)': '[Node.js](/guide/node/)',
    'WebAssembly, or a native Node-API addon': 'WebAssembly, atau addon Node-API native',
    '[Edge](/guide/edge/)': '[Edge](/guide/edge/)',
    'WebAssembly for Cloudflare Workers, or a `wasi:http` component':
        'WebAssembly untuk Cloudflare Workers, atau komponen `wasi:http`',
    '[Electron](/guide/electron/)': '[Electron](/guide/electron/)',
    'The Node-API addon, loaded in the main process': 'Addon Node-API, dimuat di proses utama',
    '[Apps](/guide/apps/)': '[Aplikasi](/guide/apps/)',
    'A macOS, Linux, Windows, iOS or Android app around your page':
        'Aplikasi macOS, Linux, Windows, iOS, atau Android yang membungkus halaman Anda',
    '[React Native](/guide/react-native/)': '[React Native](/guide/react-native/)',
    'Native iOS and Android code over JSI, no wasm': 'Kode native iOS dan Android melalui JSI, tanpa wasm',
    '[Executables](/guide/executables/)': '[Program native](/guide/executables/)',
    'Native programs for macOS, Linux and Windows, or a WASI command':
        'Program native untuk macOS, Linux, dan Windows, atau perintah WASI',
    'Your JavaScript stays the same across these platforms; only the build target changes. Executables and `wasi:http` components run without a JavaScript host.':
        'JavaScript Anda tetap sama di semua platform ini; hanya target build yang berubah. Program native dan komponen `wasi:http` berjalan tanpa host JavaScript.',
    'What ends up in your bundle': 'Yang masuk ke bundel Anda',
    'Only the code your imported headers reach is linked in: two functions of a large library cost those functions, not the whole library. Android is the exception: its builds link whole archives.':
        'Yang ditautkan hanyalah kode yang dijangkau file header yang Anda impor: memakai dua fungsi dari pustaka besar hanya menambahkan kedua fungsi itu, bukan seluruh pustakanya. Android berbeda: build Android menautkan seluruh arsip.',
    'What you can tune: [Performance and size](/guide/performance/).':
        'Yang dapat Anda sesuaikan: [Performa dan ukuran](/guide/performance/).',
    'Two ways to use it': 'Dua cara menggunakannya',
    '**Write C++ or Rust yourself.** Your own sources in `src/native`, imported by header. Best when the work belongs on the native side: a whole pipeline in one call.':
        '**Tulis C++ atau Rust sendiri.** Kode sumber Anda sendiri di `src/native`, diimpor melalui file header. Paling cocok jika pekerjaannya memang seharusnya dilakukan di sisi native: seluruh pipeline dalam satu panggilan.',
    "**Call a prebuilt library from JavaScript.** Import the package's header and call it. The quickest start.":
        '**Panggil pustaka siap pakai dari JavaScript.** Impor file header paket tersebut, lalu panggil fungsinya. Cara tercepat untuk memulai.',
    'Both use the same `initNative()` and mix freely in one project.':
        'Keduanya memakai `initNative()` yang sama dan dapat dipadukan dengan bebas dalam satu proyek.',
    'Build time and run time': 'Saat build dan saat runtime',
    'Two files and one call set crossbind up, each read at its own time:':
        'Dua file dan satu panggilan menyiapkan crossbind, masing-masing dibaca pada waktunya sendiri:',
    "`crossbind.config.js`, read when you build, by `crossbind build` and your bundler's plugin: what to build, for which platforms, with which extensions. Every project has one: [crossbind.config.js](/reference/config/crossbind-config/).":
        '`crossbind.config.js`, dibaca saat Anda membangun, oleh `crossbind build` dan plugin bundler Anda: apa yang dibangun, untuk platform mana, dengan ekstensi apa. Setiap proyek memilikinya: [crossbind.config.js](/reference/config/crossbind-config/).',
    '`initNative(opts)`, called when your app runs: the worker, the files and the environment the module starts with. Every app calls it: [initNative()](/reference/js/init-native/).':
        '`initNative(opts)`, dipanggil saat aplikasi Anda berjalan: worker, file, dan lingkungan yang digunakan modul saat dimulai. Setiap aplikasi memanggilnya: [initNative()](/reference/js/init-native/).',
    '`library.recipe`, read when you build, only in a package that wraps a C or C++ library: [Library recipes](/reference/extension-api/libraries/).':
        '`library.recipe`, dibaca saat Anda membangun, hanya di paket yang membungkus pustaka C atau C++: [Resep pustaka](/reference/extension-api/libraries/).',
    "An option goes where it is read: `useWorker: true` in `crossbind.config.js` does nothing, as it is an option of `initNative()`. And `useWorker` and `threading: 'mt'` are separate choices: a worker without threads, or threads without a worker.":
        "Opsi ditempatkan di tempat opsi itu dibaca: `useWorker: true` di `crossbind.config.js` tidak berpengaruh apa pun, karena itu adalah opsi `initNative()`. Selain itu, `useWorker` dan `threading: 'mt'` adalah pilihan yang terpisah: worker tanpa thread, atau thread tanpa worker.",
    'Why crossbind': 'Mengapa crossbind',
    'Beneath the header import, crossbind distributes native libraries for JavaScript runtimes: versioned packages, binaries per target, their dependencies, build recipes and runtime adapters.':
        'Di balik impor file header, crossbind mendistribusikan pustaka native untuk runtime JavaScript: paket berversi, biner per target, dependensinya, resep build, dan adapter runtime.',
    '**Target-aware distribution.** One package family carries WebAssembly, iOS, Android, desktop and WASI variants, and each build takes only the one for its target.':
        '**Distribusi sesuai target.** Satu keluarga paket membawa varian WebAssembly, iOS, Android, desktop, dan WASI, dan setiap build hanya mengambil varian untuk targetnya.',
    '**Native dependency resolution.** Packages declare their native dependencies, so they are built and linked in the right order.':
        '**Resolusi dependensi native.** Setiap paket mendeklarasikan dependensi native yang dibutuhkannya, sehingga semuanya dibangun dan ditautkan dalam urutan yang benar.',
    '**A reproducible package contract.** Library recipes pin upstream versions, source hashes and licenses.':
        '**Kontrak paket yang dapat direproduksi.** Resep pustaka mengunci versi upstream, hash kode sumber, dan lisensi.',
    '**No hand-written binding glue.** Functions, classes, enums, containers and standard-library types bind from the header you already have.':
        '**Tanpa kode perekat binding yang ditulis manual.** Fungsi, kelas, enum, kontainer, dan tipe pustaka standar tersedia di JavaScript dari file header yang sudah Anda miliki.',
    '**C++ and Rust.** Import your own sources, a `cargo:` crate or a native package the same way.':
        '**C++ dan Rust.** Impor kode sumber Anda sendiri, crate `cargo:`, atau paket native dengan cara yang sama.',
    '**First-party integrations and libraries.** Bundler plugins rebuild only what changed, and prebuilt libraries bring GDAL, SQLite, OpenSSL, GEOS, PROJ and more.':
        '**Integrasi dan pustaka resmi.** Plugin bundler hanya membangun ulang bagian yang berubah, dan pustaka siap pakai menghadirkan GDAL, SQLite, OpenSSL, GEOS, PROJ, dan lainnya.',
    'When you may not need it': 'Kapan Anda mungkin tidak memerlukannya',
    'A narrower problem may have a simpler answer:':
        'Masalah yang lebih sempit mungkin memiliki jawaban yang lebih sederhana:',
    "A Node.js project whose Node-API packages already do what it needs can keep them: one of crossbind's libraries is no reason by itself to replace them.":
        'Proyek Node.js yang kebutuhannya sudah dipenuhi paket Node-API dapat tetap memakai paket tersebut: keberadaan pustaka crossbind saja bukan alasan untuk menggantinya.',
    "An Electron app can stay on Electron and take its C++ through crossbind as a Node-API addon in its main process ([Electron](/guide/electron/)). A crossbind app runs its page in the system's webview, with no Node.js in it.":
        'Aplikasi Electron dapat tetap memakai Electron dan mengambil kode C++ melalui crossbind sebagai addon Node-API di proses utamanya ([Electron](/guide/electron/)). Aplikasi crossbind menjalankan halamannya di webview sistem, tanpa Node.js di dalamnya.',
    'A small C module for the browser alone may need only Emscripten.':
        'Modul C kecil yang hanya untuk browser mungkin cukup memerlukan Emscripten.',
    'A service your app calls may be simpler than shipping a large native library to every client.':
        'Layanan yang dipanggil aplikasi Anda mungkin lebih sederhana daripada menyertakan pustaka native besar ke setiap klien.',
    'Limits worth knowing': 'Batasan yang perlu diketahui',
    'Browser OPFS needs `useWorker: true`: browsers give synchronous file access only in workers.':
        'OPFS di browser memerlukan `useWorker: true`: browser hanya memberikan akses file sinkron di dalam worker.',
    "Browser multithread builds (`runtime: 'mt'`) need COOP/COEP headers in production. The thread pool has two workers by default; its size is configurable.":
        "Build multithread untuk browser (`runtime: 'mt'`) memerlukan header COOP/COEP di lingkungan produksi. Thread pool berisi dua worker secara default; ukurannya dapat dikonfigurasi.",
    'Edge runtimes such as Cloudflare Workers run single-threaded with an in-memory filesystem: no workers, no OPFS.':
        'Runtime edge seperti Cloudflare Workers berjalan single-thread dengan sistem file di memori: tanpa worker, tanpa OPFS.',
    'Android builds link whole archives: unused code is not dropped there.':
        'Build Android menautkan seluruh arsip: di sana, kode yang tidak digunakan tidak dibuang.',
    'iOS and macOS builds need Xcode on a Mac, and iOS also CocoaPods. Rust for those platforms needs a local cargo. WASI commands need wasmtime on PATH.':
        'Build iOS dan macOS memerlukan Xcode di Mac, dan iOS juga memerlukan CocoaPods. Rust untuk platform tersebut memerlukan cargo lokal. Perintah WASI memerlukan wasmtime di PATH.',
    'crossbind makes no general performance guarantee: speed depends on the workload, the runtime and the data that crosses the native boundary, and a hand-written loop in JIT JavaScript can match the same algorithm in Wasm. [Published comparisons](/compare/) include their method and raw results.':
        'crossbind tidak memberikan jaminan performa umum: kecepatan bergantung pada beban kerja, runtime, dan data yang melintasi batas native, dan perulangan yang ditulis manual dalam JavaScript yang dikompilasi JIT dapat menyamai algoritma yang sama di Wasm. [Perbandingan yang diterbitkan](/compare/) menyertakan metode dan hasil mentahnya.',
    'crossbind 2.0 is in beta: prereleases carry no compatibility guarantee until the first stable release.':
        'crossbind 2.0 masih dalam tahap beta: prarilis tidak membawa jaminan kompatibilitas hingga rilis stabil pertama.',
    'Every option and default is in [Configuration](/reference/config/crossbind-config/), [Runtime API](/reference/js/init-native/) and [CLI](/reference/cli/).':
        'Setiap opsi dan nilai default tercantum di [Konfigurasi](/reference/config/crossbind-config/), [Runtime API](/reference/js/init-native/), dan [CLI](/reference/cli/).',
    'Where to next': 'Langkah selanjutnya',
    '[Quick start](/guide/quick-start/): from an empty folder to a running app.':
        '[Mulai cepat](/guide/quick-start/): dari folder kosong hingga aplikasi yang berjalan.',
    '[Tutorial](/tutorial/): short steps that run in your browser, with nothing to install.':
        '[Tutorial](/tutorial/): langkah-langkah singkat yang berjalan di browser Anda, tanpa perlu menginstal apa pun.',
    '[C++](/guide/cpp/): the rules your headers follow, and the type table.':
        '[C++](/guide/cpp/): aturan yang diikuti file header Anda, dan tabel tipe.',
    '[Troubleshooting](/guide/troubleshooting/): the most common errors and their fixes.':
        '[Pemecahan masalah](/guide/troubleshooting/): kesalahan yang paling umum dan cara memperbaikinya.',
    Guide: 'Panduan',
    Platform: 'Platform',
};
