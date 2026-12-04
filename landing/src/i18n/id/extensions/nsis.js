// The nsis extension's page, its README (extensions/nsis/README.md), in Indonesian, keyed by its English.
export default {
    nsis: 'nsis',
    'A Windows setup program, which a Windows app updates itself from.':
        'Program penyiapan Windows, yang dipakai aplikasi Windows untuk memperbarui dirinya.',
    npm: 'npm',
    Source: 'Kode sumber',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ekstensi ini disertakan bersama `@crossbind/core-app-host`: tidak ada yang perlu diinstal atau dicantumkan.',
    Use: 'Penggunaan',
    "A Windows build writes a `-setup.exe` named after the app beside its folder. It installs the app for the current user, with a Start menu shortcut, its URL schemes and file types, and an uninstaller; Settings lists the app with `package.json`'s `author` as its publisher. With a signing key in the environment, the setup program and its uninstaller are signed. A Windows app with `app.updater` updates itself from it.":
        'Build Windows menulis `-setup.exe` yang dinamai sesuai aplikasi di samping foldernya. Program ini menginstal aplikasi untuk pengguna saat ini, beserta pintasan di menu Mulai, skema URL dan jenis file aplikasi, serta program penghapus instalan; Pengaturan mencantumkan aplikasi dengan `author` dari `package.json` sebagai penerbitnya. Jika kunci penandatanganan tersedia di lingkungan, program penyiapan dan program penghapus instalannya ditandatangani. Aplikasi Windows dengan `app.updater` memperbarui dirinya dari program ini.',
    Platforms: 'Platform',
    'Windows.': 'Windows.',
    "It carries NSIS 3.11's license (zlib, and MIT for its System plugin), whose stub and plugins the setup program holds, in `third_party/nsis/`; provenance in its README.":
        'Ekstensi ini menyertakan lisensi NSIS 3.11 (zlib, dan MIT untuk plugin System), yang stub dan plugin miliknya dimuat dalam program penyiapan, di `third_party/nsis/`; asal-usulnya ada di README folder tersebut.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "An extension named `nsis` with an installer takes its place, and `app: { without: ['nsis'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Ekstensi bernama `nsis` yang menyediakan penginstal menggantikan ekstensi ini, dan `app: { without: ['nsis'] }` di `crossbind.config.js` mengecualikannya. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) menjelaskan apa yang disediakan sebuah penginstal.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) berisi semua penginstal, dan `app.installers` menyebutkan penginstal yang dijalankan build, seperti `['dmg']`.",
};
