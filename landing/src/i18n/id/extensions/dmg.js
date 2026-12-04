// The dmg extension's page, its README (extensions/dmg/README.md), in Indonesian, keyed by its English.
export default {
    dmg: 'dmg',
    'A macOS disk image, which is also what Apple notarizes.': 'Image disk macOS, yang juga dinotarisasi oleh Apple.',
    npm: 'npm',
    Source: 'Kode sumber',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ekstensi ini disertakan bersama `@crossbind/core-app-host`: tidak ada yang perlu diinstal atau dicantumkan.',
    Use: 'Penggunaan',
    'A macOS build writes a `.dmg` named after the app beside it: a window with the app and a link to Applications, which its user drags it to. With a Developer ID and an App Store Connect key, the disk image is what Apple notarizes.':
        'Build macOS menulis `.dmg` yang dinamai sesuai aplikasi di sampingnya: jendela berisi aplikasi dan tautan ke folder Aplikasi, tempat pengguna menyeret aplikasi itu. Dengan Developer ID dan kunci App Store Connect, image disk inilah yang dinotarisasi oleh Apple.',
    Platforms: 'Platform',
    'macOS.': 'macOS.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "An extension named `dmg` with an installer takes its place, and `app: { without: ['dmg'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Ekstensi bernama `dmg` yang menyediakan penginstal menggantikan ekstensi ini, dan `app: { without: ['dmg'] }` di `crossbind.config.js` mengecualikannya. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) menjelaskan apa yang disediakan sebuah penginstal.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) berisi semua penginstal, dan `app.installers` menyebutkan penginstal yang dijalankan build, seperti `['dmg']`.",
};
