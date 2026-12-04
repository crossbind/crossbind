// The esbuild extension's page, its README (extensions/esbuild/README.md), in Indonesian, keyed by its English.
export default {
    esbuild: 'esbuild',
    "`crossbind()` in esbuild's plugin list, and Bun's.": '`crossbind()` di daftar plugin esbuild, dan juga Bun.',
    npm: 'npm',
    Source: 'Kode sumber',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'Ekstensi ini sudah menjadi dependensi crossbind: tidak ada yang perlu diinstal atau dicantumkan.',
    Use: 'Penggunaan',
    "The plugin turns header and `.rs` imports into modules and a `cargo:` import or a dependency's header into its file. After each build it puts `crossbind.js` and `crossbind.wasm` beside the build's output, or where `crossbind.config.js` names, and the page loads them from `publicPath`, or from the root. esbuild's own server sends no headers, so a multithreaded page needs a server that isolates it.":
        'Plugin ini mengubah impor file header dan file `.rs` menjadi modul, serta mengarahkan impor `cargo:` atau file header dependensi ke file yang sesuai. Setelah setiap build, plugin ini menaruh `crossbind.js` dan `crossbind.wasm` di samping keluaran build, atau di tempat yang disebutkan `crossbind.config.js`, dan halaman memuat keduanya dari `publicPath`, atau dari akar situs. Server bawaan esbuild tidak mengirim header apa pun, sehingga halaman multithread memerlukan server yang mengisolasinya.',
    Replace: 'Mengganti',
    'An extension named `esbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Ekstensi bernama `esbuild` yang dicantumkan di `crossbind.config.js`, dengan integrasinya sendiri, menggantikan ekstensi ini.',
};
