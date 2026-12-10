// The reference's "Bundler plugins" page (src/reference/pages/extension-options/tools.js) in Turkish, keyed by its English.
export default {
    'Bundler plugins': 'Paketleyici eklentileri',
    "One plugin for every tool, crossbind(): in the plugin lists of Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild and Bun, around Metro's and Next.js's configs, and how another tool joins.":
        "Her araç için tek bir eklenti, crossbind(): Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild ve Bun'ın eklenti listelerinde, Metro ve Next.js yapılandırmalarının çevresinde; ayrıca başka bir aracın nasıl katıldığı.",
    "One plugin serves every tool: `crossbind()`. It turns each header and `.rs` file you import into a JavaScript module. For the web it also compiles the wasm while you develop and emits it with your bundle; in a React Native app, the app's Xcode and Gradle builds compile the native code.":
        "Tek bir eklenti her araca hizmet eder: `crossbind()`. İçe aktardığınız her başlık dosyasını (header) ve `.rs` dosyasını bir JavaScript modülüne dönüştürür. Web için ayrıca siz geliştirirken wasm'ı derler ve bundle'ınızla birlikte çıkarır; bir React Native uygulamasında ise native kodu uygulamanın Xcode ve Gradle derlemeleri derler.",
    'What each tool takes': 'Her araç ne alır',
    Tool: 'Araç',
    'Where `crossbind()` goes': '`crossbind()` nereye yazılır',
    'Builds for': 'Ne için derler',
    '[Vite](/guide/vite/)': '[Vite](/guide/vite/)',
    'Browser, apps': 'Tarayıcı, uygulamalar',
    '[Webpack](/guide/webpack-rspack/)': '[Webpack](/guide/webpack-rspack/)',
    '[Rspack](/guide/webpack-rspack/)': '[Rspack](/guide/webpack-rspack/)',
    '[Rsbuild](/guide/rsbuild/)': '[Rsbuild](/guide/rsbuild/)',
    '[Rollup and Rolldown](/guide/rollup/)': '[Rollup ve Rolldown](/guide/rollup/)',
    '[esbuild and Bun](/guide/esbuild-bun/)': '[esbuild ve Bun](/guide/esbuild-bun/)',
    'Browser, apps through `app({ build })`': 'Tarayıcı, `app({ build })` üzerinden uygulamalar',
    '[Metro](/guide/metro/)': '[Metro](/guide/metro/)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`':
        'yapılandırmanın çevresinde: `crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build":
        "[React Native](/guide/react-native/) ve Expo'nun web derlemesi",
    '[Next.js](/guide/nextjs/)': '[Next.js](/guide/nextjs/)',
    'around the config: `crossbind(nextConfig)`': 'yapılandırmanın çevresinde: `crossbind(nextConfig)`',
    'Browser under Turbopack or webpack, apps from its static export':
        'Turbopack ya da webpack altında tarayıcı, statik dışa aktarımından uygulamalar',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in, and each tool's page in the guide sets it up. A page is built for the [browser](/guide/browser/), and for an [app](/guide/apps/) as `crossbind app` runs the tool ([The tool](/reference/cli/app/#tool)). A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        'Aracın `crossbind()` çağrısını ilk kullanışı, ona hangi entegrasyonun yanıt vereceğine karar verir: crossbind Vite, Rollup, Webpack, Rsbuild, esbuild, Metro ve Next.js entegrasyonlarını getirir; [başka bir araç](#own-plugin) bir uzantı üzerinden katılır. Her biri projenin `crossbind.config.js` ya da `crossbind.config.mjs` dosyasını aracın çalıştığı klasörden okur ve her aracın rehberdeki sayfası onu kurar. Bir sayfa [tarayıcı](/guide/browser/) için, `crossbind app` aracı çalıştırdığında da bir [uygulama](/guide/apps/) için derlenir ([Araç](/reference/cli/app/#tool)). Paketleyicisi olmayan bir sayfa bunun yerine CLI ile derlenir: bkz. [Paketleyici olmadan](/guide/browser/#no-bundler).',
    'Another bundler': 'Başka bir paketleyici',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](/reference/extension-api/languages/#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        "crossbind'ın tanımadığı bir araç, bir `integration` veren bir uzantı üzerinden katılır: onun `claims` değeri `crossbind()` çağrısının hangi ilk kullanımının kendi aracına ait olduğunu söyler, `plugin(api)` fonksiyonu da crossbind'ın ona verdiği api'den aracın eklentisini oluşturur. Eklenti listesi olmayan bir araç ise bunun yerine `wraps` ve `wrap` üzerinden, yapılandırmasının etrafında `crossbind(config)` alır. Sözleşme, uzantı referansındaki [Entegrasyonlar](/reference/extension-api/languages/#integrations) bölümünde; depodaki `extensions/rollup` da kopyalanacak en küçük örnektir. Kendi uzantınızı `crossbind.config.js` dosyasının `extensions` listesinde listeleyin.",
    Browser: 'Tarayıcı',
};
