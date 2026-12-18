// The guide's "Rollup" page (src/guide/pages/rollup.js) in Turkish, keyed by its English.
export default {
    Rollup: 'Rollup',
    'Build a library or a tool with Rollup or Rolldown and crossbind(): headers as modules, a watch of the native sources, and the glue beside the bundle.':
        "Rollup ya da Rolldown ve crossbind() ile bir kütüphane ya da araç derleyin: modül olarak başlık dosyaları, native kaynakların izlenmesi ve bundle'ın yanında yapıştırıcı kod.",
    "For a library or a tool you bundle with Rollup or Rolldown directly. An app wants [Vite](/guide/vite/) instead, which runs Rollup's plugin hooks, crossbind's among them, with a dev server and the isolation headers.":
        "Doğrudan Rollup ya da Rolldown ile paketlediğiniz bir kütüphane ya da araç için. Bir uygulama ise bunun yerine, Rollup'ın eklenti hook'larını, crossbind'ınki de dahil, bir geliştirme sunucusu ve yalıtım başlıklarıyla çalıştıran [Vite](/guide/vite/) ister.",
    'Set up': 'Kurulum',
    'Rolldown takes the same `crossbind()` in `rolldown.config.js`. It resolves packages itself, so it needs no node-resolve plugin.':
        'Rolldown `rolldown.config.js` içinde aynı `crossbind()` çağrısını alır. Paketleri kendisi çözdüğü için bir node-resolve eklentisine ihtiyacı yoktur.',
    'What the plugin does': 'Eklentinin yaptıkları',
    "Leaves `/crossbind.js`, the glue, out of the bundle, which loads it as it runs, and resolves `cargo:` imports and dependencies' headers to their files.":
        "Yapıştırıcı kodu, yani `/crossbind.js` dosyasını, onu çalışırken yükleyen bundle'ın dışında bırakır; `cargo:` içe aktarmalarını ve bağımlılıkların başlık dosyalarını kendi dosyalarına çözer.",
    'Turns each header and `.rs` file into the JavaScript of its bindings.':
        "Her başlık dosyasını ve `.rs` dosyasını binding'lerinin JavaScript'ine dönüştürür.",
    "Builds the dependencies, and adds the native sources, `nativeDir`, to Rollup's watch.":
        "Bağımlılıkları derler ve native kaynakları, yani `nativeDir` yolunu, Rollup'ın izlemesine ekler.",
    'Links the wasm, and emits `crossbind.js`, `crossbind.wasm` and `crossbind.data.txt` as assets of the bundle.':
        "wasm'ı bağlar ve `crossbind.js`, `crossbind.wasm` ve `crossbind.data.txt` dosyalarını bundle'ın varlıkları (asset) olarak üretir.",
    'Plain Rollup has no base path, so the bundle loads them from the site root. It has no dev server either: `rollup -c -w` builds the wasm again when a native file changes, and nothing reloads a page.':
        "Yalın Rollup'ın bir taban yolu yoktur, bu yüzden bundle onları sitenin kökünden yükler. Bir geliştirme sunucusu da yoktur: `rollup -c -w` bir native dosya değiştiğinde wasm'ı yeniden derler, ama hiçbir şey sayfayı yeniden yüklemez.",
    "As an app's page": 'Bir uygulamanın sayfası olarak',
    "For an [app](/guide/apps/), `crossbind build` runs `rollup -c` or `rolldown -c`. Include a Rolldown config file to select Rolldown. If both configs exist, set `page: 'rolldown'` or `page: 'rollup'`. See [Page tool](/reference/cli/app/#tool) for the commands each tool runs.":
        "Bir [uygulama](/guide/apps/) için `crossbind build`, `rollup -c` ya da `rolldown -c` çalıştırır. Rolldown'ı seçmek için bir Rolldown yapılandırma dosyası ekleyin. İki yapılandırma da varsa `page: 'rolldown'` ya da `page: 'rollup'` belirleyin. Her aracın çalıştırdığı komutlar için [Sayfa aracı](/reference/cli/app/#tool) bölümüne bakın.",
    '`crossbind app dev` serves the page and runs the build command again when a file changes. If the build fails, the app keeps showing the last working page.':
        '`crossbind app dev` sayfayı sunar ve bir dosya değiştiğinde derleme komutunu yeniden çalıştırır. Derleme başarısız olursa uygulama çalışan son sayfayı göstermeye devam eder.',
    "The app receives the entire `output.dir` folder or the folder containing `output.file`. Files left over from earlier builds go into the app too. Use a clean folder for the page and keep the app outside it with `outDir: 'release'`.":
        "Uygulama `output.dir` klasörünün tamamını ya da `output.file` dosyasını içeren klasörü alır. Önceki derlemelerden kalan dosyalar da uygulamaya girer. Sayfa için temiz bir klasör kullanın ve `outDir: 'release'` ile uygulamayı onun dışında tutun.",
    Threads: 'İş parçacıkları',
    "A library built with `threading: 'mt'` needs the isolation headers wherever it runs, and Rollup only writes the bundle: the app that uses it sends them ([Threads and workers](/guide/threads/#coop-coep)).":
        "`threading: 'mt'` ile derlenen bir kütüphane çalıştığı her yerde yalıtım başlıklarını gerektirir ve Rollup yalnızca bundle'ı yazar: onları kütüphaneyi kullanan uygulama gönderir ([İş parçacıkları ve worker'lar](/guide/threads/#coop-coep)).",
    'Check it': 'Denetleyin',
    '`npx rollup -c` runs without errors, and `dist/` holds your bundle, `crossbind.js` and `crossbind.wasm`.':
        "`npx rollup -c` hatasız çalışır ve `dist/` klasöründe bundle'ınız, `crossbind.js` ve `crossbind.wasm` bulunur.",
    'With `-w`, editing a `.cpp` file builds again.': '`-w` ile bir `.cpp` dosyasını düzenlemek yeniden derler.',
    'A project that uses the library calls it: `await initNative()`, then the function.':
        'Kütüphaneyi kullanan bir proje onu çağırır: önce `await initNative()`, sonra fonksiyon.',
    Pitfalls: 'Tuzaklar',
    '**Native sources elsewhere.** The watch takes `nativeDir`, `src/native` unless set: sources moved elsewhere need it set, or their edits build nothing.':
        '**Başka bir yerdeki native kaynaklar.** İzleme `nativeDir` yolunu alır, ayarlanmadıysa `src/native`: başka yere taşınan kaynaklar onun ayarlanmasını gerektirir, yoksa düzenlemeleri hiçbir şey derlemez.',
    '**An IIFE or UMD library for Node.** The loader expects standard modules: use `esm` or `cjs`.':
        '**Node için bir IIFE ya da UMD kütüphanesi.** Yükleyici standart modüller bekler: `esm` ya da `cjs` kullanın.',
    '**The glue bundled into the library.** The plugin leaves `/crossbind.js` out, so the project that uses the library loads the built one: do not bundle it.':
        '**Kütüphanenin içine paketlenen yapıştırıcı kod.** Eklenti `/crossbind.js` dosyasını dışarıda bırakır, böylece kütüphaneyi kullanan proje derlenmiş olanı yükler: onu paketlemeyin.',
};
