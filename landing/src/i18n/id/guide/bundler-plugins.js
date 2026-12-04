// The guide's "Bundler plugins" page (src/guide/pages/bundler-plugins.js) in Indonesian, keyed by its English.
export default {
    'Bundler plugins': 'Plugin bundler',
    "One plugin for every tool, crossbind(): in the plugin lists of Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild and Bun, around Metro's and Next.js's configs, and how another tool joins.":
        'Satu plugin untuk setiap alat, crossbind(): di daftar plugin Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild, dan Bun, membungkus konfigurasi Metro dan Next.js, serta cara alat lain bergabung.',
    "One plugin serves every tool: `crossbind()`. It turns each header and `.rs` file you import into a JavaScript module. For the web it also compiles the wasm while you develop and emits it with your bundle; in a React Native app, the app's Xcode and Gradle builds compile the native code.":
        'Satu plugin melayani setiap alat: `crossbind()`. Plugin ini mengubah setiap file header dan file `.rs` yang Anda impor menjadi modul JavaScript. Untuk web, plugin ini juga mengompilasi wasm selama Anda mengembangkan dan menyertakannya dalam bundel Anda; di aplikasi React Native, build Xcode dan Gradle milik aplikasi yang mengompilasi kode native.',
    'What each tool takes': 'Yang diterima setiap alat',
    Tool: 'Alat',
    'Where `crossbind()` goes': 'Letak `crossbind()`',
    'Builds for': 'Membangun untuk',
    '[Vite](#vite)': '[Vite](#vite)',
    '[Browser](/guide/browser/) and [Apps](/guide/apps/)': '[Browser](/guide/browser/) dan [Aplikasi](/guide/apps/)',
    '[Webpack](#webpack)': '[Webpack](#webpack)',
    Browser: 'Browser',
    '[Rspack](#rspack)': '[Rspack](#rspack)',
    '[Rsbuild](#rsbuild)': '[Rsbuild](#rsbuild)',
    '[Rollup](#rollup) and Rolldown': '[Rollup](#rollup) dan Rolldown',
    '[esbuild](#esbuild) and Bun': '[esbuild](#esbuild) dan Bun',
    '[Metro](#metro)': '[Metro](#metro)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`':
        'membungkus konfigurasi: `crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build":
        '[React Native](/guide/react-native/), dan build web Expo',
    '[Next.js](#nextjs)': '[Next.js](#nextjs)',
    'around the config: `crossbind(nextConfig)`': 'membungkus konfigurasi: `crossbind(nextConfig)`',
    'Browser, under Turbopack or webpack': 'Browser, dengan Turbopack atau webpack',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in. A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        'Penggunaan pertama `crossbind()` oleh suatu alat menentukan integrasi mana yang menjawabnya: crossbind menyertakan integrasi untuk Vite, Rollup, Webpack, Rsbuild, esbuild, Metro, dan Next.js, dan [alat lain](#own-plugin) bergabung melalui ekstensi. Masing-masing membaca `crossbind.config.js` milik proyek, atau `crossbind.config.mjs`, dari folder tempat alat itu berjalan. Halaman tanpa bundler dibangun dengan CLI: lihat [Tanpa bundler](/guide/browser/#no-bundler).',
    Vite: 'Vite',
    "It sits next to your framework's plugin; React, Vue and Svelte need nothing more.":
        'Plugin ini berada di samping plugin kerangka kerja (framework) Anda; React, Vue, dan Svelte tidak memerlukan apa pun lagi.',
    Webpack: 'Webpack',
    "As the compiler applies it, `crossbind()` adds the rule that makes headers and `.rs` files modules, and the dev server's COOP/COEP headers and the middleware that serves the compiled module. A `devServer` block of your own stays as it is: crossbind's headers join its `headers`, and its middleware goes in front of your `setupMiddlewares`.":
        'Saat kompiler menerapkannya, `crossbind()` menambahkan aturan yang menjadikan file header dan file `.rs` sebagai modul, serta header COOP/COEP untuk server pengembangan dan middleware yang menyajikan modul hasil kompilasi. Blok `devServer` milik Anda tetap seperti semula: header crossbind digabungkan ke `headers` miliknya, dan middleware crossbind ditempatkan sebelum `setupMiddlewares` Anda.',
    Rspack: 'Rspack',
    'Rspack takes the same plugin through its Webpack-compatible API.':
        'Rspack menerima plugin yang sama melalui API Rspack yang kompatibel dengan Webpack.',
    Rsbuild: 'Rsbuild',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`: from there it builds the page on Rsbuild's Rspack, gives the dev and preview servers COOP/COEP, and the dev server the middleware that serves the compiled module.":
        'Plugin ini dimasukkan ke `plugins` milik Rsbuild sendiri, bukan ke `tools.rspack`: dari sana, plugin ini membangun halaman di atas Rspack milik Rsbuild, memberikan COOP/COEP kepada server pengembangan dan server pratinjau, serta memberikan middleware yang menyajikan modul hasil kompilasi kepada server pengembangan.',
    Rollup: 'Rollup',
    'For a plain Rollup or Rolldown build. Rollup has no dev server: `rollup -c -w` rebuilds the wasm when a native file changes, and nothing reloads a page.':
        'Untuk build Rollup atau Rolldown biasa. Rollup tidak memiliki server pengembangan: `rollup -c -w` membangun ulang wasm saat file native berubah, dan tidak ada yang memuat ulang halaman.',
    'The bundle step writes `crossbind.js` and `crossbind.wasm` into the output directory. Plain Rollup has no base path, so the generated code loads them from the site root.':
        'Langkah bundel menulis `crossbind.js` dan `crossbind.wasm` ke direktori keluaran. Rollup biasa tidak memiliki jalur dasar, sehingga kode yang dihasilkan memuat keduanya dari akar situs.',
    'esbuild and Bun': 'esbuild dan Bun',
    'Bun, from 1.2.22, takes the same plugin in `Bun.build`:':
        'Bun, mulai dari 1.2.22, menerima plugin yang sama di `Bun.build`:',
    "Each build writes `crossbind.js` and `crossbind.wasm` beside its output, and the page loads them from `publicPath`, or from the site root. esbuild's own server sends no headers, so a multithreaded page needs a server that does.":
        'Setiap build menulis `crossbind.js` dan `crossbind.wasm` di samping keluarannya, dan halaman memuat keduanya dari `publicPath`, atau dari akar situs. Server bawaan esbuild tidak mengirim header apa pun, sehingga halaman multithread memerlukan server yang mengirimkannya.',
    Metro: 'Metro',
    'Metro has no plugin list, so `crossbind()` wraps its config, as the outermost wrapper. It is set up with the rest of a React Native app: see [React Native](/guide/react-native/#metro), and [Expo](/guide/react-native/#expo) for the web build it makes as well.':
        'Metro tidak memiliki daftar plugin, sehingga `crossbind()` membungkus konfigurasinya, sebagai pembungkus terluar. Plugin ini disiapkan bersama bagian lain dari aplikasi React Native: lihat [React Native](/guide/react-native/#metro), dan [Expo](/guide/react-native/#expo) untuk build web yang juga dihasilkannya.',
    'Next.js': 'Next.js',
    'Next.js has no plugin list either, so `crossbind()` wraps its config, from Next 16, under Turbopack or webpack.':
        'Next.js juga tidak memiliki daftar plugin, sehingga `crossbind()` membungkus konfigurasinya, mulai dari Next 16, dengan Turbopack atau webpack.',
    'The C++ runs in the browser, so call it from a client component, `initNative()` in an effect. `next build` puts the compiled module under `/_next/static/crossbind/`, `next dev` serves it as the page asks, and a multithreaded page gets COOP/COEP on every route. Under Turbopack, `next dev` finds a new `cargo:` import or package header after a restart.':
        'C++ berjalan di browser, jadi panggil dari Client Component, dengan `initNative()` di dalam efek. `next build` menempatkan modul hasil kompilasi di bawah `/_next/static/crossbind/`, `next dev` menyajikannya saat halaman memintanya, dan halaman multithread mendapatkan COOP/COEP di setiap rute. Dengan Turbopack, `next dev` baru menemukan impor `cargo:` atau file header paket (package) baru setelah dimulai ulang.',
    'Another bundler': 'Bundler lain',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        'Alat yang tidak dikenal crossbind bergabung melalui ekstensi yang menyediakan `integration`: `claims` miliknya menyatakan penggunaan pertama `crossbind()` mana yang merupakan milik alatnya, dan `plugin(api)` miliknya membuat plugin alat tersebut dari api yang diberikan crossbind. Alat tanpa daftar plugin menerima `crossbind(config)` yang membungkus konfigurasinya, melalui `wraps` dan `wrap`. [Integrasi](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations) di referensi ekstensi berisi kontraknya, dan `extensions/rollup` di repositori adalah yang terkecil untuk disalin; cantumkan ekstensi Anda di `extensions` pada `crossbind.config.js`.',
};
