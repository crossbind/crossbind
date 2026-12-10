// The guide's "Quick start" page (src/guide/pages/quick-start.js) in Indonesian, keyed by its English.
export default {
    'Quick start': 'Mulai cepat',
    'Prerequisites, a new project or an existing one, and your first call into C++.':
        'Prasyarat, proyek baru atau yang sudah ada, dan panggilan pertama Anda ke C++.',
    "Scaffold a new project, or add crossbind to an app you already have. Either way you end up with `crossbind()` in your bundler's config, a `crossbind.config.js` and a header you import from JavaScript.":
        'Buat proyek baru, atau tambahkan crossbind ke aplikasi yang sudah Anda miliki. Dengan cara mana pun, hasilnya sama: `crossbind()` di konfigurasi bundler Anda, sebuah `crossbind.config.js`, dan file header yang Anda impor dari JavaScript.',
    'Rather try it first?': 'Ingin mencobanya dulu?',
    'The [tutorial](/tutorial/) runs in your browser with nothing to install: short steps from a first function to Rust and packages.':
        '[Tutorial](/tutorial/) berjalan di browser Anda tanpa perlu menginstal apa pun: langkah-langkah singkat dari fungsi pertama hingga Rust dan paket (package).',
    Prerequisites: 'Prasyarat',
    'The toolchains come as Docker images, so you need little on your machine:':
        'Toolchain tersedia sebagai image Docker, jadi hanya sedikit yang perlu ada di mesin Anda:',
    '**Docker**, for the WebAssembly, WASI and Android toolchains. The first build pulls the images. Without Docker, [Remote builds](/guide/remote-builds/) run them on another machine.':
        '**Docker**, untuk toolchain WebAssembly, WASI, dan Android. Build pertama mengunduh image tersebut. Tanpa Docker, [Build jarak jauh](/guide/remote-builds/) menjalankannya di mesin lain.',
    '**Node.js 24.20+**.': '**Node.js 24.20+**.',
    '**CMake 3.28+**, for mobile only.': '**CMake 3.28+**, hanya untuk seluler.',
    '**Xcode** and **CocoaPods**, for iOS only, on a Mac. Xcode must find Node.js; see [React Native](/guide/react-native/#ios).':
        '**Xcode** dan **CocoaPods**, hanya untuk iOS, di Mac. Xcode harus dapat menemukan Node.js; lihat [React Native](/guide/react-native/#ios).',
    '**A Rust toolchain** (`cargo` and the platform targets), only for Rust on iOS or macOS, or with `RUNNER=LOCAL`. Other builds run cargo in the image. See [Rust](/guide/rust/).':
        '**Toolchain Rust** (`cargo` dan target platform), hanya untuk Rust di iOS atau macOS, atau dengan `RUNNER=LOCAL`. Build lainnya menjalankan cargo di dalam image. Lihat [Rust](/guide/rust/).',
    '**wasmtime**, only to run WASI output and the prebuilt `-standalone-wasi` tools.':
        '**wasmtime**, hanya untuk menjalankan hasil build WASI dan alat `-standalone-wasi` siap pakai.',
    'Set it up with a coding agent': 'Siapkan dengan agen coding',
    'Using a coding agent such as Claude Code, Codex, Cursor or Copilot? Paste this line into it. The agent installs the crossbind skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        'Menggunakan agen coding seperti Claude Code, Codex, Cursor, atau Copilot? Tempelkan baris ini ke agen tersebut. Agen akan menginstal skill crossbind, menambahkan crossbind ke proyek, dan memeriksa satu panggilan dari JavaScript, dengan mengikuti [petunjuk ini](/agent/prompt.md).',
    'Prefer to do it yourself? Keep going.': 'Lebih suka melakukannya sendiri? Lanjutkan membaca.',
    'A new project': 'Proyek baru',
    'The scaffolder sets up the bundler with `crossbind()` and a starter `crossbind.config.js`. Answer the prompts; if unsure, pick Web, React and Vite. For a desktop or mobile app, pick Desktop and App, then follow [Apps](/guide/apps/).':
        'Generator proyek menyiapkan bundler dengan `crossbind()` dan `crossbind.config.js` awal. Jawab pertanyaan yang muncul; jika ragu, pilih “Web”, “React”, dan “Vite”. Untuk aplikasi desktop atau seluler, pilih “Desktop” lalu “App”, kemudian ikuti [Aplikasi](/guide/apps/).',
    'Arguments answer the prompts in order, for CI and scripts:':
        'Argumen menjawab pertanyaan tersebut secara berurutan, untuk CI dan skrip:',
    'Then install, start the dev server, and skip to [your first call](#first-call).':
        'Lalu instal, jalankan server pengembangan, dan langsung lanjut ke [panggilan pertama Anda](#first-call).',
    'An existing project': 'Proyek yang sudah ada',
    "Install crossbind and add `crossbind()` to your bundler's plugins. Vite is shown here; Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js are on [Bundler plugins](/reference/extension-options/tools/), Metro on [React Native](/guide/react-native/#metro).":
        'Instal crossbind dan tambahkan `crossbind()` ke plugin bundler Anda. Contoh di sini memakai Vite; Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun, dan Next.js ada di [Plugin bundler](/reference/extension-options/tools/), Metro di [React Native](/guide/react-native/#metro).',
    'Versions on this page': 'Versi di halaman ini',
    'Install commands here follow the npm `{tag}` tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        'Perintah penginstalan di sini mengikuti tag npm `{tag}`. Saat halaman ini dibangun, tag tersebut merujuk ke `{brand}@{release}` ([log perubahan]({changelog})) dan `create-crossbind@{creator}`. Untuk menyiapkan versi yang sama di kemudian hari, kunci versinya:',
    '`crossbind()` reads `crossbind.config.js` from your project root. The minimal one sets `paths.config`, which every other path resolves from:':
        '`crossbind()` membaca `crossbind.config.js` dari folder akar proyek Anda. Konfigurasi minimal menetapkan `paths.config`, yang menjadi acuan semua jalur lainnya:',
    'Everything else it takes: [Configuration](/reference/config/crossbind-config/).':
        'Opsi lainnya: [Konfigurasi](/reference/config/crossbind-config/).',
    'Your first call': 'Panggilan pertama Anda',
    'C++ lives in `src/native`. Declare the class in a header: the binder reads only headers.':
        'C++ berada di `src/native`. Deklarasikan kelas di file header: generator binding hanya membaca file header.',
    'Import the header from your app and call it. The header module exports `initNative()`; one call starts every native module you imported. In a browser the module runs in a Web Worker by default, so each call returns a promise.':
        'Impor file header dari aplikasi Anda, lalu panggil. Modul file header mengekspor `initNative()`; satu panggilan memulai setiap modul native yang Anda impor. Di browser, modul berjalan di Web Worker secara default, sehingga setiap panggilan mengembalikan promise.',
    'First build': 'Build pertama',
    'The first `npm run dev` compiles in Docker and takes a while. Later builds reuse the cache, and editing the header reloads the page.':
        '`npm run dev` yang pertama mengompilasi di Docker dan memakan waktu cukup lama. Build berikutnya memakai ulang cache, dan mengedit file header akan memuat ulang halaman.',
    'Build for production': 'Membangun untuk produksi',
    "Your bundler's build compiles a release build through `crossbind()`.":
        'Perintah build bundler Anda mengompilasi build rilis melalui `crossbind()`.',
    'Building for another platform? Each one has its own page: [Node.js](/guide/node/), [Edge](/guide/edge/), [Electron](/guide/electron/), [Apps](/guide/apps/), [React Native](/guide/react-native/) and [Executables](/guide/executables/).':
        'Membangun untuk platform lain? Setiap platform memiliki halamannya sendiri: [Node.js](/guide/node/), [Edge](/guide/edge/), [Electron](/guide/electron/), [Aplikasi](/guide/apps/), [React Native](/guide/react-native/), dan [Program native](/guide/executables/).',
    'Where to next': 'Langkah selanjutnya',
    '[C++](/guide/cpp/): what binds, and the C++ and JavaScript types.':
        '[C++](/guide/cpp/): apa yang tersedia di JavaScript, serta tipe C++ dan JavaScript.',
    '[Prebuilt libraries](/guide/prebuilt-libraries/): use a prebuilt library instead of compiling one.':
        '[Pustaka siap pakai](/guide/prebuilt-libraries/): gunakan pustaka (library) siap pakai alih-alih mengompilasinya sendiri.',
    '[Files](/guide/files/): where files live in the browser, in Node.js and on the edge.':
        '[File](/guide/files/): tempat file berada di browser, di Node.js, dan di edge.',
    '[Troubleshooting](/guide/troubleshooting/): when the first build fails.':
        '[Pemecahan masalah](/guide/troubleshooting/): saat build pertama gagal.',
    'Install commands here follow the default npm tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        'Perintah penginstalan di sini mengikuti tag npm default. Saat halaman ini dibangun, tag tersebut merujuk ke `{brand}@{release}` ([log perubahan]({changelog})) dan `create-crossbind@{creator}`. Untuk menyiapkan versi yang sama di kemudian hari, kunci versinya:',
};
