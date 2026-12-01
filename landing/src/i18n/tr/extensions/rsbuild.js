// The rsbuild extension's page, its README (extensions/rsbuild/README.md), in Turkish, keyed by its English.
export default {
    rsbuild: 'rsbuild',
    "`crossbind()` in Rsbuild's plugin list.": "Rsbuild'in eklenti listesinde `crossbind()`.",
    npm: 'npm',
    Source: 'Kaynak',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind onu bağımlılık olarak içerir: kurulacak ya da listelenecek bir şey yoktur.',
    Use: 'Kullanım',
    "Rsbuild builds with Rspack, on which crossbind's webpack extension builds the page: it adds the rule for headers and `.rs` files and puts `crossbind.js` and `crossbind.wasm` beside the production build. Rsbuild's dev and preview servers send the headers that isolate the page, and the dev server gets the middleware that links and serves the glue the boot code asks for, and reloads the page after a native source changes.":
        "Rsbuild, Rspack ile derler; crossbind'ın webpack uzantısı da sayfayı onun üzerinde derler: başlık dosyaları ve `.rs` dosyaları için kuralı ekler, `crossbind.js` ve `crossbind.wasm` dosyalarını canlı ortam derlemesinin yanına koyar. Rsbuild'in geliştirme ve önizleme sunucuları sayfayı yalıtan başlıkları gönderir; geliştirme sunucusu da açılış kodunun istediği yapıştırıcı kodu bağlayıp sunan middleware'i alır ve bir native kaynak değişince sayfayı yeniden yükler.",
    Replace: 'Değiştirmek',
    'An extension named `rsbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '`crossbind.config.js` dosyasının listelediği, kendi entegrasyonu olan `rsbuild` adlı bir uzantı onun yerini alır.',
};
