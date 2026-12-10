// The reference's "Bundler plugins" page (src/reference/pages/extension-options/tools.js) in Indonesian, keyed by its English.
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
    '[Vite](/guide/vite/)': '[Vite](/guide/vite/)',
    'Browser, apps': 'Browser, aplikasi',
    '[Webpack](/guide/webpack-rspack/)': '[Webpack](/guide/webpack-rspack/)',
    '[Rspack](/guide/webpack-rspack/)': '[Rspack](/guide/webpack-rspack/)',
    '[Rsbuild](/guide/rsbuild/)': '[Rsbuild](/guide/rsbuild/)',
    '[Rollup and Rolldown](/guide/rollup/)': '[Rollup dan Rolldown](/guide/rollup/)',
    '[esbuild and Bun](/guide/esbuild-bun/)': '[esbuild dan Bun](/guide/esbuild-bun/)',
    'Browser, apps through `app({ build })`': 'Browser, aplikasi melalui `app({ build })`',
    '[Metro](/guide/metro/)': '[Metro](/guide/metro/)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`':
        'membungkus konfigurasi: `crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build":
        '[React Native](/guide/react-native/), dan build web Expo',
    '[Next.js](/guide/nextjs/)': '[Next.js](/guide/nextjs/)',
    'around the config: `crossbind(nextConfig)`': 'membungkus konfigurasi: `crossbind(nextConfig)`',
    'Browser under Turbopack or webpack, apps from its static export':
        'Browser dengan Turbopack atau webpack, aplikasi dari ekspor statisnya',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in, and each tool's page in the guide sets it up. A page is built for the [browser](/guide/browser/), and for an [app](/guide/apps/) as `crossbind app` runs the tool ([The tool](/reference/cli/app/#tool)). A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        'Penggunaan pertama `crossbind()` oleh suatu alat menentukan integrasi mana yang menjawabnya: crossbind menyertakan integrasi untuk Vite, Rollup, Webpack, Rsbuild, esbuild, Metro, dan Next.js, dan [alat lain](#own-plugin) bergabung melalui ekstensi. Masing-masing membaca `crossbind.config.js` milik proyek, atau `crossbind.config.mjs`, dari folder tempat alat itu berjalan, dan halaman setiap alat di panduan menyiapkannya. Halaman dibangun untuk [browser](/guide/browser/), dan untuk [aplikasi](/guide/apps/) saat `crossbind app` menjalankan alat tersebut ([Alat](/reference/cli/app/#tool)). Halaman tanpa bundler dibangun dengan CLI: lihat [Tanpa bundler](/guide/browser/#no-bundler).',
    'Another bundler': 'Bundler lain',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](/reference/extension-api/languages/#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        'Alat yang tidak dikenal crossbind bergabung melalui ekstensi yang menyediakan `integration`: `claims` miliknya menyatakan penggunaan pertama `crossbind()` mana yang merupakan milik alatnya, dan `plugin(api)` miliknya membuat plugin alat tersebut dari api yang diberikan crossbind. Alat tanpa daftar plugin menerima `crossbind(config)` yang membungkus konfigurasinya, melalui `wraps` dan `wrap`. [Integrasi](/reference/extension-api/languages/#integrations) di referensi ekstensi berisi kontraknya, dan `extensions/rollup` di repositori adalah contoh terkecil untuk disalin; cantumkan milik Anda di `extensions` milik `crossbind.config.js`.',
    Browser: 'Browser',
};
