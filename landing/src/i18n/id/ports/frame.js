// The Libraries page (src/ports/pages.js) and the frame every library's page shares, its install tabs
// (src/ports/platforms.js) and target labels (src/ports/catalog.js), in Indonesian, keyed by the English.
export default {
    '`wasm32`, single-threaded and multi-threaded': '`wasm32`, single-thread dan multithread',
    '`arm64-v8a` devices and the `x86_64` emulator': 'perangkat `arm64-v8a` dan emulator `x86_64`',
    '`arm64` devices and simulators': 'perangkat dan simulator `arm64`',
    macOS: 'macOS',
    '`arm64` and `x64`, macOS 11 or later': '`arm64` dan `x64`, macOS 11 atau yang lebih baru',
    Linux: 'Linux',
    '`x64` and `arm64`, glibc 2.28 or later': '`x64` dan `arm64`, glibc 2.28 atau yang lebih baru',
    'Linux (musl)': 'Linux (musl)',
    '`x64` and `arm64`, musl 1.2.5 or later': '`x64` dan `arm64`, musl 1.2.5 atau yang lebih baru',
    Windows: 'Windows',
    '`x64` and `arm64`, Windows 10 or later': '`x64` dan `arm64`, Windows 10 atau yang lebih baru',
    '`wasm32-wasip3`, single-threaded': '`wasm32-wasip3`, single-thread',
    'Built for': 'Dibangun untuk',
    'Runs in browsers; Node.js and edge runtimes use the same package. Built for {builds}.':
        'Berjalan di browser; Node.js dan runtime edge memakai paket (package) yang sama. Dibangun untuk {builds}.',
    'crossbind itself comes with your bundler plugin; [Bundler plugins]({href}) has Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js.':
        'crossbind sendiri sudah membawa plugin untuk bundler Anda; halaman [Plugin bundler]({href}) membahas Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun, dan Next.js.',
    'Prebuilt addon': 'Addon siap pakai',
    'The prebuilt package needs no build: npm installs the addon of the machine, and every binding is an export.':
        'Paket siap pakai tidak perlu dibangun: npm menginstal addon yang sesuai dengan mesin, dan setiap binding adalah sebuah ekspor.',
    'The `-wasm` package runs in Node.js too, as one file for every platform and with no native build. Start Node through crossbind, and it builds whenever the native imports change.':
        'Paket `-wasm` juga berjalan di Node.js, sebagai satu file untuk semua platform dan tanpa build native. Jalankan Node melalui crossbind, dan crossbind akan membangunnya setiap kali impor native berubah.',
    '[Node.js]({href}#wasm) has the build a deployed app starts with.':
        'Build yang dijalankan aplikasi yang sudah disebarkan dibahas di halaman [Node.js]({href}#wasm).',
    'With C++ of your own': 'Dengan C++ Anda sendiri',
    'Build the addon': 'Bangun addon',
    'Your own headers and the library build into one addon. Install the platform packages you ship; the addon and its loader, `dist/<name>.native.cjs`, land in `dist`.':
        'File header Anda sendiri dan pustaka (library) ini dibangun menjadi satu addon. Instal paket platform yang Anda rilis; addon beserta pemuat (loader) `dist/<name>.native.cjs` masuk ke `dist`.',
    "`-p host` builds this machine's platform. [Node.js]({href}#addon) has the whole flow.":
        '`-p host` membangun untuk platform mesin ini. Alur lengkapnya ada di halaman [Node.js]({href}#addon).',
    'Cloudflare Workers, and the edge runtimes that follow their model, run the `-wasm` package single-threaded, with no Worker and no OPFS. A Worker has no bundler plugin, so it reaches {name} through a header of your own in `src/native`.':
        'Cloudflare Workers, dan runtime edge yang mengikuti modelnya, menjalankan paket `-wasm` secara single-thread, tanpa Worker dan tanpa OPFS. Worker tidak memiliki plugin bundler, jadi Worker menjangkau pustaka {name} melalui file header Anda sendiri di `src/native`.',
    "A free Worker gets 10 ms of CPU a request, and every plan caps a Worker's size: check the library's `.wasm` against yours. [Edge]({href}#cloudflare-workers) has the rest.":
        'Worker gratis mendapat 10 ms CPU per permintaan, dan setiap paket langganan membatasi ukuran Worker: bandingkan `.wasm` pustaka ini dengan batas paket langganan Anda. Selebihnya ada di halaman [Edge]({href}#cloudflare-workers).',
    'WASI 0.3': 'WASI 0.3',
    'Spin, wasmCloud and `wasmtime serve` run an HTTP component, one that exports `wasi:http/handler`: a handler of your own in `src/native`, with {name} from the `-wasi` package linked in.':
        'Spin, wasmCloud, dan `wasmtime serve` menjalankan komponen HTTP, yaitu komponen yang mengekspor `wasi:http/handler`: handler Anda sendiri di `src/native`, dengan pustaka {name} dari paket `-wasi` yang ditautkan ke dalamnya.',
    'The handler gets each request with its whole body. [Edge]({href}#http) has what it does and does not do yet.':
        'Handler menerima setiap permintaan beserta seluruh isinya. Apa yang sudah dan belum dapat dilakukannya dibahas di halaman [Edge]({href}#http).',
    "Electron's main process loads the same Node-API addon as Node.js, with no rebuild for each Electron version. Load it there and hand the window its results over IPC; the window has no Node.js.":
        'Proses utama Electron memuat addon Node-API yang sama dengan Node.js, tanpa membangun ulang untuk setiap versi Electron. Muat addon di sana dan kirim hasilnya ke jendela melalui IPC; jendela tidak memiliki Node.js.',
    "A packaged app keeps the addon and its data outside the asar archive, where native code can read them: `asarUnpack: ['node_modules/@crossbind/**']` in electron-builder. [Electron]({href}) has the whole setup.":
        "Aplikasi yang sudah dikemas menyimpan addon beserta datanya di luar arsip asar, tempat kode native dapat membacanya: `asarUnpack: ['node_modules/@crossbind/**']` di electron-builder. Penyiapan lengkapnya ada di halaman [Electron]({href}).",
    'Built for {platform} {builds}.': 'Dibangun untuk {platform} ({builds}).',
    'Built for {platform} {builds}, and {other} {otherBuilds}.':
        'Dibangun untuk {platform} ({builds}) dan {other} ({otherBuilds}).',
    'The whole flow, Expo included, is on the [React Native]({href}) page.':
        'Alur lengkapnya, termasuk Expo, ada di halaman [React Native]({href}).',
    "Run {name}'s own command-line tools as they are, or build a program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.":
        'Jalankan alat baris perintah bawaan pustaka {name} apa adanya, atau bangun program Anda sendiri: `main(int, char**)` di `src/native`, dengan {name} sebagai dependensi, dibangun sebagai program native atau perintah WASI.',
    'A program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.':
        'Program Anda sendiri: `main(int, char**)` di `src/native`, dengan {name} sebagai dependensi, dibangun sebagai program native atau perintah WASI.',
    'Prebuilt tools': 'Alat siap pakai',
    'One upstream command ships as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        'Satu perintah upstream dirilis sebagai program npm yang dibangun untuk `wasm32-wasip3`. Program tersebut memerlukan `wasmtime` di `PATH` dan tidak memerlukan kompiler; lihat [Program native]({href}#tools).',
    '{count} upstream commands ship as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        '{count} perintah upstream dirilis sebagai program npm yang dibangun untuk `wasm32-wasip3`. Program tersebut memerlukan `wasmtime` di `PATH` dan tidak memerlukan kompiler; lihat [Program native]({href}#tools).',
    'All {count} commands': 'Semua {count} perintah',
    "`-p host` builds this machine's platform, `-p linux,linuxmusl,darwin,win32` all four; the musl executable is fully static.":
        '`-p host` membangun untuk platform mesin ini, `-p linux,linuxmusl,darwin,win32` untuk keempatnya; program musl sepenuhnya statis.',
    '[The command-line tool under Examples](#{id}) is a whole program built this way.':
        '[Alat baris perintah di bagian Contoh](#{id}) adalah program utuh yang dibangun dengan cara ini.',
    'With your own build system': 'Dengan sistem build Anda sendiri',
    'Each platform package ships headers, static archives and pkg-config files under `dist/prebuilt/<platform>-<arch>-mt-release`: put its `lib/pkgconfig` on `PKG_CONFIG_PATH`, or the tree on `CMAKE_PREFIX_PATH` where upstream installs CMake configs. A C++ library, and anything that links one, needs clang with `-stdlib=libc++`. [Executables]({href}#archives) has the rules.':
        'Setiap paket platform menyertakan file header, arsip statis, dan file pkg-config di bawah `dist/prebuilt/<platform>-<arch>-mt-release`: tambahkan `lib/pkgconfig` dari paket tersebut ke `PKG_CONFIG_PATH`, atau seluruh pohon direktorinya ke `CMAKE_PREFIX_PATH` jika upstream menginstal konfigurasi CMake. Pustaka C++, dan apa pun yang menautkannya, memerlukan clang dengan `-stdlib=libc++`. Aturannya ada di halaman [Program native]({href}#archives).',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file. The last is a whole C++ program, built for WASI.":
        'Masing-masing berupa file header C++ kecil dan JavaScript yang memanggilnya, beserta apa yang dicetaknya saat situs ini dibangun. Tab **Hanya JavaScript** melakukan hal yang sama dengan file header bawaan pustaka {name}, tanpa file C++. Contoh terakhir adalah program C++ utuh yang dibangun untuk WASI.',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file.":
        'Masing-masing berupa file header C++ kecil dan JavaScript yang memanggilnya, beserta apa yang dicetaknya saat situs ini dibangun. Tab **Hanya JavaScript** melakukan hal yang sama dengan file header bawaan pustaka {name}, tanpa file C++.',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The last is a whole C++ program, built for WASI.':
        'Masing-masing berupa file header C++ kecil dan JavaScript yang memanggilnya, beserta apa yang dicetaknya saat situs ini dibangun. Contoh terakhir adalah program C++ utuh yang dibangun untuk WASI.',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built.':
        'Masing-masing berupa file header C++ kecil dan JavaScript yang memanggilnya, beserta apa yang dicetaknya saat situs ini dibangun.',
    'Setup for the JavaScript only examples': 'Penyiapan untuk contoh yang hanya memakai JavaScript',
    'Imported straight from JavaScript, the headers need this configuration today; its comments say why.':
        'Saat diimpor langsung dari JavaScript, file header ini memerlukan konfigurasi berikut untuk saat ini; komentarnya menjelaskan alasannya.',
    '{summary}. Prebuilt for {targets}.': '{summary}. Siap pakai untuk {targets}.',
    'no published target yet': 'belum ada target yang diterbitkan',
    '{summary}.': '{summary}.',
    'Port recipe': 'Resep port',
    'Upstream source': 'Kode sumber upstream',
    'Web and Node.js': 'Web dan Node.js',
    'WASI library': 'pustaka WASI',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {targets} and {last}.':
        'Pustaka (library) C dan C++ siap pakai, masing-masing dikompilasi dari kode sumber upstream dengan versi terkunci dan dirilis untuk {targets}, dan {last}.',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {last}.':
        'Pustaka (library) C dan C++ siap pakai, masing-masing dikompilasi dari kode sumber upstream dengan versi terkunci dan dirilis untuk {last}.',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source.':
        'Pustaka (library) C dan C++ siap pakai, masing-masing dikompilasi dari kode sumber upstream dengan versi terkunci.',
    '{libraries} C and C++ libraries prebuilt for the web, Node.js, iOS, Android and WASI, plus the command-line tools of {tools} of them as npm executables.':
        '{libraries} pustaka C dan C++ siap pakai untuk web, Node.js, iOS, Android, dan WASI, ditambah alat baris perintah dari {tools} di antaranya sebagai program npm.',
    '{count} of them also ship their command-line tools as npm executables that run on wasmtime; see [Executables]({href}#tools).':
        '{count} di antaranya juga merilis alat baris perintahnya sebagai program npm yang berjalan di wasmtime; lihat [Program native]({href}#tools).',
};
