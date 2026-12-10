// The guide's "Vite" page (src/guide/pages/vite.js) in Indonesian, keyed by its English.
export default {
    Vite: 'Vite',
    "Add crossbind to a Vite project: crossbind() beside your framework's plugin, a dev server that rebuilds the wasm, and a build that ships it.":
        'Tambahkan crossbind ke proyek Vite: crossbind() di samping plugin framework Anda, server pengembangan yang membangun ulang wasm, dan build yang menyertakannya.',
    "`crossbind()` in Vite's plugins turns each header and `.rs` file you import into a module. `vite` rebuilds the wasm when a native file changes and reloads the page, and `vite build` puts it beside your bundle. React, Vue, Svelte, Solid and Preact need nothing beyond their own plugin.":
        '`crossbind()` di daftar plugin Vite mengubah setiap file header dan file `.rs` yang Anda impor menjadi modul. `vite` membangun ulang wasm saat file native berubah dan memuat ulang halaman, dan `vite build` menempatkan wasm di samping bundel Anda. React, Vue, Svelte, Solid, dan Preact tidak memerlukan apa pun selain plugin masing-masing.',
    'Set up': 'Penyiapan',
    "Add `crossbind()` to the plugins, beside your framework's:":
        'Tambahkan `crossbind()` ke daftar plugin, di samping plugin framework Anda:',
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        'Bagian proyek lainnya, yaitu `crossbind.config.js`, kode C++ di `src/native`, dan file header yang diimpor halaman, sama untuk setiap bundler: lihat [Browser](/guide/browser/#setup).',
    'Develop and build': 'Mengembangkan dan membangun',
    'The plugin:': 'Plugin ini:',
    'sends `Cross-Origin-Opener-Policy` and `Cross-Origin-Embedder-Policy` from the dev server and from `vite preview`, so a multithreaded build runs with no server config of yours;':
        'mengirim `Cross-Origin-Opener-Policy` dan `Cross-Origin-Embedder-Policy` dari server pengembangan dan dari `vite preview`, sehingga build multithread berjalan tanpa konfigurasi server dari Anda;',
    'watches the native sources, `paths.native` (`src/native` unless set): saving a `.cpp`, `.h` or `.rs` file there rebuilds the wasm and reloads the page;':
        'memantau kode sumber native, `paths.native` (`src/native` kecuali diatur): menyimpan file `.cpp`, `.h`, atau `.rs` di sana akan membangun ulang wasm dan memuat ulang halaman;',
    'serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt` from the newest build;':
        'menyajikan `/crossbind.js`, `/crossbind.wasm`, dan `/crossbind.data.txt` dari build terbaru;',
    "loads them from Vite's `base`, so a build with `--base /app/` runs from `/app/`.":
        'memuatnya dari `base` milik Vite, sehingga build dengan `--base /app/` berjalan dari `/app/`.',
    '`crossbind app dev` and `crossbind app build` run Vite as well, to make an app of the page: see [Apps](/guide/apps/).':
        '`crossbind app dev` dan `crossbind app build` juga menjalankan Vite, untuk membuat aplikasi dari halaman: lihat [Aplikasi](/guide/apps/).',
    'Threads in production': 'Thread di produksi',
    "The plugin sends the isolation headers from the dev server and `vite preview` alone. A multithreaded build (`target.runtime: 'mt'`) runs in `vite preview` and fails on a host that does not send them, with nothing in the build's output to warn you: set them on the host, as [Threads and workers](/guide/threads/#coop-coep) shows for each. A single-threaded build needs none.":
        "Plugin hanya mengirim header isolasi dari server pengembangan dan `vite preview`. Build multithread (`target.runtime: 'mt'`) berjalan di `vite preview` dan gagal di host yang tidak mengirimkannya, tanpa peringatan apa pun di keluaran build: atur header tersebut di host, seperti yang ditunjukkan [Thread dan worker](/guide/threads/#coop-coep) untuk setiap host. Build single-thread tidak memerlukannya.",
    'Check it': 'Periksa hasilnya',
    '`npx vite` starts, and the Network tab shows no 404 for `/crossbind.js`, `/crossbind.wasm` or `/crossbind.data.txt`.':
        '`npx vite` berjalan, dan tab “Network” tidak menampilkan 404 untuk `/crossbind.js`, `/crossbind.wasm`, atau `/crossbind.data.txt`.',
    'A call into the C++ returns, after `await initNative()`.':
        'Panggilan ke C++ mengembalikan hasil, setelah `await initNative()`.',
    '`npx vite build` writes `dist/` with the bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx vite build` menulis `dist/` berisi bundel, `crossbind.js`, dan `crossbind.wasm`.',
    '`npx vite preview` serves the build, and a multithreaded page has `crossOriginIsolated === true` in the console.':
        '`npx vite preview` menyajikan hasil build, dan halaman multithread memiliki `crossOriginIsolated === true` di konsol.',
    Pitfalls: 'Jebakan',
    '**Isolation headers of your own.** The plugin already sends them in development and preview: another layer only confuses the next reader of the config.':
        '**Header isolasi milik Anda sendiri.** Plugin sudah mengirimkannya saat pengembangan dan pratinjau: lapisan tambahan hanya membingungkan pembaca konfigurasi berikutnya.',
    "**crossbind's paths in the Vite config.** The plugin reads them from `crossbind.config.js`: change them there.":
        '**Jalur crossbind di konfigurasi Vite.** Plugin membacanya dari `crossbind.config.js`: ubah di sana.',
    "**Another runtime than you meant.** Threads do not run unless `crossbind.config.js` sets `target.runtime: 'mt'`.":
        "**Runtime yang berbeda dari yang Anda maksud.** Thread tidak berjalan kecuali `crossbind.config.js` mengatur `target.runtime: 'mt'`.",
    '**A build error while the page still loads.** The dev server shows the failure in its overlay, and the page runs the last build that worked: `npx vite build` once shows the error in full.':
        '**Kesalahan build selagi halaman tetap dimuat.** Server pengembangan menampilkan kegagalan tersebut di overlay, dan halaman menjalankan build terakhir yang berhasil: menjalankan `npx vite build` sekali akan menampilkan kesalahan secara lengkap.',
    '**No rebuild after a C++ edit.** The dev server watches `paths.native`: if the sources moved out of `src/native`, point it at them.':
        '**Tidak ada build ulang setelah mengedit C++.** Server pengembangan memantau `paths.native`: jika kode sumber dipindahkan dari `src/native`, arahkan pengaturan ini ke lokasi barunya.',
    'Complete projects: [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite) and [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite).':
        'Proyek lengkap: [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite), dan [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite).',
};
