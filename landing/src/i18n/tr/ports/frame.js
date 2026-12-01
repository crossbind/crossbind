// The Libraries page (src/ports/pages.js) and the frame every library's page shares, its install tabs
// (src/ports/platforms.js) and target labels (src/ports/catalog.js), in Turkish, keyed by the English.
export default {
    '`wasm32`, single-threaded and multi-threaded': '`wasm32`, tek ve çok iş parçacıklı',
    '`arm64-v8a` devices and the `x86_64` emulator': '`arm64-v8a` cihazlar ve `x86_64` emülatörü',
    '`arm64` devices and simulators': '`arm64` cihazlar ve simülatörler',
    macOS: 'macOS',
    '`arm64` and `x64`, macOS 11 or later': '`arm64` ve `x64`, macOS 11 ya da sonrası',
    Linux: 'Linux',
    '`x64` and `arm64`, glibc 2.28 or later': '`x64` ve `arm64`, glibc 2.28 ya da sonrası',
    'Linux (musl)': 'Linux (musl)',
    '`x64` and `arm64`, musl 1.2.5 or later': '`x64` ve `arm64`, musl 1.2.5 ya da sonrası',
    Windows: 'Windows',
    '`x64` and `arm64`, Windows 10 or later': '`x64` ve `arm64`, Windows 10 ya da sonrası',
    '`wasm32-wasip3`, single-threaded': '`wasm32-wasip3`, tek iş parçacıklı',
    'Built for': 'Derlendiği hedefler',
    'Runs in browsers; Node.js and edge runtimes use the same package. Built for {builds}.':
        'Tarayıcılarda çalışır; Node.js ve edge çalışma ortamları da aynı paketi kullanır. Derlendiği hedefler: {builds}.',
    'crossbind itself comes with your bundler plugin; [Bundler plugins]({href}) has Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js.':
        "crossbind'ın kendisi paketleyici eklentinizle gelir; [Paketleyici eklentileri]({href}) sayfasında Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun ve Next.js var.",
    'Prebuilt addon': 'Hazır eklenti',
    'The prebuilt package needs no build: npm installs the addon of the machine, and every binding is an export.':
        'Hazır paket derleme istemez: npm makinenin eklentisini kurar ve her binding bir dışa aktarımdır.',
    'The `-wasm` package runs in Node.js too, as one file for every platform and with no native build. Start Node through crossbind, and it builds whenever the native imports change.':
        "`-wasm` paketi Node.js'te de her platform için tek bir dosya olarak ve native derleme olmadan çalışır. Node'u crossbind üzerinden başlatın; native içe aktarmalar değiştikçe derler.",
    '[Node.js]({href}#wasm) has the build a deployed app starts with.':
        'Yayına alınmış bir uygulamanın başladığı derleme [Node.js]({href}#wasm) sayfasında.',
    'With C++ of your own': 'Kendi C++ kodunuzla',
    'Build the addon': 'Eklentiyi derleyin',
    'Your own headers and the library build into one addon. Install the platform packages you ship; the addon and its loader, `dist/<name>.native.cjs`, land in `dist`.':
        'Kendi başlık dosyalarınız ve kütüphane tek bir eklentide derlenir. Dağıttığınız platform paketlerini kurun; eklenti ve yükleyicisi `dist/<name>.native.cjs`, `dist` klasörüne yazılır.',
    "`-p host` builds this machine's platform. [Node.js]({href}#addon) has the whole flow.":
        '`-p host` bu makinenin platformunu derler. Akışın tamamı [Node.js]({href}#addon) sayfasında.',
    'Cloudflare Workers, and the edge runtimes that follow their model, run the `-wasm` package single-threaded, with no Worker and no OPFS. A Worker has no bundler plugin, so it reaches {name} through a header of your own in `src/native`.':
        "Cloudflare Workers ve onun modelini izleyen edge çalışma ortamları `-wasm` paketini tek iş parçacıklı olarak, worker ve OPFS olmadan çalıştırır. Bir Cloudflare Worker'ın paketleyici eklentisi yoktur; bu yüzden {name} kütüphanesine `src/native` içindeki kendi başlık dosyanız üzerinden ulaşır.",
    "A free Worker gets 10 ms of CPU a request, and every plan caps a Worker's size: check the library's `.wasm` against yours. [Edge]({href}#cloudflare-workers) has the rest.":
        "Ücretsiz bir Worker istek başına 10 ms CPU alır ve her plan bir Worker'ın boyutunu sınırlar: kütüphanenin `.wasm` dosyasını kendi sınırınızla karşılaştırın. Gerisi [Edge]({href}#cloudflare-workers) sayfasında.",
    'WASI 0.3': 'WASI 0.3',
    'Spin, wasmCloud and `wasmtime serve` run an HTTP component, one that exports `wasi:http/handler`: a handler of your own in `src/native`, with {name} from the `-wasi` package linked in.':
        'Spin, wasmCloud ve `wasmtime serve`, `wasi:http/handler` dışa aktaran bir HTTP bileşeni çalıştırır: `src/native` içinde, `-wasi` paketinden gelen {name} kütüphanesinin bağlandığı kendi işleyiciniz.',
    'The handler gets each request with its whole body. [Edge]({href}#http) has what it does and does not do yet.':
        'İşleyici her isteği gövdesinin tamamıyla alır. Neyi yapıp neyi henüz yapmadığı [Edge]({href}#http) sayfasında.',
    "Electron's main process loads the same Node-API addon as Node.js, with no rebuild for each Electron version. Load it there and hand the window its results over IPC; the window has no Node.js.":
        "Electron'un ana süreci, Node.js ile aynı Node-API eklentisini her Electron sürümü için yeniden derlemeden yükler. Onu orada yükleyin ve sonuçları pencereye IPC üzerinden verin; pencerede Node.js yoktur.",
    "A packaged app keeps the addon and its data outside the asar archive, where native code can read them: `asarUnpack: ['node_modules/@crossbind/**']` in electron-builder. [Electron]({href}) has the whole setup.":
        "Paketlenmiş bir uygulama, eklentiyi ve verilerini native kodun okuyabileceği asar arşivinin dışında tutar: electron-builder'da `asarUnpack: ['node_modules/@crossbind/**']`. Kurulumun tamamı [Electron]({href}) sayfasında.",
    'Built for {platform} {builds}.': '{platform} için derlenir: {builds}.',
    'Built for {platform} {builds}, and {other} {otherBuilds}.':
        '{platform} için derlenir: {builds}; {other} için de: {otherBuilds}.',
    'The whole flow, Expo included, is on the [React Native]({href}) page.':
        'Expo dahil akışın tamamı [React Native]({href}) sayfasında.',
    "Run {name}'s own command-line tools as they are, or build a program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.":
        '{name} kütüphanesinin kendi komut satırı araçlarını olduğu gibi çalıştırın ya da kendi programınızı derleyin: `src/native` içinde `main(int, char**)`, bağımlılık olarak {name}, native program ya da WASI komutu olarak derlenmiş.',
    'A program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.':
        'Kendi programınız: `src/native` içinde `main(int, char**)`, bağımlılık olarak {name}, native program ya da WASI komutu olarak derlenmiş.',
    'Prebuilt tools': 'Hazır araçlar',
    'One upstream command ships as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        'Bir upstream komutu, `wasm32-wasip3` için derlenmiş npm programı olarak gelir. `PATH` üzerinde `wasmtime` ister, derleyici istemez; bkz. [Programlar]({href}#tools).',
    '{count} upstream commands ship as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        '{count} upstream komutu, `wasm32-wasip3` için derlenmiş npm programları olarak gelir. `PATH` üzerinde `wasmtime` ister, derleyici istemez; bkz. [Programlar]({href}#tools).',
    'All {count} commands': 'Tüm {count} komut',
    "`-p host` builds this machine's platform, `-p linux,linuxmusl,darwin,win32` all four; the musl executable is fully static.":
        '`-p host` bu makinenin platformunu, `-p linux,linuxmusl,darwin,win32` dördünü birden derler; musl programı tamamen statiktir.',
    '[The command-line tool under Examples](#{id}) is a whole program built this way.':
        '[Örnekler altındaki komut satırı aracı](#{id}) bu yolla derlenmiş eksiksiz bir programdır.',
    'With your own build system': 'Kendi derleme sisteminizle',
    'Each platform package ships headers, static archives and pkg-config files under `dist/prebuilt/<platform>-<arch>-mt-release`: put its `lib/pkgconfig` on `PKG_CONFIG_PATH`, or the tree on `CMAKE_PREFIX_PATH` where upstream installs CMake configs. A C++ library, and anything that links one, needs clang with `-stdlib=libc++`. [Executables]({href}#archives) has the rules.':
        'Her platform paketi başlık dosyalarını, statik arşivleri ve pkg-config dosyalarını `dist/prebuilt/<platform>-<arch>-mt-release` altında getirir: `lib/pkgconfig` klasörünü `PKG_CONFIG_PATH` üzerine, upstream CMake yapılandırmaları kuruyorsa ağacı `CMAKE_PREFIX_PATH` üzerine koyun. Bir C++ kütüphanesi ve onu bağlayan her şey `-stdlib=libc++` ile clang ister. Kurallar [Programlar]({href}#archives) sayfasında.',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file. The last is a whole C++ program, built for WASI.":
        'Her biri küçük bir C++ başlık dosyası ve onu çağıran JavaScript; site derlenirken yazdırdıklarıyla birlikte. **Yalnızca JavaScript** sekmesi aynısını {name} kütüphanesinin kendi başlık dosyalarıyla, C++ dosyası olmadan yapar. Sonuncusu WASI için derlenmiş eksiksiz bir C++ programıdır.',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file.":
        'Her biri küçük bir C++ başlık dosyası ve onu çağıran JavaScript; site derlenirken yazdırdıklarıyla birlikte. **Yalnızca JavaScript** sekmesi aynısını {name} kütüphanesinin kendi başlık dosyalarıyla, C++ dosyası olmadan yapar.',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The last is a whole C++ program, built for WASI.':
        'Her biri küçük bir C++ başlık dosyası ve onu çağıran JavaScript; site derlenirken yazdırdıklarıyla birlikte. Sonuncusu WASI için derlenmiş eksiksiz bir C++ programıdır.',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built.':
        'Her biri küçük bir C++ başlık dosyası ve onu çağıran JavaScript; site derlenirken yazdırdıklarıyla birlikte.',
    'Setup for the JavaScript only examples': 'Yalnızca JavaScript örnekleri için kurulum',
    'Imported straight from JavaScript, the headers need this configuration today; its comments say why.':
        "Doğrudan JavaScript'ten içe aktarılan başlık dosyalarının bugün bu yapılandırmaya ihtiyacı var; nedenini yorumları söylüyor.",
    '{summary}. Prebuilt for {targets}.': '{summary}. Hazır derlendiği hedefler: {targets}.',
    'no published target yet': 'henüz yayımlanmış hedef yok',
    '{summary}.': '{summary}.',
    'Port recipe': 'Port tarifi',
    'Upstream source': 'Upstream kaynağı',
    'Web and Node.js': 'Web ve Node.js',
    'WASI library': 'WASI kütüphanesi',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {targets} and {last}.':
        'Her biri sabitlenmiş upstream kaynağından derlenmiş ve {targets} ve {last} için yayımlanmış hazır C ve C++ kütüphaneleri.',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {last}.':
        'Her biri sabitlenmiş upstream kaynağından derlenmiş ve {last} için yayımlanmış hazır C ve C++ kütüphaneleri.',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source.':
        'Her biri sabitlenmiş upstream kaynağından derlenmiş hazır C ve C++ kütüphaneleri.',
    '{libraries} C and C++ libraries prebuilt for the web, Node.js, iOS, Android and WASI, plus the command-line tools of {tools} of them as npm executables.':
        'Web, Node.js, iOS, Android ve WASI için önceden derlenmiş {libraries} C ve C++ kütüphanesi; ayrıca {tools} tanesinin komut satırı araçları npm programları olarak.',
    '{count} of them also ship their command-line tools as npm executables that run on wasmtime; see [Executables]({href}#tools).':
        '{count} tanesi komut satırı araçlarını da wasmtime üzerinde çalışan npm programları olarak getirir; bkz. [Programlar]({href}#tools).',
};
