// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in Indonesian, keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Reads and writes the machine settings in ~/.crossbind/config.json, and lists every key.':
        'Membaca dan menulis pengaturan mesin di ~/.crossbind/config.json, dan mencantumkan setiap kunci.',
    "`crossbind config` reads and writes this machine's settings, in `~/.crossbind/config.json`.":
        '`crossbind config` membaca dan menulis pengaturan mesin ini, di `~/.crossbind/config.json`.',
    'Prints the value and default of `<key>` and of every key whose name contains it.':
        'Mencetak nilai dan nilai default `<key>` serta setiap kunci yang namanya mengandung teks tersebut.',
    'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.':
        'Mengatur kunci di `~/.crossbind/config.json`. Kunci yang tidak dikenal akan ditolak.',
    'Removes a key, so its default applies again.':
        'Menghapus kunci, sehingga nilai default kunci tersebut berlaku lagi.',
    "Prints the machine settings (`system`, the default). `all` adds the project's resolved configuration and `project` prints only that, so both need a project.":
        'Mencetak pengaturan mesin (`system`, default). `all` menambahkan konfigurasi proyek hasil resolusi dan `project` hanya mencetak konfigurasi itu, sehingga keduanya memerlukan proyek.',
    'Lists every key with its description and default.':
        'Mencantumkan setiap kunci beserta deskripsi dan nilai default masing-masing.',
    'The keys:': 'Daftar kunci:',
    'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.':
        'Tempat langkah toolchain dijalankan: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL`, atau `REMOTE`. Variabel lingkungan: `CROSSBIND_RUNNER`.',
    'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.':
        'Alamat runner untuk `RUNNER=REMOTE`. Variabel lingkungan: nama yang sama dengan awalan `CROSSBIND_`.',
    'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.':
        'crossbind cloud untuk perintah akun dan build cloud. Variabel lingkungan: `CROSSBIND_CLOUD_URL`.',
    'The Xcode development team iOS builds sign with.':
        'Tim pengembangan Xcode yang dipakai build iOS untuk menandatangani.',
    "This machine's upload key, which signs an Android app's release and its bundle for Google Play, and its alias in the keystore; `crossbind app key upload` sets both. Environment: `CROSSBIND_ANDROID_KEYSTORE` and `CROSSBIND_ANDROID_KEY_ALIAS`.":
        'Kunci unggahan mesin ini, yang menandatangani rilis aplikasi Android beserta bundelnya untuk Google Play, dan aliasnya di keystore; `crossbind app key upload` mengatur keduanya. Variabel lingkungan: `CROSSBIND_ANDROID_KEYSTORE` dan `CROSSBIND_ANDROID_KEY_ALIAS`.',
    "The e-mail of the service account `crossbind app upload` uploads to Google Play as, through this machine's `gcloud` login, so no key of it exists. Environment: `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`.":
        'Email akun layanan yang dipakai `crossbind app upload` untuk mengunggah ke Google Play, melalui sesi masuk `gcloud` di mesin ini, sehingga tidak ada kunci untuk akun tersebut. Variabel lingkungan: `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`.',
    'The JSON key of that service account, where `gcloud` is not, as in CI. Environment: `CROSSBIND_GOOGLE_PLAY_KEY`.':
        'Kunci JSON akun layanan tersebut, di tempat yang tidak memiliki `gcloud`, seperti di CI. Variabel lingkungan: `CROSSBIND_GOOGLE_PLAY_KEY`.',
    "The path of the `.p8` file of the App Store Connect API key with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go to it in place of Xcode's account, and Apple notarizes a macOS app. `crossbind config set` keeps the path whole, and never the key's own text. Environment: `CROSSBIND_APPLE_API_KEY`.":
        'Jalur file `.p8` milik kunci API App Store Connect yang dipakai `crossbind app store --send` dan `crossbind app release` untuk menjangkau App Store Connect, yang dipakai unggahan untuk mengirim ke sana sebagai pengganti akun Xcode, dan yang dipakai Apple untuk menotarisasi aplikasi macOS. `crossbind config set` menyimpan jalur tersebut secara utuh, dan tidak pernah menyimpan teks kunci itu sendiri. Variabel lingkungan: `CROSSBIND_APPLE_API_KEY`.',
    "The key's ID, which the file's name gives where it is App Store Connect's `AuthKey_<key id>.p8`, and the issuer ID App Store Connect shows above its keys. Environment: `CROSSBIND_APPLE_API_KEY_ID` and `CROSSBIND_APPLE_API_ISSUER`.":
        'ID kunci, yang tersirat dari nama file jika file tersebut masih bernama `AuthKey_<key id>.p8` dari App Store Connect, dan “Issuer ID” yang ditampilkan App Store Connect di atas daftar kuncinya. Variabel lingkungan: `CROSSBIND_APPLE_API_KEY_ID` dan `CROSSBIND_APPLE_API_ISSUER`.',
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        'wasi-sdk lokal, versi 34 atau yang lebih baru, untuk build WASI dengan `RUNNER=LOCAL`. Variabel lingkungan: `CROSSBIND_WASI_SDK_PATH`.',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        'Awalan registri untuk menarik image dengan versi terkunci; digest rilis tetap dipakai. Variabel lingkungan: `CROSSBIND_REGISTRY_MIRROR`.',
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        'Image yang dipakai sebagai pengganti image dengan versi terkunci. Tanpa digest rilis, build tidak lagi dapat direproduksi. Variabel lingkungan: `CROSSBIND_IMAGE_WEB` dan sejenisnya.',
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        'Token runner bukan kunci konfigurasi: `CROSSBIND_TOKEN` dan `CROSSBIND_TOKEN_<IMAGE>` hanya diambil dari variabel lingkungan.',
};
