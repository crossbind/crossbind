// The Integrations page of the guide (src/guide/pages/integrations.js) in Turkish, keyed by its English: its rows and what search reads.
export default {
    Integrations: 'Entegrasyonlar',
    'The bundlers, mobile and desktop frameworks, runtimes and package registries crossbind works with, each opening its setup.':
        "crossbind'ın birlikte çalıştığı paketleyiciler, mobil ve masaüstü framework'leri, çalışma ortamları ve paket kayıt depoları; her biri kendi kurulumunu açar.",
    'The tools crossbind works with, from the bundler in your project to the registry your native code comes from.':
        "crossbind'ın birlikte çalıştığı araçlar: projenizdeki paketleyiciden (bundler) native kodunuzun geldiği kayıt deposuna kadar.",
    Bundlers: 'Paketleyiciler',
    'Saving a native file rebuilds the wasm and reloads the page':
        "Bir native dosyayı kaydetmek wasm'ı yeniden derler ve sayfayı yeniden yükler",
    "crossbind() in its plugins, which adds the loader's rule and the dev server's headers":
        'Eklentilerinde crossbind(); yükleyicinin kuralını ve geliştirme sunucusunun başlıklarını ekler',
    "The same crossbind(), through Rspack's Webpack-compatible API":
        "Aynı crossbind(), Rspack'in Webpack uyumlu API'si üzerinden",
    "crossbind() in Rsbuild's plugins, with its dev server's middleware and headers":
        "Rsbuild'in eklentilerinde crossbind(), geliştirme sunucusunun middleware'i ve başlıklarıyla birlikte",
    'crossbind() in a plain Rollup or Rolldown build': 'Düz bir Rollup ya da Rolldown derlemesinde crossbind()',
    "crossbind() in esbuild's plugins, the glue written beside the build":
        "esbuild'in eklentilerinde crossbind(); yapıştırıcı kod derlemenin yanına yazılır",
    "The same crossbind() in Bun.build's plugins": "Bun.build'in eklentilerinde aynı crossbind()",
    'crossbind(nextConfig) around its config, under Turbopack or webpack':
        'Yapılandırmasını saran crossbind(nextConfig), Turbopack ya da webpack altında',
    'Turns header, `.i` and `.rs` imports into modules while Metro bundles':
        'Metro paketlerken başlık dosyası, `.i` ve `.rs` içe aktarmalarını modüllere dönüştürür',
    'The CLI builds a loader and its wasm for a classic script tag':
        "CLI, klasik bir script etiketi için bir yükleyici ve onun wasm'ını derler",
    'Mobile and desktop': 'Mobil ve masaüstü',
    'Your C++ runs as native code on iOS and Android, called over JSI':
        "C++ kodunuz iOS ve Android'de native kod olarak çalışır, JSI üzerinden çağrılır",
    'The same packages and a config plugin, in a development build, as Expo Go cannot load C++':
        'Aynı paketler ve bir yapılandırma eklentisi, bir geliştirme derlemesinde; Expo Go C++ yükleyemediği için',
    'The main process loads your C++ as a Node-API addon':
        'Ana süreç C++ kodunuzu bir Node-API eklentisi olarak yükler',
    Runtimes: 'Çalışma ortamları',
    'WebAssembly, or a Node-API addon for native memory and system access':
        'WebAssembly ya da native bellek ve sistem erişimi için bir Node-API eklentisi',
    'The Worker imports the loader and its wasm, and Wrangler bundles both':
        "Worker yükleyiciyi ve onun wasm'ını içe aktarır, Wrangler da ikisini paketler",
    'Runs C and C++ built as a WASI command, and serves a WASI HTTP component':
        'WASI komutu olarak derlenmiş C ve C++ kodunu çalıştırır ve bir WASI HTTP bileşenini sunar',
    'Serves the same WASI HTTP component with `spin up`': 'Aynı WASI HTTP bileşenini `spin up` ile sunar',
    'Serves the same WASI HTTP component with `wash dev`': 'Aynı WASI HTTP bileşenini `wash dev` ile sunar',
    'Package registries': 'Paket kayıt depoları',
    'The crossbind ports: {count} C and C++ libraries, prebuilt from pinned upstream sources':
        'crossbind portları: sabitlenmiş upstream kaynaklarından önceden derlenmiş {count} C ve C++ kütüphanesi',
    'Crates declared in `cargo({ … })` and imported with `cargo:`':
        "`cargo({ … })` içinde bildirilen ve `cargo:` ile içe aktarılan crate'ler",
    'Packages declared in `conan({ … })`, built from source for each target':
        '`conan({ … })` içinde bildirilen, her hedef için kaynaktan derlenen paketler',
    'Coding agents': 'Kodlama ajanları',
    'Teaches a coding agent to check the fit, pick the integration and verify the build':
        'Bir kodlama ajanına uygunluğu denetlemeyi, entegrasyonu seçmeyi ve derlemeyi doğrulamayı öğretir',
    '[{name}]({href}): {summary}': '[{name}]({href}): {summary}',
    Vite: 'Vite',
    Webpack: 'Webpack',
    Rspack: 'Rspack',
    Rsbuild: 'Rsbuild',
    Rollup: 'Rollup',
    esbuild: 'esbuild',
    Bun: 'Bun',
    'Next.js': 'Next.js',
    Metro: 'Metro',
    'No bundler': 'Paketleyici olmadan',
    'React Native': 'React Native',
    Expo: 'Expo',
    Electron: 'Electron',
    'Node.js': 'Node.js',
    'Cloudflare Workers': 'Cloudflare Workers',
    wasmtime: 'wasmtime',
    Spin: 'Spin',
    wasmCloud: 'wasmCloud',
    npm: 'npm',
    'crates.io': 'crates.io',
    ConanCenter: 'ConanCenter',
    'crossbind skill': 'crossbind skill',
    'A bundler with no plugin here can still drive the build: [Another bundler](/guide/bundler-plugins/#own-plugin) lists the functions a plugin calls. For anything else, ask in [Discussions](https://github.com/crossbind/crossbind/discussions).':
        'Burada eklentisi olmayan bir paketleyici de derlemeyi yürütebilir: [Başka bir paketleyici](/guide/bundler-plugins/#own-plugin) bir eklentinin çağırdığı fonksiyonları listeler. Başka her şey için [Discussions](https://github.com/crossbind/crossbind/discussions) bölümünde sorun.',
};
