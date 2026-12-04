// The rsbuild extension's page, its README (extensions/rsbuild/README.md), in Indonesian, keyed by its English.
export default {
    rsbuild: 'rsbuild',
    "`crossbind()` in Rsbuild's plugin list.": '`crossbind()` di daftar plugin Rsbuild.',
    npm: 'npm',
    Source: 'Kode sumber',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'Ekstensi ini sudah menjadi dependensi crossbind: tidak ada yang perlu diinstal atau dicantumkan.',
    Use: 'Penggunaan',
    "Rsbuild builds with Rspack, on which crossbind's webpack extension builds the page: it adds the rule for headers and `.rs` files and puts `crossbind.js` and `crossbind.wasm` beside the production build. Rsbuild's dev and preview servers send the headers that isolate the page, and the dev server gets the middleware that links and serves the glue the boot code asks for, and reloads the page after a native source changes.":
        'Rsbuild membangun dengan Rspack, dan di atas Rspack itulah ekstensi webpack crossbind membangun halaman: ekstensi itu menambahkan aturan untuk file header dan file `.rs` serta menaruh `crossbind.js` dan `crossbind.wasm` di samping build produksi. Server pengembangan dan server pratinjau Rsbuild mengirim header yang mengisolasi halaman, dan server pengembangan mendapatkan middleware yang menautkan dan menyajikan kode perekat (glue code) yang diminta kode boot, serta memuat ulang halaman setelah ada sumber native yang berubah.',
    Replace: 'Mengganti',
    'An extension named `rsbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Ekstensi bernama `rsbuild` yang dicantumkan di `crossbind.config.js`, dengan integrasinya sendiri, menggantikan ekstensi ini.',
};
