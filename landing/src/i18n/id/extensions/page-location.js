// The page-location extension's page, its README (extensions/page-location/README.md), in Indonesian, keyed by its English.
export default {
    'page-location': 'page-location',
    'navigator.geolocation on macOS, which WKWebView leaves out.':
        'navigator.geolocation di macOS, yang tidak disediakan WKWebView.',
    npm: 'npm',
    Source: 'Kode sumber',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Ekstensi ini disertakan bersama `@crossbind/extension-app`: tidak ada yang perlu diinstal atau dicantumkan.',
    'What it does': 'Yang dilakukannya',
    'A macOS page gets `navigator.geolocation`, which WKWebView does not give it, when `app({ permissions })` lists the location. The system asks its user first.':
        'Halaman macOS mendapatkan `navigator.geolocation`, yang tidak diberikan WKWebView, jika `app({ permissions })` mencantumkan lokasi. Sistem bertanya kepada penggunanya terlebih dahulu.',
    Options: 'Opsi',
    "`app({ permissions: { location } })` turns it on, with the reason the system shows, as `{ location: 'To show where you are' }`.":
        "`app({ permissions: { location } })` mengaktifkannya, beserta alasan yang ditampilkan sistem, seperti `{ location: 'To show where you are' }`.",
    Platforms: 'Platform',
    'macOS alone.': 'Hanya macOS.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "It holds the role `page-location`. An extension with `replaces: 'page-location'` takes it; `without: ['page-location']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions: { location } })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ekstensi ini memegang peran `page-location`. Ekstensi dengan `replaces: 'page-location'` mengambil alih peran tersebut; `without: ['page-location']` di `crossbind.config.js` mengecualikannya. Build berhenti jika ekstensi ini dikecualikan sementara `app({ permissions: { location } })` diatur. [Panduan](/guide/extensions/#replace) menunjukkan caranya, dan [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) menjelaskan apa yang dijawab ekstensi pengganti.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) berisi hook yang dijawab ekstensi pengganti.',
};
