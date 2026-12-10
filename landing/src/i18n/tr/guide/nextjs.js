// The guide's "Next.js" page (src/guide/pages/nextjs.js) in Turkish, keyed by its English.
export default {
    'Next.js': 'Next.js',
    'Add crossbind to a Next.js app: crossbind(nextConfig) around its config, under Turbopack or webpack, with the C++ called from a client component.':
        "crossbind'ı bir Next.js uygulamasına ekleyin: yapılandırmasının etrafında crossbind(nextConfig), Turbopack ya da webpack altında, C++ bir istemci bileşeninden çağrılarak.",
    'Next.js has no plugin list, so `crossbind()` wraps its config, from Next 16, under Turbopack, its default, or webpack (`--webpack`). The C++ runs in the browser, so a client component calls it.':
        "Next.js'in bir eklenti listesi yoktur; bu yüzden `crossbind()`, Next 16'dan itibaren, varsayılanı olan Turbopack ya da webpack (`--webpack`) altında yapılandırmasını sarar. C++ tarayıcıda çalışır, bu yüzden onu bir istemci bileşeni (client component) çağırır.",
    'Set up': 'Kurulum',
    'A CommonJS config takes it the same way, `module.exports = crossbind(nextConfig)`, and a config that is a function stays one: `crossbind((phase) => ({ ... }))`. The App Router and the Pages Router take it alike.':
        'Bir CommonJS yapılandırması onu aynı şekilde alır, `module.exports = crossbind(nextConfig)`; fonksiyon olan bir yapılandırma da fonksiyon olarak kalır: `crossbind((phase) => ({ ... }))`. App Router ve Pages Router onu aynı şekilde alır.',
    'Call the C++ from a client component, `initNative()` in an effect:':
        "C++'ı bir istemci bileşeninden, `initNative()` çağrısını bir efekt içinde yaparak çağırın:",
    'What the wrapper adds': 'Sarmalayıcının ekledikleri',
    '`next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, which `next start` serves.':
        '`next build`, `crossbind.js` ve `crossbind.wasm` dosyalarını `next start` komutunun sunduğu `/_next/static/crossbind/` altına koyar.',
    '`next dev` serves the debug glue under `/_crossbind/`, linked again after a C++ change as the page asks for it: reload the page.':
        '`next dev`, debug yapıştırıcı kodunu `/_crossbind/` altında sunar; bir C++ değişikliğinden sonra sayfa onu istediğinde yeniden bağlanır: sayfayı yeniden yükleyin.',
    "A multithreaded page, with `target.runtime: 'mt'`, gets the isolation headers on every route, from `next dev` and `next start`. A static export (`output: 'export'`) has no server, so its host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        "`target.runtime: 'mt'` ile çok iş parçacıklı bir sayfa, yalıtım başlıklarını her rotada `next dev` ve `next start` üzerinden alır. Statik bir dışa aktarımın (`output: 'export'`) sunucusu yoktur, bu yüzden onları barındıran sunucu gönderir: [İş parçacıkları ve worker'lar](/guide/threads/#coop-coep).",
    "Beside your own keys, the wrapper adds Turbopack's `rules` and `resolveAlias`, the `webpack` hook, under `next dev` a `rewrites` entry for `/_crossbind/:file`, the isolation `headers` for an `mt` build, and `compiler.runAfterProductionCompile`, which runs after yours.":
        "Sarmalayıcı, kendi anahtarlarınızın yanına Turbopack'in `rules` ve `resolveAlias` anahtarlarını, `webpack` hook'unu, `next dev` altında `/_crossbind/:file` için bir `rewrites` girdisini, bir `mt` derlemesi için yalıtım `headers` değerlerini ve sizinkinden sonra çalışan `compiler.runAfterProductionCompile` hook'unu ekler.",
    'C++ on the server, and apps': 'Sunucuda C++ ve uygulamalar',
    "The wrapper builds the browser's wasm. A route handler or a server component that needs C++ on the server uses a Node build: see [Node.js](/guide/node/). `crossbind app build` makes a desktop or mobile app of the site's static export, its C++ running natively in the app: see [Apps](/guide/apps/), and [The tool](/reference/cli/app/#tool) for how it runs Next.":
        "Sarmalayıcı tarayıcının wasm'ını derler. Sunucuda C++'a ihtiyaç duyan bir route handler ya da sunucu bileşeni bir Node derlemesi kullanır: bkz. [Node.js](/guide/node/). `crossbind app build`, sitenin statik dışa aktarımından, C++'ı uygulamada native olarak çalışan bir masaüstü ya da mobil uygulama yapar: bkz. [Uygulamalar](/guide/apps/); Next'i nasıl çalıştırdığı için de [Araç](/reference/cli/app/#tool).",
    'Check it': 'Denetleyin',
    '`npx next dev`: the C++ call returns, and the glue answers 200 at `/_crossbind/crossbind.js`.':
        '`npx next dev`: C++ çağrısı sonuç döndürür ve yapıştırıcı kod `/_crossbind/crossbind.js` adresinde 200 ile yanıt verir.',
    '`npx next build`: `.next/static/crossbind/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx next build`: `.next/static/crossbind/` klasöründe `crossbind.js` ve `crossbind.wasm` bulunur.',
    '`npx next start`: the same page works.': '`npx next start`: aynı sayfa çalışır.',
    'Both again with `--webpack`, if the project builds with webpack.':
        'Proje webpack ile derleniyorsa ikisi `--webpack` ile bir kez daha.',
    Pitfalls: 'Tuzaklar',
    '**A server component calling C++.** Call it from a client component, `initNative()` in an effect.':
        '**C++ çağıran bir sunucu bileşeni.** Onu bir istemci bileşeninden, `initNative()` çağrısını bir efekt içinde yaparak çağırın.',
    "**A new import under Turbopack.** Turbopack takes `cargo:` imports and dependencies' headers as the config loads: after adding one, restart `next dev`.":
        '**Turbopack altında yeni bir içe aktarma.** Turbopack, `cargo:` içe aktarmalarını ve bağımlılıkların başlık dosyalarını yapılandırma yüklenirken alır: birini ekledikten sonra `next dev` komutunu yeniden başlatın.',
    '**Another host name.** Next refuses its `/_next/*` files to a dev server opened by a host name other than its own, as `127.0.0.1` for one on `localhost`: open the host it prints, or set `allowedDevOrigins`.':
        '**Başka bir host adı.** Next, `/_next/*` dosyalarını kendi host adından başka bir adla açılan bir geliştirme sunucusuna vermez; örneğin `localhost` üzerindeki bir sunucu için `127.0.0.1`: yazdırdığı host adını açın ya da `allowedDevOrigins` ayarlayın.',
    '**Next 15 or older.** `crossbind(nextConfig)` needs Next 16: its build hook and its dev output folder.':
        "**Next 15 ya da daha eskisi.** `crossbind(nextConfig)` Next 16 gerektirir: onun derleme hook'unu ve geliştirme çıktı klasörünü kullanır.",
};
