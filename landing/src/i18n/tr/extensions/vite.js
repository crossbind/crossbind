// The vite extension's page, its README (extensions/vite/README.md), in Turkish, keyed by its English.
export default {
    vite: 'vite',
    "`crossbind()` in Vite's plugin list: a web build's page, an app's page and a preview's.":
        "Vite'ın eklenti listesinde `crossbind()`: bir web derlemesinin sayfası, bir uygulamanın sayfası ve bir önizlemenin sayfası için.",
    npm: 'npm',
    Source: 'Kaynak',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind onu bağımlılık olarak içerir: kurulacak ya da listelenecek bir şey yoktur.',
    Use: 'Kullanım',
    "A page imports a header as a module, as `import { initNative, Native } from './native/native.h'` does. `vite` serves the glue the page's boot code asks for, linked again after the native code changes, and `vite build` puts `crossbind.js` and `crossbind.wasm` beside the page.":
        "Bir sayfa, `import { initNative, Native } from './native/native.h'` örneğindeki gibi bir başlık dosyasını modül olarak içe aktarır. `vite`, sayfanın açılış kodunun istediği yapıştırıcı kodu sunar ve native kod değişince yeniden bağlar; `vite build` da `crossbind.js` ve `crossbind.wasm` dosyalarını sayfanın yanına koyar.",
    Builds: 'Derlemeler',
    'A web build: wasm for a browser, multithreaded where `crossbind.config.js` asks for it, which the dev server and `vite preview` serve with the headers that isolate the page.':
        'Bir web derlemesi: tarayıcı için wasm, `crossbind.config.js` istediğinde çok iş parçacıklı; geliştirme sunucusu ve `vite preview` onu sayfayı yalıtan başlıklarla sunar.',
    "An app's build, as `crossbind app build` and `crossbind app dev` run Vite: the app's host, and the session that opens the app and opens it again after a native change.":
        "`crossbind app build` ve `crossbind app dev` komutlarının Vite'ı çalıştırdığı bir uygulama derlemesi: uygulamanın host'u ve uygulamayı açan, bir native değişiklikten sonra yeniden açan oturum.",
    'A preview, which `crossbind app preview` runs.': '`crossbind app preview` komutunun çalıştırdığı bir önizleme.',
    Replace: 'Değiştirmek',
    'An extension named `vite` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '`crossbind.config.js` dosyasının listelediği, kendi entegrasyonu olan `vite` adlı bir uzantı onun yerini alır.',
};
