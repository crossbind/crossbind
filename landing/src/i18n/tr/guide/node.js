// The guide's "Node.js" page (src/guide/pages/node.js) in Turkish, keyed by its English.
export default {
    'Node.js':
        'Node.js',
    'Run C++ in Node.js as WebAssembly or as a native Node-API addon, and import headers directly.':
        "C++ kodunu Node.js'te WebAssembly ya da native bir Node-API eklentisi olarak çalıştırın ve başlık dosyalarını doğrudan içe aktarın.",
    'Node.js runs your C++ two ways: as WebAssembly, one `.wasm` file for every operating system, or as a Node-API addon, native code built for each platform. Both keep the `initNative()` contract, so the same app code runs on either.':
        'Node.js C++ kodunuzu iki yolla çalıştırır: her işletim sistemi için tek bir `.wasm` dosyası olarak WebAssembly ile ya da her platform için derlenen native kod olarak bir Node-API eklentisiyle. İkisi de `initNative()` sözleşmesini korur; böylece aynı uygulama kodu ikisinde de çalışır.',
    'Which one':
        'Hangisi',
    'WebAssembly':
        'WebAssembly',
    'Node-API addon':
        'Node-API eklentisi',
    'Output':
        'Çıktı',
    'one `.wasm` and a loader, for every OS and CPU':
        'her işletim sistemi ve işlemci için tek bir `.wasm` ve bir yükleyici',
    'a `.node` file per platform, and a loader that picks one':
        'platform başına bir `.node` dosyası ve bunlardan birini seçen bir yükleyici',
    'Built on':
        'Nerede derlenir',
    'any machine with Docker':
        "Docker'lı herhangi bir makinede",
    'Linux and Windows addons in Docker on any host, macOS addons on a Mac':
        "Linux ve Windows eklentileri her makinede Docker'da, macOS eklentileri bir Mac'te",
    'Files':
        'Dosyalar',
    '`m.FS` reads and writes the host disk':
        '`m.FS` ana makinenin diskini okur ve yazar',
    'C++ uses the OS directly; there is no `m.FS`':
        'C++ işletim sistemini doğrudan kullanır; `m.FS` yoktur',
    'Threads':
        'İş parçacıkları',
    '`-r mt` runs pthreads, with no setup':
        "`-r mt`, hiçbir kurulum gerektirmeden pthread'leri çalıştırır",
    'one Node environment per process, so no `worker_threads`':
        'süreç başına tek bir Node ortamı, bu yüzden `worker_threads` yok',
    "Take the addon for [Electron](/guide/electron/)'s main process, for native memory or system access, or to use a prebuilt library with nothing to build. It is not automatically faster: some calls are quicker as an addon and some on wasm ([measured](/guide/performance/#speed)), so measure your workload before switching.":
        "[Electron](/guide/electron/) ana süreci için, native bellek ya da sistem erişimi için veya hazır bir kütüphaneyi hiçbir şey derlemeden kullanmak için eklentiyi seçin. Kendiliğinden daha hızlı değildir: bazı çağrılar eklenti olarak, bazıları wasm'da daha hızlıdır ([ölçüldü](/guide/performance/#speed)); bu yüzden geçmeden önce kendi iş yükünüzü ölçün.",
    'Install `crossbind`, point `paths.output` at `dist` and build with `-e node`:':
        '`crossbind` paketini kurun, `paths.output` alanını `dist` klasörüne yöneltin ve `-e node` ile derleyin:',
    'The loader, `dist/my-app-wasm-wasm32-st-release.node.js`, is CommonJS, so `require` and `import` both load it. Calls are synchronous: Node.js runs the module without a worker.':
        "Yükleyici olan `dist/my-app-wasm-wasm32-st-release.node.js` CommonJS'tir; bu yüzden `require` de `import` da onu yükler. Çağrılar eşzamanlıdır: Node.js modülü worker olmadan çalıştırır.",
    "The same build writes `dist/node/wasm.mjs`, which exports every bound name directly: `import { initNative, Native } from '../dist/node/wasm.mjs'`.":
        "Aynı derleme, JavaScript'e açılan her adı doğrudan dışa aktaran `dist/node/wasm.mjs` dosyasını da yazar: `import { initNative, Native } from '../dist/node/wasm.mjs'`.",
    'Import headers directly':
        'Başlık dosyalarını doğrudan içe aktarın',
    'A Node.js app can also import its native code the way a bundler app does: its own header, a library header, a `conan:` header, a `.rs` file or a `cargo:` crate.':
        "Bir Node.js uygulaması native kodunu paketleyici kullanan bir uygulama gibi de içe aktarabilir: kendi başlık dosyasını (header), bir kütüphanenin başlık dosyasını, bir `conan:` başlık dosyasını, bir `.rs` dosyasını ya da bir `cargo:` crate'ini.",
    'While developing, start Node through `crossbind/node/dev`: it builds before the app starts when the native sources, the config or the imports changed. The second line also restarts the app when a file in `src/native` changes:':
        "Geliştirirken Node'u `crossbind/node/dev` üzerinden başlatın: native kaynaklar, yapılandırma ya da içe aktarmalar değiştiyse uygulama başlamadan önce derler. İkinci satır, `src/native` içindeki bir dosya değiştiğinde uygulamayı ayrıca yeniden başlatır:",
    '`crossbind build -e node` finds these imports in your sources, binds them and writes the hooks that serve them, `dist/node/wasm.register.mjs`. A deployed app starts with those and needs no crossbind:':
        "`crossbind build -e node` bu içe aktarmaları kaynaklarınızda bulur, JavaScript'e açar ve onları sunan hook'ları yazar: `dist/node/wasm.register.mjs`. Yayınlanan bir uygulama bunlarla başlar ve crossbind gerektirmez:",
    'An import the build did not see, such as a specifier computed at run time, fails until you build again. `require()` of a header works too; read its names after `initNative()` resolves.':
        'Derlemenin görmediği bir içe aktarma, örneğin çalışma anında hesaplanan bir içe aktarma yolu, yeniden derleyene kadar başarısız olur. Bir başlık dosyasını `require()` ile yüklemek de çalışır; adlarını `initNative()` tamamlandıktan sonra okuyun.',
    'Files and threads':
        'Dosyalar ve iş parçacıkları',
    '`m.FS` is the host filesystem: C++ opens real paths, relative to `process.cwd()`, and `/memfs/` is in memory. Data files a library reads land in `dist/data`; ship them with the loader. Build with `-r mt` for a multithreaded module, which Node runs with no setup; `dist/node/wasm.mjs` covers the single-threaded build only.':
        '`m.FS` ana makinenin dosya sistemidir: C++ gerçek yolları `process.cwd()` klasörüne göre açar, `/memfs/` ise bellektedir. Bir kütüphanenin okuduğu veri dosyaları `dist/data` içine düşer; onları yükleyiciyle birlikte gönderin. Çok iş parçacıklı bir modül için `-r mt` ile derleyin; Node onu hiçbir kurulum olmadan çalıştırır. `dist/node/wasm.mjs` yalnızca tek iş parçacıklı derlemeyi kapsar.',
    'An addon is native code inside the Node process: a `.node` file per platform and architecture, and a CommonJS loader that picks the right one (on Linux, also by C library).':
        "Bir eklenti, Node sürecinin içindeki native koddur: platform ve mimari başına bir `.node` dosyası ve doğrusunu seçen bir CommonJS yükleyicisi (Linux'ta C kütüphanesine göre de).",
    'Prebuilt':
        'Hazır',
    'Each library publishes its addon prebuilt as `@crossbind/extension-<name>-standalone-napi`: no build, no Docker, no crossbind. npm installs only the addon for the machine. These packages need Node.js 22.12 or later.':
        'Her kütüphane eklentisini hazır olarak `@crossbind/extension-<name>-standalone-napi` adıyla yayınlar: derleme yok, Docker yok, crossbind yok. npm yalnızca makineye uygun eklentiyi kurar. Bu paketler Node.js 22.12 ya da sonrasını gerektirir.',
    'Your own addon':
        'Kendi eklentiniz',
    "Build one when the app has C++ of its own. Install the Node-API host next to `crossbind`, keep `output: 'dist'` in the config, and build this machine's platform with `-p host`:":
        "Uygulamanın kendi C++ kodu varsa bir eklenti derleyin. `crossbind` paketinin yanına Node-API host paketini kurun, yapılandırmada `output: 'dist'` değerini koruyun ve bu makinenin platformunu `-p host` ile derleyin:",
    'That writes an addon per architecture (such as `dist/my-app.darwin-arm64.node`), the loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` with every bound name, and library data files in `dist/data`. A library needs its desktop packages, such as `@crossbind/extension-zlib-linux`, which `crossbind add -p` installs; see [Prebuilt libraries](/guide/libraries/).':
        "Bu; mimari başına bir eklenti (örneğin `dist/my-app.darwin-arm64.node`), `dist/my-app.native.cjs` yükleyicisini, JavaScript'e açılan her adı taşıyan `dist/node/napi.mjs` dosyasını ve `dist/data` içinde kütüphane veri dosyalarını yazar. Bir kütüphane, `@crossbind/extension-zlib-linux` gibi masaüstü paketlerine ihtiyaç duyar; bunları `crossbind add -p` kurar. [Hazır kütüphaneler](/guide/libraries/) sayfasına bakın.",
    'The import hooks work the same way: with `@crossbind/core-embind-napi` installed, `crossbind/node/dev` builds the addon instead of the wasm, and a deployed app starts with `--import ./dist/node/napi.register.mjs`.':
        "İçe aktarma hook'ları da aynı şekilde çalışır: `@crossbind/core-embind-napi` kuruluysa `crossbind/node/dev` wasm yerine eklentiyi derler; yayınlanan bir uygulama da `--import ./dist/node/napi.register.mjs` ile başlar.",
    'Platform':
        'Platform',
    'Runs on':
        'Nerede çalışır',
    "a Mac with Xcode's command line tools":
        'Xcode komut satırı araçları kurulu bir Mac',
    'macOS 11 or later':
        'macOS 11 ya da sonrası',
    'any host, in Docker':
        "her makinede, Docker'da",
    'glibc 2.28 or later':
        'glibc 2.28 ya da sonrası',
    'musl 1.2.5 or later (Alpine 3.21 and newer)':
        'musl 1.2.5 ya da sonrası (Alpine 3.21 ve sonrası)',
    'Windows 10 or later':
        'Windows 10 ya da sonrası',
    "`-p host` picks this machine's platform (on Linux, `linux` or `linuxmusl` by its C library); `-p darwin,linux,linuxmusl,win32` builds all four, each for arm64 and x64. A Mac builds its own addons without Docker. To publish addons so npm installs only the one a machine needs, see [Publishing packages](/guide/publishing/#package-types).":
        "`-p host` bu makinenin platformunu seçer (Linux'ta C kütüphanesine göre `linux` ya da `linuxmusl`); `-p darwin,linux,linuxmusl,win32` dördünü de, her birini arm64 ve x64 için derler. Bir Mac kendi eklentilerini Docker olmadan derler. Eklentileri npm her makineye yalnızca gerekenini kuracak şekilde yayınlamak için [Paket yayınlama](/guide/publishing/#package-types) sayfasına bakın.",
    'Limits':
        'Sınırlar',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker; `initNative()` there rejects with an error.':
        "**Süreç başına tek bir Node ortamı.** Eklenti bir `worker_threads` worker'ında yeniden yüklenemez; orada `initNative()` bir hatayla reddedilir.",
    '**A Linux addon loads only on the C library it was built for.** Ship both `linux` and `linuxmusl` when the app may run on Alpine; the loader picks between them.':
        "**Bir Linux eklentisi yalnızca derlendiği C kütüphanesinde yüklenir.** Uygulama Alpine'de çalışabilecekse hem `linux` hem `linuxmusl` gönderin; yükleyici aralarından seçer.",
    '**The browser build does not run in Node.** A `-e browser` loader is built for the web only; build with `-e node`.':
        "**Tarayıcı derlemesi Node'da çalışmaz.** Bir `-e browser` yükleyicisi yalnızca web için derlenir; `-e node` ile derleyin.",
    'Complete apps: {wasm}, {native} and {standalone}. Each is also a template: `{create} my-app Backend Node.js WebAssembly`, with `Node-API` or `Standalone` as the last word.':
        'Eksiksiz uygulamalar: {wasm}, {native} ve {standalone}. Her biri aynı zamanda bir şablondur: `{create} my-app Backend Node.js WebAssembly`; son kelime yerine `Node-API` ya da `Standalone` da yazılabilir.',
};
