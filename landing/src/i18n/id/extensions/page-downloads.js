// The page-downloads extension's page, its README (extensions/page-downloads/README.md), in Indonesian, keyed by its English.
export default {
    'page-downloads': 'page-downloads',
    "Where a page's downloads go, asking on macOS, iOS and Android and saving to Downloads on Linux.":
        'Tujuan unduhan halaman: bertanya di macOS, iOS, dan Android, serta menyimpan ke folder unduhan di Linux.',
    npm: 'npm',
    Source: 'Kode sumber',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Ekstensi ini disertakan bersama `@crossbind/extension-app`: tidak ada yang perlu diinstal atau dicantumkan.',
    'What it does': 'Yang dilakukannya',
    "A download the page starts, as a link with the `download` attribute, asks where to save: in a save panel on macOS, in the system's export sheet on iOS and in its save picker on Android. On Linux it goes to the user's Downloads folder.":
        'Unduhan yang dimulai halaman, seperti tautan dengan atribut `download`, menanyakan lokasi penyimpanannya: di panel simpan di macOS, di lembar ekspor sistem di iOS, dan di pemilih penyimpanan sistem di Android. Di Linux, unduhan masuk ke folder unduhan pengguna.',
    Platforms: 'Platform',
    'macOS, iOS, Android and Linux; on Windows, WebView2 shows its own downloads.':
        'macOS, iOS, Android, dan Linux; di Windows, WebView2 menampilkan unduhannya sendiri.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "It holds the role `page-downloads`. An extension with `replaces: 'page-downloads'` takes it; `without: ['page-downloads']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Ekstensi ini memegang peran `page-downloads`. Ekstensi dengan `replaces: 'page-downloads'` mengambil alih peran tersebut; `without: ['page-downloads']` di `crossbind.config.js` mengecualikannya. [Panduan](/guide/using-extensions/#replace) menunjukkan caranya, dan [referensi](/reference/extension-api/host/#the-host-s-own-extensions) menjelaskan apa yang dijawab ekstensi pengganti.",
    '[The reference](/reference/extension-api/page/#the-page-s-requests) has the hooks a replacement answers.':
        '[Referensi](/reference/extension-api/page/#the-page-s-requests) berisi hook yang dijawab ekstensi pengganti.',
};
