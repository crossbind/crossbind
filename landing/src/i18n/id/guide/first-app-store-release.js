// The guide's "Your first App Store release" page (src/guide/pages/first-app-store-release.js) in Indonesian, keyed by its
// English.
export default {
    'Your first App Store release': 'Rilis App Store pertama Anda',
    'Take a new iOS or macOS app from its first upload to App Review: what to decide first, what crossbind sends, what you answer yourself and what a reviewer needs.':
        'Bawa aplikasi iOS atau macOS baru dari unggahan pertamanya hingga ke App Review: apa yang perlu diputuskan lebih dulu, apa yang dikirim crossbind, apa yang Anda jawab sendiri, dan apa yang dibutuhkan peninjau.',
    'A first release has steps no later one has, and some of them only you can do, in App Store Connect. This page puts them in order. The [App Store](/guide/app-store/) page has each command, file and limit.':
        'Rilis pertama memiliki langkah yang tidak ada pada rilis berikutnya, dan sebagian hanya dapat Anda lakukan sendiri, di App Store Connect. Halaman ini mengurutkannya. Setiap perintah, file, dan batas ada di halaman [App Store](/guide/app-store/).',
    Step: 'Langkah',
    'Who does it': 'Siapa yang mengerjakan',
    '[Decide what stays](#decide): the app ID and the name':
        '[Putuskan yang bersifat tetap](#decide): ID aplikasi dan nama',
    You: 'Anda',
    '[Upload a build](#upload) and create the app in App Store Connect':
        '[Unggah sebuah build](#upload) dan buat aplikasi di App Store Connect',
    'crossbind uploads, you fill in one form': 'crossbind mengunggah, Anda mengisi satu formulir',
    '[Write the store page](#store-page)': '[Tulis listingan](#store-page)',
    'You write files, crossbind sends them': 'Anda menulis file, crossbind mengirimnya',
    "[Answer App Store Connect's questions](#questions): price, privacy, rights":
        '[Jawab pertanyaan App Store Connect](#questions): harga, privasi, hak',
    'You, on its site': 'Anda, di situs Apple',
    '[Prepare App Review](#review): a demo account, notes, a recording':
        '[Siapkan App Review](#review): akun demo, catatan, rekaman',
    '[Try the TestFlight build](#try) as the reviewer will':
        '[Coba build TestFlight](#try) seperti yang akan dilakukan peninjau',
    'You, on a real device': 'Anda, di perangkat sungguhan',
    '[Submit](#submit)': '[Kirim untuk ditinjau](#submit)',
    'crossbind, when you run the command': 'crossbind, saat Anda menjalankan perintahnya',
    'Decide what stays': 'Putuskan yang bersifat tetap',
    '**The app ID**, `app({ id })`. App Store Connect keeps it for good. Sign in with Apple and the links that open your app are tied to it too, so settle it before you set those up. Use a domain you own, reversed: `com.example.myapp`.':
        '**ID aplikasi**, `app({ id })`. App Store Connect menyimpannya selamanya. Sign in with Apple dan tautan yang membuka aplikasi Anda juga terikat padanya, jadi tetapkan ID itu sebelum menyiapkan keduanya. Gunakan domain milik Anda, dengan urutan terbalik: `com.example.myapp`.',
    '**The name in the store**, at most 30 characters. No other app may have it in the same language.':
        '**Nama di toko**, paling banyak 30 karakter. Tidak boleh ada aplikasi lain dengan nama itu dalam bahasa yang sama.',
    '**The name under the icon**, `app({ name })`. iOS shortens one that does not fit, and may drop its space. Look at it on a phone.':
        '**Nama di bawah ikon**, `app({ name })`. iOS memendekkan nama yang tidak muat dan mungkin menghilangkan spasinya. Lihat hasilnya di ponsel.',
    'Then check the app against the [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/). Start with these four:':
        'Lalu bandingkan aplikasi dengan [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/). Mulailah dengan empat hal ini:',
    'The app is finished: no demo, no beta, no placeholder text, no dead link (2.1, 2.2).':
        'Aplikasi sudah selesai: bukan demo, bukan beta, tanpa teks pengisi, tanpa tautan mati (2.1, 2.2).',
    'An app that lets people create an account lets them delete it too, inside the app (5.1.1).':
        'Aplikasi yang memungkinkan pembuatan akun juga memungkinkan penghapusannya, di dalam aplikasi (5.1.1).',
    "An app that signs people in with Google or another company's account also offers a login that lets them hide their email address, such as Sign in with Apple (4.8).":
        'Aplikasi yang menyediakan cara masuk dengan akun Google atau perusahaan lain juga menawarkan cara masuk yang memungkinkan pengguna menyembunyikan alamat email, seperti Sign in with Apple (4.8).',
    'The privacy policy is linked in the app as well as on its store page (5.1.1).':
        'Kebijakan privasi ditautkan di dalam aplikasi, bukan hanya di listingan (5.1.1).',
    'Upload a build and create the app': 'Unggah sebuah build dan buat aplikasi',
    'Upload first, as the upload registers the app ID with Apple, and the form for a new app lists only registered ones:':
        'Unggah lebih dulu, karena unggahan mendaftarkan ID aplikasi ke Apple, dan formulir aplikasi baru hanya mencantumkan ID yang sudah terdaftar:',
    'Run it in a terminal. It stops at the missing app and opens App Store Connect. Choose **Apps › + › New App**, tick iOS, and macOS if the app goes there too, and pick your app ID as the bundle ID. The SKU is a name for your own records, which nobody else sees: the app ID will do. Then press Enter in the terminal, and the upload goes on without building again.':
        'Jalankan di terminal. Perintah berhenti karena aplikasi belum ada, lalu membuka App Store Connect. Pilih **Apps › + › New App**, centang iOS, dan macOS jika aplikasi juga dirilis di sana, lalu pilih ID aplikasi Anda sebagai Bundle ID. SKU adalah nama untuk catatan Anda sendiri yang tidak dilihat orang lain: ID aplikasi sudah cukup. Kemudian tekan Enter di terminal, dan unggahan berlanjut tanpa membangun ulang.',
    'Write the store page': 'Tulis listingan',
    'The page is a folder of files in your project, `store/app-store` ([its files](/guide/app-store/#listing)). A first release needs a description, keywords, a support address, a privacy policy address, a category, the age rating, a copyright line and screenshots.':
        'Listingan adalah folder berisi file di proyek Anda, `store/app-store` ([file-filenya](/guide/app-store/#listing)). Rilis pertama membutuhkan deskripsi, kata kunci, alamat dukungan, alamat kebijakan privasi, kategori, peringkat usia, baris hak cipta, dan cuplikan layar.',
    "**Screenshots**: one set for the large iPhone (`APP_IPHONE_67`), one for the 13-inch iPad (`APP_IPAD_PRO_3GEN_129`) and one for the Mac (`APP_DESKTOP`). App Store Connect scales the iPhone's down for smaller ones: their tabs show the pictures faded, with 0 of 10, and that is fine. Show the app in use.":
        '**Cuplikan layar**: satu set untuk iPhone besar (`APP_IPHONE_67`), satu untuk iPad 13 inci (`APP_IPAD_PRO_3GEN_129`), dan satu untuk Mac (`APP_DESKTOP`). App Store Connect memperkecil set iPhone untuk iPhone yang lebih kecil: tabnya menampilkan gambar yang pudar dengan tulisan 0 of 10, dan itu wajar. Tunjukkan aplikasi saat digunakan.',
    '**Copyright**: the year and the person or company that owns the app, as `2026 Example Ltd.` Apple adds the © sign.':
        '**Hak cipta**: tahun dan orang atau perusahaan pemilik aplikasi, seperti `2026 Example Ltd.` Apple menambahkan tanda ©.',
    'Then look at the page in App Store Connect. Change what you do not like in the files and send again: the next send replaces what you type there. The icon shows once a build is attached, which the release does.':
        'Lalu lihat halamannya di App Store Connect. Ubah yang tidak Anda sukai di file, kemudian kirim lagi: pengiriman berikutnya menggantikan apa yang Anda ketik di sana. Ikon muncul setelah sebuah build dilampirkan, dan itu dilakukan oleh rilis.',
    "Answer App Store Connect's questions": 'Jawab pertanyaan App Store Connect',
    'Apple takes these on its site alone. crossbind cannot see all of them, so go through the list yourself:':
        'Apple hanya menerima jawaban ini di situsnya. crossbind tidak dapat melihat semuanya, jadi periksa sendiri daftar ini:',
    '**Pricing and Availability**: the price, 0 for a free app, and the countries.':
        '**Pricing and Availability**: harga, 0 untuk aplikasi gratis, dan negara.',
    '**App Privacy**: each kind of data that the app, your server and the code you use collect. Then press **Publish**: answers that are only saved do not count.':
        '**App Privacy**: setiap jenis data yang dikumpulkan oleh aplikasi, server Anda, dan kode yang Anda gunakan. Lalu tekan **Publish**: jawaban yang hanya disimpan tidak dihitung.',
    "**App Information › Content Rights**: whether the app has or shows other people's content, and that you may use it.":
        '**App Information › Content Rights**: apakah aplikasi memuat atau menampilkan konten orang lain, dan bahwa Anda berhak menggunakannya.',
    "**Business**: the agreements Apple asks you to accept, and whether you are a trader under European Union law. A trader's address, phone and email show on the store page there.":
        '**Business**: perjanjian yang diminta Apple untuk Anda setujui, dan apakah Anda pedagang (trader) menurut hukum Uni Eropa. Alamat, nomor telepon, dan email pedagang ditampilkan di listingan di sana.',
    "**App Compliance**: for China mainland, whether the app makes content with AI or needs a security assessment. An open answer holds the app back there alone ([Apple's page](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)).":
        '**App Compliance**: untuk Tiongkok daratan, apakah aplikasi membuat konten dengan AI atau memerlukan penilaian keamanan. Jawaban yang belum diisi hanya menahan aplikasi di sana ([halaman Apple](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)).',
    "**App Store Version Release**, on the version's own page: whether an approved version goes out by itself or waits for you. By itself means that nobody asks you again.":
        '**App Store Version Release**, di halaman versi itu sendiri: apakah versi yang disetujui terbit dengan sendirinya atau menunggu Anda. Dengan sendirinya berarti Anda tidak ditanya lagi.',
    'Prepare App Review': 'Siapkan App Review',
    'A person at Apple opens the app with nothing but what you send. Apple rejects a submission that leaves something out ([its list](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)). Everything goes in `store/app-store/review_information/`:':
        'Seseorang di Apple membuka aplikasi hanya dengan apa yang Anda kirim. Apple menolak pengiriman yang tidak lengkap ([daftar Apple](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)). Semuanya ditempatkan di `store/app-store/review_information/`:',
    '**Your contact details**, in `private.json`: name, phone and email. Keep this file out of Git.':
        '**Kontak Anda**, di `private.json`: nama, nomor telepon, dan email. Jangan masukkan file ini ke Git.',
    '**A demo account**, in `private.json` too, if the app has a login. It has to work every time, on several devices, until the review ends. A code sent by email or text message never reaches the reviewer, so give this one account a fixed code, and keep nothing of value in it.':
        '**Akun demo**, juga di `private.json`, jika aplikasi memiliki fitur masuk. Akun ini harus selalu berfungsi, di beberapa perangkat, sampai peninjauan berakhir. Kode yang dikirim lewat email atau SMS tidak pernah sampai ke peninjau, jadi berikan kode tetap untuk satu akun ini saja, dan jangan simpan apa pun yang berharga di dalamnya.',
    '**Something to look at**: put sample content in that account, enough to reach every feature and every permission the app asks for.':
        '**Sesuatu untuk dilihat**: isi akun itu dengan konten contoh, cukup untuk menjangkau setiap fitur dan setiap izin yang diminta aplikasi.',
    '**Notes**, in `notes.txt`: what the app is, how to sign in, where each permission is asked for, which services it uses and what you tested it on.':
        '**Catatan**, di `notes.txt`: apa aplikasi itu, cara masuk, di mana setiap izin diminta, layanan apa yang digunakan, dan di perangkat apa Anda mengujinya.',
    '**A screen recording**, in `attachments/`: a minute that shows the main use and the permissions, one for iOS and one for macOS. Apple requires a video only of an app that needs other hardware, filmed with a camera. For any other app a recording helps where the main use takes more than opening it. Check it for your own location, messages and notifications.':
        '**Rekaman layar**, di `attachments/`: satu menit yang menunjukkan penggunaan utama dan izin, satu untuk iOS dan satu untuk macOS. Apple hanya mewajibkan video untuk aplikasi yang membutuhkan perangkat keras lain, dan video itu direkam dengan kamera. Untuk aplikasi lain, rekaman membantu jika penggunaan utamanya memerlukan lebih dari sekadar membuka aplikasi. Periksa apakah lokasi, pesan, dan notifikasi Anda terlihat di dalamnya.',
    '`crossbind store app-store --send` sends these too. Where the iOS and macOS apps differ, give each [its own notes and files](/reference/app/stores/#store-metadata-files).':
        '`crossbind store app-store --send` juga mengirim semua ini. Jika aplikasi iOS dan macOS berbeda, berikan masing-masing [catatan dan filenya sendiri](/reference/app/stores/#store-metadata-files).',
    'Try the TestFlight build': 'Coba build TestFlight',
    'The build TestFlight has is the one the reviewer gets. Install it on a real device, not a simulator, and follow your own notes line by line:':
        'Build yang ada di TestFlight adalah build yang diterima peninjau. Pasang di perangkat sungguhan, bukan simulator, dan ikuti catatan Anda sendiri baris demi baris:',
    'Sign out, then sign in with the demo account.': 'Keluar, lalu masuk dengan akun demo.',
    'Create a new account, and delete it.': 'Buat akun baru, lalu hapus.',
    'Allow each permission, then refuse it: the app says what is missing and goes on.':
        'Izinkan setiap izin, lalu tolak: aplikasi memberi tahu apa yang kurang dan tetap berjalan.',
    'Open every link of the store page and of the app.': 'Buka setiap tautan di listingan dan di aplikasi.',
    'A fault you find here costs you an upload. The same fault costs a rejection once the reviewer finds it.':
        'Kesalahan yang Anda temukan di sini hanya memerlukan satu unggahan lagi. Kesalahan yang sama berujung penolakan jika ditemukan peninjau.',
    Submit: 'Kirim untuk ditinjau',
    'This attaches the newest TestFlight build, sends the page and hands each version to App Review. Apple reviews iOS and macOS apart, so one may go out before the other. It asks nothing first: when an agent works for you, have it wait for your word before this command.':
        'Perintah ini melampirkan build TestFlight terbaru, mengirim listingan, dan menyerahkan setiap versi ke App Review. Apple meninjau iOS dan macOS secara terpisah, jadi salah satunya dapat terbit lebih dulu. Perintah ini tidak bertanya apa pun sebelumnya: jika sebuah agen bekerja untuk Anda, minta agen itu menunggu persetujuan Anda sebelum menjalankannya.',
    'While a version waits or is in review, its build and its screenshots stay as they are, and so do the name, the subtitle, the privacy policy address, the categories and the age rating, which both platforms share. Keep your server up, and leave the demo account and its content alone.':
        'Selama sebuah versi menunggu atau sedang ditinjau, build dan cuplikan layarnya tetap seperti semula, begitu pula nama, subjudul, alamat kebijakan privasi, kategori, dan peringkat usia, yang dipakai bersama oleh kedua platform. Jaga agar server Anda tetap berjalan, dan jangan ubah akun demo maupun isinya.',
    "To take it back, choose **App Review** in App Store Connect's sidebar, then the submission, then **Cancel Submission**. A later release starts the review over.":
        'Untuk menariknya kembali, pilih **App Review** di bilah samping App Store Connect, lalu pengirimannya, lalu **Cancel Submission**. Rilis berikutnya memulai peninjauan dari awal.',
    "After Apple's answer": 'Setelah jawaban Apple',
    '**Approved**: the version goes out by itself, or once you press **Release This Version**. Allow a day for it to show in every country. Then turn off the fixed code of the demo account, and put the store link on your site.':
        '**Disetujui**: versi terbit dengan sendirinya, atau setelah Anda menekan **Release This Version**. Perlu waktu hingga sehari sampai muncul di setiap negara. Setelah itu nonaktifkan kode tetap akun demo, dan pasang tautan toko di situs Anda.',
    '**Rejected, and the reviewer missed something**: answer with **Reply to App Review**, on the App Review page. Say where to tap, or attach a recording. This needs no new build.':
        '**Ditolak, dan peninjau melewatkan sesuatu**: jawab dengan **Reply to App Review**, di halaman App Review. Jelaskan di mana harus mengetuk, atau lampirkan rekaman. Build baru tidak diperlukan.',
    '**Rejected, and the text or a picture is at fault**: cancel the submission, correct the files and run `crossbind release app-store` again.':
        '**Ditolak karena teks atau gambar**: batalkan pengiriman, perbaiki file, dan jalankan `crossbind release app-store` lagi.',
    '**Rejected, and the app is at fault**: correct it, cancel the submission, upload a new build, try it, and release again. The version number may stay: each upload takes the next build number.':
        '**Ditolak karena kesalahan pada aplikasi**: perbaiki, batalkan pengiriman, unggah build baru, coba, lalu rilis lagi. Nomor versi boleh tetap sama: setiap unggahan mendapat nomor build berikutnya.',
};
