// The guide's "Bundler plugins" page (src/guide/pages/bundler-plugins.js) in Turkish, keyed by its English.
export default {
    'Bundler plugins':
        'Paketleyici eklentileri',
    "One plugin for every tool, crossbind(): in the plugin lists of Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild and Bun, around Metro's and Next.js's configs, and how another tool joins.":
        "Her araç için tek bir eklenti, crossbind(): Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild ve Bun'ın eklenti listelerinde, Metro ve Next.js yapılandırmalarının çevresinde; ayrıca başka bir aracın nasıl katıldığı.",
    "One plugin serves every tool: `crossbind()`. It turns each header and `.rs` file you import into a JavaScript module. For the web it also compiles the wasm while you develop and emits it with your bundle; in a React Native app, the app's Xcode and Gradle builds compile the native code.":
        "Tek bir eklenti her araca hizmet eder: `crossbind()`. İçe aktardığınız her başlık dosyasını (header) ve `.rs` dosyasını bir JavaScript modülüne dönüştürür. Web için ayrıca siz geliştirirken wasm'ı derler ve bundle'ınızla birlikte çıkarır; bir React Native uygulamasında ise native kodu uygulamanın Xcode ve Gradle derlemeleri derler.",
    'What each tool takes':
        'Her araç ne alır',
    'Tool':
        'Araç',
    'Where `crossbind()` goes':
        '`crossbind()` nereye yazılır',
    'Builds for':
        'Ne için derler',
    '[Vite](#vite)':
        '[Vite](#vite)',
    '[Browser](/guide/browser/) and [Apps](/guide/apps/)':
        '[Tarayıcı](/guide/browser/) ve [Uygulamalar](/guide/apps/)',
    '[Webpack](#webpack)':
        '[Webpack](#webpack)',
    'Browser':
        'Tarayıcı',
    '[Rspack](#rspack)':
        '[Rspack](#rspack)',
    '[Rsbuild](#rsbuild)':
        '[Rsbuild](#rsbuild)',
    '[Rollup](#rollup) and Rolldown':
        '[Rollup](#rollup) ve Rolldown',
    '[esbuild](#esbuild) and Bun':
        '[esbuild](#esbuild) ve Bun',
    '[Metro](#metro)':
        '[Metro](#metro)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`':
        'yapılandırmanın çevresinde: `crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build":
        "[React Native](/guide/react-native/) ve Expo'nun web derlemesi",
    '[Next.js](#nextjs)':
        '[Next.js](#nextjs)',
    'around the config: `crossbind(nextConfig)`':
        'yapılandırmanın çevresinde: `crossbind(nextConfig)`',
    'Browser, under Turbopack or webpack':
        'Tarayıcı; Turbopack ya da webpack altında',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in. A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        'Hangi entegrasyonun yanıt vereceğine, aracın `crossbind()` ile ilk karşılaşması karar verir: crossbind; Vite, Rollup, Webpack, Rsbuild, esbuild, Metro ve Next.js entegrasyonlarını getirir, [başka bir araç](#own-plugin) ise bir uzantıyla katılır. Her biri projenin `crossbind.config.js` ya da `crossbind.config.mjs` dosyasını aracın çalıştığı klasörden okur. Paketleyicisi olmayan bir sayfa bunun yerine CLI ile derlenir: bkz. [Paketleyici olmadan](/guide/browser/#no-bundler).',
    'Vite':
        'Vite',
    "It sits next to your framework's plugin; React, Vue and Svelte need nothing more.":
        "Framework'ünüzün eklentisinin yanında durur; React, Vue ve Svelte başka bir şeye ihtiyaç duymaz.",
    'Webpack':
        'Webpack',
    "As the compiler applies it, `crossbind()` adds the rule that makes headers and `.rs` files modules, and the dev server's COOP/COEP headers and the middleware that serves the compiled module. A `devServer` block of your own stays as it is: crossbind's headers join its `headers`, and its middleware goes in front of your `setupMiddlewares`.":
        "Derleyici onu uyguladığında `crossbind()`, başlık dosyalarını ve `.rs` dosyalarını modül yapan kuralı, geliştirme sunucusunun COOP/COEP HTTP başlıklarını ve derlenmiş modülü sunan middleware'i ekler. Kendi `devServer` bloğunuz olduğu gibi kalır: crossbind'ın HTTP başlıkları onun `headers` alanına katılır, middleware'i de sizin `setupMiddlewares` fonksiyonunuzun önüne geçer.",
    'Rspack':
        'Rspack',
    'Rspack takes the same plugin through its Webpack-compatible API.':
        "Rspack aynı eklentiyi Webpack uyumlu API'si üzerinden alır.",
    'Rsbuild':
        'Rsbuild',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`: from there it builds the page on Rsbuild's Rspack, gives the dev and preview servers COOP/COEP, and the dev server the middleware that serves the compiled module.":
        "`tools.rspack` içine değil, Rsbuild'in kendi `plugins` listesine yazılır: oradan sayfayı Rsbuild'in Rspack'i üzerinde derler, geliştirme ve önizleme sunucularına COOP/COEP, geliştirme sunucusuna da derlenmiş modülü sunan middleware'i verir.",
    'Rollup':
        'Rollup',
    'For a plain Rollup or Rolldown build. Rollup has no dev server: `rollup -c -w` rebuilds the wasm when a native file changes, and nothing reloads a page.':
        "Düz bir Rollup ya da Rolldown derlemesi için. Rollup'ın geliştirme sunucusu yoktur: bir native dosya değiştiğinde `rollup -c -w` wasm'ı yeniden derler, ama sayfayı yeniden yükleyen bir şey yoktur.",
    'The bundle step writes `crossbind.js` and `crossbind.wasm` into the output directory. Plain Rollup has no base path, so the generated code loads them from the site root.':
        "Bundle adımı `crossbind.js` ve `crossbind.wasm` dosyalarını çıktı klasörüne yazar. Düz Rollup'ın bir temel yolu (base path) yoktur; bu yüzden üretilen kod onları sitenin kökünden yükler.",
    'esbuild and Bun':
        'esbuild ve Bun',
    'Bun, from 1.2.22, takes the same plugin in `Bun.build`:':
        "Bun, 1.2.22'den itibaren aynı eklentiyi `Bun.build` içinde alır:",
    "Each build writes `crossbind.js` and `crossbind.wasm` beside its output, and the page loads them from `publicPath`, or from the site root. esbuild's own server sends no headers, so a multithreaded page needs a server that does.":
        "Her derleme `crossbind.js` ve `crossbind.wasm` dosyalarını çıktısının yanına yazar; sayfa onları `publicPath` adresinden ya da sitenin kökünden yükler. esbuild'in kendi sunucusu başlık göndermez; bu yüzden çok iş parçacıklı bir sayfa, gönderen bir sunucuya ihtiyaç duyar.",
    'Metro':
        'Metro',
    'Metro has no plugin list, so `crossbind()` wraps its config, as the outermost wrapper. It is set up with the rest of a React Native app: see [React Native](/guide/react-native/#metro), and [Expo](/guide/react-native/#expo) for the web build it makes as well.':
        "Metro'nun eklenti listesi yoktur; bu yüzden `crossbind()` onun yapılandırmasını en dıştaki sarmalayıcı olarak sarar. React Native uygulamasının geri kalanıyla birlikte kurulur: bkz. [React Native](/guide/react-native/#metro); ürettiği web derlemesi için de [Expo](/guide/react-native/#expo).",
    'Next.js':
        'Next.js',
    'Next.js has no plugin list either, so `crossbind()` wraps its config, from Next 16, under Turbopack or webpack.':
        "Next.js'in de eklenti listesi yoktur; bu yüzden `crossbind()`, Next 16'dan itibaren Turbopack ya da webpack altında onun yapılandırmasını sarar.",
    'The C++ runs in the browser, so call it from a client component, `initNative()` in an effect. `next build` puts the compiled module under `/_next/static/crossbind/`, `next dev` serves it as the page asks, and a multithreaded page gets COOP/COEP on every route. Under Turbopack, `next dev` finds a new `cargo:` import or package header after a restart.':
        "C++ tarayıcıda çalışır; bu yüzden onu bir istemci bileşeninden (client component), `initNative()` çağrısını bir efekt içinde yaparak çağırın. `next build` derlenmiş modülü `/_next/static/crossbind/` altına koyar, `next dev` sayfa istedikçe onu sunar, çok iş parçacıklı bir sayfa da her route'ta COOP/COEP alır. Turbopack altında `next dev`, yeni bir `cargo:` içe aktarmasını ya da bir paketin başlık dosyasını yeniden başlattıktan sonra bulur.",
    'Another bundler':
        'Başka bir paketleyici',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        "crossbind'ın tanımadığı bir araç, bir `integration` veren bir uzantıyla katılır: onun `claims` alanı, `crossbind()` ile hangi ilk karşılaşmanın kendi aracına ait olduğunu söyler; `plugin(api)` fonksiyonu da crossbind'ın verdiği api'den aracın eklentisini üretir. Eklenti listesi olmayan bir araç ise `wraps` ve `wrap` aracılığıyla yapılandırmasının çevresine `crossbind(config)` alır. Sözleşme, uzantılar başvuru belgesindeki [Integrations](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations) bölümündedir; kopyalanacak en küçük örnek depodaki `extensions/rollup` uzantısıdır. Kendinizinkini `crossbind.config.js` dosyasının `extensions` alanında listeleyin.",
};
