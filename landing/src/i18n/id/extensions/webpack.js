// The webpack extension's page, its README (extensions/webpack/README.md), in Indonesian, keyed by its English.
export default {
    webpack: 'webpack',
    "`crossbind()` in webpack's plugin list, and Rspack's, with the loader and the dev server's part it needs.":
        '`crossbind()` di daftar plugin webpack, dan juga Rspack, beserta pemuat dan bagian server pengembangan yang diperlukannya.',
    npm: 'npm',
    Source: 'Kode sumber',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'Ekstensi ini sudah menjadi dependensi crossbind: tidak ada yang perlu diinstal atau dicantumkan.',
    Use: 'Penggunaan',
    "The plugin adds the rule for headers and `.rs` files, and gives the dev server the headers that isolate the page and the middleware that links and serves the glue the boot code asks for, under the public path. A production build puts `crossbind.js` and `crossbind.wasm` beside webpack's output, or where `crossbind.config.js` names.":
        'Plugin ini menambahkan aturan untuk file header dan file `.rs`, serta memberi server pengembangan header yang mengisolasi halaman dan middleware yang menautkan dan menyajikan kode perekat (glue code) yang diminta kode boot, di bawah jalur publik. Build produksi menaruh `crossbind.js` dan `crossbind.wasm` di samping keluaran webpack, atau di tempat yang disebutkan `crossbind.config.js`.',
    Replace: 'Mengganti',
    'An extension named `webpack` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Ekstensi bernama `webpack` yang dicantumkan di `crossbind.config.js`, dengan integrasinya sendiri, menggantikan ekstensi ini.',
};
