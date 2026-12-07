// The links extension's page, its README (extensions/links/README.md), in Indonesian, keyed by its English.
export default {
    links: 'links',
    'URL schemes and, on a phone, the https links of your sites.': 'Skema URL dan, di ponsel, tautan https situs Anda.',
    npm: 'npm',
    Source: 'Kode sumber',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Ekstensi ini disertakan bersama `@crossbind/extension-app`: tidak ada yang perlu diinstal atau dicantumkan.',
    Use: 'Penggunaan',
    'Listening first, then asking, misses no link, the one the app was launched with among them.':
        'Mendengarkan terlebih dahulu, baru kemudian bertanya, memastikan tidak ada tautan yang terlewat, termasuk tautan yang meluncurkan aplikasi.',
    Options: 'Opsi',
    "`app({ urlSchemes })` names the schemes whose links open the app, as `['myapp']`, and on iOS and Android `app({ links })` the https links of your sites, as `['example.com/invite']`. The app has this extension only where one of them is set.":
        "`app({ urlSchemes })` menyebutkan skema yang tautannya membuka aplikasi, seperti `['myapp']`, dan di iOS serta Android, `app({ links })` menyebutkan tautan https situs Anda, seperti `['example.com/invite']`. Aplikasi hanya memiliki ekstensi ini jika salah satunya diatur.",
    Platforms: 'Platform',
    'URL schemes on macOS, Linux, Windows, iOS and Android; https links on iOS and Android.':
        'Skema URL di macOS, Linux, Windows, iOS, dan Android; tautan https di iOS dan Android.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "It holds the role `links`. An extension with `replaces: 'links'` takes it; `without: ['links']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ urlSchemes })` or `app({ links })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ekstensi ini memegang peran `links`. Ekstensi dengan `replaces: 'links'` mengambil alih peran tersebut; `without: ['links']` di `crossbind.config.js` mengecualikannya. Build berhenti jika ekstensi ini dikecualikan sementara `app({ urlSchemes })` atau `app({ links })` diatur. [Panduan](/guide/extensions/#replace) menunjukkan caranya, dan [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) menjelaskan apa yang dijawab ekstensi pengganti.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links) has the rules of each.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links) berisi aturan masing-masing.',
};
