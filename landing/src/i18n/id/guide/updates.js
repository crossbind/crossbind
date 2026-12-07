// The guide's "Updates" page (src/guide/pages/updates.js) in Indonesian, keyed by its English.
export default {
    Updates: 'Pembaruan',
    'A desktop app that updates itself: the key pair, the signed update the build writes, and the page code that checks for one and installs it.':
        'Aplikasi desktop yang memperbarui dirinya sendiri: pasangan kunci, pembaruan bertanda tangan yang dihasilkan build, dan kode halaman yang memeriksa ketersediaan pembaruan lalu menginstalnya.',
    'A desktop app can update itself from the address in `updater({ url })`, with updates signed by a key only you hold. The build writes each update beside the app, and your page decides when to install one. iOS and Android apps update through their stores, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'Aplikasi desktop dapat memperbarui dirinya sendiri dari alamat di `updater({ url })`, dengan pembaruan yang ditandatangani oleh kunci yang hanya Anda pegang. Build menghasilkan setiap pembaruan di samping aplikasi, dan halaman Anda memutuskan kapan menginstalnya. Aplikasi iOS dan Android diperbarui melalui tokonya masing-masing, dan aplikasi Windows yang diinstal dari paket (package) MSIX diperbarui melalui Windows: di sana, `updater.check()` ditolak.',
    'The key': 'Kunci',
    "`crossbind add @crossbind/extension-updater` installs the updater and lists it, and `crossbind app key updater` makes the key pair. The public key goes in its call, beside the address of the update's manifest:":
        '`crossbind add @crossbind/extension-updater` menginstal pembaru dan mencantumkannya, dan `crossbind app key updater` membuat pasangan kunci. Kunci publik ditulis di pemanggilannya, di samping alamat manifes pembaruan:',
    'The private key goes in `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built, and nowhere else: whoever has it can sign an update the app installs.':
        'Kunci privat dimasukkan ke `CROSSBIND_UPDATER_PRIVATE_KEY` di tempat aplikasi dibangun, dan tidak di tempat lain: siapa pun yang memilikinya dapat menandatangani pembaruan yang akan diinstal aplikasi.',
    'What the build writes': 'Yang dihasilkan build',
    "With the private key, `crossbind app build` writes each desktop app's update beside the app, signed with Ed25519:":
        'Dengan kunci privat, `crossbind app build` menghasilkan pembaruan setiap aplikasi desktop di samping aplikasi, yang ditandatangani dengan Ed25519:',
    "`dist/<name>-<platform>-<arch>.update.json`, the manifest: `package.json`'s version, the update's file and its signature.":
        '`dist/<name>-<platform>-<arch>.update.json`, manifesnya: versi dari `package.json`, file pembaruan, dan tanda tangannya.',
    'The update file: on macOS `dist/<name>-darwin-<arch>.app.zip`, the signed and notarized app; on Linux the `.tar.gz` of the `tar-gz` installer; on Windows the setup program of the `nsis` installer. So `app({ installers })` has to keep those two.':
        'File pembaruan: di macOS `dist/<name>-darwin-<arch>.app.zip`, aplikasi yang sudah ditandatangani dan dinotarisasi; di Linux file `.tar.gz` dari penginstal `tar-gz`; di Windows program penyiapan dari penginstal `nsis`. Jadi, `app({ installers })` harus mempertahankan kedua penginstal tersebut.',
    'Upload both where `url` points, the file beside the manifest; `{platform}` is `darwin`, `linux` or `win32`, and `{arch}` is `x64` or `arm64`. A GitHub release works as it is: [GitHub Releases](/guide/github-releases/#updates) uploads them and gives the address.':
        'Unggah keduanya ke tempat yang ditunjuk `url`, file pembaruan di samping manifes; `{platform}` adalah `darwin`, `linux`, atau `win32`, dan `{arch}` adalah `x64` atau `arm64`. GitHub Release dapat langsung dipakai: [GitHub Releases](/guide/github-releases/#updates) mengunggah keduanya dan memberikan alamatnya.',
    'Checking from the page': 'Memeriksa dari halaman',
    'The page checks for an update and installs it when it decides to, such as after its user agrees; the app never asks on its own:':
        'Halaman memeriksa pembaruan dan menginstalnya saat halaman memutuskan, misalnya setelah penggunanya setuju; aplikasi tidak pernah bertanya dengan sendirinya:',
    "`updater.check()` resolves to `{ version }` when the manifest's version is newer than the app's (by semver), else `null`.":
        '`updater.check()` menghasilkan `{ version }` jika versi di manifes lebih baru daripada versi aplikasi (menurut semver), jika tidak `null`.',
    "`updater.install()` downloads the file and installs it only if the signature covers the app's id, platform, architecture, version and the file's SHA-512. The app then quits and opens the new version, so save what you need first; the promise rejects if installing fails.":
        '`updater.install()` mengunduh file dan menginstalnya hanya jika tanda tangan mencakup ID, platform, arsitektur, dan versi aplikasi, serta SHA-512 file tersebut. Aplikasi lalu keluar dan membuka versi baru, jadi simpan dulu apa yang Anda perlukan; promise ditolak jika penginstalan gagal.',
    'One check or install runs at a time; another rejects meanwhile. A manifest over 64 KiB or a file over 2 GiB fails.':
        'Hanya satu pemeriksaan atau penginstalan yang berjalan pada satu waktu; pemeriksaan atau penginstalan lain yang dimulai sementara itu ditolak. Manifes yang lebih dari 64 KiB atau file yang lebih dari 2 GiB akan gagal.',
    'In development, `check()` works but `install()` replaces nothing.':
        'Selama pengembangan, `check()` berfungsi, tetapi `install()` tidak mengganti apa pun.',
    'The app\'s C++ calls the same by name, with `invoke("updater.check", …)` from `<crossbind/extension.h>`.':
        'C++ aplikasi memanggil fungsi yang sama berdasarkan nama, dengan `invoke("updater.check", …)` dari `<crossbind/extension.h>`.',
    'How it installs': 'Cara pembaruan diinstal',
    "**macOS:** the bundle in the zip takes the app's place, and opens.":
        '**macOS:** bundel di dalam zip menggantikan aplikasi, lalu dibuka.',
    "**Linux:** the folder in the archive takes the app's place, and its executable opens.":
        '**Linux:** folder di dalam arsip menggantikan aplikasi, lalu file programnya dibuka.',
    '**Windows:** the setup program waits up to 30 seconds for the app to quit, installs the update and opens it; if the app does not quit, it opens the old one again.':
        '**Windows:** program penyiapan menunggu hingga 30 detik sampai aplikasi keluar, menginstal pembaruan, lalu membukanya; jika aplikasi tidak keluar, program penyiapan membuka kembali versi lama.',
    'On macOS and Linux the swap happens in one step, which local file systems such as APFS and ext4 support; on a network share the update fails and the app stays as it is. An app updates only where its user can change it: a macOS app run from its disk image or download folder updates once moved to Applications, and a Linux app installed from its Debian package updates through the package manager.':
        'Di macOS dan Linux, penggantian terjadi dalam satu langkah, yang didukung oleh sistem file lokal seperti APFS dan ext4; di folder bersama jaringan, pembaruan gagal dan aplikasi tetap seperti semula. Aplikasi hanya diperbarui jika penggunanya dapat mengubahnya: aplikasi macOS yang dijalankan dari image disk atau folder unduhan diperbarui setelah dipindahkan ke folder Aplikasi, dan aplikasi Linux yang diinstal dari paket Debian diperbarui melalui pengelola paket.',
    'Who an update comes from': 'Dari siapa pembaruan berasal',
    'An app signed for its platform accepts updates only from its own signer, so the updater key alone cannot install anything else:':
        'Aplikasi yang ditandatangani untuk platformnya hanya menerima pembaruan dari penanda tangannya sendiri, sehingga kunci pembaru (updater) saja tidak dapat menginstal apa pun selain itu:',
    "**macOS:** the bundle in the zip must meet the requirement the app's own signature states; for a Developer ID, that names its identifier and team.":
        '**macOS:** bundel di dalam zip harus memenuhi persyaratan yang dinyatakan oleh tanda tangan aplikasi itu sendiri; untuk Developer ID, persyaratan tersebut menyebutkan pengidentifikasi dan timnya.',
    "**Windows:** the setup program must carry an Authenticode signature Windows trusts, whose certificate has the same common name as the app's. A common name is only a name: any authority Windows trusts may certify it for whoever it finds holds it, and Windows checks no revocation for it.":
        '**Windows:** program penyiapan harus membawa tanda tangan Authenticode yang dipercaya Windows, dengan sertifikat yang memiliki common name yang sama dengan sertifikat aplikasi. Common name hanyalah sebuah nama: otoritas mana pun yang dipercaya Windows dapat menerbitkan sertifikat untuk nama itu kepada siapa pun yang menurutnya memegang nama tersebut, dan Windows tidak memeriksa pencabutannya.',
    'A renewed certificate keeps the team and the common name, so its updates install. An app signed ad hoc or not at all, and a Linux app, accept any update the key signed. A Windows app signed with a certificate Windows does not trust, such as a self-signed one, installs no update and says why.':
        'Sertifikat yang diperpanjang mempertahankan tim dan common name, sehingga pembaruannya tetap terinstal. Aplikasi yang ditandatangani secara ad hoc atau tidak ditandatangani sama sekali, serta aplikasi Linux, menerima pembaruan apa pun yang ditandatangani kunci tersebut. Aplikasi Windows yang ditandatangani dengan sertifikat yang tidak dipercaya Windows, seperti sertifikat yang ditandatangani sendiri, tidak menginstal pembaruan apa pun dan menyebutkan alasannya.',
    'What the build checks': 'Yang diperiksa build',
    "`crossbind app build` stops before compiling unless `url` is https (or http on localhost) and names a manifest, the public key is a valid one, the `package.json` version is semver, and the private key is the public key's pair.":
        '`crossbind app build` berhenti sebelum mengompilasi kecuali `url` berupa https (atau http di localhost) dan menunjuk ke manifes, kunci umum valid, versi di `package.json` berformat semver, dan kunci privat merupakan pasangan dari kunci umum.',
    'The [updater](/extensions/updater/) extension does all of this; a desktop app has it only where its config lists it. Full reference: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates).':
        'Ekstensi [updater](/extensions/updater/) melakukan semua ini; aplikasi desktop hanya memilikinya jika konfigurasinya mencantumkannya. Referensi lengkap: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates).',
};
