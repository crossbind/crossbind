// The guide's "Apps" page (src/guide/pages/apps.js) in Indonesian, keyed by its English.
export default {
    Apps: 'Aplikasi',
    'Build a page and the C++ or Rust it imports into an app for macOS, Linux, Windows, iOS and Android, with no Node.js and no browser engine inside.':
        'Bangun halaman beserta C++ atau Rust yang diimpornya menjadi aplikasi untuk macOS, Linux, Windows, iOS, dan Android, tanpa Node.js dan tanpa mesin browser di dalamnya.',
    "crossbind builds a page and the native code it imports into an app for macOS, Linux, Windows, iOS and Android. The page runs in the system webview; the C++ and Rust run natively in the app's own process, with no Node.js and no browser engine of its own.":
        'crossbind membangun halaman beserta kode native yang diimpornya menjadi aplikasi untuk macOS, Linux, Windows, iOS, dan Android. Halaman berjalan di webview sistem; C++ dan Rust berjalan secara native di proses aplikasi itu sendiri, tanpa Node.js dan tanpa mesin browser sendiri.',
    Setup: 'Penyiapan',
    'Start from the template:': 'Mulai dari templat:',
    'Or, in an existing project, install the app host, list it as `app()` in `extensions` and set the runtime environment to `app`:':
        'Atau, di proyek yang sudah ada, instal host aplikasi, cantumkan sebagai `app()` di `extensions`, dan atur lingkungan runtime ke `app`:',
    "The tool's config has [`crossbind()`](/guide/bundler-plugins/), as for the browser, and `crossbind app` runs that tool: Vite, Rsbuild, Rspack, webpack, Next.js (its static export), Rollup or Rolldown. An esbuild or Bun script, which no config file shows, runs as `app({ build })` in `crossbind.config.js` names it. C++ goes in `src/native`, and the page imports its headers as a web page does:":
        'Konfigurasi alat memuat [`crossbind()`](/guide/bundler-plugins/), sama seperti untuk browser, dan `crossbind app` menjalankan alat tersebut: Vite, Rsbuild, Rspack, webpack, Next.js (ekspor statisnya), Rollup, atau Rolldown. Skrip esbuild atau Bun, yang tidak tampak di file konfigurasi mana pun, dijalankan sebagaimana disebutkan oleh `app({ build })` di `crossbind.config.js`. C++ ditempatkan di `src/native`, dan halaman mengimpor file header C++ tersebut seperti halaman web:',
    "Every call, `new` and property read returns a promise, as in a browser [worker](/guide/threading/). An object lives in the app's process while the page holds its handle, and an error keeps its own fields, such as `code`.":
        'Setiap panggilan, `new`, dan pembacaan properti mengembalikan promise, seperti di [worker](/guide/threading/) browser. Objek tetap hidup di proses aplikasi selama halaman memegang handelnya, dan kesalahan mempertahankan bidangnya sendiri, seperti `code`.',
    'Develop and build': 'Mengembangkan dan membangun',
    "Opens this machine's app on the tool's dev server, or on crossbind's own for Rollup, Rolldown and an `app({ build })` command, which have none. Editing the page reloads it; editing native code rebuilds the app and opens it again. The page's console shows in the terminal.":
        'Membuka aplikasi untuk mesin ini pada server pengembangan milik alat, atau pada server pengembangan milik crossbind untuk Rollup, Rolldown, dan perintah `app({ build })`, yang tidak memilikinya. Mengedit halaman akan memuat ulang halaman tersebut; mengedit kode native akan membangun ulang aplikasi dan membukanya lagi. Konsol halaman ditampilkan di terminal.',
    'Writes the app and what installs it: `dist/<name>.app` and its `.dmg` on macOS; a folder, its `.tar.gz` and its `.deb` on Linux.':
        'Menghasilkan aplikasi dan file untuk menginstalnya: `dist/<name>.app` beserta file `.dmg` di macOS; folder, file `.tar.gz`, dan file `.deb` di Linux.',
    'The Linux app for x64 and arm64, from a Mac too.': 'Aplikasi Linux untuk x64 dan arm64, juga dari Mac.',
    'The Windows app for x64 and arm64, each with its `.zip` and `-setup.exe`, from a Mac or Linux too.':
        'Aplikasi Windows untuk x64 dan arm64, masing-masing dengan file `.zip` dan `-setup.exe`, juga dari Mac atau Linux.',
    'Opens the app in the iOS Simulator on the dev server.':
        'Membuka aplikasi di iOS Simulator pada server pengembangan.',
    "Opens the app on the connected iPhone or iPad, signed by Xcode for the app's team (a free Personal Team works). The phone reaches the dev server through its cable.":
        'Membuka aplikasi di iPhone atau iPad yang terhubung, ditandatangani oleh Xcode untuk tim aplikasi (Personal Team gratis pun dapat dipakai). Ponsel menjangkau server pengembangan melalui kabelnya.',
    "Writes the app's Xcode project, `dist/<name>-ios/`.": 'Menghasilkan proyek Xcode aplikasi, `dist/<name>-ios/`.',
    'Installs the app on the attached Android device or emulator and opens it on the dev server.':
        'Menginstal aplikasi di perangkat atau emulator Android yang terhubung, lalu membukanya pada server pengembangan.',
    "Writes the app's Gradle project and its release `.apk`, and an `.aab` with an upload key.":
        'Menghasilkan proyek Gradle aplikasi beserta file `.apk` rilis, dan juga file `.aab` bila ada kunci unggahan.',
    "The template has an npm script for each: `npm run dev`, `npm run build:windows`, `npm run dev:android` and so on. macOS apps build with Xcode's command line tools, iOS apps with Xcode. Linux, Windows and Android apps build in crossbind's Docker images on this machine, under the default runner or `RUNNER=DOCKER_EXEC`; a [remote](/guide/remote-builds/) or local runner cannot build them.":
        'Templat menyediakan skrip npm untuk masing-masing perintah: `npm run dev`, `npm run build:windows`, `npm run dev:android`, dan seterusnya. Aplikasi macOS dibangun dengan alat baris perintah Xcode, aplikasi iOS dengan Xcode. Aplikasi Linux, Windows, dan Android dibangun di image Docker crossbind pada mesin ini, dengan runner default atau `RUNNER=DOCKER_EXEC`; runner [jarak jauh](/guide/remote-builds/) atau lokal tidak dapat membangunnya.',
    "One project can also be a web page. Leave `target.runtimeEnv` out of `crossbind.config.js` and list a WebAssembly build of each dependency: `crossbind app build` then makes the app and the tool's own build, as `vite build`, the web page. `process.env.CROSSBIND_APP_PLATFORM` tells them apart: it is undefined on the web, so the web build leaves out the apps' code.":
        'Satu proyek juga dapat menjadi halaman web. Jangan cantumkan `target.runtimeEnv` di `crossbind.config.js`, dan cantumkan build WebAssembly untuk setiap dependensi: `crossbind app build` lalu menghasilkan aplikasi, dan build alat itu sendiri, seperti `vite build`, menghasilkan halaman web. `process.env.CROSSBIND_APP_PLATFORM` membedakan keduanya: nilainya tidak terdefinisi di web, sehingga build web tidak menyertakan kode untuk aplikasi.',
    'What the app does for the page': 'Apa yang dilakukan aplikasi untuk halaman',
    "The page imports the app's own functions from `crossbind/app`, and the app's C++ reaches them by name with `invoke()` from `<crossbind/extension.h>`:":
        'Halaman mengimpor fungsi milik aplikasi dari `crossbind/app`, dan C++ aplikasi memanggil fungsi tersebut berdasarkan nama dengan `invoke()` dari `<crossbind/extension.h>`:',
    "**Files:** open and message dialogs everywhere, save dialogs on the desktop, and the app's own data, cache and log folders.":
        '**File:** dialog buka dan dialog pesan di semua platform, dialog simpan di desktop, serta folder data, cache, dan log milik aplikasi.',
    "**Where it runs:** `device` tells the page its platform, arch, whether the device is a phone, a tablet or a desktop, and the system's version, as the page starts.":
        '**Tempat aplikasi berjalan:** saat halaman dimulai, `device` memberi tahu halaman platform, arsitektur, dan versi sistemnya, serta apakah perangkat berupa ponsel, tablet, atau desktop.',
    '**The shell:** open a link in the default browser, open a file in its default app where `shell({ openPath })` allows it, show a file in its folder, move one to the trash.':
        '**Shell:** membuka tautan di browser default, membuka file dengan aplikasi default jika `shell({ openPath })` mengizinkannya, menampilkan file di foldernya, memindahkan file ke keranjang sampah.',
    "**Menus, a tray icon and notifications** on the desktop. Their clicks reach the page as events, and so do the events the app's C++ emits.":
        '**Menu, ikon baki sistem, dan pemberitahuan** di desktop. Klik pada semua itu sampai ke halaman sebagai kejadian, begitu pula kejadian yang dipancarkan oleh C++ aplikasi.',
    '**Links and one instance:** `app({ urlSchemes })` opens the app from its own links, and `instance({ single: true })` hands a second launch to the app that runs.':
        '**Tautan dan satu instans:** `app({ urlSchemes })` membuka aplikasi dari tautannya sendiri, dan `instance({ single: true })` menyerahkan peluncuran kedua kepada aplikasi yang sedang berjalan.',
    "**Devices:** the camera, the microphone and the location reach the page through the web's own APIs, once `app({ permissions })` gives the reason for each.":
        '**Perangkat:** kamera, mikrofon, dan lokasi sampai ke halaman melalui API bawaan web, setelah `app({ permissions })` memberikan alasan untuk masing-masing.',
    'The [reference](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) lists which platform has which.':
        '[Referensi](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) mencantumkan fungsi mana yang tersedia di platform mana.',
    Extensions: 'Ekstensi',
    "An extension is a package that gives the page more of the app's functions. `crossbind add <package>` installs one and lists it in `crossbind.config.js`; the app's host builds its native code in.":
        'Ekstensi adalah paket (package) yang memberi halaman lebih banyak fungsi aplikasi. `crossbind add <package>` menginstal ekstensi dan mencantumkannya di `crossbind.config.js`; host aplikasi membangun kode native ekstensi tersebut ke dalam aplikasi.',
    '[{name}](https://www.npmjs.com/package/{name}): {summary}':
        '[{name}](https://www.npmjs.com/package/{name}): {summary}',
    "Every extension carries the npm keyword [crossbind-extension]({search}), crossbind's own as well, and crossbind has not reviewed the ones others publish. `{create} -- my-extension Extension` starts one of your own. [Extensions](/guide/extensions/) shows how to use and write one, and [the catalog]({catalog}) lists crossbind's own.":
        'Setiap ekstensi memiliki kata kunci npm [crossbind-extension]({search}), termasuk ekstensi milik crossbind sendiri, dan crossbind belum meninjau ekstensi yang diterbitkan pihak lain. `{create} -- my-extension Extension` memulai ekstensi Anda sendiri. [Ekstensi](/guide/extensions/) menunjukkan cara menggunakan dan menulis ekstensi, dan [katalog]({catalog}) mencantumkan ekstensi milik crossbind.',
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
    "An extension's options go in its call in `extensions`: `instance({ single: true })` keeps a desktop app to one instance, `shell({ openPath: ['data', 'picked'] })` says where the page's `shell.openPath` may open files, and `updater({ url, publicKey })` where a desktop app finds its updates.":
        "Opsi sebuah ekstensi ditulis dalam pemanggilannya di `extensions`: `instance({ single: true })` membatasi aplikasi desktop pada satu instans, `shell({ openPath: ['data', 'picked'] })` menentukan tempat `shell.openPath` milik halaman boleh membuka file, dan `updater({ url, publicKey })` tempat aplikasi desktop menemukan pembaruannya.",
    'The Apple team that signs an iOS app.': 'Tim Apple yang menandatangani aplikasi iOS.',
    Distribute: 'Distribusi',
    "`crossbind app build` writes what installs a desktop app beside it, and `crossbind app upload <store>` builds the app and sends it to a store's testers: `app-store` to App Store Connect and TestFlight, `google-play` to a Google Play testing track, and `github` a desktop app's installers and update to a draft GitHub release; `crossbind app release <store>` then puts it out to everyone. `crossbind add @crossbind/extension-<store>` adds a store to the app. Each has its page:":
        '`crossbind app build` menulis apa yang menginstal aplikasi desktop di sampingnya, dan `crossbind app upload <store>` mem-build aplikasi lalu mengirimkannya ke penguji sebuah toko: `app-store` ke App Store Connect dan TestFlight, `google-play` ke jalur pengujian Google Play, dan `github` penginstal serta pembaruan aplikasi desktop ke draf GitHub Release; `crossbind app release <store>` lalu merilisnya untuk semua orang. `crossbind add @crossbind/extension-<store>` menambahkan toko ke aplikasi. Masing-masing memiliki halamannya:',
    '[Installers and signing](/guide/installers/): the disk image, Debian package and setup program, and the keys that sign a macOS or Windows app.':
        '[Penginstal dan penandatanganan](/guide/installers/): image disk, paket Debian, dan program penyiapan, serta kunci yang menandatangani aplikasi macOS atau Windows.',
    '[Updates](/guide/updates/): a desktop app that updates itself, with updates only your key signs.':
        '[Pembaruan](/guide/updates/): aplikasi desktop yang memperbarui dirinya sendiri, dengan pembaruan yang hanya ditandatangani oleh kunci Anda.',
    '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) and [GitHub Releases](/guide/github-releases/): one command each, from your machine or from CI.':
        '[App Store](/guide/app-store/), [Google Play](/guide/google-play/), dan [GitHub Releases](/guide/github-releases/): masing-masing satu perintah, dari mesin Anda atau dari CI.',
    '[winget and Microsoft Store](/guide/winget-microsoft-store/): both take the Windows setup from a GitHub release.':
        '[winget dan Microsoft Store](/guide/winget-microsoft-store/): keduanya mengambil program penyiapan Windows dari GitHub Release.',
    "Each store is a publisher that an [extension](/guide/extensions/) adds; an extension of yours with the same name replaces crossbind's.":
        'Setiap toko adalah penerbit yang ditambahkan oleh [ekstensi](/guide/extensions/); ekstensi Anda dengan nama yang sama menggantikan milik crossbind.',
    Size: 'Ukuran',
    "No browser engine ships inside, so an app stays small: see [the sample app's sizes](/guide/performance/#size).":
        'Tidak ada mesin browser yang disertakan di dalamnya, sehingga aplikasi tetap kecil: lihat [ukuran aplikasi sampel](/guide/performance/#size).',
    Limits: 'Batasan',
    '**Vite** for the page.': '**Vite** untuk halaman.',
    '**macOS 11, iOS 15.1 and Android 13** or later: iOS on arm64 alone, Android on arm64-v8a and x86_64 with Android System WebView 116 or later.':
        '**macOS 11, iOS 15.1, dan Android 13** atau yang lebih baru: iOS hanya di arm64, Android di arm64-v8a dan x86_64 dengan Android System WebView 116 atau yang lebih baru.',
    '**Linux** needs a glibc system with WebKitGTK 4.1, release 2.40 or later. **Windows** needs the WebView2 Runtime, which Windows 11 includes.':
        '**Linux** memerlukan sistem glibc dengan WebKitGTK 4.1, rilis 2.40 atau yang lebih baru. **Windows** memerlukan WebView2 Runtime, yang sudah disertakan di Windows 11.',
    '**Not everything is checked everywhere yet:** signing with a real Developer ID and notarizing, Windows signing with a cloud key service, building on a Windows machine, and several desktop functions on Linux and Windows. The [reference](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#limits) lists what is still unchecked on each platform.':
        '**Belum semuanya diperiksa di semua platform:** penandatanganan dengan Developer ID sungguhan dan notarisasi, penandatanganan Windows dengan layanan kunci cloud, membangun di mesin Windows, dan beberapa fungsi desktop di Linux dan Windows. [Referensi](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#limits) mencantumkan apa yang belum diperiksa di setiap platform.',
    '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) is the template: a page, C++ and a prebuilt library, with a script for every platform. Full reference: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md).':
        '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) adalah templatnya: halaman, C++, dan pustaka (library) siap pakai, dengan skrip untuk setiap platform. Referensi lengkap: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md).',
};
