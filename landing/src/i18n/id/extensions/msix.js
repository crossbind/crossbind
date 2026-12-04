// The msix extension's page, its README (extensions/msix/README.md), in Indonesian, keyed by its English.
export default {
    msix: 'msix',
    "A Windows app's MSIX package: for the Microsoft Store, which signs, hosts and updates it, or handed out, signed with the app's key.":
        'Paket MSIX aplikasi Windows: untuk Microsoft Store, yang menandatangani, menyediakan, dan memperbaruinya, atau untuk dibagikan langsung, ditandatangani dengan kunci aplikasi.',
    npm: 'npm',
    Source: 'Kode sumber',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ekstensi ini disertakan bersama `@crossbind/core-app-host`: tidak ada yang perlu diinstal atau dicantumkan.',
    Use: 'Penggunaan',
    'For the Store, `app.windows.msix` in `crossbind.config.js` gives the identity Partner Center\'s Product identity page shows once the app\'s name is reserved as an "MSIX or PWA app":':
        'Untuk Store, `app.windows.msix` di `crossbind.config.js` memberikan identitas yang ditampilkan halaman “Product identity” di Partner Center setelah nama aplikasi dipesan sebagai “MSIX or PWA app”:',
    "A Windows build then writes an `.msix` named after the app and its architecture beside the app's folder, unsigned, which Partner Center takes and the Store signs.":
        'Build Windows kemudian menulis `.msix` yang dinamai sesuai aplikasi dan arsitekturnya di samping folder aplikasi, tanpa tanda tangan, yang diterima Partner Center lalu ditandatangani Store.',
    "A package to hand out instead, with `msix` in `app.installers` and no `app.windows.msix`, takes the app's id as its name and its publisher from the certificate of the app's signing key (`CROSSBIND_WINDOWS_SIGNING_*`), which signs it too. Windows installs it where that certificate is trusted.":
        'Sebaliknya, paket (package) untuk dibagikan langsung, dengan `msix` di `app.installers` dan tanpa `app.windows.msix`, memakai id aplikasi sebagai namanya dan mengambil penerbitnya dari sertifikat kunci penandatanganan aplikasi (`CROSSBIND_WINDOWS_SIGNING_*`), yang juga menandatanganinya. Windows menginstalnya di perangkat yang memercayai sertifikat tersebut.',
    "The version is `package.json`'s, as `1.2.3.0`. A prerelease such as `1.2.3-beta.1` stops the build, as the Store cannot tell it from the release.":
        'Versinya diambil dari `package.json`, dalam bentuk `1.2.3.0`. Prarilis seperti `1.2.3-beta.1` menghentikan build, karena Store tidak dapat membedakannya dari rilis.',
    "The logos come from `app.icon`, and the URL schemes and file types from `app.urlSchemes` and `app.fileTypes`. The app also opens by its executable's name, as an alias.":
        'Logo diambil dari `app.icon`, sedangkan skema URL dan jenis file dari `app.urlSchemes` dan `app.fileTypes`. Aplikasi juga dapat dibuka dengan nama file programnya, sebagai alias.',
    'An app from its package does not update itself: `updater.check()` rejects there, and the Store, or a newer package, updates it.':
        'Aplikasi yang diinstal dari paketnya tidak memperbarui dirinya sendiri: `updater.check()` ditolak di sana, dan Store, atau paket yang lebih baru, yang memperbaruinya.',
    Platforms: 'Platform',
    'Windows 10 1809 and later, x64 and arm64.': 'Windows 10 1809 dan yang lebih baru, untuk x64 dan arm64.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "An extension named `msix` with an installer takes its place, and `app: { without: ['msix'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Ekstensi bernama `msix` yang menyediakan penginstal menggantikan ekstensi ini, dan `app: { without: ['msix'] }` di `crossbind.config.js` mengecualikannya. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) menjelaskan apa yang disediakan sebuah penginstal.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) berisi semua penginstal.',
};
