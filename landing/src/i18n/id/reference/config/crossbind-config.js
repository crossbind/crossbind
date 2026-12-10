// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Indonesian, keyed by its English.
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
    'Names the output, `lib<name>.a` and `<name>.xcframework`, and the browser folders `/opfs/<name>/` and `/memfs/<name>/`.':
        'Menentukan nama keluaran, `lib<name>.a` dan `<name>.xcframework`, serta folder browser `/opfs/<name>/` dan `/memfs/<name>/`.',
    'your package name, else `crossbindsample`': 'nama paket Anda, atau jika tidak ada, `crossbindsample`',
    "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threads/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/). An extension may also be written in the config itself, as an object of the shape a package's `crossbind.extension.js` gives ([Descriptor and roles](/reference/extension-api/descriptor/)).":
        'Pustaka, sumber paket, bahasa, dan ekstensi aplikasi, masing-masing `crossbind.extension.js` dari paketnya yang dipanggil dengan opsinya, yang diinstal dan dicantumkan oleh `crossbind add`. Pustaka milik sebuah pustaka ikut serta, dan pustaka multithread membuat build Anda `mt` ([Thread dan worker](/guide/threads/#mt)). `cpp({ … })` menyediakan file header C dan C++ milik Anda di JavaScript ([di bawah](#cpp)), `cargo({ … })` berisi crate yang diimpor `cargo:` dan `conan({ … })` paket yang diimpor `conan:`: lihat [Rust](/guide/rust/) dan [Conan](/guide/conan/). Ekstensi juga dapat ditulis di konfigurasi itu sendiri, sebagai objek dengan bentuk yang diberikan `crossbind.extension.js` sebuah paket ([Deskriptor dan peran](/reference/extension-api/descriptor/)).',
    "The libraries and extensions the project leaves out, by name: a library its graph would link, an extension the graph brings, or one of crossbind's own an app has, as `menu`, with what the page calls of it, its commands, stores and installers. An app option one of them reads stops the build. Read in the project being built alone.":
        'Pustaka dan ekstensi yang tidak disertakan proyek, berdasarkan nama: pustaka yang akan ditautkan graf proyek, ekstensi yang dibawa graf, atau salah satu ekstensi milik crossbind yang dimiliki aplikasi, seperti `menu`, beserta apa yang dipanggil halaman darinya, perintah, toko aplikasi, dan penginstalnya. Opsi aplikasi yang dibaca salah satunya menghentikan build. Hanya dibaca di proyek yang sedang dibangun.',
    none: 'tidak ada',
    "The libraries the project builds from source otherwise than their recipes say, by name, with the recipe's keys, as `zlib: { rebuild: true }` or `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }`: see [Rebuilding from source](/guide/prebuilt-libraries/#rebuild) and [Customizing a build](/guide/customizing-a-build/). A library's feature its author left out goes here too, as `gdal: { features: { gpsbabel: { getBuildParams } } }`, which the project turns on in gdal's call. Read in the project being built alone: in a library's own build, one that changes a dependency is reported, and stops the build npm runs before publishing.":
        "Pustaka yang dibangun proyek dari kode sumber dengan cara yang berbeda dari resepnya, berdasarkan nama, dengan kunci resep, seperti `zlib: { rebuild: true }` atau `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }`: lihat [Membangun ulang dari kode sumber](/guide/prebuilt-libraries/#rebuild) dan [Menyesuaikan build](/guide/customizing-a-build/). Fitur pustaka yang tidak disertakan penulisnya juga ditulis di sini, seperti `gdal: { features: { gpsbabel: { getBuildParams } } }`, yang diaktifkan proyek dalam panggilan gdal. Hanya dibaca di proyek yang sedang dibangun: dalam build pustaka itu sendiri, pengaturan yang mengubah dependensi dilaporkan, dan menghentikan build yang dijalankan npm sebelum penerbitan.",
    "`crossbind add <package>` installs an extension and lists it in `extensions`; for a library it also installs the platform packages of the project's targets. The extensions an extension brings come with it, in one graph from this list, whose rules are in [The graph](/reference/extension-api/libraries/#the-graph).":
        '`crossbind add <package>` menginstal ekstensi dan mencantumkannya di `extensions`; untuk pustaka, perintah ini juga menginstal paket platform untuk target proyek. Ekstensi yang dibawa sebuah ekstensi ikut serta, dalam satu graf dari daftar ini, yang aturannya ada di [Graf](/reference/extension-api/libraries/#the-graph).',
    "A library's features are its optional parts: a list turns them on, as `gdal({ features: ['jpeg2000'] })`, and `{ curl: false }` turns one off. A prebuilt that lacks what the graph asks for builds from source once, with what every declarer asked for.":
        "Fitur pustaka adalah bagian opsionalnya: daftar mengaktifkannya, seperti `gdal({ features: ['jpeg2000'] })`, dan `{ curl: false }` menonaktifkan salah satunya. Pustaka siap pakai yang tidak memiliki apa yang diminta graf dibangun dari kode sumber sekali, dengan semua yang diminta setiap pendeklarasi.",
    "A package source takes its packages as its call's parameters: `conan` a version, a Conan range such as `'[>=1.3 <2]'` or `{ version, options }`, and `cargo` a version or `{ version, features, defaultFeatures }`, bringing `rust` with it. A library or an extension declares its own packages the same way, each source merges what it is handed, and the project decides where two disagree. An undeclared `conan:` or `cargo:` import stops the build. Their options: [conan()](/reference/extension-options/conan/) and [rust() and cargo()](/reference/extension-options/rust/).":
        "Sumber paket menerima paketnya sebagai parameter panggilannya: `conan` menerima versi, rentang Conan seperti `'[>=1.3 <2]'`, atau `{ version, options }`, dan `cargo` menerima versi atau `{ version, features, defaultFeatures }`, dengan membawa `rust`. Pustaka atau ekstensi mendeklarasikan paketnya sendiri dengan cara yang sama, setiap sumber menggabungkan apa yang diberikan kepadanya, dan proyek yang memutuskan jika dua di antaranya berbeda. Impor `conan:` atau `cargo:` yang tidak dideklarasikan menghentikan build. Opsinya: [conan()](/reference/extension-options/conan/) dan [rust() dan cargo()](/reference/extension-options/rust/).",
    Paths: 'Jalur',
    'Always `import.meta.url`.': 'Selalu `import.meta.url`.',
    'The project root.': 'Folder akar proyek.',
    'the folder of `config`, else the current folder': 'folder `config`, atau jika tidak ada, folder saat ini',
    'A root above the project, for a monorepo (see below).':
        'Folder akar di atas proyek, untuk monorepo (lihat di bawah).',
    'The C++ source roots, **an array**. Their order sets include precedence. `cpp()` finds headers and SWIG modules here unless its `paths` say otherwise.':
        'Folder akar sumber C++, berupa **larik** (array). Urutannya menentukan prioritas include. `cpp()` menemukan file header dan modul SWIG di sini kecuali `paths` miliknya menyebutkan lain.',
    'The build cache.': 'Cache build.',
    'The staging folder.': 'Folder staging.',
    'Where the built files go.': 'Tempat file hasil build disimpan.',
    'the same as `build`': 'sama dengan `build`',
    'The path of `CMakeLists.txt`. Set it only when your layout differs.':
        'Jalur `CMakeLists.txt`. Atur hanya jika tata letak proyek Anda berbeda.',
    'They resolve in this order:': 'Jalur-jalur ini diresolusi dalam urutan berikut:',
    'With `paths.config`, `paths.project` defaults to its folder.':
        'Dengan `paths.config`, `paths.project` secara default adalah folder file tersebut.',
    'A `paths.project` given resolves to an absolute path.':
        '`paths.project` yang diberikan diresolusi menjadi jalur absolut.',
    'With neither, the project is the current folder.': 'Tanpa keduanya, proyek adalah folder saat ini.',
    'Every other path, `base`, `cache`, `build`, `output`, `native` and `cmake`, then resolves against `paths.project`.':
        'Setiap jalur lainnya, `base`, `cache`, `build`, `output`, `native`, dan `cmake`, kemudian diresolusi terhadap `paths.project`.',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker tidak melihat apa pun di atas folder proyek. Di monorepo, arahkan `base` ke folder akar repositori:',
    'C and C++ headers': 'File header C dan C++',
    "Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries' headers lists nothing more. Its settings are its call's:":
        'File header milik Anda tersedia di JavaScript melalui `cpp`, dari `@crossbind/extension-cpp`, yang diinstal dan dicantumkan oleh `crossbind add @crossbind/extension-cpp`. Pustaka yang menyertakan file header membawanya sendiri, sehingga proyek yang hanya mengimpor file header pustakanya tidak perlu mencantumkan apa pun lagi. Pengaturannya adalah opsi panggilannya:',
    '[cpp()](/reference/extension-options/cpp/) lists every option, with its default.':
        '[cpp()](/reference/extension-options/cpp/) mencantumkan setiap opsi beserta nilai default masing-masing.',
    Target: 'Target',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threads/).":
        "`target` mempersempit apa yang dibangun. Sebagian besar proyek hanya mengatur `runtime`: `'st'` (default) atau `'mt'`. `mt` menuntut lebih banyak dari server; lihat [Thread dan worker](/guide/threads/).",
    "`'st'`, single-threaded, or `'mt'`, multithreaded wasm, which needs `SharedArrayBuffer`, and so COOP/COEP headers, in a browser's production ([Threads and workers](/guide/threads/)). A library of `extensions` that is `'mt'` makes it `'mt'`.":
        "`'st'`, single-thread, atau `'mt'`, wasm multithread, yang memerlukan `SharedArrayBuffer`, sehingga juga memerlukan header HTTP COOP/COEP, di produksi browser ([Thread dan worker](/guide/threads/)). Pustaka di `extensions` yang bernilai `'mt'` menjadikannya `'mt'`.",
    "The binary a build makes: `'browser'`, `'edge'`, `'node'`, `'native'`, `'wasi'`, `'http'` or `'app'`. Usually unset: the bundler plugins pick their own, and on the command line `-e` picks one or more and wins over this. With neither, `crossbind build` makes only the static archives in `<paths.output>/prebuilt/<target>/`. `'node'` is a wasm module under `-p wasm` and a Node-API addon under `-p darwin`, `linux`, `linuxmusl` or `win32`, and `'native'` an executable on those four. Under `-p wasi`, `'wasi'` is a command and `'http'` a wasi:http service component ([Executables and WASI](/guide/executables/)). `'app'` is an app's host under `-p darwin` or `linux`, an Xcode project under `-p ios` and a Gradle project under `-p android`; set here, it also makes the Vite plugin's build the app's ([Apps](/guide/apps/)).":
        "Biner yang dibuat build: `'browser'`, `'edge'`, `'node'`, `'native'`, `'wasi'`, `'http'`, atau `'app'`. Biasanya tidak diatur: plugin bundler memilih sendiri, dan di baris perintah `-e` memilih satu atau lebih dan mengalahkan pengaturan ini. Tanpa keduanya, `crossbind build` hanya membuat arsip statis di `<paths.output>/prebuilt/<target>/`. `'node'` adalah modul wasm di bawah `-p wasm` dan addon Node-API di bawah `-p darwin`, `linux`, `linuxmusl`, atau `win32`, dan `'native'` adalah file program di keempat platform tersebut. Di bawah `-p wasi`, `'wasi'` adalah perintah dan `'http'` adalah komponen layanan wasi:http ([Program native dan WASI](/guide/executables/)). `'app'` adalah host aplikasi di bawah `-p darwin` atau `linux`, proyek Xcode di bawah `-p ios`, dan proyek Gradle di bawah `-p android`; jika diatur di sini, nilai ini juga menjadikan build plugin Vite sebagai build aplikasi ([Aplikasi](/guide/apps/)).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'Pengaturan yang hanya berlaku untuk sebagian target. Sebuah entri berlaku jika setiap bidang (field) yang diaturnya (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) cocok dengan target.',
    'An entry applies where each of these it sets matches:':
        'Sebuah entri berlaku jika setiap kunci berikut yang diaturnya cocok:',
    "`'wasm'`, `'wasi'`, `'android'`, `'ios'`, `'darwin'`, `'linux'`, `'linuxmusl'` or `'win32'`":
        "`'wasm'`, `'wasi'`, `'android'`, `'ios'`, `'darwin'`, `'linux'`, `'linuxmusl'`, atau `'win32'`",
    "`'wasm32'`, `'wasm64'`, `'arm64-v8a'`, `'x86_64'`, `'iphoneos'`, `'iphonesimulator'`, `'arm64'` or `'x64'`":
        "`'wasm32'`, `'wasm64'`, `'arm64-v8a'`, `'x86_64'`, `'iphoneos'`, `'iphonesimulator'`, `'arm64'`, atau `'x64'`",
    "`'st'` or `'mt'`": "`'st'` atau `'mt'`",
    "`'release'` or `'debug'`": "`'release'` atau `'debug'`",
    "`'browser'`, `'node'` or `'edge'`": "`'browser'`, `'node'`, atau `'edge'`",
    'And its `specs`:': 'Dan `specs` miliknya:',
    'Compiler flags for the sources crossbind compiles itself ([Override points](/reference/config/overrides/)).':
        'Flag kompiler untuk kode sumber yang dikompilasi crossbind sendiri ([Titik penimpaan](/reference/config/overrides/)).',
    '`-s` and `-O` flags for emcc, on wasm alone. They follow the default `-O3`, so `-Oz` or `-Os` wins.':
        'Flag `-s` dan `-O` untuk emcc, hanya di wasm. Flag ini ditulis setelah `-O3` default, sehingga `-Oz` atau `-Os` yang berlaku.',
    "Flags added to the link of a wasi command, on platform `'wasi'` alone ([Executables and WASI](/guide/executables/)).":
        "Flag yang ditambahkan ke penautan perintah wasi, hanya di platform `'wasi'` ([Program native dan WASI](/guide/executables/)).",
    "The system libraries the native link of an addon, an executable or an app needs, on every platform but `'wasm'` and `'wasi'`. Dependencies' flags add up.":
        "Pustaka sistem yang diperlukan penautan native sebuah addon, file program, atau aplikasi, di setiap platform selain `'wasm'` dan `'wasi'`. Flag dari dependensi ikut dijumlahkan.",
    "Environment variables of the running module. A value may be a function of `(state, target)`, and the app's value wins over a dependency's.":
        'Variabel lingkungan modul yang sedang berjalan. Sebuah nilai dapat berupa fungsi dari `(state, target)`, dan nilai milik aplikasi mengalahkan nilai milik dependensi.',
    "Data files bundled into the `.data` preload, as `{ 'src-dir': 'dest-dir' }`.":
        "File data yang dibundel ke preload `.data`, seperti `{ 'src-dir': 'dest-dir' }`.",
    '`.a` names left off the link line.': 'Nama `.a` yang dihilangkan dari baris penautan.',
    "On platform `'wasi'`, `env` and `data` are also the runtime contract of a `-bin` command's runner: data folders become `--dir` preopens, and `env` the guest's environment, where `_CROSSBIND_DATA_PATH_` stands for the mounted `/data`.":
        "Di platform `'wasi'`, `env` dan `data` juga merupakan kontrak runtime bagi runner perintah `-bin`: folder data menjadi preopen `--dir`, dan `env` menjadi lingkungan guest, tempat `_CROSSBIND_DATA_PATH_` mewakili `/data` yang dipasang.",
    'Its most common use, shipping data files, has its own page: [Data files](/guide/data-files/).':
        'Penggunaannya yang paling umum, yaitu menyertakan file data, memiliki halaman tersendiri: [File data](/guide/data-files/).',
    App: 'Aplikasi',
    "`app()` in `extensions` describes an app (`target: { runtimeEnv: 'app' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [App settings](/reference/app/window/) lists every option. `extensions` lists the app's other extensions as well, each called with its options, as `updater({ url, publicKey })`.":
        "`app()` di `extensions` menjelaskan sebuah aplikasi (`target: { runtimeEnv: 'app' }`) dengan opsinya: nama, ID, ikon, dan jendelanya, tautan yang membukanya, serta alasan yang diberikannya untuk perangkat. [Pengaturan aplikasi](/reference/app/window/) mencantumkan setiap opsi. `extensions` juga mencantumkan ekstensi lain aplikasi, masing-masing dipanggil dengan opsinya, seperti `updater({ url, publicKey })`.",
    'An option given to `app()` that neither crossbind nor an extension the config lists reads stops the build.':
        'Opsi yang diberikan ke `app()` yang tidak dibaca crossbind maupun ekstensi yang dicantumkan konfigurasi akan menghentikan build.',
    Export: 'Ekspor',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` hanya penting saat Anda menerbitkan paket: bagian ini mendeskripsikan apa yang diterima pengguna paket tersebut.',
    "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing-a-library/#rust)).":
        "`'cmake'` untuk C dan C++. Crate Rust sebagai gantinya mencantumkan `rust({ crate: '.' })` di `extensions` miliknya ([Menerbitkan paket](/guide/publishing-a-library/#rust)).",
    'The `.a` basenames the build makes, one per entry.': 'Nama dasar file `.a` yang dibuat build, satu per entri.',
    'The include and library folder names inside `dist`.':
        'Nama folder include dan folder pustaka (library) di dalam `dist`.',
    "By default only the generated bridge archive links whole, and every other archive is cut down to what the bridge reaches. `true` links every archive whole: on an app, the older layout; in a package's own config, for members that register themselves from static initializers and must never be dropped.":
        'Secara default, hanya arsip bridge yang dihasilkan yang ditautkan secara utuh, dan setiap arsip lainnya dipangkas hingga yang dijangkau bridge. `true` menautkan setiap arsip secara utuh: di aplikasi, tata letak lama; di konfigurasi paket itu sendiri, untuk anggota yang mendaftarkan dirinya dari inisialisasi statis dan tidak boleh dibuang.',
    'A library of its own C++:': 'Pustaka dengan C++ miliknya sendiri:',
    'TypeScript output': 'Keluaran TypeScript',
    "`'sync'` types the bindings as they are. `'promise'` wraps every generated return type in `Promise<...>`, for an app that runs with `initNative({ useWorker: true })`, or another async bridge, where every call resolves later. Constructors stay typed as sync either way: write `await new X(...)`, which does nothing on a sync runtime and is needed under a worker ([TypeScript](/reference/js/typescript/)).":
        "`'sync'` memberi tipe binding apa adanya. `'promise'` membungkus setiap tipe kembalian yang dihasilkan dalam `Promise<...>`, untuk aplikasi yang berjalan dengan `initNative({ useWorker: true })`, atau bridge async lain, tempat setiap panggilan diselesaikan belakangan. Konstruktor tetap bertipe sinkron dalam kedua kasus: tulis `await new X(...)`, yang tidak berpengaruh pada runtime sinkron dan diperlukan di bawah worker ([TypeScript](/reference/js/typescript/)).",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'Untuk pembuat paket: menulis satu `.d.ts` untuk file header publik dan menyiapkan `package.json`, sehingga impor `<pkg>/<any>.h` mendapatkan tipe.',
    'The rest': 'Lainnya',
    "The endings of C and C++ sources; those of headers and SWIG modules are cpp's ([above](#cpp)).":
        'Akhiran nama file sumber C dan C++; akhiran file header dan modul SWIG ditentukan oleh cpp ([di atas](#cpp)).',
    'Do not set it here: build hooks live in [crossbind.build.js](/reference/config/crossbind-build/), which is merged in.':
        'Jangan atur di sini: hook build berada di [crossbind.build.js](/reference/config/crossbind-build/), yang digabungkan ke konfigurasi.',
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        'Menggantikan pemeriksaan apakah sebuah target diaktifkan, yang secara default memeriksa apakah keluarannya sudah ada.',
    "The git tag a published package's source is at, which the relinking steps of an LGPL library link to, as `{repository}/tree/{tag}`. `{name}` and `{version}` are the package's own; a project that tags each release once writes `'v{version}'`. The tag must exist where the repository is public.":
        "Tag git tempat kode sumber paket yang diterbitkan berada, yang dirujuk tautan dalam langkah penautan ulang pustaka LGPL, seperti `{repository}/tree/{tag}`. `{name}` dan `{version}` adalah milik paket itu sendiri; proyek yang memberi tag pada setiap rilis sekali menulis `'v{version}'`. Tag tersebut harus ada di tempat repositori bersifat publik.",
    'The project\'s own WASI command as an npm command: `bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }` makes the `main()` of `src/native`, which `crossbind build -p wasi -e wasi` builds, the npm command `wordfreq-wasi`. It needs `paths: { output: \'dist\' }` and, in `package.json`, `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }` ([Executables and WASI](/guide/executables/)).':
        'Perintah WASI milik proyek sendiri sebagai perintah npm: `bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }` menjadikan `main()` dari `src/native`, yang dibangun `crossbind build -p wasi -e wasi`, sebagai perintah npm `wordfreq-wasi`. Ini memerlukan `paths: { output: \'dist\' }` dan, di `package.json`, `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }` ([Program native dan WASI](/guide/executables/)).',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see [Override points](/reference/config/overrides/).':
        'Pengaturan mesin (runner, tim Xcode, wasi-sdk lokal) berada di `~/.crossbind/config.json`, tidak pernah di konfigurasi proyek. Jika lebih dari satu lapisan dapat mengubah sebuah pengaturan, gunakan lapisan tertinggi: lihat [Titik penimpaan](/reference/config/overrides/).',
    'Not in this file: runtime options': 'Bukan di file ini: opsi runtime',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        '`useWorker: true` di `crossbind.config.js` tidak berpengaruh apa pun. Opsi runtime diberikan ke `initNative`:',
    'Every option is in [Runtime API](/reference/js/init-native/#options). The ones that change behavior most: [Threads and workers](/guide/threads/) and [Files](/guide/files/).':
        'Semua opsi ada di [Runtime API](/reference/js/init-native/#options). Opsi yang paling mengubah perilaku: [Thread dan worker](/guide/threads/) dan [File](/guide/files/).',
};
