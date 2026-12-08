// The guide's "Edge" page (src/guide/pages/edge.js) in Indonesian, keyed by its English.
export default {
    Edge: 'Edge',
    'Run C++ in Cloudflare Workers, or as a WASI HTTP component under wasmtime serve, Spin or wasmCloud.':
        'Jalankan C++ di Cloudflare Workers, atau sebagai komponen WASI HTTP dengan wasmtime serve, Spin, atau wasmCloud.',
    'Two builds reach the edge. `-e edge` makes a single-threaded WebAssembly module and loader for a Cloudflare Worker. `-e http` makes a WASI HTTP component, a C++ request handler with no JavaScript, for `wasmtime serve`, Spin and wasmCloud.':
        'Dua build menjangkau edge. `-e edge` menghasilkan modul WebAssembly single-thread dan pemuat (loader) untuk Cloudflare Worker. `-e http` menghasilkan komponen WASI HTTP, handler permintaan C++ tanpa JavaScript, untuk `wasmtime serve`, Spin, dan wasmCloud.',
    'Cloudflare Workers': 'Cloudflare Workers',
    'Workers run JavaScript in V8 isolates, with no Web Workers and no `SharedArrayBuffer`, and there is no bundler plugin: the Worker imports the build output itself. Install the CLI and name the project, which names the output files:':
        'Workers menjalankan JavaScript di isolate V8, tanpa Web Worker dan tanpa `SharedArrayBuffer`, dan tidak ada plugin bundler: Worker sendiri yang mengimpor hasil build. Instal CLI dan beri nama proyek, yang menentukan nama file hasil build:',
    'Without a bundler, the build binds every `.h` file in `src/native`, so a library is reached through a header of your own. Build; the loader and its wasm land in `dist`:':
        'Tanpa bundler, build membuat setiap file `.h` di `src/native` tersedia di JavaScript, sehingga pustaka dijangkau melalui file header milik Anda sendiri. Lalu bangun; pemuat dan file wasm miliknya masuk ke `dist`:',
    '`Native` is a class in `src/native/native.h`. Workers cannot compile WebAssembly from bytes, so the Worker imports the `.wasm` as a module and `getWasmFunction` ([Runtime API](/guide/runtime-api/#options)) hands it to the loader. `initNative()` starts once per isolate.':
        '`Native` adalah kelas di `src/native/native.h`. Workers tidak dapat mengompilasi WebAssembly dari byte, sehingga Worker mengimpor `.wasm` sebagai modul dan `getWasmFunction` ([Runtime API](/guide/runtime-api/#options)) menyerahkannya ke pemuat. `initNative()` dimulai sekali per isolate.',
    "Start it in the handler, not with a top-level `await`: Workers forbid random numbers in global scope, and Rust's standard library asks for some as the module starts. The build also writes `dist/edge/wasm.mjs`, which does both imports and exports `initNative` and every bound name; a package publishes it as its edge entry ([Publishing packages](/guide/publishing/#package-types)).":
        'Mulai di dalam handler, bukan dengan `await` tingkat atas: Workers melarang angka acak di cakupan global, dan pustaka (library) standar Rust meminta beberapa angka acak saat modul dimulai. Build juga menulis `dist/edge/wasm.mjs`, yang melakukan kedua impor tersebut dan mengekspor `initNative` serta setiap nama yang tersedia di JavaScript; paket (package) menerbitkannya sebagai entri edge ([Menerbitkan paket](/guide/publishing/#package-types)).',
    'Wrangler bundles the `.wasm` import with no extra rules:':
        'Wrangler membundel impor `.wasm` tanpa aturan tambahan:',
    'To start from a working Worker instead, `{create} -- {worker} Cloud "Cloudflare Worker"` scaffolds one.':
        'Untuk memulai dari Worker yang sudah berfungsi, `{create} -- {worker} Cloud "Cloudflare Worker"` akan membuatkannya untuk Anda.',
    Limits: 'Batasan',
    '**Single-threaded only.** `-r mt` and `useWorker` need Web Workers, which an isolate does not have.':
        '**Hanya single-thread.** `-r mt` dan `useWorker` memerlukan Web Worker, yang tidak dimiliki isolate.',
    '**Files live in memory.** `m.FS` keeps them only as long as the isolate, and there is no OPFS. Keep durable data in a store such as R2 or KV and pass it in from JavaScript.':
        '**File berada di memori.** `m.FS` menyimpannya hanya selama isolate hidup, dan tidak ada OPFS. Simpan data yang perlu bertahan di penyimpanan seperti R2 atau KV, lalu teruskan dari JavaScript.',
    '**No header constants.** `#define` and `const` values bind only for names an app imports, and a Worker imports no header.':
        '**Tanpa konstanta file header.** Nilai `#define` dan `const` hanya tersedia di JavaScript untuk nama yang diimpor aplikasi, dan Worker tidak mengimpor file header apa pun.',
    "**Platform caps.** A free Worker gets 10 ms of CPU per request, and every plan caps a Worker's size; check your `.wasm` against yours.":
        '**Batas platform.** Worker gratis mendapatkan 10 ms CPU per permintaan, dan setiap paket langganan membatasi ukuran Worker; periksa ukuran `.wasm` Anda terhadap batas paket langganan Anda.',
    'WASI HTTP components': 'Komponen WASI HTTP',
    '`-e http` links your C++ into a component that exports `wasi:http/handler@0.3.0` (the `wasi:http/service` world). There is no `main()` and no JavaScript: `src/native` defines the one function `<crossbind/http.h>` declares, and the host calls it for each request.':
        '`-e http` menautkan C++ Anda ke dalam komponen yang mengekspor `wasi:http/handler@0.3.0` (world `wasi:http/service`). Tidak ada `main()` dan tidak ada JavaScript: `src/native` mendefinisikan satu fungsi yang dideklarasikan `<crossbind/http.h>`, dan host memanggilnya untuk setiap permintaan.',
    'Spin 4 serves the same file from a manifest, with `spin up`:':
        'Spin 4 menyajikan file yang sama dari manifes, dengan `spin up`:',
    "wasmCloud's `wash dev` takes it as `build.component_path` in `.wash/config.yaml`. The build compiles like a [WASI command](/guide/executables/#wasi), and libraries link from their `-wasi` packages.":
        '`wash dev` dari wasmCloud menerimanya sebagai `build.component_path` di `.wash/config.yaml`. Build ini dikompilasi seperti [perintah WASI](/guide/executables/#wasi), dan pustaka ditautkan dari paket `-wasi` miliknya.',
    '`Request` carries `method`, `authority`, `path` and `query` as the client sent them, `headers` with lowercase names, and `body`, read whole before `handle` runs. `Response` is `status` (200 unless set), `headers` and `body`.':
        '`Request` membawa `method`, `authority`, `path`, dan `query` seperti yang dikirim klien, `headers` dengan nama berhuruf kecil, dan `body`, yang dibaca utuh sebelum `handle` berjalan. `Response` terdiri atas `status` (200 kecuali diatur), `headers`, dan `body`.',
    'An exception out of `handle` answers 500 and logs `crossbind: <method> <path> threw: <what>` to stderr.':
        'Pengecualian (exception) yang keluar dari `handle` menghasilkan jawaban 500 dan menulis log `crossbind: <method> <path> threw: <what>` ke stderr.',
    'A host can reuse one instance for many requests, so static state outlives a request. Calls of `handle` never overlap, but one can run while an earlier response body is still being written.':
        'Host dapat memakai ulang satu instans untuk banyak permintaan, sehingga state statis bertahan lebih lama daripada satu permintaan. Panggilan `handle` tidak pernah tumpang tindih, tetapi satu panggilan dapat berjalan selagi isi respons sebelumnya masih ditulis.',
    'Each request runs on a 1 MiB stack of its own; `-Wl,-z,stack-size=<bytes>` in `binary.wasiFlags` changes it.':
        'Setiap permintaan berjalan di stack 1 MiB miliknya sendiri; `-Wl,-z,stack-size=<bytes>` di `binary.wasiFlags` mengubah ukurannya.',
    'Not there yet: outgoing requests (`wasi:http/client`), streamed request and response bodies, trailers, threads, Rust, and the data files and environment of dependencies such as PROJ, GDAL and OpenSSL, which no host passes to a component. The component also imports the `wasi:cli` environment, exit and terminal interfaces, so a host that offers only the `wasi:http/service` imports rejects it.':
        'Belum tersedia: permintaan keluar (`wasi:http/client`), isi permintaan dan respons secara streaming, trailer, thread, Rust, serta file data dan lingkungan dari dependensi seperti PROJ, GDAL, dan OpenSSL, yang tidak diteruskan host mana pun ke komponen. Komponen ini juga mengimpor antarmuka environment, exit, dan terminal dari `wasi:cli`, sehingga host yang hanya menawarkan impor `wasi:http/service` akan menolaknya.',
    '[examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker) is a complete Worker; [e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http) builds a component and tests it under `wasmtime serve` and Spin.':
        '[examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker) adalah Worker lengkap; [e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http) membangun komponen dan mengujinya dengan `wasmtime serve` dan Spin.',
};
