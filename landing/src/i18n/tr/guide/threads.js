// The guide's "Threads and workers" page (src/guide/pages/threads.js) in Turkish, keyed by its English.
export default {
    'Threads and workers': "İş parçacıkları ve worker'lar",
    'st versus mt, useWorker, and the COOP/COEP headers production needs.':
        'st ile mt karşılaştırması, useWorker ve canlı ortamın gerektirdiği COOP/COEP HTTP başlıkları.',
    "Two independent switches: `threading: 'st' | 'mt'` is a build-time choice of threads inside the wasm module, and `useWorker` a runtime choice of the JavaScript thread the module runs on. Use either, both or neither.":
        "Birbirinden bağımsız iki anahtar: `threading: 'st' | 'mt'`, wasm modülünün içindeki iş parçacıkları için derleme anında yapılan bir seçimdir; `useWorker` ise modülün üzerinde çalıştığı JavaScript iş parçacığı için çalışma anında yapılan bir seçim. Birini, ikisini ya da hiçbirini kullanın.",
    'The two axes': 'İki eksen',
    "threading: 'st'": "threading: 'st'",
    "threading: 'mt'": "threading: 'mt'",
    '`useWorker: true`, the browser default': '`useWorker: true`, tarayıcıda varsayılan',
    'wasm in one Web Worker, main thread stays free': "wasm tek bir Web Worker'da, ana iş parçacığı boş kalır",
    'wasm in a worker, pthreads started from there: needs COOP/COEP; OPFS on by default':
        "wasm bir worker'da, pthread'ler oradan başlatılır: COOP/COEP gerekir; OPFS varsayılan olarak açık",
    'wasm on the main thread, synchronous calls': 'wasm ana iş parçacığında, eşzamanlı çağrılar',
    'pthreads through `SharedArrayBuffer` on the main thread: needs COOP/COEP':
        "ana iş parçacığında `SharedArrayBuffer` üzerinden pthread'ler: COOP/COEP gerekir",
    'You want': 'İhtiyacınız',
    Pick: 'Seçim',
    'The quickest path to C++ in the browser': "Tarayıcıda C++'a en kısa yol",
    '`st`, the defaults': '`st`, varsayılanlar',
    'Synchronous calls from the page': 'Sayfadan eşzamanlı çağrılar',
    'Persistent storage in the browser (OPFS)': 'Tarayıcıda kalıcı depolama (OPFS)',
    '`mt`, or `st` with [`-sJSPI`](/reference/bindings/cpp/#jspi), in the default worker':
        "`mt` ya da [`-sJSPI`](/reference/bindings/cpp/#jspi) ile `st`, varsayılan worker'da",
    'CPU-bound parallelism (image, geo, crypto)': "CPU'ya bağlı paralellik (görüntü, coğrafi veri, kriptografi)",
    'Cloudflare Workers, Deno Deploy, Vercel Edge': 'Cloudflare Workers, Deno Deploy, Vercel Edge',
    '`st` only, with no worker': 'yalnızca `st`, worker olmadan',
    'React Native': 'React Native',
    'always `mt`; no host configuration needed': 'her zaman `mt`; sunucu yapılandırması gerekmez',
    'Turning on multithreading': 'Çok iş parçacıklı çalışmayı açmak',
    'If any dependency is `mt`, your project becomes `mt` too: a multithreaded library cannot be used single-threaded.':
        'Bağımlılıklardan biri `mt` ise projeniz de `mt` olur: çok iş parçacıklı bir kütüphane tek iş parçacıklı kullanılamaz.',
    'The COOP/COEP requirement': 'COOP/COEP gereksinimi',
    'Multithreaded wasm needs `SharedArrayBuffer`, which browsers gate behind cross-origin isolation. Your host has to send two response headers:':
        'Çok iş parçacıklı wasm, tarayıcıların cross-origin isolation (kaynaklar arası yalıtım) arkasında sunduğu `SharedArrayBuffer` gerektirir. Sunucunuzun iki yanıt başlığı göndermesi gerekir:',
    'Without them `SharedArrayBuffer` is undefined and init fails quietly. Check it from the console on the deployed page:':
        'Onlar olmadan `SharedArrayBuffer` tanımsızdır ve init sessizce başarısız olur. Yayındaki sayfada konsoldan denetleyin:',
    Host: 'Sunucu',
    'Where the headers go': 'Başlıkların yeri',
    'Vite dev server and preview': 'Vite geliştirme sunucusu ve önizleme',
    'sent by `crossbind()`': '`crossbind()` gönderir',
    'Webpack and Rspack dev servers': 'Webpack ve Rspack geliştirme sunucuları',
    'Rsbuild dev server and preview': 'Rsbuild geliştirme sunucusu ve önizleme',
    '`next dev` and `next start`': '`next dev` ve `next start`',
    'sent by `crossbind(nextConfig)`': '`crossbind(nextConfig)` gönderir',
    Vercel: 'Vercel',
    'the `headers` array in `vercel.json`': '`vercel.json` içindeki `headers` dizisi',
    'Netlify, Cloudflare Pages': 'Netlify, Cloudflare Pages',
    'a `_headers` file': 'bir `_headers` dosyası',
    nginx: 'nginx',
    '`add_header Cross-Origin-Opener-Policy same-origin;` and the COEP twin':
        '`add_header Cross-Origin-Opener-Policy same-origin;` ve COEP için eşi',
    'Express or your own server': 'Express ya da kendi sunucunuz',
    'middleware that sets both on every response': 'ikisini de her yanıtta belirleyen bir middleware',
    '`serve`, for a static page': 'statik bir sayfa için `serve`',
    'a `serve.json` in the folder it starts in': 'başladığı klasördeki bir `serve.json`',
    'Amazon CloudFront': 'Amazon CloudFront',
    'a response headers policy': 'bir yanıt başlıkları ilkesi (response headers policy)',
    'GitHub Pages': 'GitHub Pages',
    'none: it sends no headers of yours, so an `mt` build cannot run there':
        'hiçbiri: sizin başlıklarınızı göndermez, bu yüzden bir `mt` derlemesi orada çalışamaz',
    'require-corp blocks third-party assets': 'require-corp üçüncü taraf kaynakları engeller',
    'Cross-origin images, fonts and scripts stop loading unless they send `Cross-Origin-Resource-Policy: cross-origin`. Load them with a `crossorigin` attribute from a server that answers CORS, switch to `Cross-Origin-Embedder-Policy: credentialless`, or proxy them through your own origin.':
        "Başka kaynaklardan gelen görseller, yazı tipleri ve betikler, `Cross-Origin-Resource-Policy: cross-origin` göndermedikçe yüklenmez. Onları CORS'a yanıt veren bir sunucudan bir `crossorigin` özniteliğiyle yükleyin, `Cross-Origin-Embedder-Policy: credentialless` değerine geçin ya da onları kendi kaynağınız (origin) üzerinden proxy'leyin.",
    'The headers reach the whole page, and `Cross-Origin-Opener-Policy: same-origin` also cuts the link between it and a popup of another origin it opens, which a popup sign-in uses.':
        'Başlıklar sayfanın tamamına ulaşır; `Cross-Origin-Opener-Policy: same-origin` ayrıca sayfa ile onun açtığı, başka bir kaynaktaki açılır pencere (popup) arasındaki bağı da keser; açılır pencereyle oturum açma bu bağı kullanır.',
    'What changes with useWorker': 'useWorker ile neler değişir',
    'The module runs in its own Web Worker, and the page talks to it through proxies: the same API, but every call returns a promise. It is on by default in every browser; pass `useWorker: false` to keep the module on the page thread. [Worker mode](/reference/js/init-native/#worker) lists everything that changes.':
        "Modül kendi Web Worker'ında çalışır ve sayfa onunla proxy'ler üzerinden konuşur: API aynıdır, ama her çağrı bir promise döndürür. Her tarayıcıda varsayılan olarak açıktır; modülü sayfa iş parçacığında tutmak için `useWorker: false` verin. Değişen her şeyi [Worker modu](/reference/js/init-native/#worker) listeler.",
    'Where it does not apply': 'Geçerli olmadığı yerler',
    '**Edge runtimes** (Cloudflare Workers, Deno Deploy, Vercel Edge) have no Worker constructor and no `SharedArrayBuffer`: `st` only, with `m.FS` in memory.':
        '**Edge çalışma ortamlarında** (Cloudflare Workers, Deno Deploy, Vercel Edge) Worker yapıcısı ve `SharedArrayBuffer` yoktur: yalnızca `st`, `m.FS` de bellekte.',
    "**React Native** builds are always `mt`, with the device's own threads: no headers are needed, and `useWorker` does not apply. An Expo app's web build is a browser build: `mt` there needs the headers.":
        '**React Native** derlemeleri her zaman cihazın kendi iş parçacıklarıyla `mt` olur: başlık gerekmez ve `useWorker` geçerli değildir. Bir Expo uygulamasının web derlemesi bir tarayıcı derlemesidir: orada `mt` başlıkları gerektirir.',
    '**Node.js** runs `mt` without any host configuration.':
        '**Node.js**, `mt` derlemeyi hiçbir sunucu yapılandırması olmadan çalıştırır.',
    Pitfalls: 'Tuzaklar',
    '**Works in dev, fails in production.** An `mt` build needs the headers the dev server sends and your host may not. Check `crossOriginIsolated`.':
        '**Geliştirmede çalışır, canlı ortamda başarısız olur.** Bir `mt` derlemesi, geliştirme sunucusunun gönderdiği ama sizin sunucunuzun göndermeyebileceği başlıklara ihtiyaç duyar. `crossOriginIsolated` değerini denetleyin.',
    '**Mixed builds.** Mixing `mt` and `st` builds in one bundle fails with a streaming-compile error. Rebuild from clean after switching.':
        "**Karışık derlemeler.** Tek bir bundle'da `mt` ve `st` derlemelerini karıştırmak bir streaming-compile hatasıyla başarısız olur. Geçiş yaptıktan sonra temiz bir derleme yapın.",
    '**A multithreaded start that hangs with no error.** Suspect a blocked storage backend first: an OPFS that is there need not work, as in the WebKit that Playwright bundles. The runtime tries it before mounting and falls back to `/memfs/` with a logged error.':
        "**Hata vermeden takılan çok iş parçacıklı bir başlangıç.** Önce engellenmiş bir depolama arka ucundan şüphelenin: var olan bir OPFS'in çalışması gerekmez; Playwright'ın birlikte getirdiği WebKit'te olduğu gibi. Çalışma zamanı bağlamadan önce onu dener ve günlüğe bir hata yazarak `/memfs/` klasörüne geri döner.",
};
