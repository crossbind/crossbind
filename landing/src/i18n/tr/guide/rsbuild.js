// The guide's "Rsbuild" page (src/guide/pages/rsbuild.js) in Turkish, keyed by its English.
export default {
    Rsbuild: 'Rsbuild',
    "Add crossbind to an Rsbuild project: crossbind() in Rsbuild's plugins, built on its Rspack, with the dev and preview servers' headers.":
        "crossbind'ı bir Rsbuild projesine ekleyin: Rsbuild'in eklentilerinde, onun Rspack'i üzerinde derlenen crossbind(); geliştirme ve önizleme sunucularının başlıklarıyla.",
    "`crossbind()` in Rsbuild's plugins builds the page on Rsbuild's Rspack, in each web environment, and gives Rsbuild's dev and preview servers what the page needs. It takes Rsbuild 2, with any of its framework plugins.":
        "Rsbuild'in eklentilerindeki `crossbind()`, sayfayı her web ortamında Rsbuild'in Rspack'i üzerinde derler ve Rsbuild'in geliştirme ve önizleme sunucularına sayfanın ihtiyaç duyduklarını verir. Rsbuild 2'yi, framework eklentilerinin herhangi biriyle birlikte destekler.",
    'Set up': 'Kurulum',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`. Rspack without Rsbuild takes it as Webpack does: see [Webpack and Rspack](/guide/webpack-rspack/). The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        "Eklenti `tools.rspack` içine değil, Rsbuild'in kendi `plugins` listesine yazılır. Rsbuild olmadan Rspack onu Webpack gibi alır: bkz. [Webpack ve Rspack](/guide/webpack-rspack/). Projenin geri kalanı her paketleyici için aynıdır: [Tarayıcı](/guide/browser/#setup).",
    'What crossbind() adds': "crossbind()'ın ekledikleri",
    'Header and `.rs` imports become modules in every web environment.':
        'Başlık dosyası ve `.rs` içe aktarmaları her web ortamında modül olur.',
    '`rsbuild build` puts `crossbind.js` and `crossbind.wasm` beside the build.':
        '`rsbuild build`, `crossbind.js` ve `crossbind.wasm` dosyalarını derlemenin yanına koyar.',
    '`rsbuild dev` serves the glue, links it again and reloads the page after a C++ change, and sends the isolation headers; `rsbuild preview` sends them too. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).':
        "`rsbuild dev` yapıştırıcı kodu sunar, bir C++ değişikliğinden sonra onu yeniden bağlar ve sayfayı yeniden yükler, yalıtım başlıklarını da gönderir; `rsbuild preview` da onları gönderir. Canlı ortamda onları sunucu gönderir: [İş parçacıkları ve worker'lar](/guide/threads/#coop-coep).",
    'Check it': 'Denetleyin',
    "`npx rsbuild dev`: the page's C++ call returns, with no 404 for `/crossbind.js` or `/crossbind.wasm`.":
        '`npx rsbuild dev`: sayfanın C++ çağrısı, `/crossbind.js` ya da `/crossbind.wasm` için 404 olmadan sonuç döndürür.',
    '`npx rsbuild build`: `dist/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx rsbuild build`: `dist/` klasöründe `crossbind.js` ve `crossbind.wasm` bulunur.',
    '`npx rsbuild preview`: the same page works from the build.':
        '`npx rsbuild preview`: aynı sayfa derlemeden çalışır.',
    Pitfalls: 'Tuzaklar',
    "**The plugin among Rspack's tools.** In `tools.rspack.plugins` it builds, as Webpack's integration, but Rsbuild's servers get neither the glue's middleware nor the headers: put it in `plugins`.":
        "**Rspack araçları arasında eklenti.** `tools.rspack.plugins` içinde eklenti Webpack entegrasyonu olarak derler, ama Rsbuild'in sunucuları ne yapıştırıcı kodun middleware'ini ne de başlıkları alır: onu `plugins` içine koyun.",
    '**A server environment.** crossbind adds its part to web environments only: the C++ runs in the browser.':
        '**Bir sunucu ortamı.** crossbind kendi parçasını yalnızca web ortamlarına ekler: C++ tarayıcıda çalışır.',
};
