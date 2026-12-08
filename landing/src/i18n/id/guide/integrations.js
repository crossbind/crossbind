// The Integrations page of the guide (src/guide/pages/integrations.js) in Indonesian, keyed by its English: its rows and what search reads.
export default {
    Integrations: 'Integrasi',
    'The bundlers, mobile and desktop frameworks, runtimes and package registries crossbind works with, each opening its setup.':
        'Bundler, kerangka kerja seluler dan desktop, runtime, dan registri paket yang didukung crossbind, masing-masing dengan tautan ke penyiapannya.',
    'The tools crossbind works with, from the bundler in your project to the registry your native code comes from.':
        'Alat yang dapat digunakan bersama crossbind, dari bundler di proyek Anda hingga registri tempat kode native Anda berasal.',
    Bundlers: 'Bundler',
    'Saving a native file rebuilds the wasm and reloads the page':
        'Menyimpan file native akan membangun ulang wasm dan memuat ulang halaman',
    "crossbind() in its plugins, which adds the loader's rule and the dev server's headers":
        'crossbind() dalam daftar plugin, yang menambahkan aturan pemuat dan header untuk server pengembangan',
    "The same crossbind(), through Rspack's Webpack-compatible API":
        'crossbind() yang sama, melalui API Rspack yang kompatibel dengan Webpack',
    "crossbind() in Rsbuild's plugins, with its dev server's middleware and headers":
        'crossbind() di plugin Rsbuild, beserta middleware dan header untuk server pengembangannya',
    'crossbind() in a plain Rollup or Rolldown build': 'crossbind() di build Rollup atau Rolldown biasa',
    "crossbind() in esbuild's plugins, the glue written beside the build":
        'crossbind() di plugin esbuild, dengan kode perekat yang ditulis di samping build',
    "The same crossbind() in Bun.build's plugins": 'crossbind() yang sama di plugin Bun.build',
    'crossbind(nextConfig) around its config, under Turbopack or webpack':
        'crossbind(nextConfig) yang membungkus konfigurasinya, dengan Turbopack atau webpack',
    'Turns header, `.i` and `.rs` imports into modules while Metro bundles':
        'Mengubah impor file header, `.i`, dan `.rs` menjadi modul saat Metro membundel',
    'The CLI builds a loader and its wasm for a classic script tag':
        'CLI membangun pemuat dan file wasm untuk tag script klasik',
    'Mobile and desktop': 'Seluler dan desktop',
    'Your C++ runs as native code on iOS and Android, called over JSI':
        'C++ Anda berjalan sebagai kode native di iOS dan Android, dipanggil melalui JSI',
    'The same packages and a config plugin, in a development build, as Expo Go cannot load C++':
        'Paket yang sama dan plugin konfigurasi, dalam build pengembangan, karena Expo Go tidak dapat memuat C++',
    'The main process loads your C++ as a Node-API addon': 'Proses utama memuat C++ Anda sebagai addon Node-API',
    Runtimes: 'Runtime',
    'WebAssembly, or a Node-API addon for native memory and system access':
        'WebAssembly, atau addon Node-API untuk memori native dan akses sistem',
    'The Worker imports the loader and its wasm, and Wrangler bundles both':
        'Worker mengimpor pemuat dan file wasm, lalu Wrangler membundel keduanya',
    'Runs C and C++ built as a WASI command, and serves a WASI HTTP component':
        'Menjalankan C dan C++ yang dibangun sebagai perintah WASI, dan menyajikan komponen WASI HTTP',
    'Serves the same WASI HTTP component with `spin up`': 'Menyajikan komponen WASI HTTP yang sama dengan `spin up`',
    'Serves the same WASI HTTP component with `wash dev`': 'Menyajikan komponen WASI HTTP yang sama dengan `wash dev`',
    'Package registries': 'Registri paket',
    'The crossbind ports: {count} C and C++ libraries, prebuilt from pinned upstream sources':
        'Port crossbind: {count} pustaka C dan C++, siap pakai dari sumber upstream dengan versi terkunci',
    'Crates declared in `cargo({ … })` and imported with `cargo:`':
        'Crate yang dideklarasikan di `cargo({ … })` dan diimpor dengan `cargo:`',
    'Packages declared in `conan({ … })`, built from source for each target':
        'Paket yang dideklarasikan di `conan({ … })`, dibangun dari kode sumber untuk setiap target',
    'Coding agents': 'Agen coding',
    'Teaches a coding agent to check the fit, pick the integration and verify the build':
        'Mengajari agen coding untuk menilai kecocokan, memilih integrasi, dan memverifikasi build',
    '[{name}]({href}): {summary}': '[{name}]({href}): {summary}',
    Vite: 'Vite',
    Webpack: 'Webpack',
    Rspack: 'Rspack',
    Rsbuild: 'Rsbuild',
    Rollup: 'Rollup',
    esbuild: 'esbuild',
    Bun: 'Bun',
    'Next.js': 'Next.js',
    Metro: 'Metro',
    'No bundler': 'Tanpa bundler',
    'React Native': 'React Native',
    Expo: 'Expo',
    Electron: 'Electron',
    'Node.js': 'Node.js',
    'Cloudflare Workers': 'Cloudflare Workers',
    wasmtime: 'wasmtime',
    Spin: 'Spin',
    wasmCloud: 'wasmCloud',
    npm: 'npm',
    'crates.io': 'crates.io',
    ConanCenter: 'ConanCenter',
    'crossbind skill': 'Skill crossbind',
    'A bundler with no plugin here can still drive the build: [Another bundler](/guide/bundler-plugins/#own-plugin) lists the functions a plugin calls. For anything else, ask in [Discussions](https://github.com/crossbind/crossbind/discussions).':
        'Bundler yang tidak memiliki plugin di sini tetap dapat menjalankan build: [Bundler lain](/guide/bundler-plugins/#own-plugin) mencantumkan fungsi yang dipanggil plugin. Untuk hal lainnya, tanyakan di [Discussions](https://github.com/crossbind/crossbind/discussions).',
};
