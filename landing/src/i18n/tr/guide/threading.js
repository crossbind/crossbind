// The guide's "Threads and workers" page (src/guide/pages/threading.js) in Turkish, keyed by its English.
export default {
    'Threads and workers':
        "İş parçacıkları ve worker'lar",
    'st versus mt, useWorker, and the COOP/COEP headers production needs.':
        'st ile mt karşılaştırması, useWorker ve canlı ortamın gerektirdiği COOP/COEP HTTP başlıkları.',
    "Two independent switches: `runtime: 'st' | 'mt'` is a build-time choice of threads inside the wasm module, and `useWorker` a runtime choice of the JavaScript thread the module runs on. Use either, both or neither.":
        "Birbirinden bağımsız iki anahtar: `runtime: 'st' | 'mt'`, wasm modülünün içindeki iş parçacıkları için derleme anında yapılan bir seçimdir; `useWorker` ise modülün üzerinde çalıştığı JavaScript iş parçacığı için çalışma anında yapılan bir seçim. Birini, ikisini ya da hiçbirini kullanın.",
    'The two axes':
        'İki eksen',
    "runtime: 'st'":
        "runtime: 'st'",
    "runtime: 'mt'":
        "runtime: 'mt'",
    '`useWorker: true`, the browser default':
        '`useWorker: true`, tarayıcıda varsayılan',
    'wasm in one Web Worker, main thread stays free':
        "wasm tek bir Web Worker'da, ana iş parçacığı boş kalır",
    'wasm in a worker, pthreads started from there: needs COOP/COEP; OPFS on by default':
        "wasm bir worker'da, pthread'ler oradan başlatılır: COOP/COEP gerekir; OPFS varsayılan olarak açık",
    'wasm on the main thread, synchronous calls':
        'wasm ana iş parçacığında, eşzamanlı çağrılar',
    'pthreads through `SharedArrayBuffer` on the main thread: needs COOP/COEP':
        "ana iş parçacığında `SharedArrayBuffer` üzerinden pthread'ler: COOP/COEP gerekir",
    'You want':
        'İhtiyacınız',
    'Pick':
        'Seçim',
    'The quickest path to C++ in the browser':
        "Tarayıcıda C++'a en kısa yol",
    '`st`, the defaults':
        '`st`, varsayılanlar',
    'Synchronous calls from the page':
        'Sayfadan eşzamanlı çağrılar',
    'Persistent storage in the browser (OPFS)':
        'Tarayıcıda kalıcı depolama (OPFS)',
    '`mt`, with the default worker':
        '`mt`, varsayılan worker ile',
    'CPU-bound parallelism (image, geo, crypto)':
        "CPU'ya bağlı paralellik (görüntü, coğrafi veri, kriptografi)",
    'Cloudflare Workers, Deno Deploy, Vercel Edge':
        'Cloudflare Workers, Deno Deploy, Vercel Edge',
    '`st` only, with no worker':
        'yalnızca `st`, worker olmadan',
    'React Native':
        'React Native',
    'always `mt`; no host configuration needed':
        'her zaman `mt`; sunucu yapılandırması gerekmez',
    'Turning on multithreading':
        'Çok iş parçacıklı çalışmayı açmak',
    'If any dependency is `mt`, your project becomes `mt` too: a multithreaded library cannot be used single-threaded.':
        'Bağımlılıklardan biri `mt` ise projeniz de `mt` olur: çok iş parçacıklı bir kütüphane tek iş parçacıklı kullanılamaz.',
    'The COOP/COEP requirement':
        'COOP/COEP gereksinimi',
    'Multithreaded wasm needs `SharedArrayBuffer`, which browsers gate behind cross-origin isolation. Your host has to send two response headers:':
        'Çok iş parçacıklı wasm, tarayıcıların cross-origin isolation (kaynaklar arası yalıtım) arkasında sunduğu `SharedArrayBuffer` gerektirir. Sunucunuzun iki yanıt başlığı göndermesi gerekir:',
    'Without them `SharedArrayBuffer` is undefined and init fails quietly. Check it from the console on the deployed page:':
        'Onlar olmadan `SharedArrayBuffer` tanımsızdır ve init sessizce başarısız olur. Yayındaki sayfada konsoldan denetleyin:',
    'Host':
        'Sunucu',
    'Where the headers go':
        'Başlıkların yeri',
    'Vite dev server and preview':
        'Vite geliştirme sunucusu ve önizleme',
    'sent by `crossbind()`':
        '`crossbind()` gönderir',
    'Webpack and Rspack dev servers':
        'Webpack ve Rspack geliştirme sunucuları',
    'Rsbuild dev server and preview':
        'Rsbuild geliştirme sunucusu ve önizleme',
    '`next dev` and `next start`':
        '`next dev` ve `next start`',
    'sent by `crossbind(nextConfig)`':
        '`crossbind(nextConfig)` gönderir',
    'Vercel':
        'Vercel',
    'the `headers` array in `vercel.json`':
        '`vercel.json` içindeki `headers` dizisi',
    'Netlify, Cloudflare Pages':
        'Netlify, Cloudflare Pages',
    'a `_headers` file':
        'bir `_headers` dosyası',
    'nginx':
        'nginx',
    '`add_header Cross-Origin-Opener-Policy same-origin;` and the COEP twin':
        '`add_header Cross-Origin-Opener-Policy same-origin;` ve COEP için eşi',
    'Express or your own server':
        'Express ya da kendi sunucunuz',
    'middleware that sets both on every response':
        'ikisini de her yanıtta belirleyen bir middleware',
    'require-corp blocks third-party assets':
        'require-corp üçüncü taraf kaynakları engeller',
    'Cross-origin images, fonts and scripts stop loading unless they send `Cross-Origin-Resource-Policy: cross-origin`. Either switch to `Cross-Origin-Embedder-Policy: credentialless`, or proxy those assets through your own origin.':
        "Başka origin'lerden gelen görseller, fontlar ve betikler `Cross-Origin-Resource-Policy: cross-origin` göndermedikçe yüklenmez. Ya `Cross-Origin-Embedder-Policy: credentialless` kullanın ya da bu kaynakları kendi origin'iniz üzerinden proxy'leyin.",
    'What changes with useWorker':
        'useWorker ile neler değişir',
    'The module runs in its own Web Worker, and the page talks to it through proxies: the same API, but every call returns a promise. It is on by default in every browser; pass `useWorker: false` to keep the module on the page thread. [Worker mode](/guide/runtime-api/#worker) lists everything that changes.':
        "Modül kendi Web Worker'ında çalışır ve sayfa onunla proxy'ler üzerinden konuşur: API aynıdır, ama her çağrı bir promise döndürür. Her tarayıcıda varsayılan olarak açıktır; modülü sayfa iş parçacığında tutmak için `useWorker: false` verin. Değişen her şeyi [Worker modu](/guide/runtime-api/#worker) listeler.",
    'Where it does not apply':
        'Geçerli olmadığı yerler',
    '**Edge runtimes** (Cloudflare Workers, Deno Deploy, Vercel Edge) have no Worker constructor and no `SharedArrayBuffer`: `st` only, with `m.FS` in memory.':
        '**Edge çalışma ortamlarında** (Cloudflare Workers, Deno Deploy, Vercel Edge) Worker yapıcısı ve `SharedArrayBuffer` yoktur: yalnızca `st`, `m.FS` de bellekte.',
    "**React Native** builds are always `mt`, with the device's own threads: no headers are needed, and `useWorker` does not apply.":
        '**React Native** derlemeleri, cihazın kendi iş parçacıklarıyla her zaman `mt` olur: başlık gerekmez ve `useWorker` geçerli değildir.',
    '**Node.js** runs `mt` without any host configuration.':
        '**Node.js**, `mt` derlemeyi hiçbir sunucu yapılandırması olmadan çalıştırır.',
    'Pitfalls':
        'Tuzaklar',
    '**Works in dev, fails in production.** An `mt` build needs the headers the dev server sends and your host may not. Check `crossOriginIsolated`.':
        '**Geliştirmede çalışır, canlı ortamda başarısız olur.** Bir `mt` derlemesi, geliştirme sunucusunun gönderdiği ama sizin sunucunuzun göndermeyebileceği başlıklara ihtiyaç duyar. `crossOriginIsolated` değerini denetleyin.',
    '**Mixed builds.** Mixing `mt` and `st` builds in one bundle fails with a streaming-compile error. Rebuild from clean after switching.':
        "**Karışık derlemeler.** Tek bir bundle'da `mt` ve `st` derlemelerini karıştırmak bir streaming-compile hatasıyla başarısız olur. Geçiş yaptıktan sonra temiz bir derleme yapın.",
};
