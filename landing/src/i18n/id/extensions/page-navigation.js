// The page-navigation extension's page, its README (extensions/page-navigation/README.md), in Indonesian, keyed by its English.
export default {
    'page-navigation': 'page-navigation',
    "Loads the app's pages and the origins it lists, and opens other links the user follows in the browser.":
        'Memuat halaman aplikasi dan origin yang dicantumkannya, serta membuka di browser tautan lain yang diikuti pengguna.',
    npm: 'npm',
    Source: 'Kode sumber',
    'It comes with `@crossbind/extension-app`, which has it in every app. An app that sets its options installs it and lists it with them in `crossbind.config.js`:':
        'Ekstensi ini disertakan bersama `@crossbind/extension-app`, yang memilikinya di setiap aplikasi. Aplikasi yang menetapkan opsinya menginstalnya dan mencantumkannya beserta opsi tersebut di `crossbind.config.js`:',
    'What it does': 'Yang dilakukannya',
    "The app's own pages load, and so do those of the origins `load` lists. A link to another origin that the user follows opens in the default browser; any other navigation loads nothing. It also holds `page-authentication` and answers nothing there, so the host cancels HTTP sign-ins and certificate errors; an extension that takes `page-authentication` can answer them.":
        'Halaman milik aplikasi dimuat, begitu pula halaman dari origin yang dicantumkan `load`. Tautan ke origin lain yang diikuti pengguna dibuka di browser default; navigasi lainnya tidak memuat apa pun. Ekstensi ini juga memegang `page-authentication` dan tidak menjawab apa pun di sana, sehingga host membatalkan permintaan masuk HTTP dan kesalahan sertifikat; ekstensi yang mengambil alih `page-authentication` dapat menjawabnya.',
    Options: 'Opsi',
    "`load` lists the origins that load in the app, as `['https://login.example.com']`.":
        "`load` mencantumkan origin yang dimuat di dalam aplikasi, seperti `['https://login.example.com']`.",
    Platforms: 'Platform',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows, dan Android.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "It holds the roles `page-authentication` and `page-navigation`. An extension with `replaces: 'page-authentication'` takes that role alone, and this one keeps the rest; `without: ['page-navigation']` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ekstensi ini memegang peran `page-authentication` dan `page-navigation`. Ekstensi dengan `replaces: 'page-authentication'` hanya mengambil peran itu, dan ekstensi ini mempertahankan sisanya; `without: ['page-navigation']` di `crossbind.config.js` mengecualikannya. [Panduan](/guide/extensions/#replace) menunjukkan caranya, dan [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) apa yang dijawab penggantinya.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) berisi hook yang dijawab ekstensi pengganti.',
};
