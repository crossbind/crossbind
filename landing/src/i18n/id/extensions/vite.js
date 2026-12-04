// The vite extension's page, its README (extensions/vite/README.md), in Indonesian, keyed by its English.
export default {
    vite: 'vite',
    "`crossbind()` in Vite's plugin list: a web build's page, an app's page and a preview's.":
        '`crossbind()` di daftar plugin Vite: halaman build web, halaman aplikasi, dan halaman pratinjau.',
    npm: 'npm',
    Source: 'Kode sumber',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'Ekstensi ini sudah menjadi dependensi crossbind: tidak ada yang perlu diinstal atau dicantumkan.',
    Use: 'Penggunaan',
    "A page imports a header as a module, as `import { initNative, Native } from './native/native.h'` does. `vite` serves the glue the page's boot code asks for, linked again after the native code changes, and `vite build` puts `crossbind.js` and `crossbind.wasm` beside the page.":
        "Halaman mengimpor file header sebagai modul, seperti yang dilakukan `import { initNative, Native } from './native/native.h'`. `vite` menyajikan kode perekat (glue code) yang diminta kode boot halaman, yang ditautkan ulang setelah kode native berubah, dan `vite build` menaruh `crossbind.js` dan `crossbind.wasm` di samping halaman.",
    Builds: 'Build',
    'A web build: wasm for a browser, multithreaded where `crossbind.config.js` asks for it, which the dev server and `vite preview` serve with the headers that isolate the page.':
        'Build web: wasm untuk browser, multithread jika diminta `crossbind.config.js`, yang disajikan server pengembangan dan `vite preview` dengan header yang mengisolasi halaman.',
    "An app's build, as `crossbind app build` and `crossbind app dev` run Vite: the app's host, and the session that opens the app and opens it again after a native change.":
        'Build aplikasi, saat `crossbind app build` dan `crossbind app dev` menjalankan Vite: host aplikasi, dan sesi yang membuka aplikasi lalu membukanya lagi setelah ada perubahan native.',
    'A preview, which `crossbind app preview` runs.': 'Pratinjau, yang dijalankan `crossbind app preview`.',
    Replace: 'Mengganti',
    'An extension named `vite` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Ekstensi bernama `vite` yang dicantumkan di `crossbind.config.js`, dengan integrasinya sendiri, menggantikan ekstensi ini.',
};
