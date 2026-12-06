// The updater extension's page, its README (extensions/updater/README.md), in Indonesian, keyed by its English.
export default {
    updater: 'updater',
    "A desktop app's own updates, each checked against its Ed25519 signature.":
        'Pembaruan mandiri aplikasi desktop, masing-masing diperiksa dengan tanda tangan Ed25519.',
    npm: 'npm',
    Source: 'Kode sumber',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the address of the manifest an update is listed in and the Ed25519 public key that checks it:":
        'Perintah itu menginstalnya dengan pengelola paket aplikasi dan mencantumkannya di `crossbind.config.js` aplikasi, beserta alamat manifes tempat pembaruan dicantumkan dan kunci publik Ed25519 yang memeriksanya:',
    Use: 'Penggunaan',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install` mengunduh versi yang ditemukan `updater.check`, menginstalnya setelah tanda tangannya valid, lalu menutup aplikasi dan membuka versi yang baru.',
    "`npx crossbind app key updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        '`npx crossbind app key updater` membuat pasangan kunci; build dengan kunci privat di `CROSSBIND_UPDATER_PRIVATE_KEY` menulis pembaruan setiap platform dan manifesnya yang ditandatangani di samping aplikasi.',
    Platforms: 'Platform',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'macOS, Linux, dan Windows. Aplikasi Linux memperbarui dirinya dari hasil `tar-gz`, dan aplikasi Windows dari hasil `nsis`. Aplikasi iOS atau Android diperbarui melalui tokonya, dan aplikasi Windows yang diinstal dari paket (package) MSIX melalui Windows: di sana, `updater.check()` ditolak.',
    "A store whose build takes no update of the app's own, as the Microsoft Store and the Mac App Store, leaves updater out of the build it publishes. GitHub Releases reads its url to warn where the app would not update from the newest release.":
        'Toko yang build-nya tidak menerima pembaruan milik aplikasi sendiri, seperti Microsoft Store dan Mac App Store, mengecualikan pembaru dari build yang diterbitkannya. GitHub Releases membaca url-nya untuk memperingatkan saat aplikasi tidak akan diperbarui dari rilis terbaru.',
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) has the manifest and where to put it.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) menjelaskan manifes dan tempat menaruhnya.',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        'Ekstensi ini menyertakan Monocypher 4.0.3 (BSD-2-Clause atau CC0-1.0), yang Ed25519 dan SHA-512 miliknya memeriksa pembaruan, di `native/monocypher/`; asal-usulnya ada di README folder tersebut.',
};
