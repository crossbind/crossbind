// The guide's "Updates" page (src/guide/pages/updates.js) in Indonesian, keyed by its English.
export default {
    Updates: 'Pembaruan',
    'Update a desktop app as a whole, or the page of an app from a store, with updates that only your key signs.':
        'Perbarui aplikasi desktop secara utuh, atau halaman aplikasi dari toko, dengan pembaruan yang hanya ditandatangani oleh kunci Anda.',
    'A desktop app can update itself from the address in `updater({ url })`, with updates signed by a key only you hold. The build writes each update beside the app, and your page decides when to install one. An app from a store updates through its store, but it can [take a new page](/guide/updates/#page-updates) from your server in between.':
        'Aplikasi desktop dapat memperbarui dirinya sendiri dari alamat di `updater({ url })`, dengan pembaruan yang ditandatangani oleh kunci yang hanya Anda pegang. Build menghasilkan setiap pembaruan di samping aplikasi, dan halaman Anda memutuskan kapan menginstalnya. Aplikasi dari toko diperbarui melalui tokonya, tetapi di antaranya dapat [mengambil halaman baru](/guide/updates/#page-updates) dari server Anda.',
    'The key': 'Kunci',
    "`crossbind add @crossbind/extension-updater` installs the updater and lists it, and `crossbind key create updater` makes the key pair. The public key goes in its call, beside the address of the update's manifest:":
        '`crossbind add @crossbind/extension-updater` menginstal pembaru dan mencantumkannya, dan `crossbind key create updater` membuat pasangan kunci. Kunci publik ditulis di pemanggilannya, di samping alamat manifes pembaruan:',
    'The private key goes in `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built, and nowhere else: whoever has it can sign an update the app installs.':
        'Kunci privat dimasukkan ke `CROSSBIND_UPDATER_PRIVATE_KEY` di tempat aplikasi dibangun, dan tidak di tempat lain: siapa pun yang memilikinya dapat menandatangani pembaruan yang akan diinstal aplikasi.',
    'What the build writes': 'Yang dihasilkan build',
    "With the private key, `crossbind build` writes each desktop app's update beside the app, signed with Ed25519:":
        'Dengan kunci privat, `crossbind build` menghasilkan pembaruan setiap aplikasi desktop di samping aplikasi, yang ditandatangani dengan Ed25519:',
    "`release/<name>-<platform>-<arch>.update.json`, the manifest: `package.json`'s version, the update's file and its signature.":
        '`release/<name>-<platform>-<arch>.update.json`, manifesnya: versi dari `package.json`, file pembaruan, dan tanda tangannya.',
    'The update file: on macOS `release/<name>-darwin-<arch>.app.zip`, the signed and notarized app; on Linux the `.tar.gz` of the `tar-gz` installer; on Windows the setup program of the `nsis` installer. Keep those packagers out of `without`.':
        'File pembaruan: di macOS `release/<name>-darwin-<arch>.app.zip`, aplikasi yang sudah ditandatangani dan dinotarisasi; di Linux `.tar.gz` dari penginstal `tar-gz`; di Windows program penyiapan dari penginstal `nsis`. Jangan cantumkan pengemas tersebut di `without`.',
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
    'Updating the page of a store app': 'Memperbarui halaman aplikasi toko',
    'An app from the App Store, Google Play or another store can take a new page from your server without a new version in the store: its HTML, CSS, JavaScript and the files beside them. Its C++, its extensions and their options stay as the store installed them. Add `pageUrl` to the call before you send the app to the store, as an app without it never asks:':
        'Aplikasi dari App Store, Google Play, atau toko lain dapat mengambil halaman baru dari server Anda tanpa versi baru di toko: HTML, CSS, JavaScript, dan file yang menyertainya. C++, ekstensi, dan opsi ekstensinya tetap seperti yang diinstal oleh toko. Tambahkan `pageUrl` ke panggilan sebelum Anda mengirim aplikasi ke toko, karena aplikasi tanpanya tidak pernah bertanya:',
    'An app that has no desktop version outside the stores needs no `url`. In the page, call `updater.ready()` once the page has drawn and its calls to the C++ answer, then look for an update:':
        'Aplikasi yang tidak punya versi desktop di luar toko tidak memerlukan `url`. Di halaman, panggil `updater.ready()` setelah halaman tergambar dan panggilannya ke C++ menjawab, lalu cari pembaruan:',
    '`updater.ready()` keeps an update. If its page does not call it within 10 seconds in front of the user, or in three starts, the app goes back to the page before and does not install that version again.':
        '`updater.ready()` mempertahankan pembaruan. Jika halamannya tidak memanggilnya dalam 10 detik di hadapan pengguna, atau dalam tiga kali mulai, aplikasi kembali ke halaman sebelumnya dan tidak menginstal versi itu lagi.',
    '`restart: false` shows the new page from the next start of the app. Without it every window shows the new page at once, so save what you need first.':
        '`restart: false` menampilkan halaman baru sejak aplikasi dimulai berikutnya. Tanpanya, setiap jendela langsung menampilkan halaman baru, jadi simpan dulu apa yang Anda perlukan.',
    'To send an update, raise the version in `package.json`, build the page for each platform with the private key set, and upload what is in `release/updates/` to where `pageUrl` points, the `.page-update` file last:':
        'Untuk mengirim pembaruan, naikkan versi di `package.json`, bangun halaman untuk setiap platform dengan kunci privat yang sudah diatur, lalu unggah isi `release/updates/` ke tempat yang ditunjuk `pageUrl`, dengan file `.page-update` paling akhir:',
    "Where `pageUrl` shows a bucket of Cloudflare R2, `crossbind updater upload` does the upload. Name the bucket in `updater()` as `uploadTo: 'https://<account>.r2.cloudflarestorage.com/<bucket>'`, and keep its access key with `crossbind config set UPDATER_ACCESS_KEY_ID` and `crossbind config set UPDATER_SECRET_ACCESS_KEY`.":
        "Jika `pageUrl` menampilkan isi bucket Cloudflare R2, `crossbind updater upload` yang mengunggahnya. Sebutkan bucket itu di `updater()` sebagai `uploadTo: 'https://<account>.r2.cloudflarestorage.com/<bucket>'`, dan simpan kunci aksesnya dengan `crossbind config set UPDATER_ACCESS_KEY_ID` dan `crossbind config set UPDATER_SECRET_ACCESS_KEY`.",
    'Do the same for each version you send to a store, so that its address answers from the first day. After a change of the C++, an extension or crossbind, the apps that are out do not take the update, and the command says so: send that change through the store.':
        'Lakukan hal yang sama untuk setiap versi yang Anda kirim ke toko, agar alamatnya menjawab sejak hari pertama. Setelah ada perubahan pada C++, ekstensi, atau crossbind, aplikasi yang sudah beredar tidak mengambil pembaruan itu, dan perintahnya memberi tahu: kirim perubahan itu melalui toko.',
    "Use this for fixes, texts and small changes. Apple's App Review Guideline 2.5.2 does not allow an app to download code that adds or changes its features, so a new feature goes through the store. [Page updates](/reference/app/updates/#page-updates) has the files, the limits and which apps an update fits.":
        'Gunakan ini untuk perbaikan, teks, dan perubahan kecil. App Review Guideline 2.5.2 dari Apple tidak mengizinkan aplikasi mengunduh kode yang menambah atau mengubah fiturnya, jadi fitur baru dikirim melalui toko. [Pembaruan halaman](/reference/app/updates/#page-updates) memuat file, batasan, dan aplikasi mana yang cocok dengan suatu pembaruan.',
    'What the build checks': 'Yang diperiksa build',
    "`crossbind build` stops before compiling unless `url` is https (or http on localhost) and names a manifest, the public key is a valid one, the `package.json` version is semver, and the private key is the public key's pair.":
        '`crossbind build` berhenti sebelum mengompilasi kecuali `url` berupa https (atau http di localhost) dan menunjuk ke manifes, kunci umum valid, versi di `package.json` berformat semver, dan kunci privat merupakan pasangan dari kunci umum.',
    'The [updater](/extensions/updater/) extension does all of this; an app has it only where its config lists it. Full reference: [Updates](/reference/app/updates/).':
        'Ekstensi [updater](/extensions/updater/) melakukan semua ini; aplikasi hanya memilikinya jika konfigurasinya mencantumkannya. Referensi lengkap: [Pembaruan](/reference/app/updates/).',
};
