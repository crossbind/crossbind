// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in Indonesian, keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Inspect the machine settings declared by the extensions in this project.':
        'Periksa pengaturan mesin yang dideklarasikan oleh ekstensi di proyek ini.',
    'Inspect the machine settings declared by the extensions in this project. Outside a project only the built-in settings are available.':
        'Periksa pengaturan mesin yang dideklarasikan oleh ekstensi di proyek ini. Di luar proyek, hanya pengaturan bawaan yang tersedia.',
    'Use `crossbind config set NAME value` for ordinary values. For a secret, omit the value and enter it at the prompt. The command shows where a secret is stored and keeps its value out of the listing. File settings take paths.':
        'Gunakan `crossbind config set NAME value` untuk nilai biasa. Untuk rahasia, hilangkan nilainya dan masukkan saat diminta. Perintah ini menunjukkan tempat rahasia disimpan dan tidak menampilkan nilainya dalam daftar. Pengaturan file menerima jalur.',
    'Set `CROSSBIND_` followed by the name to override a setting for this process. For example, `CROSSBIND_RUNNER=cloud crossbind build` uses the cloud runner. Ordinary settings live in `~/.crossbind/config.json`. Secrets use the system keychain.':
        'Atur `CROSSBIND_` diikuti nama pengaturan untuk menimpa pengaturan tersebut pada proses ini. Misalnya, `CROSSBIND_RUNNER=cloud crossbind build` menggunakan runner cloud. Pengaturan biasa disimpan di `~/.crossbind/config.json`. Rahasia menggunakan keychain sistem.',
    'Settings in an app with the store extensions': 'Pengaturan dalam aplikasi dengan ekstensi toko aplikasi',
    'Where commands run (crossbind).': 'Tempat perintah berjalan (crossbind).',
    'The origin of the cloud service (cloud).': 'Origin layanan cloud (cloud).',
    'The cloud token for a CI build (cloud).': 'Token cloud untuk build CI (cloud).',
    'The App Store Connect API key, a .p8 file (macos, app-store).':
        'Kunci API App Store Connect, file .p8 (macos, app-store).',
    'Its ID, where its file is not named AuthKey_<key id>.p8 (macos, app-store).':
        'ID-nya, jika filenya tidak bernama AuthKey_<key id>.p8 (macos, app-store).',
    "Its issuer's ID (macos, app-store).": 'ID penerbitnya (macos, app-store).',
    'The Apple team that signs an app whose config names none (macos).':
        'Tim Apple yang menandatangani aplikasi yang konfigurasinya tidak menyebutkan tim (macos).',
    'The Developer ID a macOS app is signed with outside the App Store (macos).':
        'Developer ID yang digunakan untuk menandatangani aplikasi macOS di luar App Store (macos).',
    'The addresses of your build servers, separated by commas (remote).':
        'Alamat server build Anda, dipisahkan koma (remote).',
    'One token per address, in the same order (remote).': 'Satu token per alamat, dalam urutan yang sama (remote).',
    'The local WASI SDK folder (wasi).': 'Folder WASI SDK lokal (wasi).',
    'The kind of key that signs a Windows app, as jsign names it (windows, msix, nsis).':
        'Jenis kunci yang menandatangani aplikasi Windows, sebagaimana jsign menamainya (windows, msix, nsis).',
    "Its file, or its name at the cloud's key service (windows, msix, nsis).":
        'File-nya, atau namanya di layanan kunci cloud (windows, msix, nsis).',
    "The key's name in it (windows, msix, nsis).": 'Nama kunci di dalamnya (windows, msix, nsis).',
    'Its password (windows, msix, nsis).': 'Kata sandinya (windows, msix, nsis).',
    "The key's own password (windows, msix, nsis).": 'Kata sandi kunci itu sendiri (windows, msix, nsis).',
    'Its certificates, where the key comes without them (windows, msix, nsis).':
        'Sertifikatnya, jika kunci tidak disertai sertifikat (windows, msix, nsis).',
    'The server that says when a program was signed (windows, msix, nsis).':
        'Server yang menyatakan kapan program ditandatangani (windows, msix, nsis).',
    "The repository releases go to, as owner/name, where it is not package.json's (github).":
        'Repositori tujuan rilis, sebagai owner/name, jika bukan repositori dari package.json (github).',
    "What writes to the repository's contents (github).": 'Yang menulis ke konten repositori (github).',
    'The service account that uploads, by its e-mail, whose token your own gcloud sign-in gets (google-play).':
        'Akun layanan yang mengunggah, berdasarkan emailnya, yang tokennya diperoleh dari sesi masuk gcloud Anda sendiri (google-play).',
    'Its JSON key, where no gcloud is signed in (google-play).':
        'Kunci JSON-nya, jika tidak ada gcloud yang masuk (google-play).',
    'An access token of it, as a CI makes one (google-play).': 'Token aksesnya, seperti yang dibuat CI (google-play).',
    "Your Google account's sign-in, which an upload on a terminal makes (google-play).":
        'Sesi masuk akun Google Anda, yang dibuat oleh unggahan di terminal (google-play).',
    'The tenant of the Entra ID application Partner Center knows (microsoft-store).':
        'Penyewa (tenant) aplikasi Entra ID yang dikenal Partner Center (microsoft-store).',
    'Its client id (microsoft-store).': 'ID klien-nya (microsoft-store).',
    'Its key (microsoft-store).': 'Kuncinya (microsoft-store).',
    'The sign-in to the Ubuntu One account a snap is registered with, which an upload on a terminal makes (snap-store).':
        'Sesi masuk ke akun Ubuntu One tempat snap terdaftar, yang dibuat oleh unggahan di terminal (snap-store).',
    "Your Meta account's token, which its dashboard makes and an upload on a terminal asks for (meta-horizon-store).":
        'Token akun Meta Anda, yang dibuat dasbornya dan diminta unggahan di terminal (meta-horizon-store).',
    "Meta's ovr-platform-util program, by its path or its name on the PATH (meta-horizon-store).":
        'Program ovr-platform-util dari Meta, dengan lokasinya atau namanya di PATH (meta-horizon-store).',
    "The key that signs an app's updates (updater).": 'Kunci yang menandatangani pembaruan aplikasi (updater).',
    'The ID of the access key to the bucket that page updates go to (updater).':
        'ID kunci akses ke bucket tujuan pembaruan halaman (updater).',
    'The secret of that access key (updater).':
        'Rahasia kunci akses tersebut (updater).',
    'The keystore of the key that signs an Android app for a store (android-key).':
        'Keystore dari kunci yang menandatangani aplikasi Android untuk toko aplikasi (android-key).',
    "The key's name in it (android-key).": 'Nama kunci di dalamnya (android-key).',
    'Its password (android-key).': 'Kata sandinya (android-key).',
    "The key's own password, where it has one (android-key).": 'Kata sandi kunci itu sendiri, jika ada (android-key).',
    "Godot's editor program, such as `/Applications/Godot.app/Contents/MacOS/Godot` (godot).":
        'Program editor Godot, seperti `/Applications/Godot.app/Contents/MacOS/Godot` (godot).',
    'Meta XR Simulator, such as `/Applications/MetaXRSimulator.app` (openxr).':
        'Meta XR Simulator, seperti `/Applications/MetaXRSimulator.app` (openxr).',
};
