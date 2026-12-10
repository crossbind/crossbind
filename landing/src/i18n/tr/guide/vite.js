// The guide's "Vite" page (src/guide/pages/vite.js) in Turkish, keyed by its English.
export default {
    Vite: 'Vite',
    "Add crossbind to a Vite project: crossbind() beside your framework's plugin, a dev server that rebuilds the wasm, and a build that ships it.":
        "crossbind'ı bir Vite projesine ekleyin: framework'ünüzün eklentisinin yanında crossbind(), wasm'ı yeniden derleyen bir geliştirme sunucusu ve onu da çıktıya koyan bir derleme.",
    "`crossbind()` in Vite's plugins turns each header and `.rs` file you import into a module. `vite` rebuilds the wasm when a native file changes and reloads the page, and `vite build` puts it beside your bundle. React, Vue, Svelte, Solid and Preact need nothing beyond their own plugin.":
        "Vite'ın eklentileri arasındaki `crossbind()`, içe aktardığınız her başlık dosyasını ve `.rs` dosyasını bir modüle dönüştürür. `vite`, bir native dosya değiştiğinde wasm'ı yeniden derler ve sayfayı yeniden yükler; `vite build` de onu bundle'ınızın yanına koyar. React, Vue, Svelte, Solid ve Preact kendi eklentilerinden başka bir şey gerektirmez.",
    'Set up': 'Kurulum',
    "Add `crossbind()` to the plugins, beside your framework's:":
        "`crossbind()` eklentisini, framework'ünüzünkinin yanına, eklentilere ekleyin:",
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        'Projenin geri kalanı, yani `crossbind.config.js` dosyası, `src/native` içindeki C++ ve sayfanın içe aktardığı başlık dosyası, her paketleyici için aynıdır: bkz. [Tarayıcı](/guide/browser/#setup).',
    'Develop and build': 'Geliştirin ve derleyin',
    'The plugin:': 'Eklenti:',
    'sends `Cross-Origin-Opener-Policy` and `Cross-Origin-Embedder-Policy` from the dev server and from `vite preview`, so a multithreaded build runs with no server config of yours;':
        'geliştirme sunucusundan ve `vite preview` üzerinden `Cross-Origin-Opener-Policy` ve `Cross-Origin-Embedder-Policy` başlıklarını gönderir, böylece çok iş parçacıklı bir derleme sizin hiçbir sunucu yapılandırmanız olmadan çalışır;',
    'watches the native sources, `paths.native` (`src/native` unless set): saving a `.cpp`, `.h` or `.rs` file there rebuilds the wasm and reloads the page;':
        "native kaynakları, yani `paths.native` yolunu (ayarlanmadıysa `src/native`) izler: orada bir `.cpp`, `.h` ya da `.rs` dosyasını kaydetmek wasm'ı yeniden derler ve sayfayı yeniden yükler;",
    'serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt` from the newest build;':
        '`/crossbind.js`, `/crossbind.wasm` ve `/crossbind.data.txt` dosyalarını en yeni derlemeden sunar;',
    "loads them from Vite's `base`, so a build with `--base /app/` runs from `/app/`.":
        "onları Vite'ın `base` yolundan yükler, böylece `--base /app/` ile yapılan bir derleme `/app/` altından çalışır.",
    '`crossbind app dev` and `crossbind app build` run Vite as well, to make an app of the page: see [Apps](/guide/apps/).':
        "`crossbind app dev` ve `crossbind app build` de sayfadan bir uygulama yapmak için Vite'ı çalıştırır: bkz. [Uygulamalar](/guide/apps/).",
    'Threads in production': 'Canlı ortamda iş parçacıkları',
    "The plugin sends the isolation headers from the dev server and `vite preview` alone. A multithreaded build (`target.runtime: 'mt'`) runs in `vite preview` and fails on a host that does not send them, with nothing in the build's output to warn you: set them on the host, as [Threads and workers](/guide/threads/#coop-coep) shows for each. A single-threaded build needs none.":
        "Eklenti yalıtım başlıklarını yalnızca geliştirme sunucusundan ve `vite preview` üzerinden gönderir. Çok iş parçacıklı bir derleme (`target.runtime: 'mt'`) `vite preview` içinde çalışır, ama onları göndermeyen bir sunucuda, derlemenin çıktısında sizi uyaracak hiçbir şey olmadan başarısız olur: başlıkları, [İş parçacıkları ve worker'lar](/guide/threads/#coop-coep) sayfasının her sunucu için gösterdiği gibi sunucuda ayarlayın. Tek iş parçacıklı bir derleme hiçbirini gerektirmez.",
    'Check it': 'Denetleyin',
    '`npx vite` starts, and the Network tab shows no 404 for `/crossbind.js`, `/crossbind.wasm` or `/crossbind.data.txt`.':
        '`npx vite` başlar ve Network sekmesi `/crossbind.js`, `/crossbind.wasm` ya da `/crossbind.data.txt` için 404 göstermez.',
    'A call into the C++ returns, after `await initNative()`.':
        "`await initNative()` sonrasında C++'a yapılan bir çağrı sonuç döndürür.",
    '`npx vite build` writes `dist/` with the bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx vite build`, `dist/` klasörünü bundle, `crossbind.js` ve `crossbind.wasm` ile yazar.',
    '`npx vite preview` serves the build, and a multithreaded page has `crossOriginIsolated === true` in the console.':
        '`npx vite preview` derlemeyi sunar ve çok iş parçacıklı bir sayfada konsolda `crossOriginIsolated === true` görünür.',
    Pitfalls: 'Tuzaklar',
    '**Isolation headers of your own.** The plugin already sends them in development and preview: another layer only confuses the next reader of the config.':
        '**Kendi yalıtım başlıklarınız.** Eklenti onları geliştirmede ve önizlemede zaten gönderir: bir katman daha eklemek yalnızca yapılandırmayı sonra okuyacak kişinin kafasını karıştırır.',
    "**crossbind's paths in the Vite config.** The plugin reads them from `crossbind.config.js`: change them there.":
        "**Vite yapılandırmasında crossbind'ın yolları.** Eklenti onları `crossbind.config.js` dosyasından okur: orada değiştirin.",
    "**Another runtime than you meant.** Threads do not run unless `crossbind.config.js` sets `target.runtime: 'mt'`.":
        "**İstediğinizden farklı bir çalışma zamanı.** `crossbind.config.js` `target.runtime: 'mt'` ayarlamadıkça iş parçacıkları çalışmaz.",
    '**A build error while the page still loads.** The dev server shows the failure in its overlay, and the page runs the last build that worked: `npx vite build` once shows the error in full.':
        '**Sayfa yüklenmeye devam ederken bir derleme hatası.** Geliştirme sunucusu hatayı katmanında (overlay) gösterir ve sayfa çalışan son derlemeyi çalıştırır: bir kez `npx vite build` çalıştırmak hatayı eksiksiz gösterir.',
    '**No rebuild after a C++ edit.** The dev server watches `paths.native`: if the sources moved out of `src/native`, point it at them.':
        '**C++ düzenlemesinden sonra yeniden derleme yok.** Geliştirme sunucusu `paths.native` yolunu izler: kaynaklar `src/native` dışına taşındıysa onu kaynaklara yönlendirin.',
    'Complete projects: [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite) and [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite).':
        'Eksiksiz projeler: [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite) ve [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite).',
};
