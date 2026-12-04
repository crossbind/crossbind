// The page-dialogs extension's page, its README (extensions/page-dialogs/README.md), in Indonesian, keyed by its English.
export default {
    'page-dialogs': 'page-dialogs',
    "A page's alert, confirm and prompt, as the system's dialogs.":
        'Fungsi alert, confirm, dan prompt halaman, sebagai dialog sistem.',
    npm: 'npm',
    Source: 'Kode sumber',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ekstensi ini disertakan bersama `@crossbind/core-app-host`: tidak ada yang perlu diinstal atau dicantumkan.',
    'What it does': 'Yang dilakukannya',
    "The page's `alert()`, `confirm()` and `prompt()` show as the system's own dialogs, under the app's name, or for a page of an origin an extension serves under that origin's label, and the page waits for their answer, as in a browser.":
        'Fungsi `alert()`, `confirm()`, dan `prompt()` halaman tampil sebagai dialog bawaan sistem, dengan nama aplikasi, atau dengan label origin tersebut untuk halaman dari origin yang dilayani sebuah ekstensi, dan halaman menunggu jawabannya, seperti di browser.',
    Platforms: 'Platform',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows, dan Android.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "It holds the role `page-dialogs`. An extension with `replaces: 'page-dialogs'` takes it; `app: { without: ['page-dialogs'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ekstensi ini memegang peran `page-dialogs`. Ekstensi dengan `replaces: 'page-dialogs'` mengambil alih peran tersebut; `app: { without: ['page-dialogs'] }` di `crossbind.config.js` mengecualikannya. [Panduan](/guide/extensions/#replace) menunjukkan caranya, dan [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) menjelaskan apa yang dijawab ekstensi pengganti.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) berisi hook yang dijawab ekstensi pengganti.',
};
