// The guide's "Webpack and Rspack" page (src/guide/pages/webpack-rspack.js) in Turkish, keyed by its English.
export default {
    'Webpack and Rspack': 'Webpack ve Rspack',
    "Add crossbind to a Webpack or Rspack project: crossbind() in the plugins, with the loader's rule and the dev server's headers and middleware.":
        "crossbind'ı bir Webpack ya da Rspack projesine ekleyin: eklentilerde crossbind(); yükleyicinin kuralı, geliştirme sunucusunun başlıkları ve middleware'i ile.",
    "Webpack and Rspack take the same `crossbind()` in their plugins: each calls a plugin's `apply(compiler)` first, and crossbind's webpack integration answers either. It makes headers and `.rs` files modules, serves the compiled module from the dev server with the isolation headers, and writes it beside the build.":
        "Webpack ve Rspack eklentilerinde aynı `crossbind()` çağrısını alır: ikisi de önce bir eklentinin `apply(compiler)` metodunu çağırır ve crossbind'ın webpack entegrasyonu ikisine de yanıt verir. Başlık dosyalarını ve `.rs` dosyalarını modül yapar, derlenen modülü geliştirme sunucusundan yalıtım başlıklarıyla sunar ve onu derlemenin yanına yazar.",
    'If both webpack and Rspack have configs, set `page` to the desired tool. Include the Rspack config when selecting `rspack`.':
        "Hem webpack'in hem Rspack'in yapılandırması varsa `page` değerini istediğiniz araca ayarlayın. `rspack` seçerken Rspack yapılandırmasını da projeye ekleyin.",
    'Set up': 'Kurulum',
    'Add `crossbind()` to the plugins. In Rspack:': "`crossbind()` eklentisini eklentilere ekleyin. Rspack'te:",
    'In Webpack, the same:': "Webpack'te de aynısı:",
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        'Projenin geri kalanı, yani `crossbind.config.js` dosyası, `src/native` içindeki C++ ve sayfanın içe aktardığı başlık dosyası, her paketleyici için aynıdır: bkz. [Tarayıcı](/guide/browser/#setup).',
    'What crossbind() adds': "crossbind()'ın ekledikleri",
    'As the compiler applies it, `crossbind()` adds:': 'Derleyici onu uyguladığında `crossbind()` şunları ekler:',
    'the rule whose loader makes headers and `.rs` files modules, and resolves `cargo:` crate imports, `conan:` header imports and bare Rust package imports;':
        'yükleyicisi başlık dosyalarını ve `.rs` dosyalarını modül yapan ve `cargo:` crate içe aktarmalarını, `conan:` başlık dosyası içe aktarmalarını ve yalın Rust paketi içe aktarmalarını çözen kuralı;',
    "the dev server's isolation headers and, in front of your own middleware, the one that links and serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt`, reloading the page after a change under `nativeDir`.":
        "geliştirme sunucusunun yalıtım başlıklarını ve sizin middleware'lerinizin önünde, `/crossbind.js`, `/crossbind.wasm` ve `/crossbind.data.txt` dosyalarını bağlayıp sunan ve `nativeDir` altındaki bir değişiklikten sonra sayfayı yeniden yükleyen middleware'i.",
    "The runtime loads from `output.publicPath` as webpack resolves it, `auto` included, so an app served from `/app/` finds it there. A production build writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` beside webpack's output.":
        "Çalışma zamanı, `auto` dahil, webpack'in çözdüğü şekliyle `output.publicPath` yolundan yüklenir; böylece `/app/` altından sunulan bir uygulama onu orada bulur. Canlı ortam derlemesi `crossbind.js`, `crossbind.wasm` ve [veri dosyaları](/guide/data-files/) varsa `crossbind.data.txt` dosyalarını webpack'in çıktısının yanına yazar.",
    'Your own devServer': "Kendi devServer'ınız",
    'A `devServer` block of your own stays as it is: crossbind adds its headers to yours, and puts its middleware in front of those your `setupMiddlewares` gives.':
        "Kendi `devServer` bloğunuz olduğu gibi kalır: crossbind kendi başlıklarını sizinkilere ekler ve middleware'ini `setupMiddlewares` ile verdiklerinizin önüne koyar.",
    "A header of yours named `Cross-Origin-Opener-Policy` or `Cross-Origin-Embedder-Policy` takes the place of crossbind's, and a multithreaded build needs them to be `same-origin` and `require-corp`. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        "`Cross-Origin-Opener-Policy` ya da `Cross-Origin-Embedder-Policy` adlı kendi başlığınız crossbind'ınkinin yerini alır ve çok iş parçacıklı bir derleme bunların `same-origin` ve `require-corp` olmasını gerektirir. Canlı ortamda onları sunucu gönderir: [İş parçacıkları ve worker'lar](/guide/threads/#coop-coep).",
    'Check it': 'Denetleyin',
    'The dev server starts, and the page loads with no 404 for `/crossbind.js` or `/crossbind.wasm`.':
        'Geliştirme sunucusu başlar ve sayfa `/crossbind.js` ya da `/crossbind.wasm` için 404 almadan yüklenir.',
    'Saving a `.cpp` or `.h` file under `src/native` rebuilds and reloads the page.':
        '`src/native` altında bir `.cpp` ya da `.h` dosyasını kaydetmek yeniden derler ve sayfayı yeniden yükler.',
    'The production build writes `dist/` with `crossbind.js` and `crossbind.wasm`, and `crossbind.data.txt` when data files are preloaded.':
        'Canlı ortam derlemesi `dist/` klasörünü `crossbind.js` ve `crossbind.wasm` ile, veri dosyaları önceden yükleniyorsa `crossbind.data.txt` ile de yazar.',
    'A call into the C++ returns after `await initNative()`, and a multithreaded page has `crossOriginIsolated === true`.':
        "`await initNative()` sonrasında C++'a yapılan bir çağrı sonuç döndürür ve çok iş parçacıklı bir sayfada `crossOriginIsolated === true` olur.",
    Pitfalls: 'Tuzaklar',
    '**A rule of your own for headers.** `crossbind()` adds the rule for `.h` files; another would hand them to Babel or SWC, which cannot parse C.':
        "**Başlık dosyaları için kendi kuralınız.** `crossbind()` `.h` dosyaları için kuralı ekler; başka bir kural onları C'yi ayrıştıramayan Babel'a ya da SWC'ye verir.",
    '**Other isolation headers.** Values other than `same-origin` and `require-corp` in `devServer.headers` stop a multithreaded build.':
        '**Başka yalıtım başlıkları.** `devServer.headers` içindeki `same-origin` ve `require-corp` dışındaki değerler çok iş parçacıklı bir derlemeyi durdurur.',
    '**Next.js.** Its config takes `crossbind(nextConfig)` around it, not a plugin: see [Next.js](/guide/nextjs/).':
        '**Next.js.** Yapılandırması bir eklenti almaz, etrafına `crossbind(nextConfig)` alır: bkz. [Next.js](/guide/nextjs/).',
    'A complete project: [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack).':
        'Eksiksiz bir proje: [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack).',
};
