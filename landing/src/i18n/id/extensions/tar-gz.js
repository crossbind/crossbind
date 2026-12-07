// The tar-gz extension's page, its README (extensions/tar-gz/README.md), in Indonesian, keyed by its English.
export default {
    'tar-gz': 'tar-gz',
    'A Linux archive, which a Linux app updates itself from.':
        'Arsip Linux, yang dipakai aplikasi Linux untuk memperbarui dirinya.',
    npm: 'npm',
    Source: 'Kode sumber',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Ekstensi ini disertakan bersama `@crossbind/extension-app`: tidak ada yang perlu diinstal atau dicantumkan.',
    Use: 'Penggunaan',
    'A Linux build writes a `.tar.gz` named after the app beside its folder: the app, which unpacks anywhere its user can write and registers nothing. A Linux app that lists `updater()` updates itself from it.':
        'Build Linux menulis `.tar.gz` yang dinamai sesuai aplikasi di samping foldernya: aplikasinya, yang dapat diekstrak di mana pun penggunanya dapat menulis dan tidak mendaftarkan apa pun. Aplikasi Linux yang mencantumkan `updater()` memperbarui dirinya dari file ini.',
    Platforms: 'Platform',
    'Linux, x64 and arm64.': 'Linux, untuk x64 dan arm64.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "An extension named `tar-gz` with an installer takes its place, and `without: ['tar-gz']` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Ekstensi bernama `tar-gz` yang menyediakan penginstal menggantikan ekstensi ini, dan `without: ['tar-gz']` di `crossbind.config.js` mengecualikannya. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) menjelaskan apa yang disediakan sebuah penginstal.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app({ installers })` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) berisi semua penginstal, dan `app({ installers })` menyebutkan penginstal yang dijalankan build, seperti `['dmg']`.",
};
