// The files extension's page, its README (extensions/files/README.md), in Indonesian, keyed by its English.
export default {
    files: 'files',
    'The files the system opens the app with.': 'File yang dibuka sistem dengan aplikasi ini.',
    npm: 'npm',
    Source: 'Kode sumber',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Ekstensi ini disertakan bersama `@crossbind/extension-app`: tidak ada yang perlu diinstal atau dicantumkan.',
    Use: 'Penggunaan',
    Options: 'Opsi',
    "`app({ fileTypes })` lists the types of files the app opens, as `[{ name: 'GeoJSON', extensions: ['geojson'] }]`. The page gets those no extension's type takes. The app has this extension only where a type is listed.":
        "`app({ fileTypes })` mencantumkan jenis file yang dibuka aplikasi, seperti `[{ name: 'GeoJSON', extensions: ['geojson'] }]`. Halaman menerima file yang jenisnya tidak diambil oleh ekstensi mana pun. Aplikasi hanya memiliki ekstensi ini jika ada jenis yang dicantumkan.",
    Platforms: 'Platform',
    'macOS, Linux, Windows, iOS and Android.': 'macOS, Linux, Windows, iOS, dan Android.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "It holds the role `files`. An extension with `replaces: 'files'` takes it; `without: ['files']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ fileTypes })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ekstensi ini memegang peran `files`. Ekstensi dengan `replaces: 'files'` mengambil alih peran tersebut; `without: ['files']` di `crossbind.config.js` mengecualikannya. Build berhenti jika ekstensi ini dikecualikan sementara `app({ fileTypes })` diatur. [Panduan](/guide/extensions/#replace) menunjukkan caranya, dan [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) menjelaskan apa yang dijawab ekstensi pengganti.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#files) has each platform's rules.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#files) berisi aturan setiap platform.',
};
