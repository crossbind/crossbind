// The reference's "crossbind app" page (src/reference/pages/cli/app.js) in Indonesian, keyed by its English.
export default {
    'crossbind app': 'crossbind app',
    app: 'app',
    'Run an app during development or share a preview.':
        'Jalankan aplikasi selama pengembangan atau bagikan pratinjau.',
    "Run an app during development or share a preview. Install [the app extension](/guide/apps/) and select `output: 'app'`. Linux, Windows and Android builds use Docker by default. Build a distributable app with [crossbind build](/reference/cli/build/).":
        "Jalankan aplikasi selama pengembangan atau bagikan pratinjau. Instal [ekstensi aplikasi](/guide/apps/) dan pilih `output: 'app'`. Build Linux, Windows, dan Android menggunakan Docker secara default. Bangun aplikasi yang dapat didistribusikan dengan [crossbind build](/reference/cli/build/).",
    Commands: 'Perintah',
    'Serve the page, open the app and watch for changes. A failed rebuild keeps the last working version open.':
        'Menyajikan halaman, membuka aplikasi, dan memantau perubahan. Build ulang yang gagal membiarkan versi terakhir yang berfungsi tetap terbuka.',
    'Run `crossbind app preview` to open a preview in the crossbind app. Use `--cloud` for a cloud preview.':
        'Jalankan `crossbind app preview` untuk membuka pratinjau di aplikasi crossbind. Gunakan `--cloud` untuk pratinjau cloud.',
    'List the key types. Use `crossbind key create <name>` to generate a key.':
        'Mencantumkan jenis kunci. Gunakan `crossbind key create <name>` untuk membuat kunci.',
    'Build, package and send files to the selected stores. List store names separated by commas. A store receives each group of files in one call with a single version.':
        'Membangun, mengemas, dan mengirim file ke toko aplikasi yang dipilih. Cantumkan nama toko aplikasi yang dipisahkan koma. Toko aplikasi menerima setiap kelompok file dalam satu panggilan dengan satu versi.',
    'Release the pending version in the selected stores. A store must provide a release action. `crossbind release app-store` sends the newest TestFlight build to App Review. `crossbind release microsoft-store` sends the submission to certification.':
        'Merilis versi yang tertunda di toko aplikasi yang dipilih. Toko aplikasi harus menyediakan tindakan rilis. `crossbind release app-store` mengirim build TestFlight terbaru ke App Review. `crossbind release microsoft-store` mengirim pengiriman untuk sertifikasi.',
    'Prepare a store page. Use `--send` to submit it.':
        'Menyiapkan halaman toko aplikasi. Gunakan `--send` untuk mengirimkannya.',
    Options: 'Opsi',
    'Choose platforms, separated by commas. `host` selects this machine.':
        'Pilih platform, dipisahkan koma. `host` memilih mesin ini.',
    'Choose one or more outputs. Use `-o app` to select the app when another output produces the same form.':
        'Pilih satu atau beberapa keluaran. Gunakan `-o app` untuk memilih aplikasi jika keluaran lain menghasilkan bentuk yang sama.',
    'Choose architectures, such as `arm64` or `x64`.': 'Pilih arsitektur, seperti `arm64` atau `x64`.',
    'Choose `st` for single-threaded or `mt` for multithreaded code where the output supports both.':
        'Pilih `st` untuk kode single-thread atau `mt` untuk kode multithread jika keluaran mendukung keduanya.',
    'Choose a connected iPhone or iPad by name when several are connected. Use `-a device` for a physical iOS device.':
        'Pilih iPhone atau iPad yang terhubung berdasarkan nama jika ada beberapa yang terhubung. Gunakan `-a device` untuk perangkat iOS fisik.',
    'Choose the host for the development or preview server.':
        'Pilih host untuk server pengembangan atau server pratinjau.',
    'Choose its port.': 'Pilih port-nya.',
    'Remove a preview.': 'Hapus pratinjau.',
    'Use crossbind cloud for a preview.': 'Gunakan crossbind cloud untuk pratinjau.',
    'Select the Google Play track on upload, for example `internal`.':
        'Pilih jalur Google Play saat mengunggah, misalnya `internal`.',
    'Limit the release where the store supports a staged rollout. For example, `--rollout 10%` requests ten percent.':
        'Batasi rilis jika toko aplikasi mendukung peluncuran bertahap. Misalnya, `--rollout 10%` meminta sepuluh persen.',
    'Send the store page.': 'Kirim halaman toko aplikasi.',
    'Page tool': 'Alat halaman',
    "crossbind chooses the page tool from the config files in the project root. If it finds more than one, set `page` to the tool name, for example `page: 'webpack'`. To select Rspack or Rolldown, include its config file.":
        "crossbind memilih alat halaman dari file konfigurasi di akar proyek. Jika menemukan lebih dari satu, atur `page` ke nama alat, misalnya `page: 'webpack'`. Untuk memilih Rspack atau Rolldown, sertakan file konfigurasinya.",
    Tool: 'Alat',
    Rolldown: 'Rolldown',
    "For a custom script, set `page` to the command and its arguments, for example `page: ['node', 'build.mjs']` for esbuild or `page: ['bun', 'build.ts']` for Bun. For scripts, Rollup and Rolldown, crossbind serves the page itself and reruns the command on edits.":
        "Untuk skrip kustom, atur `page` ke perintah dan argumennya, misalnya `page: ['node', 'build.mjs']` untuk esbuild atau `page: ['bun', 'build.ts']` untuk Bun. Untuk skrip, Rollup, dan Rolldown, crossbind menyajikan halaman sendiri dan menjalankan ulang perintah saat ada perubahan.",
    "Pass page arguments after `--`. If the page and app folders overlap, set `outDir: 'release'` in crossbind.config.js and keep the page in `dist`.":
        "Teruskan argumen halaman setelah `--`. Jika folder halaman dan aplikasi tumpang-tindih, atur `outDir: 'release'` di crossbind.config.js dan simpan halaman di `dist`.",
};
