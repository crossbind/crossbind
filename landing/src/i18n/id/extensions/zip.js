// The zip extension's page, its README (extensions/zip/README.md), in Indonesian, keyed by its English.
export default {
    zip: 'zip',
    'A Windows zip, for those who take no setup program.': 'Zip Windows, bagi yang tidak memakai program penyiapan.',
    npm: 'npm',
    Source: 'Kode sumber',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ekstensi ini disertakan bersama `@crossbind/core-app-host`: tidak ada yang perlu diinstal atau dicantumkan.',
    Use: 'Penggunaan',
    'A Windows build writes a `.zip` of the signed app beside its folder. It registers nothing on the system.':
        'Build Windows menulis `.zip` berisi aplikasi yang sudah ditandatangani di samping foldernya. Zip ini tidak mendaftarkan apa pun di sistem.',
    Platforms: 'Platform',
    'Windows, x64 and arm64.': 'Windows, untuk x64 dan arm64.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "An extension named `zip` with an installer takes its place, and `app: { without: ['zip'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Ekstensi bernama `zip` yang menyediakan penginstal menggantikan ekstensi ini, dan `app: { without: ['zip'] }` di `crossbind.config.js` mengecualikannya. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) menjelaskan apa yang disediakan sebuah penginstal.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) berisi semua penginstal, dan `app.installers` menyebutkan penginstal yang dijalankan build, seperti `['dmg']`.",
};
