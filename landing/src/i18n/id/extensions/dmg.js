// The dmg extension's page, its README (extensions/dmg/README.md), in Indonesian, keyed by its English.
export default {
    dmg: 'dmg',
    'A macOS disk image, which is also what Apple notarizes.': 'Image disk macOS, yang juga dinotarisasi oleh Apple.',
    npm: 'npm',
    Source: 'Kode sumber',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Ekstensi ini disertakan bersama `@crossbind/extension-app`: tidak ada yang perlu diinstal atau dicantumkan.',
    Use: 'Penggunaan',
    'A macOS build writes a `.dmg` named after the app beside it: a window with the app and a link to Applications, which its user drags it to. With a Developer ID and an App Store Connect key, the disk image is what Apple notarizes.':
        'Build macOS menulis `.dmg` yang dinamai sesuai aplikasi di sampingnya: jendela berisi aplikasi dan tautan ke folder Aplikasi, tempat pengguna menyeret aplikasi itu. Dengan Developer ID dan kunci App Store Connect, image disk inilah yang dinotarisasi oleh Apple.',
    Platforms: 'Platform',
    'macOS.': 'macOS.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "An extension named `dmg` with an installer takes its place, and `without: ['dmg']` in `crossbind.config.js` leaves it out. [The reference](/reference/extension-api/publishers/#installers) says what one gives.":
        "Ekstensi bernama `dmg` yang menyediakan penginstal menggantikan ekstensi ini, dan `without: ['dmg']` di `crossbind.config.js` mengecualikannya. [Referensi](/reference/extension-api/publishers/#installers) menjelaskan apa yang disediakan sebuah penginstal.",
    "[The reference](/reference/app/installers/#installers) has every installer, and `app({ installers })` names those a build runs, as `['dmg']`.":
        "[Referensi](/reference/app/installers/#installers) berisi semua penginstal, dan `app({ installers })` menyebutkan penginstal yang dijalankan build, seperti `['dmg']`.",
};
