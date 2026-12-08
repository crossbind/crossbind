// The guide's "Extensions" page (src/guide/pages/extensions.js) in Indonesian, keyed by its English.
export default {
    Extensions: 'Ekstensi',
    'What an extension of a crossbind app is, how to add, replace, leave out or write one, what it reaches and what the contract promises.':
        'Apa itu ekstensi aplikasi crossbind, cara menambahkan, mengganti, mengecualikan, atau menulisnya, apa yang dapat dijangkaunya, dan apa yang dijanjikan kontraknya.',
    "Almost everything a crossbind app does beyond running your page and native code comes from npm packages: the dialogs, the menus, the updater, the installers, the store uploads. Yours use the same contract, so you can add to an app, replace a part or take one out. [The catalog](/extensions/) lists crossbind's own.":
        'Hampir semua yang dilakukan aplikasi crossbind selain menjalankan halaman dan kode native Anda berasal dari paket (package) npm: dialog, menu, pembaru (updater), penginstal, dan unggahan ke toko aplikasi. Ekstensi buatan Anda memakai kontrak yang sama, sehingga Anda dapat menambahkan sesuatu ke aplikasi, mengganti salah satu bagiannya, atau mengeluarkan salah satunya. [Katalog](/extensions/) mencantumkan ekstensi buatan crossbind sendiri.',
    'What an extension is': 'Apa itu ekstensi',
    "A package with three parts: a descriptor the build reads, native code the app's host compiles in, and functions your page imports. Below is a whole one, from `examples/app-extension`.":
        'Paket dengan tiga bagian: deskriptor yang dibaca build, kode native yang dikompilasi ke dalam host aplikasi, dan fungsi yang diimpor halaman Anda. Berikut satu ekstensi utuh, dari `examples/app-extension`.',
    'The build reads the descriptor with your config and compiles the sources into the app. A call from the page goes by name, `starter.greet`, to the function the extension registered, with JSON values and bytes either way.':
        'Build membaca deskriptor bersama konfigurasi Anda dan mengompilasi kode sumbernya ke dalam aplikasi. Panggilan dari halaman diteruskan berdasarkan nama, `starter.greet`, ke fungsi yang didaftarkan ekstensi, dengan nilai JSON dan byte di kedua arah.',
    'Code that is the same everywhere goes in `app.sources`. What one platform needs goes under `app.macos`, `app.ios`, `app.linux`, `app.windows` or `app.android`, in Objective-C, Swift, Java or Kotlin where that is what the platform speaks.':
        'Kode yang sama di semua platform dimasukkan ke `app.sources`. Yang dibutuhkan satu platform dimasukkan ke `app.macos`, `app.ios`, `app.linux`, `app.windows`, atau `app.android`, dalam Objective-C, Swift, Java, atau Kotlin jika itu bahasa yang dipakai platform tersebut.',
    Descriptor: 'Deskriptor',
    'Native code': 'Kode native',
    'Page functions': 'Fungsi halaman',
    'Your config': 'Konfigurasi Anda',
    'Your page': 'Halaman Anda',
    'Add one': 'Menambahkan ekstensi',
    '`crossbind add` installs the package with your package manager and lists it in your config. The next build compiles it in.':
        '`crossbind add` menginstal paket dengan pengelola paket Anda dan mencantumkannya di konfigurasi Anda. Build berikutnya mengompilasinya ke dalam aplikasi.',
    'Replace one': 'Mengganti ekstensi',
    "Each default holds roles. Take a role with `replaces` and the default gives up that role alone: here `menu` keeps the menus and notifications while this extension answers `tray.set` and `tray.remove`, and the page's code stays as it is. The `page-*` extensions are roles too: a browser-like app takes `page-navigation` to decide where its pages go.":
        'Setiap ekstensi default memegang beberapa peran. Ambil sebuah peran dengan `replaces`, dan ekstensi default hanya melepaskan peran itu saja: di sini `menu` tetap menangani menu dan pemberitahuan, sementara ekstensi ini menjawab `tray.set` dan `tray.remove`, dan kode halaman tetap seperti semula. Ekstensi `page-*` juga merupakan peran: aplikasi yang mirip browser mengambil `page-navigation` untuk menentukan ke mana halamannya pergi.',
    "Or give an extension the name of a default other than a `page-*` one: it takes that default's whole place, with a warning. This is how to replace a store or an installer, with an extension named `google-play`, `dmg` and so on.":
        'Atau beri ekstensi nama salah satu ekstensi default selain `page-*`: ekstensi itu mengambil seluruh tempat ekstensi default tersebut, disertai peringatan. Dengan cara inilah Anda mengganti toko aplikasi atau penginstal, dengan ekstensi bernama `google-play`, `dmg`, dan seterusnya.',
    'Leave one out': 'Mengecualikan ekstensi',
    "Its native code, commands, stores and installers go with it. A setting that nothing would honor stops the build: `without: ['links']` beside `app({ urlSchemes })` is an error. To run only some installers, list them in `app({ installers })`.":
        "Kode native, perintah, toko aplikasi, dan penginstal miliknya ikut keluar bersamanya. Pengaturan yang tidak akan dipatuhi oleh apa pun menghentikan build: `without: ['links']` di samping `app({ urlSchemes })` adalah kesalahan. Untuk menjalankan hanya sebagian penginstal, cantumkan penginstal tersebut di `app({ installers })`.",
    'Write one': 'Menulis ekstensi',
    'The template is the extension above, ready to rename; [the playbook](https://github.com/crossbind/crossbind/blob/main/docs/playbooks/new-extension.md) takes it from a name to a publish. Publish it with the npm keyword `crossbind-extension` so others can [find it](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension).':
        'Templatnya adalah ekstensi di atas, siap diganti namanya; [playbook](https://github.com/crossbind/crossbind/blob/main/docs/playbooks/new-extension.md) memandu Anda dari memberi nama hingga menerbitkannya. Terbitkan dengan kata kunci npm `crossbind-extension` agar orang lain dapat [menemukannya](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension).',
    'What it reaches': 'Yang dapat dijangkau',
    'An extension reaches what the defaults do, through the same calls. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md) describes each in full.':
        'Ekstensi menjangkau hal yang sama dengan ekstensi default, melalui panggilan yang sama. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md) menjelaskan masing-masing secara lengkap.',
    '`onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, each with what it declares, as `app.urlSchemes`':
        '`onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, masing-masing dengan yang dideklarasikannya, seperti `app.urlSchemes`',
    '`onNavigation`, `onHttpAuthentication`, `onDownload`, `onDrop`, `onPageDialog`, `onPagePermission`, `onFileInput`, each with `replaces`':
        '`onNavigation`, `onHttpAuthentication`, `onDownload`, `onDrop`, `onPageDialog`, `onPagePermission`, `onFileInput`, masing-masing dengan `replaces`',
    "`installer`, `publisher`, `commands`, each with an `api` in place of crossbind's own modules":
        '`installer`, `publisher`, `commands`, masing-masing dengan `api` sebagai pengganti modul milik crossbind sendiri',
    'The contract': 'Kontrak',
    "An extension names the contract version it is written for, `contract: 11`, and a build stops on one it does not take. The contract is [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md), `<crossbind/extension.h>`, `<crossbind/app.h>` and Android's `dev.crossbind.app.Extension` and `ExtensionHost`; nothing else of crossbind's is part of it.":
        'Ekstensi menyebutkan versi kontrak yang menjadi acuannya, `contract: 11`, dan build berhenti pada versi yang tidak diterimanya. Kontrak tersebut terdiri atas [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md), `<crossbind/extension.h>`, `<crossbind/app.h>`, serta `dev.crossbind.app.Extension` dan `ExtensionHost` milik Android; tidak ada bagian lain dari crossbind yang termasuk di dalamnya.',
    'Additions raise the newest version, and extensions written for older ones keep building. A breaking change raises the oldest version too: until crossbind 2.0.0 it may come in any release, marked as breaking in the notes; from 2.0.0 only in a major version.':
        'Penambahan menaikkan versi terbaru, dan ekstensi yang ditulis untuk versi lama tetap dapat dibangun. Perubahan yang tidak kompatibel juga menaikkan versi tertua: hingga crossbind 2.0.0, perubahan seperti itu dapat muncul di rilis mana pun, ditandai sebagai tidak kompatibel di catatan rilis; mulai 2.0.0, hanya di versi utama.',
    'Good to know': 'Perlu diketahui',
    '**Some enter only where asked.** Those that open the app, as `links` and `files`, stay out of a build unless the config asks for them, and the updater, the stores, quick actions and Handoff only once you add them.':
        '**Sebagian hanya masuk jika diminta.** Ekstensi yang membuka aplikasi, seperti `links` dan `files`, tetap di luar build kecuali konfigurasi memintanya, dan pembaru, toko, tindakan cepat, serta Handoff baru masuk setelah Anda menambahkannya.',
    "**What stays in the host.** The windows, the app's folders, quitting, events, calls by name and handing links and files to their owners: `crossbind/app/core` is what a page gets of it, and every extension builds on it.":
        '**Yang tetap berada di host.** Jendela, folder aplikasi, keluar dari aplikasi, kejadian, panggilan berdasarkan nama, serta penyerahan tautan dan file kepada pemiliknya: `crossbind/app/core` adalah bagian yang didapat halaman darinya, dan setiap ekstensi dibangun di atasnya.',
    '**Compiled in, not loaded.** Adding or removing one takes a rebuild, and nothing loads at run time, so what an app ships is what its config listed.':
        '**Dikompilasi ke dalam aplikasi, bukan dimuat.** Menambahkan atau menghapus ekstensi memerlukan build ulang, dan tidak ada yang dimuat saat runtime, sehingga yang dirilis aplikasi persis seperti yang dicantumkan konfigurasinya.',
    "**Yours to vet.** An extension's native code runs in your app's process with your app's rights. crossbind has not reviewed the ones others publish under [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension): read one as you would any native dependency.":
        '**Anda yang perlu memeriksanya.** Kode native ekstensi berjalan di proses aplikasi Anda dengan hak aplikasi Anda. crossbind belum meninjau ekstensi yang diterbitkan pihak lain dengan kata kunci [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension): bacalah seperti Anda membaca dependensi native lainnya.',
    '**Leave one out for what an app exposes, not for size:** the defaults add little ([measured](/guide/performance/#size)).':
        '**Kecualikan ekstensi untuk membatasi apa yang diekspos aplikasi, bukan demi ukuran:** ekstensi default hanya menambah sedikit ([hasil pengukuran](/guide/performance/#size)).',
    '**A TypeScript page** reads the defaults\' types with `/// <reference types="@crossbind/extension-app/app" />`, as it reads `vite/client`\'s, because a bundler plugin puts `crossbind/app` together.':
        '**Halaman TypeScript** membaca tipe ekstensi default dengan `/// <reference types="@crossbind/extension-app/app" />`, seperti halnya tipe `vite/client`, karena plugin bundler yang menyusun `crossbind/app`.',
    'On the Extensions page': 'Di halaman Ekstensi',
    'The [Extensions page](/extensions/) lists every package npm finds by the keyword `crossbind-extension` whose latest version takes `crossbind` as a peer dependency, as npm serves it when the site is built: its name, its description and its repository, none of its README and none of its code. Deprecating it on npm takes it off the page.':
        '[Halaman Ekstensi](/extensions/) mencantumkan setiap paket yang ditemukan npm lewat kata kunci `crossbind-extension` dan versi terbarunya menjadikan `crossbind` sebagai peer dependency, sebagaimana npm menyajikannya saat situs di-build: namanya, deskripsinya, dan repositorinya, tanpa README dan tanpa kodenya. Menandainya sebagai deprecated di npm akan menghapusnya dari halaman.',
    'Name the heading it goes under in its `package.json`, as `crossbind.category`: `geo`, `image`, `database`, `crypto`, `network`, `text` or `compression` for a library, `system`, `links` or `webview` for what an app does, `publishing` or `installers` for how it ships, `integrations`, `languages` or `sources` for a tool. Any other goes under Other.':
        'Tulis judul tempat paket itu berada di `package.json`-nya, sebagai `crossbind.category`: `geo`, `image`, `database`, `crypto`, `network`, `text`, atau `compression` untuk pustaka; `system`, `links`, atau `webview` untuk hal yang dilakukan aplikasi; `publishing` atau `installers` untuk cara aplikasi didistribusikan; `integrations`, `languages`, atau `sources` untuk alat. Nilai lain masuk ke Lainnya.',
    '**Community** marks every package crossbind did not publish, which crossbind does not review.':
        '**Komunitas** menandai setiap paket yang tidak diterbitkan crossbind, yang tidak ditinjau crossbind.',
    '**Provenance** marks one npm holds a provenance attestation for: a CI workflow built it from its public repository. Publishing from CI with `npm publish --provenance`, or through a trusted publisher, gives it one.':
        '**Provenance** menandai paket yang atestasi provenance-nya disimpan npm: workflow CI mem-build-nya dari repositori publiknya. Menerbitkan dari CI dengan `npm publish --provenance`, atau lewat trusted publisher, memberinya atestasi tersebut.',
    "**Outdated** marks one whose `crossbind` range takes neither the site's version nor the stable release it leads to.":
        '**Usang** menandai paket yang rentang `crossbind`-nya tidak mencakup versi situs maupun rilis stabil yang dituju versi tersebut.',
};
