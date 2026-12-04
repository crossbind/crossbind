// The guide's "Runtime API" page (src/guide/pages/runtime-api.js) in Indonesian, keyed by its English.
export default {
    'Runtime API': 'Runtime API',
    'initNative(opts) in full: where it comes from, every option it takes, and the module it resolves to.':
        'initNative(opts) selengkapnya: asalnya, setiap opsi yang diterimanya, dan modul yang dihasilkannya.',
    "`initNative()` starts the native runtime and resolves to the module. Every generated module exports it, and one call serves every native import of the app. Its options are runtime choices: `crossbind.config.js` does not reach it, apart from the build's `env`.":
        '`initNative()` memulai runtime native dan menghasilkan modul. Setiap modul yang dihasilkan mengekspor fungsi ini, dan satu panggilan melayani setiap impor native di aplikasi. Opsinya merupakan pilihan saat runtime: `crossbind.config.js` tidak menjangkaunya, kecuali `env` dari build.',
    'The 30-second model': 'Model 30 detik',
    'At build time, `crossbind build` (or your bundler plugin) compiles the native code as `crossbind.config.js` says. At run time, your app calls `initNative()` once; when it resolves, every binding is ready.':
        'Saat build, `crossbind build` (atau plugin bundler Anda) mengompilasi kode native sesuai `crossbind.config.js`. Saat runtime, aplikasi Anda memanggil `initNative()` sekali; setelah selesai, setiap binding siap dipakai.',
    'Named imports are `null` until the promise resolves. A module imported after the runtime started is bound as soon as it loads.':
        'Impor bernama bernilai `null` sampai promise tersebut selesai. Modul yang diimpor setelah runtime dimulai langsung tersedia di JavaScript begitu dimuat.',
    'Where it comes from': 'Dari mana asalnya',
    'With a bundler plugin, import it from any header, `.rs` file, `cargo:` crate or `conan:` header you already import: they all export the same function. The first call starts the runtime and binds every imported module. Later calls resolve to the same module and ignore their options.':
        'Dengan plugin bundler, impor fungsi ini dari file header, file `.rs`, crate `cargo:`, atau file header `conan:` mana pun yang sudah Anda impor: semuanya mengekspor fungsi yang sama. Panggilan pertama memulai runtime dan menyediakan setiap modul yang diimpor di JavaScript. Panggilan berikutnya menghasilkan modul yang sama dan mengabaikan opsinya.',
    'Without a bundler, import the built loader from the output folder (`paths.output`, `dist` here) and call its default export. Node.js and edge builds also write an ES module per runtime that exports `initNative` and every bound name: `node/wasm.mjs`, `node/napi.mjs` and `edge/wasm.mjs`. On a plain page, a `<script>` tag with the browser loader defines a global `initNative`.':
        'Tanpa bundler, impor pemuat (loader) hasil build dari folder keluaran (`paths.output`, di sini `dist`) dan panggil ekspor default pemuat tersebut. Build Node.js dan edge juga menulis modul ES per runtime yang mengekspor `initNative` dan setiap nama yang tersedia di JavaScript: `node/wasm.mjs`, `node/napi.mjs`, dan `edge/wasm.mjs`. Di halaman biasa, tag `<script>` dengan pemuat browser mendefinisikan `initNative` global.',
    Options: 'Opsi',
    'The wasm runtimes (browser, Node.js and edge) take the same options with different defaults. A runtime ignores an option it has no use for.':
        'Runtime wasm (browser, Node.js, dan edge) menerima opsi yang sama dengan nilai default yang berbeda. Runtime mengabaikan opsi yang tidak dibutuhkannya.',
    'Browser: runs the module in a Web Worker, so every call returns a promise ([worker mode](#worker)). OPFS needs it.':
        'Browser: menjalankan modul di Web Worker, sehingga setiap panggilan mengembalikan promise ([mode worker](#worker)). OPFS memerlukannya.',
    '`true` where `Worker` exists, as in every browser': '`true` jika `Worker` tersedia, seperti di semua browser',
    'Browser, worker mode: the script the worker starts from.': 'Browser, mode worker: skrip tempat worker dimulai.',
    'the loader script': 'skrip pemuat',
    'Browser: mounts the Origin Private File System at `/opfs`, inside the worker only. See [Files](/guide/filesystem/).':
        'Browser: memasang Origin Private File System di `/opfs`, hanya di dalam worker. Lihat [File](/guide/filesystem/).',
    '`true` in an `mt` browser build, `false` in an `st` one': '`true` di build browser `mt`, `false` di build `st`',
    "Environment variables of the native process, merged over the build's. `_CROSSBIND_DATA_PATH_` in a value becomes the data folder.":
        'Variabel lingkungan proses native, digabungkan di atas variabel milik build. `_CROSSBIND_DATA_PATH_` di dalam sebuah nilai menjadi folder data.',
    "the build's `env`": '`env` milik build',
    'Receives each line the C++ writes to stdout.': 'Menerima setiap baris yang ditulis C++ ke stdout.',
    '`console.debug` with a `wasm stdout:` prefix': '`console.debug` dengan awalan `wasm stdout:`',
    'Receives each line written to stderr.': 'Menerima setiap baris yang ditulis ke stderr.',
    '`console.error` with a `wasm stderr:` prefix': '`console.error` dengan awalan `wasm stderr:`',
    'Runs once the runtime is ready, before the promise resolves.':
        'Berjalan begitu runtime siap, sebelum promise selesai.',
    'Instantiates a module you already hold instead of fetching the `.wasm`. Edge runtimes need it; `dist/edge/wasm.mjs` passes it for you.':
        'Membuat instans dari modul yang sudah Anda pegang, alih-alih mengambil `.wasm`. Runtime edge memerlukannya; `dist/edge/wasm.mjs` memberikannya untuk Anda.',
    'Where the loader finds its `.wasm`, data and worker files: a URL, a root path or a path relative to the page.':
        'Tempat pemuat menemukan file `.wasm`, data, dan worker: URL, jalur dari akar, atau jalur yang relatif terhadap halaman.',
    "the bundler's base; `/` on a plain page; the loader's folder in Node.js":
        'base milik bundler; `/` di halaman biasa; folder pemuat di Node.js',
    'File names under `path`. A bundler plugin sets them itself and ignores yours.':
        'Nama file di bawah `path`. Plugin bundler mengaturnya sendiri dan mengabaikan nilai Anda.',
    "the build's file names": 'nama file dari build',
    'Function options do not cross into a worker': 'Opsi fungsi tidak dapat melintas ke worker',
    'With `useWorker: true`, `logHandler`, `errorHandler`, `onRuntimeInitialized` and `getWasmFunction` are ignored: a function cannot be sent to a worker, so the worker logs with the default prefixes. Pass `useWorker: false` when you need them.':
        'Dengan `useWorker: true`, `logHandler`, `errorHandler`, `onRuntimeInitialized`, dan `getWasmFunction` diabaikan: fungsi tidak dapat dikirim ke worker, sehingga worker mencatat log dengan awalan default. Berikan `useWorker: false` jika Anda memerlukannya.',
    'A Node-API addon (`-e node` on a desktop platform) takes three options:':
        'Addon Node-API (`-e node` di platform desktop) menerima tiga opsi:',
    "Environment variables. A value passed here replaces the process's own; a value from the build never does.":
        'Variabel lingkungan. Nilai yang diberikan di sini menggantikan nilai milik proses; nilai dari build tidak pernah menggantikannya.',
    'Where the addon is.': 'Lokasi addon.',
    'next to the loader, or in its platform package': 'di samping pemuat, atau di paket platformnya',
    'The data folder. It cannot change once the addon has started.':
        'Folder data. Tidak dapat diubah setelah addon dimulai.',
    '`data/` next to the loader': '`data/` di samping pemuat',
    "On React Native, `initNative()` takes no options; the build's `env` applies.":
        'Di React Native, `initNative()` tidak menerima opsi; `env` dari build yang berlaku.',
    'The module': 'Modul',
    'The promise resolves to the module: the bound classes, functions, enums and constants (the same values the named imports get), plus these helpers:':
        'Promise tersebut menghasilkan modul: kelas, fungsi, enum, dan konstanta yang tersedia di JavaScript (nilai yang sama dengan yang diterima impor bernama), ditambah fungsi bantu berikut:',
    'Returns a bound `std::vector` as an array. Every runtime.':
        'Mengembalikan `std::vector` yang tersedia di JavaScript sebagai larik (array). Semua runtime.',
    'Returns an array as a bound vector; takes the class or its name. Every runtime.':
        'Mengembalikan larik sebagai vector yang tersedia di JavaScript; menerima kelas atau nama kelasnya. Semua runtime.',
    'The Emscripten virtual filesystem, in memory on the edge. Wasm builds only: browser, Node.js and edge.':
        'Sistem file virtual Emscripten, di memori pada edge. Khusus build wasm: browser, Node.js, dan edge.',
    'A file as a `Uint8Array`; a recursive `[{ path, size }]` listing. Browser and Node.js wasm builds.':
        'Sebuah file sebagai `Uint8Array`; daftar rekursif `[{ path, size }]`. Build wasm browser dan Node.js.',
    'OPFS and in-memory mounts, and files the user picked; see [Files](/guide/filesystem/). Browser only.':
        'Pemasangan OPFS dan di memori, serta file yang dipilih pengguna; lihat [File](/guide/filesystem/). Khusus browser.',
    'Where C++ takes a `std::vector`, a plain array converts on every call in worker mode. Elsewhere it converts only for functions and constructors, so pass `toVector(...)` to a method.':
        'Jika C++ menerima `std::vector`, larik biasa dikonversi pada setiap panggilan dalam mode worker. Di luar mode itu, larik hanya dikonversi untuk fungsi dan konstruktor, jadi berikan `toVector(...)` ke metode.',
    'A module that binds a pointer also exports the pointer helpers (`cstring`, `allocBuffer`, `readBuffer` and the rest); see [C++](/guide/bindings/#pointers). Every header module also exports `AllSymbols`, the started module itself; importing it binds every function of that header.':
        'Modul yang menyediakan pointer di JavaScript juga mengekspor fungsi bantu pointer (`cstring`, `allocBuffer`, `readBuffer`, dan lainnya); lihat [C++](/guide/bindings/#pointers). Setiap modul file header juga mengekspor `AllSymbols`, yaitu modul yang sudah dimulai itu sendiri; mengimpornya menyediakan setiap fungsi file header tersebut di JavaScript.',
    'A C++ exception thrown by a call reaches JavaScript as an `Error`; see [Exceptions](/guide/bindings/#exceptions).':
        'Pengecualian (exception) C++ yang dilempar oleh sebuah panggilan sampai ke JavaScript sebagai `Error`; lihat [Pengecualian](/guide/bindings/#exceptions).',
    'Worker mode': 'Mode worker',
    'In a browser the module runs in a Web Worker unless you pass `useWorker: false`. Every call, every `new` and every value you read, constants and fields included, then returns a promise:':
        'Di browser, modul berjalan di Web Worker kecuali Anda memberikan `useWorker: false`. Dalam mode ini, setiap panggilan, setiap `new`, dan setiap nilai yang Anda baca, termasuk konstanta dan bidang (field), mengembalikan promise:',
    'useWorker: false': 'useWorker: false',
    'useWorker: true': 'useWorker: true',
    'A call returns': 'Panggilan mengembalikan',
    'the value': 'nilainya',
    'a promise of it': 'promise berisi nilainya',
    '`new X(...)` returns': '`new X(...)` mengembalikan',
    'the instance': 'instansnya',
    'a promise: write `await new X(...)`': 'promise: tulis `await new X(...)`',
    'A returned `std::vector`': '`std::vector` yang dikembalikan',
    'a vector object': 'objek vector',
    'a plain array': 'larik biasa',
    'A JavaScript function passed to C++': 'Fungsi JavaScript yang diberikan ke C++',
    works: 'berfungsi',
    'cannot cross into the worker': 'tidak dapat melintas ke worker',
    'Function options of `initNative`': 'Opsi fungsi pada `initNative`',
    apply: 'berlaku',
    ignored: 'diabaikan',
    'A path under `/opfs`': 'Jalur di bawah `/opfs`',
    throws: 'melempar kesalahan',
    'works while `fs.opfs` is on and the browser supports OPFS':
        'berfungsi selama `fs.opfs` aktif dan browser mendukung OPFS',
    "Set `dts: 'promise'` in `crossbind.config.js` so the generated types return promises too.":
        "Atur `dts: 'promise'` di `crossbind.config.js` agar tipe yang dihasilkan juga mengembalikan promise.",
    '`initNative.terminate()` stops the worker, and the calls it has not answered reject with an `AbortError`: that is how a page stops a call that is still running. The next `initNative()` starts a fresh one.':
        '`initNative.terminate()` menghentikan worker, dan panggilan yang belum dijawabnya ditolak dengan `AbortError`: begitulah cara halaman menghentikan panggilan yang masih berjalan. `initNative()` berikutnya memulai worker baru.',
    'Logging and environment': 'Pencatatan log dan lingkungan',
    'By default, stdout lines go to `console.debug` and stderr lines to `console.error`, prefixed `wasm stdout:` and `wasm stderr:`. To send them to your own logger, keep the module on the page thread:':
        'Secara default, baris stdout dikirim ke `console.debug` dan baris stderr ke `console.error`, dengan awalan `wasm stdout:` dan `wasm stderr:`. Untuk mengirimnya ke logger Anda sendiri, pertahankan modul di thread halaman:',
    'Runtime `env` values are strings, merged over the `env` the build declares in `targetSpecs` ([Data files](/guide/assets/#env)). `_CROSSBIND_DATA_PATH_` in a value becomes the data folder: `/crossbind` in the browser and on the edge, `data/` next to the loader in Node.js.':
        'Nilai `env` runtime berupa string, digabungkan di atas `env` yang dideklarasikan build di `targetSpecs` ([File data](/guide/assets/#env)). `_CROSSBIND_DATA_PATH_` di dalam sebuah nilai menjadi folder data: `/crossbind` di browser dan di edge, `data/` di samping pemuat di Node.js.',
    'Object lifetime': 'Masa hidup objek',
    'A C++ object is freed when the garbage collector reclaims its handle, at a time you do not control. That holds in the browser, in Node.js and in React Native 0.88 and later. `.delete()` frees it at once: call it when an object holds a file, a socket or a lot of memory, and on objects made in a loop. On React Native before 0.88, `.delete()` is the only way.':
        'Objek C++ dibebaskan saat pengumpul sampah (garbage collector) mengambil kembali handel objek tersebut, pada waktu yang tidak Anda kendalikan. Hal ini berlaku di browser, di Node.js, dan di React Native 0.88 atau yang lebih baru. `.delete()` langsung membebaskannya: panggil saat objek menyimpan file, soket, atau banyak memori, dan pada objek yang dibuat dalam perulangan. Di React Native sebelum 0.88, `.delete()` adalah satu-satunya cara.',
    "An object or memory a library returns through a raw pointer stays the library's: free it with the library's own function.":
        'Objek atau memori yang dikembalikan pustaka (library) melalui pointer mentah tetap menjadi milik pustaka tersebut: bebaskan dengan fungsi milik pustaka itu sendiri.',
    'In browser and Node.js wasm builds, `initNative.terminate()` drops the module (and stops the worker in worker mode), so the next `initNative()` starts a new one. A Node-API addon cannot be unloaded: the next call resolves the same module, its native state intact.':
        'Di build wasm browser dan Node.js, `initNative.terminate()` membuang modul (dan menghentikan worker dalam mode worker), sehingga `initNative()` berikutnya memulai modul baru. Addon Node-API tidak dapat dilepas dari memori: panggilan berikutnya menghasilkan modul yang sama, dengan status native yang tetap utuh.',
    TypeScript: 'TypeScript',
    'crossbind writes declarations for every native import under `.crossbind/types/`, `.crossbind/rust-crates/types/` and `.crossbind/conan/types/`. Install the shared config and extend it once (TypeScript 5.5 or later):':
        'crossbind menulis deklarasi untuk setiap impor native di bawah `.crossbind/types/`, `.crossbind/rust-crates/types/`, dan `.crossbind/conan/types/`. Instal konfigurasi bersama, lalu perluas konfigurasi tersebut sekali (TypeScript 5.5 atau yang lebih baru):',
    "From a C++ header, classes get typed constructors, fields and methods; other names are `any`, and `initNative` returns `Promise<unknown>`. In worker mode, set `dts: 'promise'` so every generated return type is a `Promise`. Constructors stay typed as synchronous, since TypeScript has no async constructor: write `await new X()` anyway.":
        "Dari file header C++, kelas mendapatkan konstruktor, bidang, dan metode yang bertipe; nama lain bertipe `any`, dan `initNative` mengembalikan `Promise<unknown>`. Dalam mode worker, atur `dts: 'promise'` agar setiap tipe kembalian yang dihasilkan berupa `Promise`. Konstruktor tetap bertipe sinkron, karena TypeScript tidak memiliki konstruktor async: tetap tulis `await new X()`.",
    'Common pitfalls': 'Jebakan umum',
    '`useWorker: true` in `crossbind.config.js` does nothing: runtime options go to `initNative()`.':
        '`useWorker: true` di `crossbind.config.js` tidak berpengaruh apa pun: opsi runtime diberikan ke `initNative()`.',
    '`x.method is not a function` in a browser usually means a `new X()` whose promise was never awaited.':
        '`x.method is not a function` di browser biasanya berarti promise dari `new X()` tidak pernah ditunggu.',
    "`m.GDALVersionInfo is not a function` (or `crossbind: GDALVersionInfo is not bound in the native module` in a worker): a function of a dependency's header you reach only through the module needs a named import too; see [What a library header binds](/guide/bindings/#imports).":
        '`m.GDALVersionInfo is not a function` (atau `crossbind: GDALVersionInfo is not bound in the native module` di worker): fungsi dari file header dependensi yang hanya Anda jangkau melalui modul juga memerlukan impor bernama; lihat [Apa yang disediakan file header pustaka](/guide/bindings/#imports).',
    'Mounting `/opfs/...` from the page thread throws, and so does any `/opfs` path while `fs.opfs` is off.':
        'Memasang `/opfs/...` dari thread halaman akan melempar kesalahan, begitu pula jalur `/opfs` apa pun selama `fs.opfs` nonaktif.',
    "`runtime: 'mt'` works in the dev server but fails in production when the host does not send the COOP/COEP headers; see [Threads and workers](/guide/threading/).":
        "`runtime: 'mt'` berjalan di server pengembangan tetapi gagal di produksi jika server tidak mengirim header COOP/COEP; lihat [Thread dan worker](/guide/threading/).",
    'Edge runtimes have no Web Workers: no `useWorker`, no OPFS and no `mt`.':
        'Runtime edge tidak memiliki Web Worker: tanpa `useWorker`, tanpa OPFS, dan tanpa `mt`.',
    'Full reference: [init.md](https://github.com/crossbind/crossbind/blob/main/docs/api/init.md) and [lifecycle-and-types.md](https://github.com/crossbind/crossbind/blob/main/docs/api/lifecycle-and-types.md).':
        'Referensi lengkap: [init.md](https://github.com/crossbind/crossbind/blob/main/docs/api/init.md) dan [lifecycle-and-types.md](https://github.com/crossbind/crossbind/blob/main/docs/api/lifecycle-and-types.md).',
};
