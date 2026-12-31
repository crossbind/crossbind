// The guide's "Apps" page (src/guide/pages/apps.js) in Indonesian, keyed by its English.
export default {
    Overview: 'Ikhtisar',
    'Build a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code, and with no Node.js and no browser engine inside.':
        'Bangun halaman menjadi aplikasi untuk macOS, Linux, Windows, iOS, dan Android, dengan atau tanpa kode native, dan tanpa Node.js maupun mesin browser di dalamnya.',
    "crossbind builds a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code. The page runs in the system webview; any C++ or Rust it imports runs natively in the app's own process, with no Node.js and no browser engine of its own.":
        'crossbind membangun halaman menjadi aplikasi untuk macOS, Linux, Windows, iOS, dan Android, dengan atau tanpa kode native. Halaman berjalan di webview sistem; C++ atau Rust yang diimpornya berjalan secara native di proses aplikasi itu sendiri, tanpa Node.js dan tanpa mesin browser sendiri.',
    Setup: 'Penyiapan',
    'Start from the template:': 'Mulai dari templat:',
    'Or, in an existing project, install the app host, list it as `app()` in `extensions` and set the runtime environment to `app`:':
        'Atau, di proyek yang sudah ada, instal host aplikasi, cantumkan sebagai `app()` di `extensions`, dan atur lingkungan runtime ke `app`:',
    "Keep `crossbind()` in the tool’s config. A direct `vite build` builds the website. `crossbind build` first asks the tool for the page, then builds the app. Put a custom command in `page`, for example `page: ['node', 'build.mjs']`. Use separate page and app folders. Your script controls any cleanup before it starts the bundler.":
        "Pertahankan `crossbind()` di konfigurasi alat. `vite build` langsung membangun situs web. `crossbind build` terlebih dahulu meminta halaman dari alat, lalu membangun aplikasi. Letakkan perintah kustom di `page`, misalnya `page: ['node', 'build.mjs']`. Gunakan folder terpisah untuk halaman dan aplikasi. Skrip Anda mengatur sendiri pembersihan apa pun sebelum memulai bundler.",
    "Every call, `new` and property read returns a promise, as in a browser [worker](/guide/threads/). An object lives in the app's process while the page holds its handle, and an error keeps its own fields, such as `code`.":
        'Setiap panggilan, `new`, dan pembacaan properti mengembalikan promise, seperti di [worker](/guide/threads/) browser. Objek tetap hidup di proses aplikasi selama halaman memegang handelnya, dan kesalahan mempertahankan bidangnya sendiri, seperti `code`.',
    'Develop and build': 'Mengembangkan dan membangun',
    "Opens this machine's app on the tool's dev server, or on crossbind's own for Rollup, Rolldown and a custom `page` command, which have none. Editing the page reloads it; editing native code rebuilds the app and opens it again. The page's console shows in the terminal.":
        'Membuka aplikasi untuk mesin ini pada server pengembangan milik alat, atau pada server milik crossbind sendiri untuk Rollup, Rolldown, dan perintah `page` kustom, yang tidak memilikinya. Mengedit halaman akan memuat ulang halaman tersebut; mengedit kode native akan membangun ulang aplikasi dan membukanya lagi. Konsol halaman ditampilkan di terminal.',
    'Writes the app and what installs it: `release/<name>.app` for both Apple silicon and Intel by default, signed ad hoc or with a [Developer ID](/reference/app/installers/#signing-a-macos-app), and its `.dmg` on macOS; a folder, its `.tar.gz` and its `.deb` on Linux.':
        'Menghasilkan aplikasi dan file untuk menginstalnya: `release/<name>.app` untuk Apple silicon dan Intel sekaligus secara default, ditandatangani secara ad hoc atau dengan [Developer ID](/reference/app/installers/#signing-a-macos-app), beserta file `.dmg` di macOS; folder, file `.tar.gz`, dan file `.deb` di Linux.',
    'The Linux app for x64 and arm64, from a Mac too.': 'Aplikasi Linux untuk x64 dan arm64, juga dari Mac.',
    'The Windows app for x64 and arm64, each with its `.zip` and `-setup.exe`, from a Mac or Linux too.':
        'Aplikasi Windows untuk x64 dan arm64, masing-masing dengan file `.zip` dan `-setup.exe`, juga dari Mac atau Linux.',
    'Opens the app in the iOS Simulator on the dev server: the one booted, else an iPhone of the newest iOS.':
        'Membuka aplikasi di Simulator iOS pada server pengembangan: Simulator yang sedang berjalan, atau jika tidak ada, iPhone dengan iOS terbaru.',
    "Opens the app on the connected iPhone or iPad, signed by Xcode for the app's team (a free Personal Team works). With several connected, `--device <name>` picks one by its name or UDID. The phone reaches the dev server through its cable, or over the local network when it is paired that way.":
        'Membuka aplikasi di iPhone atau iPad yang terhubung, ditandatangani oleh Xcode untuk tim aplikasi (Personal Team gratis pun dapat dipakai). Jika beberapa perangkat terhubung, `--device <name>` memilih salah satunya berdasarkan nama atau UDID. Ponsel menjangkau server pengembangan melalui kabelnya, atau melalui jaringan lokal jika dipasangkan dengan cara itu.',
    "Writes the app's Xcode project, `release/<name>-ios/`.":
        'Menghasilkan proyek Xcode aplikasi, `release/<name>-ios/`.',
    'Installs the app on the attached Android device or emulator and opens it on the dev server. crossbind starts no emulator: start one, or connect a phone with USB debugging on; with several attached, set `ANDROID_SERIAL`. On an Apple silicon Mac its amd64 build image runs emulated, so the app takes a while to reopen after an edit to native code.':
        'Menginstal aplikasi di perangkat atau emulator Android yang terhubung dan membukanya pada server pengembangan. crossbind tidak memulai emulator: mulai sendiri emulator, atau hubungkan ponsel dengan USB debugging aktif; jika beberapa perangkat terhubung, atur `ANDROID_SERIAL`. Di Mac Apple silicon, image build Android yang berarsitektur amd64 berjalan secara emulasi, sehingga aplikasi perlu waktu untuk terbuka kembali setelah kode native diubah.',
    "Writes the app's Gradle project and its release `.apk`, for arm64-v8a and x86_64, and an `.aab` with an upload key.":
        'Menghasilkan proyek Gradle aplikasi beserta file `.apk` rilis, untuk arm64-v8a dan x86_64, dan juga file `.aab` bila ada kunci unggahan.',
    "Writes the app's package for Android TV, once `androidTV({ banner })` of [the Android TV extension](/reference/config/crossbind-config/#android-tv) is among the extensions.":
        'Menulis paket aplikasi untuk Android TV, asalkan `androidTV({ banner })` dari [ekstensi Android TV](/reference/config/crossbind-config/#android-tv) ada di antara ekstensi.',
    "Builds the project that `crossbind build -p ios` or `-p android` wrote and opens the app in the iOS Simulator, on an iPhone or iPad with `-a device`, or on the attached Android device, on its own page with no dev server. The page's console shows in the terminal.":
        'Membangun proyek yang ditulis oleh `crossbind build -p ios` atau `-p android`, lalu membuka aplikasi di Simulator iOS, di iPhone atau iPad dengan `-a device`, atau di perangkat Android yang terhubung, dengan halamannya sendiri dan tanpa server pengembangan. Konsol halaman ditampilkan di terminal.',
    "The template has an npm script for each: `npm run dev`, `npm run build:windows`, `npm run dev:android` and so on. macOS apps build with Xcode's command line tools, iOS apps with Xcode. Linux, Windows and Android apps build in crossbind's Docker images on this machine, under the default runner or `RUNNER=docker-exec`; a [remote](/guide/remote-builds/) or local runner cannot build them.":
        'Templat menyediakan skrip npm untuk masing-masing perintah: `npm run dev`, `npm run build:windows`, `npm run dev:android`, dan seterusnya. Aplikasi macOS dibangun dengan alat baris perintah Xcode, aplikasi iOS dengan Xcode. Aplikasi Linux, Windows, dan Android dibangun di image Docker crossbind pada mesin ini, dengan runner default atau `RUNNER=docker-exec`; runner [jarak jauh](/guide/remote-builds/) atau lokal tidak dapat membangunnya.',
    "An Android app reaches the device through this machine's `adb`, which crossbind does not install: `brew install --cask android-platform-tools` on macOS, `sudo apt install adb` on Debian and Ubuntu, or Android Studio's. An app the device already has under another key, such as the one Google Play installed, cannot be updated: crossbind names the `adb uninstall` that removes it, with its data, and leaves running it to you.":
        'Aplikasi Android menjangkau perangkat melalui `adb` di mesin ini, yang tidak diinstal oleh crossbind: `brew install --cask android-platform-tools` di macOS, `sudo apt install adb` di Debian dan Ubuntu, atau yang disertakan Android Studio. Aplikasi yang sudah ada di perangkat dengan kunci lain, seperti yang diinstal Google Play, tidak dapat diperbarui: crossbind menyebutkan perintah `adb uninstall` yang menghapusnya, beserta datanya, dan menyerahkan kepada Anda untuk menjalankannya.',
    'To ship a website too, use the same entry point with the bundler. Use `vite` to serve the website, `vite build` to build it, and `crossbind app dev` for the native app. Pass tool arguments after `--`, as in `crossbind build -- --mode staging`.':
        'Untuk merilis situs web juga, gunakan titik masuk yang sama dengan bundler. Gunakan `vite` untuk menyajikan situs web, `vite build` untuk membangunnya, dan `crossbind app dev` untuk aplikasi native. Teruskan argumen alat setelah `--`, seperti pada `crossbind build -- --mode staging`.',
    'What the app does for the page': 'Apa yang dilakukan aplikasi untuk halaman',
    "The page imports the app's own functions from `@crossbind/extension-app/page`, and the app's C++ reaches them by name with `invoke()` from `<crossbind/extension.h>`:":
        'Halaman mengimpor fungsi milik aplikasi dari `@crossbind/extension-app/page`, dan C++ aplikasi memanggil fungsi tersebut berdasarkan nama dengan `invoke()` dari `<crossbind/extension.h>`:',
    "**Files:** open and message dialogs everywhere, save dialogs on the desktop, the paths of the files dropped on a desktop window, as the event `drop`, and the app's own data, cache and log folders.":
        '**File:** dialog buka dan dialog pesan di semua platform, dialog simpan di desktop, path file yang diseret dan dilepas ke jendela desktop, lewat event `drop`, serta folder data, cache, dan log milik aplikasi.',
    "**Where it runs:** `device` tells the page its platform, arch, whether the device is a phone, a tablet, a TV or a desktop (`device.formFactor`), and the system's version, as the page starts.":
        '**Tempat aplikasi berjalan:** saat halaman dimulai, `device` memberi tahu halaman platform, arsitektur, dan versi sistemnya, serta apakah perangkat berupa ponsel, tablet, TV, atau desktop (`device.formFactor`).',
    '**The shell:** open a link in the default browser, open a file in its default app where `shell({ openPath })` allows it, show a file in its folder, move one to the trash.':
        '**Shell:** membuka tautan di browser default, membuka file dengan aplikasi default jika `shell({ openPath })` mengizinkannya, menampilkan file di foldernya, memindahkan file ke keranjang sampah.',
    "**Menus, a tray icon and notifications** on the desktop. Their clicks reach the page as events, and so do the events the app's C++ emits.":
        '**Menu, ikon baki sistem, dan pemberitahuan** di desktop. Klik pada semua itu sampai ke halaman sebagai kejadian, begitu pula kejadian yang dipancarkan oleh C++ aplikasi.',
    '**Links and one instance:** `app({ urlSchemes })` opens the app from its own links, and `instance({ single: true })` hands a second launch to the app that runs.':
        '**Tautan dan satu instans:** `app({ urlSchemes })` membuka aplikasi dari tautannya sendiri, dan `instance({ single: true })` menyerahkan peluncuran kedua kepada aplikasi yang sedang berjalan.',
    "**Devices:** the camera, the microphone and the location reach the page through the web's own APIs, once `app({ permissions })` gives the reason for each.":
        '**Perangkat:** kamera, mikrofon, dan lokasi sampai ke halaman melalui API bawaan web, setelah `app({ permissions })` memberikan alasan untuk masing-masing.',
    'The [reference](/reference/js/app/#the-app-s-functions) lists which platform has which.':
        '[Referensi](/reference/js/app/#the-app-s-functions) mencantumkan fungsi mana yang tersedia di platform mana.',
    "An extension is a package that gives the page more of the app's functions. `crossbind add <package>` installs one and lists it in `crossbind.config.js`; the app's host builds its native code in.":
        'Ekstensi adalah paket (package) yang memberi halaman lebih banyak fungsi aplikasi. `crossbind add <package>` menginstal ekstensi dan mencantumkannya di `crossbind.config.js`; host aplikasi membangun kode native ekstensi tersebut ke dalam aplikasi.',
    "Every extension carries the npm keyword [crossbind-extension]({search}), crossbind's own as well, and crossbind has not reviewed the ones others publish. `{create} -- my-extension Extension` starts one of your own. [Extensions](/guide/using-extensions/) shows how to use and write one, and [the catalog]({catalog}) lists crossbind's own.":
        'Setiap ekstensi memiliki kata kunci npm [crossbind-extension]({search}), termasuk ekstensi milik crossbind sendiri, dan crossbind belum meninjau ekstensi yang diterbitkan pihak lain. `{create} -- my-extension Extension` memulai ekstensi Anda sendiri. [Ekstensi](/guide/using-extensions/) menunjukkan cara menggunakan dan menulis ekstensi, dan [katalog]({catalog}) mencantumkan ekstensi milik crossbind.',
    Configuration: 'Konfigurasi',
    'The options of `app()` in `crossbind.config.js` describe the app. Every one is optional:':
        'Opsi `app()` di `crossbind.config.js` mendeskripsikan aplikasi. Setiap opsi bersifat opsional:',
    "The name the app shows: its window's title, its menus, the label under its icon.":
        'Nama yang ditampilkan aplikasi: judul jendelanya, menunya, label di bawah ikonnya.',
    'The bundle id on Apple platforms, the application id on Android.':
        'Bundle ID di platform Apple, ID aplikasi di Android.',
    "A square PNG, best at 1024 × 1024, made into each platform's icon.":
        'PNG persegi, sebaiknya 1024 × 1024, yang dijadikan ikon untuk setiap platform.',
    "The first desktop window's size and limits, `resizable`, `fullscreen` and `titleBar` (which lays a macOS page under the title bar's buttons), and every window's `backgroundColor`.":
        'Ukuran dan batas jendela desktop pertama, `resizable`, `fullscreen`, dan `titleBar` (yang menempatkan halaman macOS di bawah tombol bilah judul), serta `backgroundColor` setiap jendela.',
    'The category macOS and Linux menus list the app under, and the line its About panel shows.':
        'Kategori tempat aplikasi dicantumkan di menu macOS dan Linux, dan baris yang ditampilkan panel Tentang aplikasi.',
    'The schemes whose links open the app.': 'Skema yang tautannya membuka aplikasi.',
    'The reason the app gives for the camera, the microphone and the location.':
        'Alasan yang diberikan aplikasi untuk kamera, mikrofon, dan lokasi.',
    'The Apple team that signs an iOS app.': 'Tim Apple yang menandatangani aplikasi iOS.',
    "An extension's options go in its call in `extensions`: `instance({ single: true })` keeps a desktop app to one instance, `shell({ openPath: ['data', 'picked'] })` says where the page's `shell.openPath` may open files, and `updater({ url, publicKey })` where a desktop app finds its updates.":
        "Opsi sebuah ekstensi ditulis dalam pemanggilannya di `extensions`: `instance({ single: true })` membatasi aplikasi desktop pada satu instans, `shell({ openPath: ['data', 'picked'] })` menentukan tempat `shell.openPath` milik halaman boleh membuka file, dan `updater({ url, publicKey })` tempat aplikasi desktop menemukan pembaruannya.",
    Distribute: 'Distribusi',
    "`crossbind build` writes what installs a desktop app beside it, and `crossbind upload <store>` builds the app and sends it to a store's testers: `app-store` to App Store Connect and TestFlight, `google-play` to a Google Play testing track, and `github` a desktop app's installers and update to a draft GitHub release; `crossbind release <store>` then puts it out to everyone. `crossbind add @crossbind/extension-<store>` adds a store to the app. Each has its page:":
        '`crossbind build` menulis apa yang menginstal aplikasi desktop di sampingnya, dan `crossbind upload <store>` membangun aplikasi lalu mengirimkannya ke penguji sebuah toko: `app-store` ke App Store Connect dan TestFlight, `google-play` ke jalur pengujian Google Play, dan `github` penginstal serta pembaruan aplikasi desktop ke draf GitHub Release; `crossbind release <store>` lalu merilisnya untuk semua orang. `crossbind add @crossbind/extension-<store>` menambahkan toko ke aplikasi. Masing-masing memiliki halamannya:',
    '[Installers and signing](/guide/installers/): the disk image, Debian package and setup program, and the keys that sign a macOS or Windows app.':
        '[Penginstal dan penandatanganan](/guide/installers/): image disk, paket Debian, dan program penyiapan, serta kunci yang menandatangani aplikasi macOS atau Windows.',
    '[Updates](/guide/updates/): a desktop app that updates itself and a store app that updates its page, with updates only your key signs.':
        '[Pembaruan](/guide/updates/): aplikasi desktop yang memperbarui dirinya sendiri dan aplikasi toko yang memperbarui halamannya, dengan pembaruan yang hanya ditandatangani oleh kunci Anda.',
    '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) and [GitHub Releases](/guide/github-releases/): one command each, from your machine or from CI.':
        '[App Store](/guide/app-store/), [Google Play](/guide/google-play/), dan [GitHub Releases](/guide/github-releases/): masing-masing satu perintah, dari mesin Anda atau dari CI.',
    '[Snap Store](/guide/snap-store/): a Linux app, to its testers and then to everyone.':
        '[Snap Store](/guide/snap-store/): aplikasi Linux, kepada pengujinya lalu kepada semua orang.',
    "[Meta Horizon Store](/guide/meta-horizon-store/): a Quest app, to a private testing channel and then to Meta's review.":
        '[Meta Horizon Store](/guide/meta-horizon-store/): aplikasi Quest, ke kanal pengujian privat lalu ke peninjauan Meta.',
    '[winget and Microsoft Store](/guide/winget-microsoft-store/): both take the Windows setup from a GitHub release.':
        '[winget dan Microsoft Store](/guide/winget-microsoft-store/): keduanya mengambil program penyiapan Windows dari GitHub Release.',
    "Each store is a publisher that an [extension](/guide/using-extensions/) adds; an extension of yours with the same name replaces crossbind's.":
        'Setiap toko adalah penerbit yang ditambahkan oleh [ekstensi](/guide/using-extensions/); ekstensi Anda dengan nama yang sama menggantikan milik crossbind.',
    Size: 'Ukuran',
    "No browser engine ships inside, so an app stays small: see [the sample app's sizes](/guide/performance/#size).":
        'Tidak ada mesin browser yang disertakan di dalamnya, sehingga aplikasi tetap kecil: lihat [ukuran aplikasi sampel](/guide/performance/#size).',
    Limits: 'Batasan',
    "**A page from a build tool:** Vite, Rsbuild, Rspack, webpack, Next.js's static export, Rollup, Rolldown, esbuild or Bun. The app carries its page and runs no server, so a page rendered at each request, as Next.js's dynamic routes, cannot be it: make it client-rendered, with its data from an API. To show a deployed site as it is, add `@crossbind/extension-page-navigation`, list the site's origin in `pageNavigation({ load })` and open it with `location.href`; it reaches none of the app's functions, and a store may turn down an app that only shows a website ([Security](/reference/app/security/)).":
        '**Halaman dari alat build:** Vite, Rsbuild, Rspack, webpack, ekspor statis Next.js, Rollup, Rolldown, esbuild, atau Bun. Aplikasi membawa halamannya sendiri dan tidak menjalankan server, sehingga halaman yang dirender pada setiap permintaan, seperti rute dinamis Next.js, tidak dapat dipakai: render halaman di sisi klien, dengan data dari API. Untuk menampilkan situs yang sudah disebarkan apa adanya, tambahkan `@crossbind/extension-page-navigation`, cantumkan origin situs tersebut di `pageNavigation({ load })`, lalu buka dengan `location.href`; situs itu tidak menjangkau satu pun fungsi aplikasi, dan toko aplikasi dapat menolak aplikasi yang hanya menampilkan situs web ([Keamanan](/reference/app/security/)).',
    '**macOS 11, iOS 15.1 and Android 13** or later: iOS on arm64 alone, Android on arm64-v8a and x86_64 with Android System WebView 116 or later. An Android TV app runs from Android 12 on, on 32-bit armeabi-v7a too.':
        '**macOS 11, iOS 15.1, dan Android 13** atau yang lebih baru: iOS hanya di arm64, Android di arm64-v8a dan x86_64 dengan Android System WebView 116 atau yang lebih baru. Aplikasi Android TV berjalan mulai dari Android 12, juga di armeabi-v7a 32-bit.',
    '**Linux** needs a glibc system with WebKitGTK 4.1, release 2.40 or later. **Windows** needs the WebView2 Runtime, which Windows 11 includes.':
        '**Linux** memerlukan sistem glibc dengan WebKitGTK 4.1, rilis 2.40 atau yang lebih baru. **Windows** memerlukan WebView2 Runtime, yang sudah disertakan di Windows 11.',
    '**Not everything is checked everywhere yet:** signing with a real Developer ID and notarizing, Windows signing with a cloud key service, building on a Windows machine, and several desktop functions on Linux and Windows. The [reference](/reference/app/limits/) lists what is still unchecked on each platform.':
        '**Belum semuanya diperiksa di semua platform:** penandatanganan dengan Developer ID sungguhan dan notarisasi, penandatanganan Windows dengan layanan kunci cloud, membangun di mesin Windows, dan beberapa fungsi desktop di Linux dan Windows. [Referensi](/reference/app/limits/) mencantumkan apa yang belum diperiksa di setiap platform.',
    '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) is the template: a page, C++ and a prebuilt library, with a script for every platform. Full reference: [Identity and window](/reference/app/window/) and the pages after it.':
        '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) adalah templatnya: halaman, C++, dan pustaka (library) siap pakai, dengan skrip untuk setiap platform. Referensi lengkap: [Identitas dan jendela](/reference/app/window/) dan halaman-halaman sesudahnya.',
    Apps: 'Aplikasi',
    Extensions: 'Ekstensi',
    '[{name}](https://www.npmjs.com/package/{name}): {summary}':
        '[{name}](https://www.npmjs.com/package/{name}): {summary}',
};
