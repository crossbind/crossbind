// The reference's "crossbind doctor" page (src/reference/pages/cli/doctor.js) in Indonesian, keyed by its English.
export default {
    'crossbind doctor': 'crossbind doctor',
    doctor: 'doctor',
    'Checks this machine and the project for what a build needs.':
        'Memeriksa apakah mesin ini dan proyek memiliki apa yang dibutuhkan build.',
    "`crossbind doctor` checks this machine and the project for what crossbind's builds need.":
        '`crossbind doctor` memeriksa apakah mesin ini dan proyek memiliki apa yang dibutuhkan build crossbind.',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        'Memeriksa apakah mesin ini dan proyek di folder saat ini memiliki yang dibutuhkan build crossbind: Node; Docker, atau runner dari `RUNNER=REMOTE`; di Mac, Xcode, CMake, dan `@crossbind/bridge-tools`; apakah konfigurasi dan ekstensi proyek dapat dimuat; dan untuk aplikasi, alatnya, `adb`, dan yang dibutuhkan setiap penginstal. Ekstensi dapat menambahkan pemeriksaannya sendiri, seperti `@crossbind/extension-conan` yang memeriksa `conan` di `PATH`.',
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        'Setiap pemeriksaan mencetak satu baris: `✓` jika berhasil, `!` untuk peringatan, yang menghentikan sebagian build, atau `✗` untuk masalah, yang menghentikan build, beserta langkah yang perlu diambil. Perintah ini keluar dengan kode 1 jika ada masalah. Perintah ini tidak menanyakan apa pun dan tidak mengubah apa pun, sehingga CI juga dapat menjalankannya; di luar proyek, perintah ini hanya memeriksa mesin. Untuk toko aplikasi dan kunci yang menandatangani aplikasi, jalankan `crossbind app store` dan `crossbind app key`.',
};
