// The guide's "Browser" page (src/guide/pages/browser.js) in Turkish, keyed by its English.
export default {
    Browser: 'Tarayıcı',
    'WebAssembly in the browser: setup, a page without a bundler, workers and production hosting.':
        "Tarayıcıda WebAssembly: kurulum, paketleyicisiz bir sayfa, worker'lar ve canlı ortamda barındırma.",
    'In the browser your C++ runs as WebAssembly behind a JavaScript loader. A [bundler plugin](/reference/extension-options/tools/) turns each header you import into a module and ships the wasm with your bundle; without a bundler, the CLI builds both for a `<script>` tag.':
        "Tarayıcıda C++ kodunuz bir JavaScript yükleyicisinin arkasında WebAssembly olarak çalışır. Bir [paketleyici eklentisi](/reference/extension-options/tools/), içe aktardığınız her başlık dosyasını (header) bir modüle dönüştürür ve wasm'ı bundle'ınızla birlikte gönderir; paketleyici yoksa CLI ikisini de bir `<script>` etiketi için derler.",
    Setup: 'Kurulum',
    'A browser project needs the plugin for its bundler, a `crossbind.config.js` at the root and a header imported from app code. The scaffolder sets up all three for React, Vue or Svelte on Vite, React on Rspack, or a page with no bundler:':
        'Bir tarayıcı projesi; paketleyicisinin eklentisini, kökte bir `crossbind.config.js` dosyasını ve uygulama kodundan içe aktarılan bir başlık dosyasını gerektirir. Proje oluşturucu üçünü de kurar: Vite üzerinde React, Vue ya da Svelte, Rspack üzerinde React veya paketleyicisiz bir sayfa için:',
    'In an existing app, add `crossbind()` to your bundler ([Bundler plugins](/reference/extension-options/tools/)) and this config:':
        'Mevcut bir uygulamada paketleyicinize `crossbind()` ekleyin ([Paketleyici eklentileri](/reference/extension-options/tools/)) ve şu yapılandırmayı yazın:',
    'C++ lives in `src/native`. Import a header and call `initNative()` once:':
        'C++ kodu `src/native` içinde durur. Bir başlık dosyasını içe aktarın ve `initNative()` fonksiyonunu bir kez çağırın:',
    'Calls return promises because the module runs in a Web Worker by default; see [Workers and storage](#runtime).':
        "Modül varsayılan olarak bir Web Worker'da çalıştığı için çağrılar promise döndürür; [Worker'lar ve depolama](#runtime) bölümüne bakın.",
    'No bundler': 'Paketleyici olmadan',
    'A static page builds with the CLI and loads the result with a `<script>` tag. Point `paths.output` at the folder you serve and build for the browser:':
        'Statik bir sayfa CLI ile derlenir ve sonucu bir `<script>` etiketiyle yükler. `paths.output` alanını sunduğunuz klasöre yöneltin ve tarayıcı için derleyin:',
    'That writes `dist/my-app-wasm-wasm32-st-release.browser.js` and its `.wasm`. Load the script with a classic `<script>` tag: it defines a global `initNative`. `path` says where the files are, relative to the page.':
        'Bu, `dist/my-app-wasm-wasm32-st-release.browser.js` dosyasını ve onun `.wasm` dosyasını yazar. Betiği klasik bir `<script>` etiketiyle yükleyin: global bir `initNative` tanımlar. `path`, dosyaların sayfaya göre nerede olduğunu belirtir.',
    'Without a bundler, the build binds every `.h` file in `src/native`, and a library reaches the page through a header of your own. There is no dev server and no rebuild on save.':
        "Paketleyici olmadan derleme `src/native` içindeki her `.h` dosyasını JavaScript'e açar; bir kütüphane sayfaya sizin yazdığınız bir başlık dosyası üzerinden ulaşır. Geliştirme sunucusu da kaydedince yeniden derleme de yoktur.",
    'Any static server shows the page, as `npx serve` does. Deploy the `dist` folder with it: the page loads its files from there. A multithreaded build (`-r mt`) also needs the [isolation headers](/guide/threads/#coop-coep), which `serve` takes from a `serve.json` in the folder it starts in.':
        'Sayfayı herhangi bir statik sunucu gösterir, örneğin `npx serve`. `dist` klasörünü de sayfayla birlikte yayına alın: sayfa dosyalarını oradan yükler. Çok iş parçacıklı bir derleme (`-r mt`) ayrıca [yalıtım başlıklarını](/guide/threads/#coop-coep) gerektirir; `serve` bunları başladığı klasördeki bir `serve.json` dosyasından alır.',
    'Workers and storage': "Worker'lar ve depolama",
    "In a browser, `initNative()` starts the module in a Web Worker. The page never blocks on C++, and every call returns a promise, construction included (`await new X()`). Set `dts: 'promise'` in `crossbind.config.js` so the generated types say the same.":
        "Tarayıcıda `initNative()` modülü bir Web Worker'da başlatır. Sayfa C++ yüzünden asla bloklanmaz ve nesne oluşturma dahil her çağrı bir promise döndürür (`await new X()`). Üretilen tipler de bunu söylesin diye `crossbind.config.js` içinde `dts: 'promise'` belirleyin.",
    'Pass `useWorker: false` to keep the module on the page thread, where calls return their values directly and a long call blocks the page:':
        'Modülü sayfa iş parçacığında tutmak için `useWorker: false` verin; orada çağrılar değerlerini doğrudan döndürür, uzun bir çağrı ise sayfayı bloklar:',
    "Files under `/opfs/<app>/` survive a reload; OPFS needs the worker and is on by default only in `mt` builds. Files under `/memfs/<app>/` last for the session. More in [Files](/guide/files/). `useWorker` and `runtime: 'mt'` are independent choices ([Threads and workers](/guide/threads/)).":
        "`/opfs/<app>/` altındaki dosyalar sayfa yeniden yüklense de kalır; OPFS worker gerektirir ve yalnızca `mt` derlemelerinde varsayılan olarak açıktır. `/memfs/<app>/` altındaki dosyalar oturum boyunca durur. Ayrıntılar [Dosyalar](/guide/files/) sayfasında. `useWorker` ve `runtime: 'mt'` birbirinden bağımsız seçimlerdir ([İş parçacıkları ve worker'lar](/guide/threads/)).",
    Development: 'Geliştirme',
    'The first dev start compiles in Docker (or on a [remote runner](/guide/remote-builds/)) and takes a while; later starts reuse the cache in `.crossbind/`. Dev servers build debug, production builds release.':
        "Geliştirme sunucusunun ilk açılışı Docker'da ya da bir [uzak çalıştırıcıda (runner)](/guide/remote-builds/) derler ve biraz sürer; sonraki açılışlar `.crossbind/` içindeki önbelleği kullanır. Geliştirme sunucuları debug, canlı ortam derlemeleri release derler.",
    'Saving a header, a C++ source or a `.rs` file in `src/native` rebuilds and reloads the page. The Vite and webpack dev servers, and `vite preview`, send the COOP/COEP headers, so a multithreaded build runs locally.':
        '`src/native` içinde bir başlık dosyasını, bir C++ kaynağını ya da bir `.rs` dosyasını kaydetmek yeniden derler ve sayfayı yeniden yükler. Vite ve webpack geliştirme sunucuları ile `vite preview`, COOP/COEP HTTP başlıklarını gönderir; böylece çok iş parçacıklı bir derleme yerelde çalışır.',
    'Production build': 'Canlı ortam derlemesi',
    "A production build (`vite build`, `rspack build` or webpack) writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` to the output folder. Deploy them with the bundle. They load from Vite's `base` or webpack's `output.publicPath`, so an app on a sub-path finds them.":
        "Bir canlı ortam derlemesi (`vite build`, `rspack build` ya da webpack) çıktı klasörüne `crossbind.js`, `crossbind.wasm` ve [veri dosyaları](/guide/data-files/) varsa `crossbind.data.txt` yazar. Bunları bundle ile birlikte yayınlayın. Vite'ın `base` ya da webpack'in `output.publicPath` ayarından yüklenirler; böylece bir alt yolda duran bir uygulama onları bulur.",
    "A single-threaded build needs no special headers. A `runtime: 'mt'` build needs `SharedArrayBuffer`, which browsers enable only on a cross-origin isolated page, so the production host has to send:":
        "Tek iş parçacıklı bir derleme özel HTTP başlıkları gerektirmez. `runtime: 'mt'` derlemesi `SharedArrayBuffer` gerektirir; tarayıcılar bunu yalnızca cross-origin isolated bir sayfada açar, bu yüzden canlı ortamdaki sunucu şunları göndermelidir:",
    'Without them the module fails to start; `crossOriginIsolated` must be `true` in the console of the deployed page. [Threads and workers](/guide/threads/#coop-coep) shows how each host sends them. GitHub Pages cannot, so a multithreaded build does not run there.':
        "Bunlar olmadan modül başlamaz; yayınlanan sayfanın konsolunda `crossOriginIsolated` değeri `true` olmalıdır. Her barındırma hizmetinin bunları nasıl gönderdiğini [İş parçacıkları ve worker'lar](/guide/threads/#coop-coep) gösterir. GitHub Pages gönderemez, bu yüzden çok iş parçacıklı bir derleme orada çalışmaz.",
    Limits: 'Sınırlar',
    '**Next.js** has no example or test in the repository, and the webpack plugin does not run under Turbopack.':
        '**Next.js** için repoda örnek ya da test yok ve webpack eklentisi Turbopack altında çalışmaz.',
    '**COEP in development.** The dev servers send `Cross-Origin-Embedder-Policy: require-corp` for every build, single-threaded too, so a cross-origin image or script without a `Cross-Origin-Resource-Policy` header fails to load in dev but not in production.':
        '**Geliştirmede COEP.** Geliştirme sunucuları tek iş parçacıklılar dahil her derleme için `Cross-Origin-Embedder-Policy: require-corp` gönderir; bu yüzden `Cross-Origin-Resource-Policy` başlığı olmayan cross-origin bir görsel ya da betik geliştirmede yüklenmez, canlı ortamda ise yüklenir.',
    '**Synchronous callbacks into page code** do not cross the worker: design them as promise round-trips, or set `useWorker: false`.':
        "**Sayfa koduna eşzamanlı callback'ler** worker'ı geçemez: onları promise ile gidiş-dönüş olarak tasarlayın ya da `useWorker: false` belirleyin.",
    'Complete apps, each also a scaffolder template: [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite), [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite), [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack) and [web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla).':
        'Her biri aynı zamanda bir proje oluşturucu şablonu olan eksiksiz uygulamalar: [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite), [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite), [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack) ve [web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla).',
};
