// The guide's "Configuration" page (src/guide/pages/configuration.js) in Indonesian, keyed by its English.
export default {
    Configuration: 'Konfigurasi',
    'Everything crossbind.config.js can declare, and how its paths resolve.':
        'Semua yang dapat dideklarasikan crossbind.config.js, dan cara jalurnya ditentukan.',
    '`crossbind.config.js` sits at your project root and configures the build. Runtime options go to `initNative(opts)` instead. Most projects need only the lines below.':
        '`crossbind.config.js` berada di folder akar proyek Anda dan mengonfigurasi build. Opsi runtime diberikan ke `initNative(opts)`, bukan ke file ini. Sebagian besar proyek hanya memerlukan baris di bawah ini.',
    'The minimum': 'Konfigurasi minimal',
    'Always set paths.config': 'Selalu atur paths.config',
    'Relative paths resolve from this file. Without it, a build started from another folder looks for your sources in the wrong place.':
        'Jalur relatif ditentukan dari lokasi file ini. Tanpanya, build yang dijalankan dari folder lain akan mencari sumber Anda di tempat yang salah.',
    'Identity and extensions': 'Identitas dan ekstensi',
    'Names the output (`lib<name>.a`) and the browser folder `/opfs/<name>/`.':
        'Menentukan nama keluaran (`lib<name>.a`) dan folder browser `/opfs/<name>/`.',
    'your package name': 'nama paket Anda',
    "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threading/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/).":
        'Pustaka, sumber paket, bahasa, dan ekstensi aplikasi, masing-masing `crossbind.extension.js` dari paketnya yang dipanggil dengan opsinya, yang diinstal dan dicantumkan oleh `crossbind add`. Pustaka milik sebuah pustaka ikut serta, dan pustaka multithread membuat build Anda `mt` ([Thread dan worker](/guide/threading/#mt)). `cpp({ … })` membuka file header C dan C++ milik Anda ke JavaScript ([di bawah](#cpp)), `cargo({ … })` berisi crate yang diimpor `cargo:` dan `conan({ … })` paket yang diimpor `conan:`: lihat [Rust](/guide/rust/) dan [Conan](/guide/conan/).',
    'A library rebuilt from source with other flags, and the libraries and extensions left out, read in the project being built alone: see [Rebuilding from source](/guide/libraries/#rebuild).':
        'Pustaka yang di-build ulang dari kode sumber dengan flag lain, serta pustaka dan ekstensi yang dikecualikan, hanya dibaca di proyek yang sedang di-build: lihat [Membangun ulang dari kode sumber](/guide/libraries/#rebuild).',
    Paths: 'Jalur',
    'Always `import.meta.url`.': 'Selalu `import.meta.url`.',
    'The project root.': 'Folder akar proyek.',
    'the folder of `config`': 'folder tempat `config` berada',
    'A root above the project, for a monorepo (see below).':
        'Folder akar di atas proyek, untuk monorepo (lihat di bawah).',
    'The C++ source roots, **an array**. Their order sets include precedence.':
        'Folder akar sumber C++, berupa **larik** (array). Urutannya menentukan prioritas include.',
    'The build cache.': 'Cache build.',
    'The staging folder.': 'Folder staging.',
    'Where the built files go.': 'Tempat file hasil build disimpan.',
    'the same as `build`': 'sama dengan `build`',
    'Set it only when your layout differs.': 'Atur hanya jika tata letak proyek Anda berbeda.',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker tidak melihat apa pun di atas folder proyek. Di monorepo, arahkan `base` ke folder akar repositori:',
    'C and C++ headers': 'File header C dan C++',
    "Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries' headers lists nothing more. Its settings are its call's:":
        'File header milik Anda dibuka ke JavaScript melalui `cpp`, dari `@crossbind/extension-cpp`, yang diinstal dan dicantumkan oleh `crossbind add @crossbind/extension-cpp`. Pustaka yang menyertakan file header membawanya sendiri, sehingga proyek yang hanya mengimpor file header pustakanya tidak perlu mencantumkan apa pun lagi. Pengaturannya adalah opsi panggilannya:',
    'The folders of your headers and of your SWIG modules (`.i`), relative to this file.':
        'Folder file header dan modul SWIG (`.i`) Anda, relatif terhadap file ini.',
    'The endings of headers and of SWIG modules.': 'Ekstensi file header dan modul SWIG.',
    "Your libraries' headers a package binds whole into its Node.js addons, by path or by package name.":
        'File header pustaka Anda yang dibuka seluruhnya oleh sebuah paket di addon Node.js miliknya, berdasarkan path atau nama paket.',
    "What SWIG needs to read a library's headers, which the library gives cpp in its own `crossbind.extension.js` and which reach its headers alone: see [Publishing](/guide/publishing/#family).":
        'Yang dibutuhkan SWIG untuk membaca file header sebuah pustaka, yang diberikan pustaka itu kepada cpp di `crossbind.extension.js` miliknya sendiri dan hanya berlaku untuk file headernya: lihat [Menerbitkan paket](/guide/publishing/#family).',
    Target: 'Target',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threading/).":
        "`target` mempersempit apa yang dibangun. Sebagian besar proyek hanya mengatur `runtime`: `'st'` (default) atau `'mt'`. `mt` menuntut lebih banyak dari server; lihat [Thread dan worker](/guide/threading/).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'Pengaturan yang hanya berlaku untuk sebagian target. Sebuah entri berlaku jika setiap bidang (field) yang diaturnya (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) cocok dengan target.',
    'Its most common use, shipping data files, has its own page: [Data files](/guide/assets/).':
        'Penggunaannya yang paling umum, yaitu menyertakan file data, memiliki halaman tersendiri: [File data](/guide/assets/).',
    App: 'Aplikasi',
    "`app()` in `extensions` describes an app (`target: { runtimeEnv: 'app' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [Apps](/guide/apps/#config) lists every option. `extensions` lists the app's other extensions as well, each called with its options, as `updater({ url, publicKey })`.":
        "`app()` di `extensions` menjelaskan sebuah aplikasi (`target: { runtimeEnv: 'app' }`) dengan opsinya: nama, id, ikon, dan jendelanya, tautan yang membukanya, serta alasan yang diberikannya untuk perangkat. [Aplikasi](/guide/apps/#config) mencantumkan setiap opsi. `extensions` juga mencantumkan ekstensi lain aplikasi, masing-masing dipanggil dengan opsinya, seperti `updater({ url, publicKey })`.",
    Export: 'Ekspor',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` hanya penting saat Anda menerbitkan paket: bagian ini mendeskripsikan apa yang diterima pengguna paket tersebut.',
    "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing/#rust)).":
        "`'cmake'` untuk C dan C++. Crate Rust sebagai gantinya mencantumkan `rust({ crate: '.' })` di `extensions`-nya ([Menerbitkan paket](/guide/publishing/#rust)).",
    'The `.a` basenames the build makes, one per entry.': 'Nama dasar file `.a` yang dibuat build, satu per entri.',
    'The include and library folder names inside `dist`.':
        'Nama folder include dan folder pustaka (library) di dalam `dist`.',
    'Links every archive whole instead of dropping unused code. Use it only when members register themselves from static initializers.':
        'Menautkan setiap arsip secara utuh alih-alih membuang kode yang tidak terpakai. Gunakan hanya jika anggotanya mendaftarkan diri dari penginisialisasi statis.',
    'TypeScript output': 'Keluaran TypeScript',
    "`'promise'` wraps every generated return type in `Promise<...>`, for worker runtimes.":
        "`'promise'` membungkus setiap tipe kembalian yang dihasilkan dalam `Promise<...>`, untuk runtime worker.",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'Untuk pembuat paket: menulis satu `.d.ts` untuk file header publik dan menyiapkan `package.json`, sehingga impor `<pkg>/<any>.h` mendapatkan tipe.',
    'The rest': 'Lainnya',
    "Which file extensions count as C and C++ sources; those of headers and SWIG modules are cpp's ([above](#cpp)).":
        'Ekstensi file yang dianggap sebagai file sumber C dan C++; ekstensi file header dan modul SWIG ditentukan oleh cpp ([di atas](#cpp)).',
    'Do not set it here: build hooks live in `crossbind.build.js`, which is merged in.':
        'Jangan atur di sini: hook build berada di `crossbind.build.js`, yang digabungkan ke konfigurasi.',
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        'Menggantikan pemeriksaan apakah sebuah target diaktifkan, yang secara default memeriksa apakah keluarannya sudah ada.',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see the [override hierarchy](/guide/architecture/#overrides).':
        'Pengaturan mesin (runner, tim Xcode, wasi-sdk lokal) berada di `~/.crossbind/config.json`, tidak pernah di konfigurasi proyek. Jika lebih dari satu lapisan dapat mengubah sebuah pengaturan, gunakan lapisan tertinggi: lihat [hierarki override](/guide/architecture/#overrides).',
    'Not in this file: runtime options': 'Bukan di file ini: opsi runtime',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        '`useWorker: true` di `crossbind.config.js` tidak berpengaruh apa pun. Opsi runtime diberikan ke `initNative`:',
    'Every option is in [Runtime API](/guide/runtime-api/#options). The ones that change behavior most: [Threads and workers](/guide/threading/) and [Files](/guide/filesystem/).':
        'Semua opsi ada di [Runtime API](/guide/runtime-api/#options). Opsi yang paling mengubah perilaku: [Thread dan worker](/guide/threading/) dan [File](/guide/filesystem/).',
};
