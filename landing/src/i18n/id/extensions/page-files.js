// The page-files extension's page, its README (extensions/page-files/README.md), in Indonesian, keyed by its English.
export default {
    'page-files': 'page-files',
    "The system's picker for a page's file input, on macOS and Android.":
        'Pemilih sistem untuk input file halaman, di macOS dan Android.',
    npm: 'npm',
    Source: 'Kode sumber',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ekstensi ini disertakan bersama `@crossbind/core-app-host`: tidak ada yang perlu diinstal atau dicantumkan.',
    'What it does': 'Yang dilakukannya',
    "A page's file input opens the system's picker, with the types and the multiple choice the input asks for. The picker closes as its page goes before its user picks: as another page replaces it, its origin ends or its window closes.":
        'Input file halaman membuka pemilih sistem, dengan jenis file dan pilihan ganda yang diminta input tersebut. Pemilih ditutup jika halamannya ditinggalkan sebelum pengguna memilih: saat halaman lain menggantikannya, saat origin halaman itu berakhir, atau saat jendelanya ditutup.',
    Platforms: 'Platform',
    'macOS and Android; the other webviews show their own picker.':
        'macOS dan Android; webview lain menampilkan pemilihnya sendiri.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "It holds the role `page-files`. An extension with `replaces: 'page-files'` takes it; `app: { without: ['page-files'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ekstensi ini memegang peran `page-files`. Ekstensi dengan `replaces: 'page-files'` mengambil alih peran tersebut; `app: { without: ['page-files'] }` di `crossbind.config.js` mengecualikannya. [Panduan](/guide/extensions/#replace) menunjukkan caranya, dan [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) menjelaskan apa yang dijawab ekstensi pengganti.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) berisi hook yang dijawab ekstensi pengganti.',
};
