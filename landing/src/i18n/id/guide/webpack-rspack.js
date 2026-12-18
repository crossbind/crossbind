// The guide's "Webpack and Rspack" page (src/guide/pages/webpack-rspack.js) in Indonesian, keyed by its English.
export default {
    'Webpack and Rspack': 'Webpack dan Rspack',
    "Add crossbind to a Webpack or Rspack project: crossbind() in the plugins, with the loader's rule and the dev server's headers and middleware.":
        'Tambahkan crossbind ke proyek Webpack atau Rspack: crossbind() di daftar plugin, beserta aturan pemuat serta header dan middleware server pengembangan.',
    "Webpack and Rspack take the same `crossbind()` in their plugins: each calls a plugin's `apply(compiler)` first, and crossbind's webpack integration answers either. It makes headers and `.rs` files modules, serves the compiled module from the dev server with the isolation headers, and writes it beside the build.":
        'Webpack dan Rspack menerima `crossbind()` yang sama di daftar plugin keduanya: masing-masing memanggil `apply(compiler)` milik plugin terlebih dahulu, dan integrasi webpack crossbind melayani keduanya. Integrasi ini menjadikan file header dan file `.rs` sebagai modul, menyajikan modul yang dikompilasi dari server pengembangan dengan header isolasi, dan menulisnya di samping hasil build.',
    'If both webpack and Rspack have configs, set `page` to the desired tool. Include the Rspack config when selecting `rspack`.':
        'Jika webpack dan Rspack sama-sama memiliki konfigurasi, atur `page` ke alat yang diinginkan. Sertakan konfigurasi Rspack saat memilih `rspack`.',
    'Set up': 'Penyiapan',
    'Add `crossbind()` to the plugins. In Rspack:': 'Tambahkan `crossbind()` ke daftar plugin. Di Rspack:',
    'In Webpack, the same:': 'Di Webpack, sama saja:',
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        'Bagian proyek lainnya, yaitu `crossbind.config.js`, kode C++ di `src/native`, dan file header yang diimpor halaman, sama untuk setiap bundler: lihat [Browser](/guide/browser/#setup).',
    'What crossbind() adds': 'Yang ditambahkan crossbind()',
    'As the compiler applies it, `crossbind()` adds:': 'Saat kompiler menerapkannya, `crossbind()` menambahkan:',
    'the rule whose loader makes headers and `.rs` files modules, and resolves `cargo:` crate imports, `conan:` header imports and bare Rust package imports;':
        'aturan yang pemuatnya menjadikan file header dan file `.rs` sebagai modul, serta melakukan resolusi impor crate `cargo:`, impor file header `conan:`, dan impor paket Rust tanpa awalan;',
    "the dev server's isolation headers and, in front of your own middleware, the one that links and serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt`, reloading the page after a change under `nativeDir`.":
        'header isolasi server pengembangan dan, di depan middleware Anda sendiri, middleware yang menautkan dan menyajikan `/crossbind.js`, `/crossbind.wasm`, dan `/crossbind.data.txt`, serta memuat ulang halaman setelah ada perubahan di bawah `nativeDir`.',
    "The runtime loads from `output.publicPath` as webpack resolves it, `auto` included, so an app served from `/app/` finds it there. A production build writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` beside webpack's output.":
        'Runtime dimuat dari `output.publicPath` sesuai hasil resolusi webpack, termasuk `auto`, sehingga aplikasi yang disajikan dari `/app/` menemukannya di sana. Build produksi menulis `crossbind.js`, `crossbind.wasm`, dan, dengan [file data](/guide/data-files/), `crossbind.data.txt` di samping keluaran webpack.',
    'Your own devServer': 'devServer milik Anda sendiri',
    'A `devServer` block of your own stays as it is: crossbind adds its headers to yours, and puts its middleware in front of those your `setupMiddlewares` gives.':
        'Blok `devServer` milik Anda sendiri tetap apa adanya: crossbind menambahkan header miliknya ke header Anda, dan menempatkan middleware miliknya di depan middleware yang diberikan `setupMiddlewares` Anda.',
    "A header of yours named `Cross-Origin-Opener-Policy` or `Cross-Origin-Embedder-Policy` takes the place of crossbind's, and a multithreaded build needs them to be `same-origin` and `require-corp`. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        'Header milik Anda yang bernama `Cross-Origin-Opener-Policy` atau `Cross-Origin-Embedder-Policy` menggantikan milik crossbind, dan build multithread memerlukan nilai `same-origin` dan `require-corp`. Di produksi, host yang mengirimkannya: [Thread dan worker](/guide/threads/#coop-coep).',
    'Check it': 'Periksa hasilnya',
    'The dev server starts, and the page loads with no 404 for `/crossbind.js` or `/crossbind.wasm`.':
        'Server pengembangan berjalan, dan halaman dimuat tanpa 404 untuk `/crossbind.js` atau `/crossbind.wasm`.',
    'Saving a `.cpp` or `.h` file under `src/native` rebuilds and reloads the page.':
        'Menyimpan file `.cpp` atau `.h` di bawah `src/native` memicu build ulang dan memuat ulang halaman.',
    'The production build writes `dist/` with `crossbind.js` and `crossbind.wasm`, and `crossbind.data.txt` when data files are preloaded.':
        'Build produksi menulis `dist/` berisi `crossbind.js` dan `crossbind.wasm`, serta `crossbind.data.txt` jika file data dimuat lebih dahulu.',
    'A call into the C++ returns after `await initNative()`, and a multithreaded page has `crossOriginIsolated === true`.':
        'Panggilan ke C++ mengembalikan hasil setelah `await initNative()`, dan halaman multithread memiliki `crossOriginIsolated === true`.',
    Pitfalls: 'Jebakan',
    '**A rule of your own for headers.** `crossbind()` adds the rule for `.h` files; another would hand them to Babel or SWC, which cannot parse C.':
        '**Aturan milik Anda sendiri untuk file header.** `crossbind()` menambahkan aturan untuk file `.h`; aturan lain akan menyerahkannya ke Babel atau SWC, yang tidak dapat mengurai C.',
    '**Other isolation headers.** Values other than `same-origin` and `require-corp` in `devServer.headers` stop a multithreaded build.':
        '**Header isolasi lain.** Nilai selain `same-origin` dan `require-corp` di `devServer.headers` menghentikan build multithread.',
    '**Next.js.** Its config takes `crossbind(nextConfig)` around it, not a plugin: see [Next.js](/guide/nextjs/).':
        '**Next.js.** Konfigurasinya dibungkus `crossbind(nextConfig)`, bukan plugin: lihat [Next.js](/guide/nextjs/).',
    'A complete project: [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack).':
        'Proyek lengkap: [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack).',
};
