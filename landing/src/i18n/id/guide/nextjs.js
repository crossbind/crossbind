// The guide's "Next.js" page (src/guide/pages/nextjs.js) in Indonesian, keyed by its English.
export default {
    'Next.js': 'Next.js',
    'Add crossbind to a Next.js app: crossbind(nextConfig) around its config, under Turbopack or webpack, with the C++ called from a client component.':
        'Tambahkan crossbind ke aplikasi Next.js: crossbind(nextConfig) yang membungkus konfigurasinya, dengan Turbopack atau webpack, dengan kode C++ yang dipanggil dari komponen klien.',
    'Next.js has no plugin list, so `crossbind()` wraps its config, from Next 16, under Turbopack, its default, or webpack (`--webpack`). The C++ runs in the browser, so a client component calls it.':
        'Next.js tidak memiliki daftar plugin, sehingga `crossbind()` membungkus konfigurasinya, mulai dari Next 16, dengan Turbopack, yang merupakan default Next, atau webpack (`--webpack`). Kode C++ berjalan di browser, sehingga komponen klien yang memanggilnya.',
    'Set up': 'Penyiapan',
    'A CommonJS config takes it the same way, `module.exports = crossbind(nextConfig)`, and a config that is a function stays one: `crossbind((phase) => ({ ... }))`. The App Router and the Pages Router take it alike.':
        'Konfigurasi CommonJS menerimanya dengan cara yang sama, `module.exports = crossbind(nextConfig)`, dan konfigurasi yang berupa fungsi tetap berupa fungsi: `crossbind((phase) => ({ ... }))`. App Router dan Pages Router menerimanya dengan cara yang sama.',
    'Call the C++ from a client component, `initNative()` in an effect:':
        'Panggil kode C++ dari komponen klien, dengan `initNative()` di dalam effect:',
    'What the wrapper adds': 'Yang ditambahkan pembungkus',
    '`next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, which `next start` serves.':
        '`next build` menempatkan `crossbind.js` dan `crossbind.wasm` di bawah `/_next/static/crossbind/`, yang disajikan oleh `next start`.',
    '`next dev` serves the debug glue under `/_crossbind/`, linked again after a C++ change as the page asks for it: reload the page.':
        '`next dev` menyajikan kode perekat debug di bawah `/_crossbind/`, yang ditautkan ulang setelah perubahan C++ saat halaman memintanya: muat ulang halaman.',
    "A multithreaded page, with `target.runtime: 'mt'`, gets the isolation headers on every route, from `next dev` and `next start`. A static export (`output: 'export'`) has no server, so its host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        "Halaman multithread, dengan `target.runtime: 'mt'`, mendapatkan header isolasi di setiap rute, dari `next dev` dan `next start`. Ekspor statis (`output: 'export'`) tidak memiliki server, sehingga host tempat ekspor itu disajikan yang mengirimkannya: [Thread dan worker](/guide/threads/#coop-coep).",
    "Beside your own keys, the wrapper adds Turbopack's `rules` and `resolveAlias`, the `webpack` hook, under `next dev` a `rewrites` entry for `/_crossbind/:file`, the isolation `headers` for an `mt` build, and `compiler.runAfterProductionCompile`, which runs after yours.":
        'Selain kunci milik Anda, pembungkus menambahkan `rules` dan `resolveAlias` milik Turbopack, hook `webpack`, entri `rewrites` untuk `/_crossbind/:file` di bawah `next dev`, `headers` isolasi untuk build `mt`, dan `compiler.runAfterProductionCompile`, yang berjalan setelah milik Anda.',
    'C++ on the server, and apps': 'C++ di server, dan aplikasi',
    "The wrapper builds the browser's wasm. A route handler or a server component that needs C++ on the server uses a Node build: see [Node.js](/guide/node/). `crossbind app build` makes a desktop or mobile app of the site's static export, its C++ running natively in the app: see [Apps](/guide/apps/), and [The tool](/reference/cli/app/#tool) for how it runs Next.":
        'Pembungkus membangun wasm untuk browser. Route handler atau komponen server yang memerlukan C++ di server memakai build Node: lihat [Node.js](/guide/node/). `crossbind app build` membuat aplikasi desktop atau seluler dari ekspor statis situs, dengan kode C++ yang berjalan secara native di aplikasi: lihat [Aplikasi](/guide/apps/), dan [Alat](/reference/cli/app/#tool) untuk cara perintah tersebut menjalankan Next.',
    'Check it': 'Periksa hasilnya',
    '`npx next dev`: the C++ call returns, and the glue answers 200 at `/_crossbind/crossbind.js`.':
        '`npx next dev`: panggilan C++ mengembalikan hasil, dan kode perekat menjawab 200 di `/_crossbind/crossbind.js`.',
    '`npx next build`: `.next/static/crossbind/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx next build`: `.next/static/crossbind/` berisi `crossbind.js` dan `crossbind.wasm`.',
    '`npx next start`: the same page works.': '`npx next start`: halaman yang sama berfungsi.',
    'Both again with `--webpack`, if the project builds with webpack.':
        'Keduanya sekali lagi dengan `--webpack`, jika proyek dibangun dengan webpack.',
    Pitfalls: 'Jebakan',
    '**A server component calling C++.** Call it from a client component, `initNative()` in an effect.':
        '**Komponen server yang memanggil C++.** Panggil dari komponen klien, dengan `initNative()` di dalam effect.',
    "**A new import under Turbopack.** Turbopack takes `cargo:` imports and dependencies' headers as the config loads: after adding one, restart `next dev`.":
        '**Impor baru dengan Turbopack.** Turbopack mengambil impor `cargo:` dan file header dependensi saat konfigurasi dimuat: setelah menambahkan impor baru, mulai ulang `next dev`.',
    '**Another host name.** Next refuses its `/_next/*` files to a dev server opened by a host name other than its own, as `127.0.0.1` for one on `localhost`: open the host it prints, or set `allowedDevOrigins`.':
        '**Nama host lain.** Next menolak menyajikan file `/_next/*` miliknya ke server pengembangan yang dibuka melalui nama host selain miliknya sendiri, seperti `127.0.0.1` untuk server di `localhost`: buka host yang dicetaknya, atau atur `allowedDevOrigins`.',
    '**Next 15 or older.** `crossbind(nextConfig)` needs Next 16: its build hook and its dev output folder.':
        '**Next 15 atau yang lebih lama.** `crossbind(nextConfig)` memerlukan Next 16, karena hook build dan folder keluaran pengembangan versi tersebut.',
};
