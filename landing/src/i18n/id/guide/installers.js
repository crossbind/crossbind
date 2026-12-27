// The guide's "Installers and signing" page (src/guide/pages/installers.js) in Indonesian, keyed by its English.
export default {
    'Installers and signing': 'Penginstal dan penandatanganan',
    'The disk image, Debian package, setup program and archives a desktop app build writes, and the keys that sign a macOS or Windows app.':
        'Image disk, paket Debian, program penyiapan, dan arsip yang dihasilkan build aplikasi desktop, serta kunci yang menandatangani aplikasi macOS atau Windows.',
    "`crossbind build` writes a desktop app's installers beside it: a disk image on macOS, a Debian package, a tar.gz and, on request, a snap on Linux, and a setup program, a zip and, on request, an MSIX package on Windows. Keys in the environment sign macOS and Windows apps; without them the app still builds, and the build warns what its users will see.":
        '`crossbind build` menghasilkan penginstal aplikasi desktop di samping aplikasi tersebut: image disk di macOS, paket (package) Debian, tar.gz, dan, jika diminta, snap di Linux, serta program penyiapan, zip, dan, jika diminta, paket MSIX di Windows. Kunci di variabel lingkungan menandatangani aplikasi macOS dan Windows; tanpa kunci, aplikasi tetap dibangun, dan build memberi peringatan tentang apa yang akan dilihat penggunanya.',
    'What each platform gets': 'Yang didapat setiap platform',
    '`release/<name>.dmg`: a disk image with the app beside a link to Applications, for its user to drag it there.':
        '`release/<name>.dmg`: image disk berisi aplikasi di samping tautan ke folder Aplikasi, agar pengguna dapat menyeret aplikasi ke sana.',
    '`release/<name>-linux-<arch>.deb`: a Debian package that puts the app in `/usr/lib/<package>`, its command in `/usr/bin`, and its entry and icon in the menu.':
        '`release/<name>-linux-<arch>.deb`: paket Debian yang menempatkan aplikasi di `/usr/lib/<package>`, perintahnya di `/usr/bin`, serta entri dan ikonnya di menu.',
    "`release/<name>-linux-<arch>.tar.gz`: the app's folder, which unpacks anywhere its user can write.":
        '`release/<name>-linux-<arch>.tar.gz`: folder aplikasi, yang dapat diekstrak di mana pun penggunanya memiliki izin menulis.',
    '`release/<name>-linux-<arch>.snap`: a snap for the Snap Store, made only where `extensions` lists [`snap()`](/extensions/snap/).':
        '`release/<name>-linux-<arch>.snap`: snap untuk Snap Store, yang dibuat hanya jika `extensions` mencantumkan [`snap()`](/extensions/snap/).',
    '`release/<name>-win32-<arch>-setup.exe`: a setup program that installs the app for the current user, without administrator rights, in `%LOCALAPPDATA%\\Programs\\<app name>`.':
        '`release/<name>-win32-<arch>-setup.exe`: program penyiapan yang menginstal aplikasi untuk pengguna saat ini, tanpa hak administrator, di `%LOCALAPPDATA%\\Programs\\<app name>`.',
    "`release/<name>-win32-<arch>.zip`: the app's folder, signed.":
        '`release/<name>-win32-<arch>.zip`: folder aplikasi, yang sudah ditandatangani.',
    "`release/<name>-win32-<arch>.msix`: an MSIX package, made only on request. With `msix({ name, publisher, publisherDisplayName })` it carries the identity the [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store) gives the app and stays unsigned, as the Store signs it; with `msix()` in `extensions` it is for handing out, signed with the app's key.":
        '`release/<name>-win32-<arch>.msix`: paket MSIX, yang hanya dibuat jika diminta. Dengan `msix({ name, publisher, publisherDisplayName })`, paket ini membawa identitas yang diberikan [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store) kepada aplikasi dan tetap tidak ditandatangani, karena Store yang menandatanganinya; dengan `msix()` di `extensions`, paket ini untuk dibagikan, dan ditandatangani dengan kunci aplikasi.',
    "**The Debian package** depends on WebKitGTK 4.1 (2.40 or later), GTK 3 and the packages its extensions name in `linux.depends`; `apt install ./<name>-linux-<arch>.deb` installs them with it. Its name is `name` in lower case, with hyphens for underscores, and its maintainer and description come from `package.json`'s `author` and `description`. It is not signed: apt checks repositories, not packages.":
        '**Paket Debian** bergantung pada WebKitGTK 4.1 (2.40 atau yang lebih baru), GTK 3, dan paket yang disebutkan ekstensinya di `linux.depends`; `apt install ./<name>-linux-<arch>.deb` menginstal semuanya bersama paket tersebut. Namanya adalah `name` dalam huruf kecil, dengan tanda hubung sebagai pengganti garis bawah, dan pengelola serta deskripsinya berasal dari `author` dan `description` di `package.json`. Paket ini tidak ditandatangani: apt memeriksa repositori, bukan paket.',
    "**The setup program** adds the app to the Start menu and to the apps list in Settings, whose Uninstall removes the app and keeps its data. Where the WebView2 Runtime is missing, it downloads Microsoft's installer and runs it after checking Microsoft's signature. While the app runs, an update or an uninstall asks to close it first. `/S` installs without a window.":
        '**Program penyiapan** menambahkan aplikasi ke menu Mulai dan ke daftar aplikasi di Pengaturan, tempat “Hapus instalan” menghapus aplikasi tetapi menyimpan datanya. Jika WebView2 Runtime tidak ada, program ini mengunduh penginstal dari Microsoft dan menjalankannya setelah memeriksa tanda tangan Microsoft. Selama aplikasi berjalan, pembaruan atau penghapusan instalan meminta agar aplikasi ditutup terlebih dahulu. `/S` menginstal tanpa jendela.',
    "**The tar.gz and the zip** register neither the app's link schemes nor a menu entry.":
        '**tar.gz dan zip** tidak mendaftarkan skema tautan aplikasi maupun entri menu.',
    "The package, the shortcut and the folder take the app's name, so `crossbind build` stops before compiling on a `name` that makes no Debian name, or on an app name with any of `< > : / | ? *` or a space or dot at its end.":
        'Paket, pintasan, dan folder memakai nama aplikasi, sehingga `crossbind build` berhenti sebelum mengompilasi jika `name` tidak menghasilkan nama Debian yang valid, atau jika nama aplikasi memuat salah satu dari `< > : / | ? *` atau diakhiri spasi atau titik.',
    'Choosing installers': 'Memilih penginstal',
    'A build runs every installer of its platform, with `without` listing any to skip.':
        'Build menjalankan setiap penginstal untuk platformnya, dengan `without` mencantumkan penginstal yang dilewati.',
    "That ships only a disk image and a Debian package. With the updater listed, keep `tar-gz` for Linux and `nsis` for Windows: they carry the app's [updates](/guide/updates/). Each installer is an [extension](/guide/using-extensions/), so one of your own can add a format such as AppImage.":
        'Itu hanya mengirimkan image disk dan paket Debian. Dengan pembaru tercantum, pertahankan `tar-gz` untuk Linux dan `nsis` untuk Windows: keduanya membawa [pembaruan](/guide/updates/) aplikasi. Setiap penginstal adalah sebuah [ekstensi](/guide/using-extensions/), sehingga ekstensi Anda sendiri dapat menambahkan format seperti AppImage.',
    "The setup program and the MSIX package need the app's id, which `app({ id })` sets, as above; a new app from the template has one. Without it, the build leaves the setup program out and says so, and stops where `extensions` lists `msix()`.":
        'Program penyiapan dan paket MSIX memerlukan ID aplikasi, yang diatur `app({ id })`, seperti di atas; aplikasi baru dari templat sudah memilikinya. Tanpa ID itu, build tidak menyertakan program penyiapan dan memberitahukan hal itu, serta berhenti jika `extensions` mencantumkan `msix()`.',
    'Signing a macOS app': 'Menandatangani aplikasi macOS',
    'Without a key, the build signs a macOS app ad hoc, and it opens only on the Mac that built it. With a Developer ID identity, the build signs the app with it, in the hardened runtime. With an App Store Connect API key as well, Apple notarizes the app and the build staples the ticket before making the disk image, so the app opens on any Mac, offline too. The disk image itself stays unsigned.':
        'Tanpa kunci, build menandatangani aplikasi macOS secara ad hoc, dan aplikasi hanya terbuka di Mac yang membangunnya. Dengan identitas Developer ID, build menandatangani aplikasi dengan identitas tersebut, dalam hardened runtime. Jika ada juga kunci API App Store Connect, Apple menotarisasi aplikasi dan build melekatkan (staple) tiket notarisasi sebelum membuat image disk, sehingga aplikasi terbuka di Mac mana pun, termasuk saat offline. Image disk itu sendiri tetap tidak ditandatangani.',
    'A code signing identity in the keychain, by name or hash, such as `Developer ID Application: <name> (<team>)`.':
        'Identitas penandatanganan kode di keychain, berdasarkan nama atau hash, seperti `Developer ID Application: <name> (<team>)`.',
    "The API key's `.p8` file, which App Store Connect gives once, or its text, as a CI secret holds it.":
        'File `.p8` kunci API, yang hanya diberikan App Store Connect satu kali, atau teks kunci tersebut, seperti yang disimpan secret CI.',
    "The key's ID. Not needed while the file keeps the name App Store Connect gives it, `AuthKey_<key id>.p8`.":
        'ID kunci. Tidak diperlukan selama file masih memakai nama yang diberikan App Store Connect, `AuthKey_<key id>.p8`.',
    "The issuer ID of the key's team.": 'Issuer ID tim pemilik kunci.',
    "On your own Mac, `crossbind config set APPLE_API_KEY <its .p8 file>` and `crossbind config set APPLE_API_ISSUER <its issuer ID>` keep the key in `~/.crossbind/config.json`, which takes the file's path and never the key's own text; a variable the environment sets wins over each.":
        'Di Mac Anda sendiri, `crossbind config set APPLE_API_KEY <its .p8 file>` dan `crossbind config set APPLE_API_ISSUER <its issuer ID>` menyimpan kunci di `~/.crossbind/config.json`, yang menyimpan jalur file dan tidak pernah menyimpan teks kunci itu sendiri; variabel yang diatur di lingkungan lebih diutamakan daripada keduanya.',
    'The API key alone signs nothing, since it also serves [App Store](/guide/app-store/) uploads: without an identity the app is signed ad hoc. The build stops before compiling when the keychain lacks the identity, or when two of its identities share the name, as after a renewal.':
        'Kunci API saja tidak menandatangani apa pun, karena kunci ini juga dipakai untuk unggahan [App Store](/guide/app-store/): tanpa identitas, aplikasi ditandatangani secara ad hoc. Build berhenti sebelum mengompilasi jika keychain tidak memiliki identitas tersebut, atau jika dua identitas di dalamnya memiliki nama yang sama, seperti setelah perpanjangan.',
    "Notarizing takes a few minutes; the build gives up after two hours, and a rejection stops it with Apple's log. A signed app that is not notarized opens on another Mac only after its user allows it in System Settings.":
        'Notarisasi memakan waktu beberapa menit; build berhenti menunggu setelah dua jam, dan penolakan menghentikan build dengan log dari Apple. Aplikasi bertanda tangan yang tidak dinotarisasi hanya terbuka di Mac lain setelah penggunanya mengizinkannya di Pengaturan Sistem.',
    'Signing a Windows app': 'Menandatangani aplikasi Windows',
    'Without a key, a Windows app and its setup program stay unsigned, so SmartScreen warns about them after a download. With a key in the environment, the build signs the app, the setup program and its uninstaller with Authenticode and a timestamp, using jsign.':
        'Tanpa kunci, aplikasi Windows beserta program penyiapannya tetap tidak ditandatangani, sehingga SmartScreen memberi peringatan tentang keduanya setelah diunduh. Dengan kunci di variabel lingkungan, build menandatangani aplikasi, program penyiapan, dan program penghapus instalannya dengan Authenticode dan stempel waktu, menggunakan jsign.',
    'The key can be any that jsign takes: a cloud key service (Azure Artifact Signing, formerly Trusted Signing; Azure Key Vault; AWS or Google Cloud KMS; SSL.com eSigner) or a PKCS#12 file. Key files reach the container read-only, and passwords never appear on a command line:':
        'Kunci dapat berupa apa pun yang diterima jsign: layanan kunci cloud (Azure Artifact Signing, sebelumnya Trusted Signing; Azure Key Vault; AWS atau Google Cloud KMS; SSL.com eSigner) atau file PKCS#12. File kunci sampai ke kontainer sebagai baca-saja, dan kata sandi tidak pernah muncul di baris perintah:',
    "jsign's store type, such as `TRUSTEDSIGNING`, `AZUREKEYVAULT`, `AWS`, `GOOGLECLOUD`, `ESIGNER` or `PKCS12`.":
        'Jenis penyimpanan kunci jsign, seperti `TRUSTEDSIGNING`, `AZUREKEYVAULT`, `AWS`, `GOOGLECLOUD`, `ESIGNER`, atau `PKCS12`.',
    "The key store: the service's endpoint or name, or the PKCS#12 file.":
        'Penyimpanan kunci: titik akhir atau nama layanan, atau file PKCS#12.',
    "The key's name in it.": 'Nama kunci di dalamnya.',
    "Its password, or the service's access token.": 'Kata sandinya, atau token akses layanan.',
    "The key's password, where it is not the store's.":
        'Kata sandi kunci, jika berbeda dari kata sandi penyimpanan kunci.',
    'The certificate chain, as a `.p7b` file, for a cloud key that comes without one.':
        'Rantai sertifikat, sebagai file `.p7b`, untuk kunci cloud yang tidak menyertakannya.',
    'The timestamp server.': 'Server stempel waktu.',
    'With Azure Artifact Signing, for example:': 'Misalnya, dengan Azure Artifact Signing:',
    'A hardware token cannot sign: the container does not reach it. SmartScreen trusts a certificate as its downloads build a reputation, so the first downloads of a new certificate may still warn.':
        'Token perangkat keras tidak dapat menandatangani: kontainer tidak dapat menjangkaunya. SmartScreen memercayai sertifikat seiring unduhannya membangun reputasi, sehingga unduhan pertama dari sertifikat baru mungkin masih memunculkan peringatan.',
    'Full reference: [Installers and signing](/reference/app/installers/).':
        'Referensi lengkap: [Penginstal dan penandatanganan](/reference/app/installers/).',
};
