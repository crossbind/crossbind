// The github extension's page, its README (extensions/github/README.md), in Indonesian, keyed by its English.
export default {
    github: 'github',
    "Puts a desktop app's installers and update on a GitHub release.":
        'Menempatkan penginstal dan pembaruan aplikasi desktop di GitHub Release.',
    npm: 'npm',
    Source: 'Kode sumber',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ekstensi ini disertakan bersama `@crossbind/core-app-host`: tidak ada yang perlu diinstal atau dicantumkan.',
    Use: 'Penggunaan',
    "An upload builds the desktop app and puts its installers, and with `app.updater` its update and the update's manifest, on the draft GitHub release of the version `package.json` gives. A release puts the draft out, with no build.":
        'Unggahan membangun aplikasi desktop dan menempatkan penginstalnya, dan dengan `app.updater` juga pembaruan beserta manifes pembaruannya, di draf GitHub Release untuk versi yang tertera di `package.json`. Rilis menerbitkan draf tersebut, tanpa build.',
    Platforms: 'Platform',
    'macOS, Linux and Windows apps.': 'Aplikasi macOS, Linux, dan Windows.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "An extension named `github` with a publisher takes its place, and `app: { without: ['github'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Ekstensi bernama `github` yang menyediakan penerbit menggantikan ekstensi ini, dan `app: { without: ['github'] }` di `crossbind.config.js` mengecualikannya. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) menjelaskan apa yang disediakan sebuah penerbit.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) has the token it takes and the address `app.updater.url` points at.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) menjelaskan token yang diperlukannya dan alamat yang dituju `app.updater.url`.',
};
