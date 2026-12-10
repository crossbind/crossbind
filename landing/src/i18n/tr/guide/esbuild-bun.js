// The guide's "esbuild and Bun" page (src/guide/pages/esbuild-bun.js) in Turkish, keyed by its English.
export default {
    'esbuild and Bun': 'esbuild ve Bun',
    "Add crossbind to a build script of esbuild's JS API or of Bun.build: crossbind() in the plugins, and the glue written beside the output.":
        "crossbind'ı esbuild'in JS API'sini ya da Bun.build'i kullanan bir derleme betiğine ekleyin: eklentilerde crossbind() ve çıktının yanına yazılan yapıştırıcı kod.",
    "esbuild's JS API and `Bun.build` take `crossbind()` in their plugins. Header and `.rs` imports become modules, a `cargo:` import or a dependency's header resolves to its file, and each build writes `crossbind.js` and `crossbind.wasm` beside its output.":
        "esbuild'in JS API'si ve `Bun.build`, eklentilerinde `crossbind()` alır. Başlık dosyası ve `.rs` içe aktarmaları modül olur, bir `cargo:` içe aktarması ya da bir bağımlılığın başlık dosyası kendi dosyasına çözülür ve her derleme çıktısının yanına `crossbind.js` ve `crossbind.wasm` yazar.",
    'Set up': 'Kurulum',
    'esbuild 0.17 or later takes it through its JS API (`esbuild.build`, `esbuild.context`), with `bundle: true`; its command line alone takes no plugins:':
        "esbuild 0.17 ya da sonrası onu JS API'si üzerinden (`esbuild.build`, `esbuild.context`), `bundle: true` ile alır; tek başına komut satırı ise eklenti almaz:",
    'Bun 1.2.22 or later, through `Bun.build`:': 'Bun 1.2.22 ya da sonrası, `Bun.build` üzerinden:',
    "The page loads the glue from the build's `publicPath`, or from the site root: set `publicPath` when `outdir` is served from a subfolder. The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        'Sayfa yapıştırıcı kodu derlemenin `publicPath` yolundan ya da sitenin kökünden yükler: `outdir` bir alt klasörden sunuluyorsa `publicPath` ayarlayın. Projenin geri kalanı her paketleyici için aynıdır: [Tarayıcı](/guide/browser/#setup).',
    "As an app's page": 'Bir uygulamanın sayfası olarak',
    "No config file shows crossbind which script builds the page, so `crossbind.config.js` names it, as `app({ build: ['node', 'build.mjs'] })` or `['bun', 'build.bun.mjs']` ([Apps](/guide/apps/)). The script runs with the app's platform in `CROSSBIND_APP_PLATFORM`, and `crossbind()` builds the app's host and puts the page into the app once the build has written it, beside the build's `outdir`. `crossbind app dev` runs the script anew at each edit and serves the page itself: [The tool](/reference/cli/app/#tool).":
        "Sayfayı hangi betiğin derlediğini crossbind'a hiçbir yapılandırma dosyası göstermez; bu yüzden onu `crossbind.config.js` adlandırır: `app({ build: ['node', 'build.mjs'] })` ya da `['bun', 'build.bun.mjs']` gibi ([Uygulamalar](/guide/apps/)). Betik, uygulamanın platformu `CROSSBIND_APP_PLATFORM` içindeyken çalışır; `crossbind()` uygulamanın host'unu derler ve derleme sayfayı yazdıktan sonra onu, derlemenin `outdir` klasörünün yanında, uygulamaya koyar. `crossbind app dev` betiği her düzenlemede yeniden çalıştırır ve sayfayı kendisi sunar: [Araç](/reference/cli/app/#tool).",
    Threads: 'İş parçacıkları',
    "esbuild's `serve` sends no headers of yours, so a multithreaded page needs another server in development, any static server that sends the two, as `serve` with a `serve.json`, and the host's headers in production: [Threads and workers](/guide/threads/#coop-coep).":
        "esbuild'in `serve` komutu sizin başlıklarınızı göndermez; bu yüzden çok iş parçacıklı bir sayfa, geliştirmede başka bir sunucuya, yani iki başlığı da gönderen herhangi bir statik sunucuya, örneğin bir `serve.json` ile `serve` komutuna, canlı ortamda da sunucunun başlıklarına ihtiyaç duyar: [İş parçacıkları ve worker'lar](/guide/threads/#coop-coep).",
    'Check it': 'Denetleyin',
    'The build exits 0, and `dist/` holds the bundle, `crossbind.js` and `crossbind.wasm`.':
        'Derleme 0 ile çıkar ve `dist/` klasöründe bundle, `crossbind.js` ve `crossbind.wasm` bulunur.',
    "Served with the page's `index.html`, the C++ call returns.":
        'Sayfanın `index.html` dosyasıyla sunulduğunda C++ çağrısı sonuç döndürür.',
    Pitfalls: 'Tuzaklar',
    '**No bundling.** With `bundle: false`, esbuild leaves the header import as it is, and the browser cannot load a header.':
        '**Paketleme yok.** `bundle: false` ile esbuild başlık dosyası içe aktarmasını olduğu gibi bırakır ve tarayıcı bir başlık dosyasını yükleyemez.',
    '**Bun before 1.2.22.** The plugin links in `onEnd`, which Bun added in 1.2.22: an older Bun stops the build.':
        "**1.2.22 öncesi Bun.** Eklenti, Bun'ın 1.2.22'de eklediği `onEnd` içinde bağlar: daha eski bir Bun derlemeyi durdurur.",
    '**Watch mode.** `context.watch()` builds again and relinks after a C++ edit; reload the page for the new wasm.':
        '**İzleme modu.** `context.watch()` bir C++ düzenlemesinden sonra yeniden derler ve yeniden bağlar; yeni wasm için sayfayı yeniden yükleyin.',
};
