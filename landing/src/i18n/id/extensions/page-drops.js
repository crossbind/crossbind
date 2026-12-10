// The page-drops extension's page, its README (extensions/page-drops/README.md), in Indonesian, keyed by its English.
export default {
    'page-drops': 'page-drops',
    'The paths of files dropped on a desktop page, which a web page never gets.':
        'Jalur file yang diseret dan dilepaskan ke halaman desktop, yang tidak pernah didapat halaman web.',
    npm: 'npm',
    Source: 'Kode sumber',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Ekstensi ini disertakan bersama `@crossbind/extension-app`: tidak ada yang perlu diinstal atau dicantumkan.',
    'What it does': 'Yang dilakukannya',
    "When its user drops files on a desktop page, the page gets the event `drop`, `{ paths, x, y }`: their absolute paths, which a web page never gets, and where they were dropped. The page's own `drop` event still fires, with its `File`s.":
        'Saat pengguna menyeret dan melepaskan file ke halaman desktop, halaman menerima kejadian `drop`, `{ paths, x, y }`: jalur absolut file tersebut, yang tidak pernah didapat halaman web, dan posisi tempat file dilepaskan. Kejadian `drop` milik halaman sendiri tetap dipicu, beserta objek `File` miliknya.',
    Platforms: 'Platform',
    'macOS, Linux and Windows.': 'macOS, Linux, dan Windows.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "It holds the role `page-drops`. An extension with `replaces: 'page-drops'` takes it; `without: ['page-drops']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Ekstensi ini memegang peran `page-drops`. Ekstensi dengan `replaces: 'page-drops'` mengambil alih peran tersebut; `without: ['page-drops']` di `crossbind.config.js` mengecualikannya. [Panduan](/guide/using-extensions/#replace) menunjukkan caranya, dan [referensi](/reference/extension-api/host/#the-host-s-own-extensions) menjelaskan apa yang dijawab ekstensi pengganti.",
    '[The reference](/reference/extension-api/page/#the-page-s-requests) has the hooks a replacement answers.':
        '[Referensi](/reference/extension-api/page/#the-page-s-requests) berisi hook yang dijawab ekstensi pengganti.',
};
