// The guide's "esbuild and Bun" page (src/guide/pages/esbuild-bun.js) in Indonesian, keyed by its English.
export default {
    'esbuild and Bun': 'esbuild dan Bun',
    "Add crossbind to a build script of esbuild's JS API or of Bun.build: crossbind() in the plugins, and the glue written beside the output.":
        'Tambahkan crossbind ke skrip build yang memakai API JS esbuild atau Bun.build: crossbind() di daftar plugin, dan kode perekat yang ditulis di samping keluaran.',
    "esbuild's JS API and `Bun.build` take `crossbind()` in their plugins. Header and `.rs` imports become modules, a `cargo:` import or a dependency's header resolves to its file, and each build writes `crossbind.js` and `crossbind.wasm` beside its output.":
        'API JS esbuild dan `Bun.build` menerima `crossbind()` di daftar plugin keduanya. Impor file header dan `.rs` menjadi modul, hasil resolusi impor `cargo:` atau file header dependensi adalah filenya, dan setiap build menulis `crossbind.js` dan `crossbind.wasm` di samping keluarannya.',
    'Set up': 'Penyiapan',
    'esbuild 0.17 or later takes it through its JS API (`esbuild.build`, `esbuild.context`), with `bundle: true`; its command line alone takes no plugins:':
        'esbuild 0.17 atau yang lebih baru menerimanya melalui API JS (`esbuild.build`, `esbuild.context`), dengan `bundle: true`; baris perintah esbuild saja tidak menerima plugin:',
    'Bun 1.2.22 or later, through `Bun.build`:': 'Bun 1.2.22 atau yang lebih baru, melalui `Bun.build`:',
    "The page loads the glue from the build's `publicPath`, or from the site root: set `publicPath` when `outdir` is served from a subfolder. The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        'Halaman memuat kode perekat dari `publicPath` build, atau dari akar situs: atur `publicPath` jika `outdir` disajikan dari subfolder. Bagian proyek lainnya sama untuk setiap bundler: [Browser](/guide/browser/#setup).',
    "As an app's page": 'Sebagai halaman aplikasi',
    "No config file shows crossbind which script builds the page, so `crossbind.config.js` names it, as `app({ build: ['node', 'build.mjs'] })` or `['bun', 'build.bun.mjs']` ([Apps](/guide/apps/)). The script runs with the app's platform in `CROSSBIND_APP_PLATFORM`, and `crossbind()` builds the app's host and puts the page into the app once the build has written it, beside the build's `outdir`. `crossbind app dev` runs the script anew at each edit and serves the page itself: [The tool](/reference/cli/app/#tool).":
        "Tidak ada file konfigurasi yang memberi tahu crossbind skrip mana yang membangun halaman, sehingga `crossbind.config.js` menyebutkannya, seperti `app({ build: ['node', 'build.mjs'] })` atau `['bun', 'build.bun.mjs']` ([Aplikasi](/guide/apps/)). Skrip berjalan dengan platform aplikasi di `CROSSBIND_APP_PLATFORM`, dan `crossbind()` membangun host aplikasi dan memasukkan halaman ke aplikasi setelah build menulisnya, di samping `outdir` build. `crossbind app dev` menjalankan skrip lagi pada setiap editan dan menyajikan halaman itu sendiri: [Alat](/reference/cli/app/#tool).",
    Threads: 'Thread',
    "esbuild's `serve` sends no headers of yours, so a multithreaded page needs another server in development, any static server that sends the two, as `serve` with a `serve.json`, and the host's headers in production: [Threads and workers](/guide/threads/#coop-coep).":
        '`serve` milik esbuild tidak mengirim header Anda, sehingga halaman multithread memerlukan server lain saat pengembangan, server statis apa pun yang mengirim kedua header tersebut, seperti `serve` dengan `serve.json`, dan header host di produksi: [Thread dan worker](/guide/threads/#coop-coep).',
    'Check it': 'Periksa hasilnya',
    'The build exits 0, and `dist/` holds the bundle, `crossbind.js` and `crossbind.wasm`.':
        'Build keluar dengan kode 0, dan `dist/` berisi bundel, `crossbind.js`, dan `crossbind.wasm`.',
    "Served with the page's `index.html`, the C++ call returns.":
        'Saat disajikan dengan `index.html` halaman, panggilan C++ mengembalikan hasil.',
    Pitfalls: 'Jebakan',
    '**No bundling.** With `bundle: false`, esbuild leaves the header import as it is, and the browser cannot load a header.':
        '**Tanpa bundling.** Dengan `bundle: false`, esbuild membiarkan impor file header apa adanya, dan browser tidak dapat memuat file header.',
    '**Bun before 1.2.22.** The plugin links in `onEnd`, which Bun added in 1.2.22: an older Bun stops the build.':
        '**Bun sebelum 1.2.22.** Plugin menautkan di `onEnd`, yang ditambahkan Bun di 1.2.22: Bun yang lebih lama menghentikan build.',
    '**Watch mode.** `context.watch()` builds again and relinks after a C++ edit; reload the page for the new wasm.':
        '**Mode watch.** `context.watch()` membangun lagi dan menautkan ulang setelah editan C++; muat ulang halaman untuk wasm yang baru.',
};
