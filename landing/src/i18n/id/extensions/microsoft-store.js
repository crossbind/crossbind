// The microsoft-store extension's page, its README (extensions/microsoft-store/README.md), in Indonesian, keyed by its English.
export default {
    'microsoft-store': 'microsoft-store',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API, and submits them for certification.":
        'Mengirim paket MSIX dan listingan aplikasi Windows ke Microsoft Store melalui API pengiriman Partner Center, lalu mengajukannya untuk sertifikasi.',
    npm: 'npm',
    Source: 'Kode sumber',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ekstensi ini disertakan bersama `@crossbind/core-app-host`: tidak ada yang perlu diinstal atau dicantumkan.',
    Use: 'Penggunaan',
    '`crossbind app store` lists what only Partner Center does: reserving the app\'s name as an "MSIX or PWA app", whose identity goes in `app.windows.msix`; the Entra ID application its API takes, whose tenant the account\'s owner associates first; and what the app\'s first submission still wants there, its age ratings first. An upload builds the MSIX packages, x64 and arm64, and leaves them with the listing in `store/microsoft-store` in a submission of the app, not submitted yet; the app\'s first goes up the same way and is finished in Partner Center. A release puts the listing into that submission again and commits it for certification, with no build, and `--rollout` gives the packages to a share of the app\'s users first. `crossbind app store microsoft-store --send` sends the listing alone, with no build, in a submission of the packages Partner Center has, and stops at one an upload left, naming the release.':
        '`crossbind app store` mencantumkan hal-hal yang hanya dapat dilakukan di Partner Center: memesan nama aplikasi sebagai “MSIX or PWA app”, dengan identitas yang dimasukkan ke `app.windows.msix`; aplikasi Entra ID yang diperlukan API Partner Center, dengan penyewa (tenant) yang terlebih dahulu dikaitkan oleh pemilik akun; dan apa yang masih diperlukan pengiriman pertama aplikasi di sana, dimulai dari peringkat usianya. Unggahan membangun paket (package) MSIX, untuk x64 dan arm64, lalu meninggalkannya bersama listingan di `store/microsoft-store` dalam sebuah pengiriman aplikasi yang belum diajukan; pengiriman pertama aplikasi diunggah dengan cara yang sama dan diselesaikan di Partner Center. Rilis memasukkan listingan ke pengiriman tersebut sekali lagi dan mengajukannya untuk sertifikasi, tanpa build, dan `--rollout` memberikan paket kepada sebagian pengguna aplikasi terlebih dahulu. `crossbind app store microsoft-store --send` hanya mengirim listingan, tanpa build, dalam pengiriman berisi paket yang sudah ada di Partner Center, dan berhenti jika menemukan pengiriman yang ditinggalkan unggahan, dengan menyebutkan rilis.',
    Platforms: 'Platform',
    'A Windows app.': 'Aplikasi Windows.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "An extension named `microsoft-store` with a publisher takes its place, and `app: { without: ['microsoft-store'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Ekstensi bernama `microsoft-store` yang menyediakan penerbit menggantikan ekstensi ini, dan `app: { without: ['microsoft-store'] }` di `crossbind.config.js` mengecualikannya. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) menjelaskan apa yang disediakan sebuah penerbit.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) has what it needs, the listing's files and how an upload asks for what is missing.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) menjelaskan apa yang diperlukannya, file listingan, dan cara unggahan meminta yang belum ada.',
};
