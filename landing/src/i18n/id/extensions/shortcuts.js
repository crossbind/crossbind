// The shortcuts extension's page, its README (extensions/shortcuts/README.md), in Indonesian, keyed by its English.
export default {
    shortcuts: 'shortcuts',
    "The quick actions of a phone app's icon.": 'Tindakan cepat pada ikon aplikasi ponsel.',
    npm: 'npm',
    Source: 'Kode sumber',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ekstensi ini disertakan bersama `@crossbind/core-app-host`: tidak ada yang perlu diinstal atau dicantumkan.',
    Use: 'Penggunaan',
    Options: 'Opsi',
    "`app.shortcutItems` lists the quick actions of the app's icon, as `[{ type: 'new-note', title: 'New note' }]`. The app has this extension only where one is listed.":
        "`app.shortcutItems` mencantumkan tindakan cepat pada ikon aplikasi, seperti `[{ type: 'new-note', title: 'New note' }]`. Aplikasi hanya memiliki ekstensi ini jika ada tindakan yang dicantumkan.",
    Platforms: 'Platform',
    'iOS and Android.': 'iOS dan Android.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "It holds the role `shortcuts`. An extension with `replaces: 'shortcuts'` takes it; `app: { without: ['shortcuts'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.shortcutItems` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ekstensi ini memegang peran `shortcuts`. Ekstensi dengan `replaces: 'shortcuts'` mengambil alih peran tersebut; `app: { without: ['shortcuts'] }` di `crossbind.config.js` mengecualikannya. Build berhenti jika ekstensi ini dikecualikan sementara `app.shortcutItems` diatur. [Panduan](/guide/extensions/#replace) menunjukkan caranya, dan [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) menjelaskan apa yang dijawab ekstensi pengganti.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) has what an item takes.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) menjelaskan apa yang diterima sebuah item.',
};
