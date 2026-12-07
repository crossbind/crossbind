// The page-permissions extension's page, its README (extensions/page-permissions/README.md), in Indonesian, keyed by its English.
export default {
    'page-permissions': 'page-permissions',
    'What a page may use, such as the camera and the microphone.':
        'Apa yang boleh digunakan halaman, seperti kamera dan mikrofon.',
    npm: 'npm',
    Source: 'Kode sumber',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Ekstensi ini disertakan bersama `@crossbind/extension-app`: tidak ada yang perlu diinstal atau dicantumkan.',
    'What it does': 'Yang dilakukannya',
    "The page gets the devices `app({ permissions })` lists, such as the camera and the microphone, and the clipboard's text on a user gesture, and nothing else, so the webview never asks the app's user anything itself. The system still asks for each device.":
        'Halaman mendapatkan perangkat yang dicantumkan `app({ permissions })`, seperti kamera dan mikrofon, serta teks clipboard saat ada gerak isyarat pengguna, dan tidak ada yang lain, sehingga webview tidak pernah menanyakan apa pun sendiri kepada pengguna aplikasi. Sistem tetap meminta izin untuk setiap perangkat.',
    Options: 'Opsi',
    "`app({ permissions })` lists each device with the reason the system shows, as `{ camera: 'To scan barcodes' }`.":
        "`app({ permissions })` mencantumkan setiap perangkat beserta alasan yang ditampilkan sistem, seperti `{ camera: 'To scan barcodes' }`.",
    Platforms: 'Platform',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows, dan Android.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "It holds the role `page-permissions`. An extension with `replaces: 'page-permissions'` takes it; `without: ['page-permissions']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ekstensi ini memegang peran `page-permissions`. Ekstensi dengan `replaces: 'page-permissions'` mengambil alih peran tersebut; `without: ['page-permissions']` di `crossbind.config.js` mengecualikannya. Build berhenti jika ekstensi ini dikecualikan sementara `app({ permissions })` diatur. [Panduan](/guide/extensions/#replace) menunjukkan caranya, dan [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) menjelaskan apa yang dijawab ekstensi pengganti.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) berisi hook yang dijawab ekstensi pengganti.',
};
