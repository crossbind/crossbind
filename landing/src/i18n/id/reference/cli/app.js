// The reference's "crossbind app" page (src/reference/pages/cli/app.js) in Indonesian, keyed by its English.
export default {
    "VR previews in crossbind Lab":
        "Pratinjau VR di crossbind Lab",
    "In hybrid builds, **Open in window** blocks `openxr.*` calls. **Open with VR** allows only the verified project to make those calls while its preview is open. After `session.end()` the project can start another session. After pressing Back in VR, reopen the project from Lab to grant access again.":
        "Dalam build hibrida, **Buka di jendela** memblokir panggilan `openxr.*`. Dengan **Buka dengan VR**, hanya proyek terverifikasi yang dapat melakukan panggilan ini selama pratinjaunya terbuka. Setelah `session.end()`, proyek dapat memulai sesi lain. Setelah menekan Kembali di VR, buka lagi proyek dari Lab untuk memberikan akses kembali.",
    "Override Lab detection with `window`, `vr` or `hybrid`.":
        "Ganti deteksi Lab dengan `window`, `vr`, atau `hybrid`.",
    'Add this option to `app preview --web --snapshot <id>` to print a private browser link. The recipient needs their own project key with `snapshots:read` permission. The browser displays the offline web build in a sandbox. For the local simulator, omit `--link`.':
        'Tambahkan opsi ini ke `app preview --web --snapshot <id>` untuk menampilkan tautan privat. Penerima memerlukan kunci proyek sendiri dengan izin `snapshots:read`. Peramban menampilkan build web luring di lingkungan terisolasi. Untuk simulator lokal, hilangkan `--link`.',
    'Use `crossbind app preview --web` or `crossbind app dev --web` to simulate native controls in a browser without signing in. It uses the web build on 127.0.0.1 and excludes `--cloud` and `--remove`. Check appearance and system features with `app dev`.':
        'Gunakan `crossbind app preview --web` atau `crossbind app dev --web` untuk menyimulasikan kontrol native di peramban tanpa masuk. Perintah ini menyajikan build web di 127.0.0.1 dan tidak menerima `--cloud` atau `--remove`. Periksa tampilan dan fitur sistem dengan `app dev`.',
    'With `app preview --web`, open a trusted build from `crossbind cloud previews`. You need `snapshots:read` access. The build must work offline with `index.html` at the root. The CLI serves it from memory on a fresh local port. Omit `--host` and `--port`.':
        'Gunakan `app preview --web` untuk membuka build tepercaya dari daftar `crossbind cloud previews`. Anda memerlukan izin `snapshots:read`. Build harus bisa berjalan secara luring dan memiliki `index.html` di direktori utama. CLI menyajikannya dari memori melalui port lokal baru. Jangan sertakan `--host` dan `--port`.',
    'For `--snapshot`, supply both IDs or set `CROSSBIND_WORKSPACE` and `CROSSBIND_PROJECT`.':
        'Untuk `--snapshot`, berikan kedua ID atau tetapkan `CROSSBIND_WORKSPACE` dan `CROSSBIND_PROJECT`.',
    'Upload the directory saved by `--stage-package` without rebuilding. Specify one store and platform.':
        'Unggah direktori yang disimpan dengan `--stage-package` tanpa membangun ulang. Tentukan satu toko dan satu platform.',
    'Stop `release` if the latest tested build has a different number. Send Google Play listing changes separately with `store --send`.':
        'Jika nomor build terakhir yang diuji berbeda, `release` berhenti. Kirim perubahan halaman Google Play secara terpisah dengan `store --send`.',
    'Use `store` to check this build in Google Play production or App Store review.':
        'Gunakan `store` untuk memeriksa status build ini di jalur produksi Google Play atau dalam peninjauan App Store.',
    'crossbind app': 'crossbind app',
    app: 'app',
    'Run an app during development or share a preview.':
        'Jalankan aplikasi selama pengembangan atau bagikan pratinjau.',
    "Run an app during development or share a preview. Install [the app extension](/guide/apps/) and select `output: 'app'`. Linux, Windows and Android builds use Docker by default. Build a distributable app with [crossbind build](/reference/cli/build/).":
        "Jalankan aplikasi selama pengembangan atau bagikan pratinjau. Instal [ekstensi aplikasi](/guide/apps/) dan pilih `output: 'app'`. Build Linux, Windows, dan Android menggunakan Docker secara default. Bangun aplikasi yang dapat didistribusikan dengan [crossbind build](/reference/cli/build/).",
    Commands: 'Perintah',
    'Serve the page, open the app and watch for changes. A failed rebuild keeps the last working version open.':
        'Menyajikan halaman, membuka aplikasi, dan memantau perubahan. Build ulang yang gagal membiarkan versi terakhir yang berfungsi tetap terbuka.',
    'Build the project that `crossbind build -p ios` or `-p android` wrote and open the app in the iOS Simulator, on an iPhone or iPad with `-a device`, or on the attached Android device, on its own page with no dev server. The page console appears in the terminal, and the command ends when the app ends.':
        'Membangun proyek yang ditulis oleh `crossbind build -p ios` atau `-p android`, lalu membuka aplikasi di Simulator iOS, di iPhone atau iPad dengan `-a device`, atau di perangkat Android yang terhubung, dengan halamannya sendiri dan tanpa server pengembangan. Konsol halaman ditampilkan di terminal, dan perintah berakhir saat aplikasi berakhir.',
    'Run `crossbind app preview` to open a preview in the crossbind app. Use `--cloud` for a cloud preview.':
        'Jalankan `crossbind app preview` untuk membuka pratinjau di aplikasi crossbind. Gunakan `--cloud` untuk pratinjau cloud.',
    'List the key types. Use `crossbind key create <name>` to generate a key.':
        'Mencantumkan jenis kunci. Gunakan `crossbind key create <name>` untuk membuat kunci.',
    'Build, package and send files to the selected stores. List store names separated by commas. A store receives each group of files in one call with a single version.':
        'Membangun, mengemas, dan mengirim file ke toko aplikasi yang dipilih. Cantumkan nama toko aplikasi yang dipisahkan koma. Toko aplikasi menerima setiap kelompok file dalam satu panggilan dengan satu versi.',
    'Release the pending version in the selected stores. A store must provide a release action. `crossbind release app-store` sends the newest TestFlight build to App Review. `crossbind release microsoft-store` sends the submission to certification.':
        'Merilis versi yang tertunda di toko aplikasi yang dipilih. Toko aplikasi harus menyediakan tindakan rilis. `crossbind release app-store` mengirim build TestFlight terbaru ke App Review. `crossbind release microsoft-store` mengirim pengiriman untuk sertifikasi.',
    "Build and sign an update of the app's page for one platform. Installed apps get it from the `pageUrl` of `updater()`.":
        'Membangun dan menandatangani pembaruan halaman aplikasi untuk satu platform. Aplikasi yang terpasang mengambilnya dari `pageUrl` di `updater()`.',
    'Upload the updates that `updater build` made to the bucket that `uploadTo` of `updater()` names.':
        'Mengunggah pembaruan yang dibuat `updater build` ke bucket yang disebut `uploadTo` di `updater()`.',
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
    'Select the testing channel on upload: `edge`, `beta` or `candidate` in the Snap Store, `alpha`, `beta`, `rc` or one of your own in the Meta Horizon Store.':
        'Pilih kanal pengujian saat mengunggah: `edge`, `beta`, atau `candidate` di Snap Store; `alpha`, `beta`, `rc`, atau kanal Anda sendiri di Meta Horizon Store.',
    'Limit the release where the store supports a staged rollout. For example, `--rollout 10%` requests ten percent.':
        'Batasi rilis jika toko aplikasi mendukung peluncuran bertahap. Misalnya, `--rollout 10%` meminta sepuluh persen.',
    'Send the store page.': 'Kirim halaman toko aplikasi.',
    'Open an app that `app open` built earlier instead of building it again.':
        'Buka aplikasi yang sebelumnya dibangun oleh `app open` tanpa membangunnya lagi.',
    'Require this app id. If the app has another, nothing is installed or removed.':
        'Wajibkan ID aplikasi ini. Jika aplikasi memiliki ID lain, tidak ada yang diinstal atau dihapus.',
    'Remove the app and its data before installing it.':
        'Hapus aplikasi beserta datanya sebelum menginstalnya.',
    "Write the app's id, the device and the app's path to this file once the app is open.":
        'Tulis ID aplikasi, perangkat, dan path aplikasi ke file ini setelah aplikasi terbuka.',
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
