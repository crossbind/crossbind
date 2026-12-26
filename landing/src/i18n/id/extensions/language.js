// The language extension's page, its README (extensions/language/README.md), in Indonesian, keyed by its English.
export default {
    language: 'language',
    "The language of an app whose page has several: it follows its user's system, or the one they choose in the app or in the system's settings.":
        'Bahasa aplikasi yang halamannya memiliki beberapa bahasa: mengikuti sistem penggunanya, atau bahasa yang mereka pilih di aplikasi atau di pengaturan sistem.',
    npm: 'npm',
    Source: 'Kode sumber',
    'It comes with `@crossbind/extension-app`: there is nothing to install, and an app has it once its `crossbind.config.js` lists its languages, the default first:':
        'Ekstensi ini disertakan bersama `@crossbind/extension-app`: tidak ada yang perlu diinstal, dan aplikasi memilikinya setelah `crossbind.config.js` mencantumkan bahasanya, dengan bahasa default di urutan pertama:',
    Use: 'Penggunaan',
    '[The guide](/guide/app-languages/) shows it in an app, and [the reference](/reference/js/app/#language) says how the language is chosen and kept.':
        '[Panduan](/guide/app-languages/) menunjukkannya di sebuah aplikasi, dan [referensi](/reference/js/app/#language) menjelaskan cara bahasa dipilih dan disimpan.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "It holds the role `language`. An extension with `replaces: 'language'` takes it; `without: ['language']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Ekstensi ini memegang peran `language`. Ekstensi dengan `replaces: 'language'` mengambil alih peran tersebut; `without: ['language']` di `crossbind.config.js` mengecualikannya. [Panduan](/guide/using-extensions/#replace) menunjukkan caranya, dan [referensi](/reference/extension-api/host/#the-host-s-own-extensions) menjelaskan apa yang dijawab ekstensi pengganti.",
};
