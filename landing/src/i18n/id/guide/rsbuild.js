// The guide's "Rsbuild" page (src/guide/pages/rsbuild.js) in Indonesian, keyed by its English.
export default {
    Rsbuild: 'Rsbuild',
    "Add crossbind to an Rsbuild project: crossbind() in Rsbuild's plugins, built on its Rspack, with the dev and preview servers' headers.":
        'Tambahkan crossbind ke proyek Rsbuild: crossbind() di daftar plugin Rsbuild, yang membangun dengan Rspack milik Rsbuild, beserta header untuk server pengembangan dan pratinjau.',
    "`crossbind()` in Rsbuild's plugins builds the page on Rsbuild's Rspack, in each web environment, and gives Rsbuild's dev and preview servers what the page needs. It takes Rsbuild 2, with any of its framework plugins.":
        '`crossbind()` di daftar plugin Rsbuild membangun halaman dengan Rspack milik Rsbuild, di setiap lingkungan web, dan memberi server pengembangan dan pratinjau Rsbuild apa yang diperlukan halaman. Plugin ini mendukung Rsbuild 2, dengan plugin framework apa pun.',
    'Set up': 'Penyiapan',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`. Rspack without Rsbuild takes it as Webpack does: see [Webpack and Rspack](/guide/webpack-rspack/). The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        'Tempatkan di `plugins` milik Rsbuild sendiri, bukan di `tools.rspack`. Rspack tanpa Rsbuild menerimanya seperti Webpack: lihat [Webpack dan Rspack](/guide/webpack-rspack/). Bagian proyek lainnya sama untuk setiap bundler: [Browser](/guide/browser/#setup).',
    'What crossbind() adds': 'Yang ditambahkan crossbind()',
    'Header and `.rs` imports become modules in every web environment.':
        'Impor file header dan `.rs` menjadi modul di setiap lingkungan web.',
    '`rsbuild build` puts `crossbind.js` and `crossbind.wasm` beside the build.':
        '`rsbuild build` menempatkan `crossbind.js` dan `crossbind.wasm` di samping hasil build.',
    '`rsbuild dev` serves the glue, links it again and reloads the page after a C++ change, and sends the isolation headers; `rsbuild preview` sends them too. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).':
        '`rsbuild dev` menyajikan kode perekat, menautkannya ulang dan memuat ulang halaman setelah perubahan C++, serta mengirim header isolasi; `rsbuild preview` juga mengirimkannya. Di produksi, host yang mengirimkannya: [Thread dan worker](/guide/threads/#coop-coep).',
    'Check it': 'Periksa hasilnya',
    "`npx rsbuild dev`: the page's C++ call returns, with no 404 for `/crossbind.js` or `/crossbind.wasm`.":
        '`npx rsbuild dev`: panggilan C++ di halaman mengembalikan hasil, tanpa 404 untuk `/crossbind.js` atau `/crossbind.wasm`.',
    '`npx rsbuild build`: `dist/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx rsbuild build`: `dist/` berisi `crossbind.js` dan `crossbind.wasm`.',
    '`npx rsbuild preview`: the same page works from the build.':
        '`npx rsbuild preview`: halaman yang sama berfungsi dari hasil build.',
    Pitfalls: 'Jebakan',
    "**The plugin among Rspack's tools.** In `tools.rspack.plugins` it builds, as Webpack's integration, but Rsbuild's servers get neither the glue's middleware nor the headers: put it in `plugins`.":
        '**Plugin di antara alat Rspack.** Di `tools.rspack.plugins`, plugin tetap membangun, seperti integrasi Webpack, tetapi server Rsbuild tidak mendapatkan middleware kode perekat maupun header: tempatkan di `plugins`.',
    '**A server environment.** crossbind adds its part to web environments only: the C++ runs in the browser.':
        '**Lingkungan server.** crossbind hanya menambahkan bagiannya ke lingkungan web: kode C++ berjalan di browser.',
};
