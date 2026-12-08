// The guide's "Quick start" page (src/guide/pages/quick-start.js) in Turkish, keyed by its English.
export default {
    'Quick start':
        'Hızlı başlangıç',
    'Prerequisites, a new project or an existing one, and your first call into C++.':
        "Ön koşullar, yeni ya da mevcut bir proje ve C++'a ilk çağrınız.",
    "Scaffold a new project, or add crossbind to an app you already have. Either way you end up with `crossbind()` in your bundler's config, a `crossbind.config.js` and a header you import from JavaScript.":
        "Yeni bir proje oluşturun ya da crossbind'ı mevcut bir uygulamanıza ekleyin. İki yolda da sonunda paketleyicinizin yapılandırmasında `crossbind()`, bir `crossbind.config.js` ve JavaScript'ten içe aktardığınız bir başlık dosyası (header) olur.",
    'Rather try it first?':
        'Önce denemek mi istersiniz?',
    'The [tutorial](/tutorial/) runs in your browser with nothing to install: short steps from a first function to Rust and packages.':
        "[Öğretici](/tutorial/) hiçbir şey kurmadan tarayıcınızda çalışır: ilk fonksiyondan Rust'a ve paketlere uzanan kısa adımlar.",
    'Prerequisites':
        'Ön koşullar',
    'The toolchains come as Docker images, so you need little on your machine:':
        'Araç zincirleri Docker imajları olarak gelir, bu yüzden makinenizde az şeye ihtiyacınız olur:',
    '**Docker**, for the WebAssembly, WASI and Android toolchains. The first build pulls the images. Without Docker, [Remote builds](/guide/remote-builds/) run them on another machine.':
        '**Docker**: WebAssembly, WASI ve Android araç zincirleri için. İlk derleme imajları indirir. Docker olmadan [Uzak derlemeler](/guide/remote-builds/) bunları başka bir makinede çalıştırır.',
    '**Node.js 24.20+**.':
        '**Node.js 24.20+**.',
    '**CMake 3.28+**, for mobile only.':
        '**CMake 3.28+**: yalnızca mobil için.',
    '**Xcode** and **CocoaPods**, for iOS only, on a Mac. Xcode must find Node.js; see [React Native](/guide/react-native/#ios).':
        "**Xcode** ve **CocoaPods**: yalnızca iOS için, bir Mac'te. Xcode'un Node.js'i bulabilmesi gerekir; [React Native](/guide/react-native/#ios) sayfasına bakın.",
    '**A Rust toolchain** (`cargo` and the platform targets), only for Rust on iOS or macOS, or with `RUNNER=LOCAL`. Other builds run cargo in the image. See [Rust](/guide/rust/).':
        "**Bir Rust araç zinciri** (`cargo` ve platform hedefleri): yalnızca iOS ya da macOS'ta Rust için veya `RUNNER=LOCAL` ile. Diğer derlemeler cargo'yu imajın içinde çalıştırır. [Rust](/guide/rust/) sayfasına bakın.",
    '**wasmtime**, only to run WASI output and the prebuilt `-standalone-wasi` tools.':
        '**wasmtime**: yalnızca WASI çıktısını ve hazır `-standalone-wasi` araçlarını çalıştırmak için.',
    'Set it up with a coding agent':
        'Bir kodlama ajanıyla kurun',
    'Using a coding agent such as Claude Code, Codex, Cursor or Copilot? Paste this line into it. The agent installs the crossbind skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        "Claude Code, Codex, Cursor ya da Copilot gibi bir kodlama ajanı mı kullanıyorsunuz? Bu satırı ona yapıştırın. Ajan [bu talimatları](/agent/prompt.md) izleyerek crossbind skill'ini kurar, crossbind'ı projeye ekler ve JavaScript'ten bir çağrıyı dener.",
    'Prefer to do it yourself? Keep going.':
        'Kendiniz mi yapmak istersiniz? Devam edin.',
    'A new project':
        'Yeni bir proje',
    'The scaffolder sets up the bundler with `crossbind()` and a starter `crossbind.config.js`. Answer the prompts; if unsure, pick Web, React and Vite. For a desktop or mobile app, pick Desktop and App, then follow [Apps](/guide/apps/).':
        "Proje oluşturucu, paketleyiciyi `crossbind()` ve başlangıç için bir `crossbind.config.js` ile kurar. Soruları yanıtlayın; emin değilseniz Web, React ve Vite'ı seçin. Masaüstü ya da mobil bir uygulama için Desktop ve App'i seçin, sonra [Uygulamalar](/guide/apps/) sayfasını izleyin.",
    'Arguments answer the prompts in order, for CI and scripts:':
        'Argümanlar soruları sırayla yanıtlar; CI ve betikler için:',
    'Then install, start the dev server, and skip to [your first call](#first-call).':
        'Sonra bağımlılıkları kurun, geliştirme sunucusunu başlatın ve doğrudan [ilk çağrınıza](#first-call) geçin.',
    'An existing project':
        'Mevcut bir proje',
    "Install crossbind and add `crossbind()` to your bundler's plugins. Vite is shown here; Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js are on [Bundler plugins](/guide/bundler-plugins/), Metro on [React Native](/guide/react-native/#metro).":
        "crossbind'ı kurun ve paketleyicinizin eklentilerine `crossbind()` ekleyin. Burada Vite gösteriliyor; Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun ve Next.js [Paketleyici eklentileri](/guide/bundler-plugins/) sayfasında, Metro ise [React Native](/guide/react-native/#metro) sayfasında.",
    'Versions on this page':
        'Bu sayfadaki sürümler',
    'Install commands here follow the npm `{tag}` tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        "Buradaki kurulum komutları npm'deki `{tag}` etiketini izler. Bu sayfa derlendiğinde bu, `{brand}@{release}` ([sürüm notları]({changelog})) ve `create-crossbind@{creator}` demekti. Aynı sürümleri daha sonra kurmak için onları sabitleyin:",
    '`crossbind()` reads `crossbind.config.js` from your project root. The minimal one sets `paths.config`, which every other path resolves from:':
        '`crossbind()`, `crossbind.config.js` dosyasını proje kökünüzden okur. En küçük yapılandırma yalnızca `paths.config` alanını belirler; diğer bütün yollar ona göre çözülür:',
    'Everything else it takes: [Configuration](/guide/configuration/).':
        'Alabileceği diğer her şey: [Yapılandırma](/guide/configuration/).',
    'Your first call':
        'İlk çağrınız',
    'C++ lives in `src/native`. Declare the class in a header: the binder reads only headers.':
        'C++ kodu `src/native` içinde durur. Sınıfı bir başlık dosyasında bildirin: binding üreticisi yalnızca başlık dosyalarını okur.',
    'Import the header from your app and call it. The header module exports `initNative()`; one call starts every native module you imported. In a browser the module runs in a Web Worker by default, so each call returns a promise.':
        "Başlık dosyasını uygulamanızdan içe aktarın ve çağırın. Başlık dosyası modülü `initNative()` fonksiyonunu dışa aktarır; tek bir çağrı, içe aktardığınız bütün native modülleri başlatır. Tarayıcıda modül varsayılan olarak bir Web Worker'da çalışır, bu yüzden her çağrı bir promise döndürür.",
    'First build':
        'İlk derleme',
    'The first `npm run dev` compiles in Docker and takes a while. Later builds reuse the cache, and editing the header reloads the page.':
        "İlk `npm run dev` Docker'da derler ve biraz sürer. Sonraki derlemeler önbelleği kullanır; başlık dosyasını düzenlemek sayfayı yeniden yükler.",
    'Build for production':
        'Canlı ortam için derleme',
    "Your bundler's build compiles a release build through `crossbind()`.":
        'Paketleyicinizin derlemesi, `crossbind()` üzerinden bir release derlemesi üretir.',
    'Building for another platform? Each one has its own page: [Node.js](/guide/node/), [Edge](/guide/edge/), [Electron](/guide/electron/), [Apps](/guide/apps/), [React Native](/guide/react-native/) and [Executables](/guide/executables/).':
        'Başka bir platform için mi derliyorsunuz? Her birinin kendi sayfası var: [Node.js](/guide/node/), [Edge](/guide/edge/), [Electron](/guide/electron/), [Uygulamalar](/guide/apps/), [React Native](/guide/react-native/) ve [Programlar](/guide/executables/).',
    'Where to next':
        'Sırada ne var',
    '[C++](/guide/bindings/): what binds, and the C++ and JavaScript types.':
        "[C++](/guide/bindings/): neyin JavaScript'e açıldığı, C++ ve JavaScript tipleri.",
    '[Prebuilt libraries](/guide/libraries/): use a prebuilt library instead of compiling one.':
        '[Hazır kütüphaneler](/guide/libraries/): bir kütüphaneyi derlemek yerine hazırını kullanın.',
    '[Files](/guide/filesystem/): where files live in the browser, in Node.js and on the edge.':
        "[Dosyalar](/guide/filesystem/): dosyaların tarayıcıda, Node.js'te ve edge'de nerede durduğu.",
    '[Troubleshooting](/guide/troubleshooting/): when the first build fails.':
        '[Sorun giderme](/guide/troubleshooting/): ilk derleme başarısız olduğunda.',
    'Install commands here follow the default npm tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        "Buradaki kurulum komutları npm'nin varsayılan etiketini izler. Bu sayfa derlendiğinde bu, `{brand}@{release}` ([sürüm notları]({changelog})) ve `create-crossbind@{creator}` demekti. Aynı sürümleri daha sonra kurmak için onları sabitleyin:",
};
