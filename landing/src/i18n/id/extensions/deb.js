// The deb extension's page, its README (extensions/deb/README.md), in Indonesian, keyed by its English.
export default {
    deb: 'deb',
    'A Debian package for Linux, whose dependencies bring WebKitGTK.':
        'Paket Debian untuk Linux, yang dependensinya membawa WebKitGTK.',
    npm: 'npm',
    Source: 'Kode sumber',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ekstensi ini disertakan bersama `@crossbind/core-app-host`: tidak ada yang perlu diinstal atau dicantumkan.',
    Use: 'Penggunaan',
    'A Linux build writes a `.deb` named after the app beside its folder. Its dependencies bring the WebKitGTK and GTK the app runs on, and whatever its extensions list.':
        'Build Linux menulis `.deb` yang dinamai sesuai aplikasi di samping foldernya. Dependensinya membawa WebKitGTK dan GTK tempat aplikasi berjalan, serta apa pun yang dicantumkan ekstensi aplikasi.',
    Platforms: 'Platform',
    'Linux, x64 and arm64.': 'Linux, untuk x64 dan arm64.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "An extension named `deb` with an installer takes its place, and `app: { without: ['deb'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Ekstensi bernama `deb` yang menyediakan penginstal menggantikan ekstensi ini, dan `app: { without: ['deb'] }` di `crossbind.config.js` mengecualikannya. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) menjelaskan apa yang disediakan sebuah penginstal.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) berisi semua penginstal, dan `app.installers` menyebutkan penginstal yang dijalankan build, seperti `['dmg']`.",
};
