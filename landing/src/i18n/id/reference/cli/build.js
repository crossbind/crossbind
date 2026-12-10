// The reference's "crossbind build" page (src/reference/pages/cli/build.js) in Indonesian, keyed by its English.
export default {
    'crossbind build': 'crossbind build',
    build: 'build',
    "Compiles the project's native code for each platform, architecture and runtime.":
        'Mengompilasi kode native proyek untuk setiap platform, arsitektur, dan runtime.',
    "`crossbind build` compiles the project's native code. Bundler plugins and React Native run it for you.":
        '`crossbind build` mengompilasi kode native proyek. Plugin bundler dan React Native menjalankannya untuk Anda.',
    "`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, or `host` for this machine's desktop platform.":
        '`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, atau `host` untuk platform desktop mesin ini.',
    '`wasm`, `wasi`, `android` and `ios`; desktop platforms build only when named':
        '`wasm`, `wasi`, `android`, dan `ios`; platform desktop hanya dibangun jika disebutkan',
    '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` or `x64`.':
        '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64`, atau `x64`.',
    'every arch but `wasm64`': 'semua arsitektur kecuali `wasm64`',
    '`st` (single-threaded) or `mt` (multithreaded).': '`st` (single-thread) atau `mt` (multithread).',
    both: 'keduanya',
    '`release` or `debug`.': '`release` atau `debug`.',
    'The binaries to make: `browser`, `edge`, `node`, `native`, `wasi`, `http` or `app`. See below.':
        'Biner yang dibuat: `browser`, `edge`, `node`, `native`, `wasi`, `http`, atau `app`. Lihat di bawah.',
    '`target.runtimeEnv` from `crossbind.config.js`; without it, only the archives':
        '`target.runtimeEnv` dari `crossbind.config.js`; tanpa itu, hanya arsip',
    'Builds `all` dependencies, or the ones named (comma-separated), from source into `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` does the same.':
        'Membangun semua dependensi (`all`), atau dependensi yang disebutkan (dipisahkan koma), dari kode sumber ke `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` melakukan hal yang sama.',
    'the prebuilt dependencies': 'dependensi siap pakai',
    "Also binds what the app's JavaScript imports into a `browser` module and writes `browser/imports.json`, for a page that resolves its imports itself, as the playground does. With a bundler, the plugin does this.":
        'Juga menyediakan di JavaScript apa yang diimpor JavaScript aplikasi ke dalam modul `browser` dan menulis `browser/imports.json`, untuk halaman yang menyelesaikan impornya sendiri, seperti yang dilakukan playground. Dengan bundler, plugin yang melakukannya.',
    'a `browser` module binds only the headers in `paths.native`':
        'modul `browser` hanya menyediakan file header di `paths.native`',
    'A list option takes commas or repeats: `-p darwin,linux` or `-p darwin -p linux`. Not every combination exists: `android`, `ios` and the desktop platforms build `mt` only, `wasi` and `edge` are single-threaded, and `ios` and `darwin` build only on a Mac (elsewhere they are skipped).':
        'Opsi berupa daftar menerima koma atau pengulangan: `-p darwin,linux` atau `-p darwin -p linux`. Tidak semua kombinasi tersedia: `android`, `ios`, dan platform desktop hanya dibangun sebagai `mt`, `wasi` dan `edge` bersifat single-thread, dan `ios` serta `darwin` hanya dibangun di Mac (di tempat lain dilewati).',
    'What `-e` makes on each platform:': 'Apa yang dibuat `-e` di setiap platform:',
    'On `wasm`: `browser`, `edge` and `node` each make a module and its loader.':
        'Di `wasm`: `browser`, `edge`, dan `node` masing-masing membuat sebuah modul dan pemuat (loader) untuk modul tersebut.',
    'On a desktop platform: `node` makes a Node-API addon, `native` an executable.':
        'Di platform desktop: `node` membuat addon Node-API, `native` membuat program native.',
    'On `wasi`: `wasi` makes a command, `http` a wasi:http component.':
        'Di `wasi`: `wasi` membuat perintah, `http` membuat komponen wasi:http.',
    'On any app platform: `app` makes the app without its page, which `app build` adds. That is the app itself on `darwin`, `linux` and `win32`, and an Xcode or Gradle project on `ios` and `android`.':
        'Di platform aplikasi mana pun: `app` membuat aplikasi tanpa halamannya, yang ditambahkan oleh `app build`. Hasilnya adalah aplikasi itu sendiri di `darwin`, `linux`, dan `win32`, serta proyek Xcode atau Gradle di `ios` dan `android`.',
    'Android and iOS take no other value: React Native links their archives.':
        'Android dan iOS tidak menerima nilai lain: React Native menautkan arsipnya.',
    'More in [Browser](/guide/browser/), [Node.js](/guide/node/) and [Executables](/guide/executables/).':
        'Selengkapnya di [Browser](/guide/browser/), [Node.js](/guide/node/), dan [Program native](/guide/executables/).',
    '**What it touches:**': '**Yang terdampak:**',
    'Each step runs in a container of the pinned toolchain image, or where [Remote builds](/guide/remote-builds/) sends it. `ios` and `darwin` compile with Xcode on the Mac.':
        'Setiap langkah berjalan di kontainer dari image toolchain dengan versi terkunci, atau di tempat yang dituju [Build jarak jauh](/guide/remote-builds/). `ios` dan `darwin` dikompilasi dengan Xcode di Mac.',
    'It writes the cache in `.crossbind/`, the output folder (`paths.output`, by default `.crossbind/build`) and shared caches in `~/.crossbind/cache/`, which can be deleted whenever no build runs; a `DOCKER_EXEC` container is made again after.':
        'Perintah ini menulis cache di `.crossbind/`, folder keluaran (`paths.output`, secara default `.crossbind/build`), dan cache bersama di `~/.crossbind/cache/`, yang dapat dihapus kapan saja selama tidak ada build yang berjalan; kontainer `DOCKER_EXEC` dibuat ulang setelahnya.',
    'A project with Conan packages or crates gets `conan.lock` and `crossbind.cargo.lock` next to its config.':
        'Proyek dengan paket Conan atau crate mendapatkan `conan.lock` dan `crossbind.cargo.lock` di samping konfigurasinya.',
    'It downloads the crates, Conan packages and sources a build needs.':
        'Perintah ini mengunduh crate, paket Conan, dan sumber yang dibutuhkan build.',
};
