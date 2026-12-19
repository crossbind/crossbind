// The reference's "The api and doctor" page (src/reference/pages/extension-api/api.js) in Indonesian, keyed by its English.
export default {
    'Outputs and build services': 'Keluaran dan layanan build',
    'An output declares how to make its files and what kind of file each one is.':
        'Keluaran mendeklarasikan cara membuat file-filenya dan jenis setiap file.',
    'An output declares how to make its files and what kind of file each one is. An extension uses the services passed into its callbacks.':
        'Keluaran mendeklarasikan cara membuat file-filenya dan jenis setiap file. Ekstensi menggunakan layanan yang diteruskan ke callback-nya.',
    'Output callbacks': 'Callback keluaran',
    'The `outputs` map keys are the names selected by `-o`. An output that needs a web page sets `page: true`. The core asks the selected tool for the page before calling `assemble`. A development session serves the page separately.':
        'Kunci peta `outputs` adalah nama yang dipilih oleh `-o`. Keluaran yang memerlukan halaman web mengatur `page: true`. Inti meminta halaman dari alat yang dipilih sebelum memanggil `assemble`. Sesi pengembangan menyajikan halaman secara terpisah.',
    '`build` and `assemble` return a map from produced files to their publication names. A plain name copies files individually into the output directory. Use this for an editable project where Xcode or Gradle adds files. This mode cannot publish symbolic links.':
        '`build` dan `assemble` mengembalikan peta dari file yang dihasilkan ke nama publikasinya. Nama biasa menyalin file satu per satu ke direktori keluaran. Gunakan ini untuk proyek yang dapat diedit, tempat Xcode atau Gradle menambahkan file. Mode ini tidak dapat menerbitkan symlink.',
    'An object such as `{ name, form, arch }` publishes the item as a unit. It preserves symbolic links. An unrelated file in an existing directory prevents replacement. Choose this for a self-contained bundle such as a macOS app.':
        'Objek seperti `{ name, form, arch }` menerbitkan item sebagai satu kesatuan. Objek ini mempertahankan symlink. File yang tidak terkait di direktori yang sudah ada mencegah penggantian. Pilih ini untuk bundle mandiri seperti aplikasi macOS.',
    'The output’s `product` describes properties such as the app identity. The [publisher](/reference/extension-api/publishers/) receives shared properties once and platform-specific values on each file.':
        '`product` milik keluaran menjelaskan properti seperti identitas aplikasi. [Penerbit](/reference/extension-api/publishers/) menerima properti bersama satu kali dan nilai khusus platform pada setiap file.',
    Diagnostics: 'Diagnostik',
    'Use `crossbind doctor` to check the project. A custom command receives its declared arguments and options. Use the supplied `run` service for programs and `settings` for machine settings. Shared build utilities are available from [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).':
        'Gunakan `crossbind doctor` untuk memeriksa proyek. Perintah kustom menerima argumen dan opsi yang dideklarasikannya. Gunakan layanan `run` yang disediakan untuk program dan `settings` untuk pengaturan mesin. Utilitas build bersama tersedia dari [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).',
};
