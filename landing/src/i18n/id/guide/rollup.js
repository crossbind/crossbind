// The guide's "Rollup" page (src/guide/pages/rollup.js) in Indonesian, keyed by its English.
export default {
    Rollup: 'Rollup',
    'Build a library or a tool with Rollup or Rolldown and crossbind(): headers as modules, a watch of the native sources, and the glue beside the bundle.':
        'Bangun pustaka atau alat dengan Rollup atau Rolldown dan crossbind(): file header sebagai modul, pemantauan kode sumber native, dan kode perekat di samping bundel.',
    "For a library or a tool you bundle with Rollup or Rolldown directly. An app wants [Vite](/guide/vite/) instead, which runs Rollup's plugin hooks, crossbind's among them, with a dev server and the isolation headers.":
        'Untuk pustaka atau alat yang Anda bundel langsung dengan Rollup atau Rolldown. Aplikasi sebaiknya memakai [Vite](/guide/vite/), yang menjalankan hook plugin Rollup, termasuk milik crossbind, dengan server pengembangan dan header isolasi.',
    'Set up': 'Penyiapan',
    'Rolldown takes the same `crossbind()` in `rolldown.config.js`. It resolves packages itself, so it needs no node-resolve plugin.':
        'Rolldown menerima `crossbind()` yang sama di `rolldown.config.js`. Rolldown melakukan resolusi paket sendiri, sehingga tidak memerlukan plugin node-resolve.',
    'What the plugin does': 'Yang dilakukan plugin',
    "Leaves `/crossbind.js`, the glue, out of the bundle, which loads it as it runs, and resolves `cargo:` imports and dependencies' headers to their files.":
        'Mengecualikan `/crossbind.js`, kode perekat, dari bundel, yang memuatnya saat berjalan, dan melakukan resolusi impor `cargo:` serta file header dependensi ke file masing-masing.',
    'Turns each header and `.rs` file into the JavaScript of its bindings.':
        'Mengubah setiap file header dan file `.rs` menjadi kode JavaScript berisi binding file tersebut.',
    "Builds the dependencies, and adds the native sources, `nativeDir`, to Rollup's watch.":
        'Membangun dependensi, dan menambahkan kode sumber native, `nativeDir`, ke pemantauan Rollup.',
    'Links the wasm, and emits `crossbind.js`, `crossbind.wasm` and `crossbind.data.txt` as assets of the bundle.':
        'Menautkan wasm, dan menghasilkan `crossbind.js`, `crossbind.wasm`, dan `crossbind.data.txt` sebagai aset bundel.',
    'Plain Rollup has no base path, so the bundle loads them from the site root. It has no dev server either: `rollup -c -w` builds the wasm again when a native file changes, and nothing reloads a page.':
        'Rollup biasa tidak memiliki jalur dasar (base path), sehingga bundel memuat file-file tersebut dari akar situs. Rollup juga tidak memiliki server pengembangan: `rollup -c -w` membangun ulang wasm saat file native berubah, dan tidak ada yang memuat ulang halaman.',
    "As an app's page": 'Sebagai halaman aplikasi',
    "For an [app](/guide/apps/), `crossbind build` runs `rollup -c` or `rolldown -c`. Include a Rolldown config file to select Rolldown. If both configs exist, set `page: 'rolldown'` or `page: 'rollup'`. See [Page tool](/reference/cli/app/#tool) for the commands each tool runs.":
        "Untuk [aplikasi](/guide/apps/), `crossbind build` menjalankan `rollup -c` atau `rolldown -c`. Sertakan file konfigurasi Rolldown untuk memilih Rolldown. Jika kedua konfigurasi ada, atur `page: 'rolldown'` atau `page: 'rollup'`. Lihat [Alat halaman](/reference/cli/app/#tool) untuk perintah yang dijalankan setiap alat.",
    '`crossbind app dev` serves the page and runs the build command again when a file changes. If the build fails, the app keeps showing the last working page.':
        '`crossbind app dev` menyajikan halaman dan menjalankan perintah build lagi saat sebuah file berubah. Jika build gagal, aplikasi tetap menampilkan halaman terakhir yang berfungsi.',
    "The app receives the entire `output.dir` folder or the folder containing `output.file`. Files left over from earlier builds go into the app too. Use a clean folder for the page and keep the app outside it with `outDir: 'release'`.":
        "Aplikasi menerima seluruh folder `output.dir` atau folder yang berisi `output.file`. File sisa dari build sebelumnya juga ikut masuk ke aplikasi. Gunakan folder bersih untuk halaman dan simpan aplikasi di luarnya dengan `outDir: 'release'`.",
    Threads: 'Thread',
    "A library built with `threading: 'mt'` needs the isolation headers wherever it runs, and Rollup only writes the bundle: the app that uses it sends them ([Threads and workers](/guide/threads/#coop-coep)).":
        "Pustaka yang dibangun dengan `threading: 'mt'` memerlukan header isolasi di mana pun pustaka itu berjalan, dan Rollup hanya menulis bundel: aplikasi yang memakainya yang mengirim header tersebut ([Thread dan worker](/guide/threads/#coop-coep)).",
    'Check it': 'Periksa hasilnya',
    '`npx rollup -c` runs without errors, and `dist/` holds your bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx rollup -c` berjalan tanpa kesalahan, dan `dist/` berisi bundel Anda, `crossbind.js`, dan `crossbind.wasm`.',
    'With `-w`, editing a `.cpp` file builds again.': 'Dengan `-w`, mengedit file `.cpp` memicu build ulang.',
    'A project that uses the library calls it: `await initNative()`, then the function.':
        'Proyek yang memakai pustaka tersebut memanggilnya: `await initNative()`, lalu fungsinya.',
    Pitfalls: 'Jebakan',
    '**Native sources elsewhere.** The watch takes `nativeDir`, `src/native` unless set: sources moved elsewhere need it set, or their edits build nothing.':
        '**Kode sumber native di tempat lain.** Pemantauan memakai `nativeDir`, yaitu `src/native` kecuali diatur: kode sumber yang dipindahkan ke tempat lain memerlukan pengaturan ini, atau editannya tidak memicu build apa pun.',
    '**An IIFE or UMD library for Node.** The loader expects standard modules: use `esm` or `cjs`.':
        '**Pustaka IIFE atau UMD untuk Node.** Pemuat mengharapkan modul standar: gunakan `esm` atau `cjs`.',
    '**The glue bundled into the library.** The plugin leaves `/crossbind.js` out, so the project that uses the library loads the built one: do not bundle it.':
        '**Kode perekat yang dibundel ke dalam pustaka.** Plugin mengecualikan `/crossbind.js`, sehingga proyek yang memakai pustaka memuat versi hasil build: jangan bundel file tersebut.',
};
