// The microsoft-store extension's page, its README (extensions/microsoft-store/README.md), in Indonesian, keyed by its English.
export default {
    'microsoft-store': 'microsoft-store',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API, and submits them for certification.":
        'Mengirim paket MSIX dan listingan aplikasi Windows ke Microsoft Store melalui API pengiriman Partner Center, lalu mengajukannya untuk sertifikasi.',
    npm: 'npm',
    Source: 'Kode sumber',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        'Perintah itu menginstalnya dengan pengelola paket aplikasi dan mencantumkannya di `crossbind.config.js` aplikasi:',
    Use: 'Penggunaan',
    '`crossbind app store` lists what only Partner Center does: reserving the app\'s name as an "MSIX or PWA app", whose identity goes in `msix({ name, publisher, publisherDisplayName })`; the Entra ID application its API takes, whose tenant the account\'s owner associates first; and what the app\'s first submission still wants there, its age ratings first. An upload builds the MSIX packages, x64 and arm64, and leaves them with the listing in `store/microsoft-store` in a submission of the app, not submitted yet; the app\'s first goes up the same way and is finished in Partner Center. A release puts the listing into that submission again and commits it for certification, with no build, and `--rollout` gives the packages to a share of the app\'s users first. `crossbind app store microsoft-store --send` sends the listing alone, with no build, in a submission of the packages Partner Center has, and stops at one an upload left, naming the release.':
        '`crossbind app store` mencantumkan hal-hal yang hanya dapat dilakukan di Partner Center: memesan nama aplikasi sebagai “MSIX or PWA app”, dengan identitas yang dimasukkan ke `msix({ name, publisher, publisherDisplayName })`; aplikasi Entra ID yang diperlukan API Partner Center, dengan penyewa (tenant) yang terlebih dahulu dikaitkan oleh pemilik akun; dan apa yang masih diperlukan pengiriman pertama aplikasi di sana, dimulai dari peringkat usianya. Unggahan membangun paket (package) MSIX, untuk x64 dan arm64, lalu meninggalkannya bersama listingan di `store/microsoft-store` dalam sebuah pengiriman aplikasi yang belum diajukan; pengiriman pertama aplikasi diunggah dengan cara yang sama dan diselesaikan di Partner Center. Rilis memasukkan listingan ke pengiriman tersebut sekali lagi dan mengajukannya untuk sertifikasi, tanpa build, dan `--rollout` memberikan paket kepada sebagian pengguna aplikasi terlebih dahulu. `crossbind app store microsoft-store --send` hanya mengirim listingan, tanpa build, dalam pengiriman berisi paket yang sudah ada di Partner Center, dan berhenti jika menemukan pengiriman yang ditinggalkan unggahan, dengan menyebutkan rilis.',
    Platforms: 'Platform',
    'A Windows app.': 'Aplikasi Windows.',
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) has what it needs, the listing's files and how an upload asks for what is missing.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) menjelaskan apa yang diperlukannya, file listingan, dan cara unggahan meminta yang belum ada.',
};
