// The guide's "Browser" page (src/guide/pages/browser.js) in Indonesian, keyed by its English.
export default {
    Browser: 'Browser',
    'WebAssembly in the browser: setup, a page without a bundler, workers and production hosting.':
        'WebAssembly di browser: penyiapan, halaman tanpa bundler, worker, dan server produksi.',
    'In the browser your C++ runs as WebAssembly behind a JavaScript loader. A [bundler plugin](/reference/extension-options/tools/) turns each header you import into a module and ships the wasm with your bundle; without a bundler, the CLI builds both for a `<script>` tag.':
        'Di browser, C++ Anda berjalan sebagai WebAssembly di balik pemuat (loader) JavaScript. [Plugin bundler](/reference/extension-options/tools/) mengubah setiap file header yang Anda impor menjadi modul dan menyertakan wasm dalam bundel Anda; tanpa bundler, CLI membangun keduanya untuk tag `<script>`.',
    Setup: 'Penyiapan',
    'A browser project needs the plugin for its bundler, a `crossbind.config.js` at the root and a header imported from app code. The scaffolder sets up all three for React, Vue or Svelte on Vite, React on Rspack, or a page with no bundler:':
        'Proyek browser memerlukan plugin untuk bundler yang dipakainya, `crossbind.config.js` di folder akar, dan file header yang diimpor dari kode aplikasi. Generator proyek menyiapkan ketiganya untuk React, Vue, atau Svelte di Vite, React di Rspack, atau halaman tanpa bundler:',
    'In an existing app, add `crossbind()` to your bundler ([Bundler plugins](/reference/extension-options/tools/)) and this config:':
        'Di aplikasi yang sudah ada, tambahkan `crossbind()` ke bundler Anda ([Plugin bundler](/reference/extension-options/tools/)) dan konfigurasi ini:',
    'C++ lives in `src/native`. Import a header and call `initNative()` once:':
        'C++ berada di `src/native`. Impor file header dan panggil `initNative()` sekali:',
    'Calls return promises because the module runs in a Web Worker by default; see [Workers and storage](#runtime).':
        'Panggilan mengembalikan promise karena modul berjalan di Web Worker secara default; lihat [Worker dan penyimpanan](#runtime).',
    'No bundler': 'Tanpa bundler',
    'A static page builds with the CLI and loads the result with a `<script>` tag. Point `paths.output` at the folder you serve and build for the browser:':
        'Halaman statis dibangun dengan CLI dan memuat hasilnya dengan tag `<script>`. Arahkan `paths.output` ke folder yang Anda sajikan, lalu bangun untuk browser:',
    'That writes `dist/my-app-wasm-wasm32-st-release.browser.js` and its `.wasm`. Load the script with a classic `<script>` tag: it defines a global `initNative`. `path` says where the files are, relative to the page.':
        'Perintah itu menulis `dist/my-app-wasm-wasm32-st-release.browser.js` dan file `.wasm` yang menyertainya. Muat skrip tersebut dengan tag `<script>` klasik: skrip itu mendefinisikan `initNative` global. `path` menentukan lokasi file, relatif terhadap halaman.',
    'Without a bundler, the build binds every `.h` file in `src/native`, and a library reaches the page through a header of your own. There is no dev server and no rebuild on save.':
        'Tanpa bundler, build membuat setiap file `.h` di `src/native` tersedia di JavaScript, dan pustaka (library) sampai ke halaman melalui file header milik Anda sendiri. Tidak ada server pengembangan dan tidak ada build ulang saat menyimpan.',
    'Any static server shows the page, as `npx serve` does. Deploy the `dist` folder with it: the page loads its files from there. A multithreaded build (`-r mt`) also needs the [isolation headers](/guide/threads/#coop-coep), which `serve` takes from a `serve.json` in the folder it starts in.':
        'Server statis apa pun dapat menampilkan halaman, seperti `npx serve`. Sebarkan folder `dist` dengan server tersebut: halaman memuat filenya dari sana. Build multithread (`-r mt`) juga memerlukan [header isolasi](/guide/threads/#coop-coep), yang dibaca `serve` dari `serve.json` di folder tempat perintah itu dimulai.',
    'Workers and storage': 'Worker dan penyimpanan',
    "In a browser, `initNative()` starts the module in a Web Worker. The page never blocks on C++, and every call returns a promise, construction included (`await new X()`). Set `dts: 'promise'` in `crossbind.config.js` so the generated types say the same.":
        "Di browser, `initNative()` memulai modul di Web Worker. Halaman tidak pernah terblokir oleh C++, dan setiap panggilan mengembalikan promise, termasuk pembuatan objek (`await new X()`). Atur `dts: 'promise'` di `crossbind.config.js` agar tipe yang dihasilkan juga menyatakan hal yang sama.",
    'Pass `useWorker: false` to keep the module on the page thread, where calls return their values directly and a long call blocks the page:':
        'Berikan `useWorker: false` untuk mempertahankan modul di thread halaman, tempat panggilan mengembalikan nilainya secara langsung dan panggilan yang lama memblokir halaman:',
    "Files under `/opfs/<app>/` survive a reload; OPFS needs the worker and is on by default only in `mt` builds. Files under `/memfs/<app>/` last for the session. More in [Files](/guide/files/). `useWorker` and `runtime: 'mt'` are independent choices ([Threads and workers](/guide/threads/)).":
        "File di bawah `/opfs/<app>/` tetap ada setelah halaman dimuat ulang; OPFS memerlukan worker dan hanya aktif secara default di build `mt`. File di bawah `/memfs/<app>/` bertahan selama sesi berlangsung. Selengkapnya di [File](/guide/files/). `useWorker` dan `runtime: 'mt'` adalah dua pilihan yang saling independen ([Thread dan worker](/guide/threads/)).",
    Development: 'Pengembangan',
    'The first dev start compiles in Docker (or on a [remote runner](/guide/remote-builds/)) and takes a while; later starts reuse the cache in `.crossbind/`. Dev servers build debug, production builds release.':
        'Saat server pengembangan pertama kali dijalankan, kompilasi berlangsung di Docker (atau di [runner jarak jauh](/guide/remote-builds/)) dan memakan waktu cukup lama; saat berikutnya, cache di `.crossbind/` dipakai ulang. Server pengembangan menghasilkan build debug; build produksi menghasilkan build rilis.',
    'Saving a header, a C++ source or a `.rs` file in `src/native` rebuilds and reloads the page. The Vite and webpack dev servers, and `vite preview`, send the COOP/COEP headers, so a multithreaded build runs locally.':
        'Menyimpan file header, file sumber C++, atau file `.rs` di `src/native` akan membangun ulang dan memuat ulang halaman. Server pengembangan Vite dan webpack, serta `vite preview`, mengirim header COOP/COEP, sehingga build multithread dapat berjalan secara lokal.',
    'Production build': 'Build produksi',
    "A production build (`vite build`, `rspack build` or webpack) writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` to the output folder. Deploy them with the bundle. They load from Vite's `base` or webpack's `output.publicPath`, so an app on a sub-path finds them.":
        'Build produksi (`vite build`, `rspack build`, atau webpack) menulis `crossbind.js`, `crossbind.wasm`, dan, jika memakai [file data](/guide/data-files/), `crossbind.data.txt` ke folder keluaran. Sebarkan file tersebut bersama bundel. File tersebut dimuat dari `base` milik Vite atau `output.publicPath` milik webpack, sehingga aplikasi di sub-jalur tetap dapat menemukannya.',
    "A single-threaded build needs no special headers. A `runtime: 'mt'` build needs `SharedArrayBuffer`, which browsers enable only on a cross-origin isolated page, so the production host has to send:":
        "Build single-thread tidak memerlukan header khusus. Build `runtime: 'mt'` memerlukan `SharedArrayBuffer`, yang hanya diaktifkan browser pada halaman yang terisolasi lintas origin (cross-origin isolated), sehingga server produksi harus mengirim:",
    'Without them the module fails to start; `crossOriginIsolated` must be `true` in the console of the deployed page. [Threads and workers](/guide/threads/#coop-coep) shows how each host sends them. GitHub Pages cannot, so a multithreaded build does not run there.':
        'Tanpa header tersebut, modul gagal dimulai; `crossOriginIsolated` harus bernilai `true` di konsol halaman yang sudah disebarkan. [Thread dan worker](/guide/threads/#coop-coep) menunjukkan cara setiap server mengirimkannya. GitHub Pages tidak dapat melakukannya, sehingga build multithread tidak berjalan di sana.',
    Limits: 'Batasan',
    '**Next.js** has no example or test in the repository, and the webpack plugin does not run under Turbopack.':
        '**Next.js** tidak memiliki contoh atau pengujian di repositori, dan plugin webpack tidak berjalan di Turbopack.',
    '**COEP in development.** The dev servers send `Cross-Origin-Embedder-Policy: require-corp` for every build, single-threaded too, so a cross-origin image or script without a `Cross-Origin-Resource-Policy` header fails to load in dev but not in production.':
        '**COEP saat pengembangan.** Server pengembangan mengirim `Cross-Origin-Embedder-Policy: require-corp` untuk setiap build, termasuk build single-thread, sehingga gambar atau skrip lintas origin tanpa header `Cross-Origin-Resource-Policy` gagal dimuat saat pengembangan, tetapi tidak di produksi.',
    '**Synchronous callbacks into page code** do not cross the worker: design them as promise round-trips, or set `useWorker: false`.':
        '**Callback sinkron ke kode halaman** tidak dapat melintasi worker: rancang sebagai perjalanan bolak-balik berbasis promise, atau atur `useWorker: false`.',
    'Complete apps, each also a scaffolder template: [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite), [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite), [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack) and [web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla).':
        'Aplikasi lengkap, masing-masing juga merupakan templat generator proyek: [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite), [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite), [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack), dan [web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla).',
};
