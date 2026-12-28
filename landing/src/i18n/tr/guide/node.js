// The guide's "Node.js" page (src/guide/pages/node.js) in Turkish, keyed by its English.
export default {
    "Bun and Deno":
        "Bun ve Deno",
    "After building the addon, preload the generated hooks to import headers and Rust modules. This example uses an Apple silicon Mac. Give Deno FFI access only to the `.node` file for your machine.":
        "Eklentiyi derledikten sonra başlık dosyalarını ve Rust modüllerini içe aktarmak için üretilen kancaları önceden yükleyin. Bu örnekte Apple çipli bir Mac kullanılıyor. Deno’ya yalnızca makinenize uygun `.node` dosyası için FFI izni verin.",
    'With an existing addon, use `prebuilt` for [Lambda](/reference/config/crossbind-config/#lambda) or [Vercel](/reference/config/crossbind-config/#vercel). Existing imports from `@crossbind/extension-node-addon/functions` still work.':
        'Mevcut bir eklentiyi [Lambda](/reference/config/crossbind-config/#lambda) veya [Vercel](/reference/config/crossbind-config/#vercel) için paketlerken `prebuilt` kullanın. `@crossbind/extension-node-addon/functions` üzerinden yapılan içe aktarımlar çalışmaya devam eder.',
    "Run `crossbind doctor` to check the handler and its imports. Lambda also needs `zip` on `PATH`.":
        "İşleyiciyi ve içe aktardığı modülleri denetlemek için `crossbind doctor` çalıştırın. Lambda için `zip` de `PATH` üzerinde bulunmalıdır.",
    "Lambda and Vercel functions":
        "Lambda ve Vercel işlevleri",
    "Build a Node.js 24 function for Linux with glibc. For each architecture, `crossbind build -b release` writes a Lambda ZIP and a Vercel directory. Choose the files for the CPU that runs the function.":
        "glibc kullanan Linux için bir Node.js 24 işlevi derleyin. `crossbind build -b release` her mimari için bir Lambda ZIP dosyası ve bir Vercel dizini oluşturur. İşlevi çalıştıracak işlemciye uygun dosyaları seçin.",
    'Export `handler` from `index.mjs` for Lambda and a default HTTP handler from `serve.mjs` for Vercel. Import local headers and Rust files as usual. Check [which dependencies the build can bundle](/reference/config/crossbind-config/#function-dependencies).':
        'Lambda için `index.mjs` dosyasından `handler` işlevini, Vercel için `serve.mjs` dosyasından varsayılan HTTP işleyicisini dışa aktarın. Yerel başlıkları ve Rust dosyalarını her zamanki gibi içe aktarın. [Derlemenin hangi bağımlılıkları paketleyebildiğini](/reference/config/crossbind-config/#function-dependencies) kontrol edin.',
    "For a package that loads files at runtime, declare it as a dependency and list each required file relative to its installed directory. The build includes its `package.json` and replaces `{arch}` with `arm64` or `x64`. Supply a Linux glibc Node-API binary for each CPU. `import(name)` in the handler accepts only listed package names.":
        "Çalışma zamanında dosya yükleyen bir paketi bağımlılık olarak tanımlayın. Gereken her dosyanın yolunu paketin kurulu olduğu dizine göre belirtin. Derleme, paketin `package.json` dosyasını içerir ve `{arch}` yerine `arm64` veya `x64` yazar. Her işlemci mimarisi için glibc kullanan Linux’a uygun bir Node-API ikili dosyası sağlayın. İşleyicideki `import(name)` çağrısı yalnızca listedeki paket adlarını kabul eder.",
    "The build creates the files locally. It does not deploy them.":
        "Derleme dosyaları yerel olarak oluşturur. Bunları sunucuya yüklemez.",
    'Node.js': 'Node.js',
    'Run C++ in Node.js as WebAssembly or as a native Node-API addon, and import headers directly.':
        "C++ kodunu Node.js'te WebAssembly ya da native bir Node-API eklentisi olarak çalıştırın ve başlık dosyalarını doğrudan içe aktarın.",
    'Node.js runs your C++ two ways: as WebAssembly, one `.wasm` file for every operating system, or as a Node-API addon, native code built for each platform. Both keep the `initNative()` contract, so the same app code runs on either.':
        'Node.js C++ kodunuzu iki yolla çalıştırır: her işletim sistemi için tek bir `.wasm` dosyası olarak WebAssembly ile ya da her platform için derlenen native kod olarak bir Node-API eklentisiyle. İkisi de `initNative()` sözleşmesini korur; böylece aynı uygulama kodu ikisinde de çalışır.',
    'Which one': 'Hangisi',
    WebAssembly: 'WebAssembly',
    'Node-API addon': 'Node-API eklentisi',
    'one `.wasm` and a loader, for every OS and CPU':
        'her işletim sistemi ve işlemci için tek bir `.wasm` ve bir yükleyici',
    'a `.node` file per platform, and a loader that picks one':
        'platform başına bir `.node` dosyası ve bunlardan birini seçen bir yükleyici',
    'Built on': 'Nerede derlenir',
    'any machine with Docker': "Docker'lı herhangi bir makinede",
    'Linux and Windows addons in Docker on any host, macOS addons on a Mac':
        "Linux ve Windows eklentileri her makinede Docker'da, macOS eklentileri bir Mac'te",
    '`m.FS` reads and writes the host disk': '`m.FS` ana makinenin diskini okur ve yazar',
    'C++ uses the OS directly; there is no `m.FS`': 'C++ işletim sistemini doğrudan kullanır; `m.FS` yoktur',
    Threads: 'İş parçacıkları',
    '`-t mt` runs pthreads, with no setup': "`-t mt`, hiçbir kurulum gerektirmeden pthread'leri çalıştırır",
    'one Node environment per process, so no `worker_threads`':
        'süreç başına tek bir Node ortamı, bu yüzden `worker_threads` yok',
    "Take the addon for [Electron](/guide/electron/)'s main process, for native memory or system access, or to use a prebuilt library with nothing to build. It is not automatically faster: some calls are quicker as an addon and some on wasm ([measured](/guide/performance/#speed)), so measure your workload before switching.":
        "[Electron](/guide/electron/) ana süreci için, native bellek ya da sistem erişimi için veya hazır bir kütüphaneyi hiçbir şey derlemeden kullanmak için eklentiyi seçin. Kendiliğinden daha hızlı değildir: bazı çağrılar eklenti olarak, bazıları wasm'da daha hızlıdır ([ölçüldü](/guide/performance/#speed)); bu yüzden geçmeden önce kendi iş yükünüzü ölçün.",
    'Install `crossbind`, point `outDir` at `dist` and build with `-o node`:':
        '`crossbind` paketini kurun, `outDir` alanını `dist` klasörüne yöneltin ve `-o node` ile derleyin:',
    'The loader, `dist/my-app-wasm-wasm32-st-release.node.js`, is CommonJS, so `require` and `import` both load it. Calls are synchronous: Node.js runs the module without a worker. In a module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) they return promises.':
        "Yükleyici olan `dist/my-app-wasm-wasm32-st-release.node.js` CommonJS'tir; bu yüzden `require` de `import` da onu yükler. Çağrılar eşzamanlıdır: Node.js modülü worker olmadan çalıştırır. [`-sJSPI`](/reference/bindings/cpp/#jspi) ile bağlanan bir modülde promise döndürürler.",
    "The same build writes `dist/node/wasm.mjs`, which exports every bound name directly: `import { initNative, Native } from '../dist/node/wasm.mjs'`.":
        "Aynı derleme, JavaScript'e açılan her adı doğrudan dışa aktaran `dist/node/wasm.mjs` dosyasını da yazar: `import { initNative, Native } from '../dist/node/wasm.mjs'`.",
    'Import headers directly': 'Başlık dosyalarını doğrudan içe aktarın',
    'A Node.js app can also import its native code the way a bundler app does: its own header, a library header, a `conan:` header, a `.rs` file or a `cargo:` crate.':
        "Bir Node.js uygulaması native kodunu paketleyici kullanan bir uygulama gibi de içe aktarabilir: kendi başlık dosyasını (header), bir kütüphanenin başlık dosyasını, bir `conan:` başlık dosyasını, bir `.rs` dosyasını ya da bir `cargo:` crate'ini.",
    'While developing, start Node through `crossbind/node/dev`: it builds before the app starts when the native sources, the config or the imports changed. The second line also restarts the app when a file in `src/native` changes:':
        "Geliştirirken Node'u `crossbind/node/dev` üzerinden başlatın: native kaynaklar, yapılandırma ya da içe aktarmalar değiştiyse uygulama başlamadan önce derler. İkinci satır, `src/native` içindeki bir dosya değiştiğinde uygulamayı ayrıca yeniden başlatır:",
    '`crossbind build -o node` finds these imports in your sources, binds them and writes the hooks that serve them, `dist/node/wasm.register.mjs`. A deployed app starts with those and needs no crossbind:':
        "`crossbind build -o node` bu içe aktarmaları kaynaklarınızda bulur, JavaScript'e açar ve onları sunan hook'ları yazar: `dist/node/wasm.register.mjs`. Yayınlanan bir uygulama bunlarla başlar ve crossbind gerektirmez:",
    'An import the build did not see, such as a specifier computed at run time, fails until you build again. `require()` of a header works too; read its names after `initNative()` resolves.':
        'Derlemenin görmediği bir içe aktarma, örneğin çalışma anında hesaplanan bir içe aktarma yolu, yeniden derleyene kadar başarısız olur. Bir başlık dosyasını `require()` ile yüklemek de çalışır; adlarını `initNative()` tamamlandıktan sonra okuyun.',
    'The build reads `import`, `export … from`, `import()` and `require()` with a string literal, in your own `.js`, `.mjs`, `.cjs`, `.ts`, `.mts` and `.cts` files, outside `node_modules`, `dist`, `build`, `target`, `ios`, `android`, `Pods` and dot folders. From there:':
        'Derleme; `node_modules`, `dist`, `build`, `target`, `ios`, `android`, `Pods` ve nokta ile başlayan klasörlerin dışındaki kendi `.js`, `.mjs`, `.cjs`, `.ts`, `.mts` ve `.cts` dosyalarınızda, string sabitiyle yazılmış `import`, `export … from`, `import()` ve `require()` ifadelerini okur. Buradan:',
    'A name first imported since the last build, a constant or a function of a dependency, stops Node at the import with `does not provide an export named` until you build again.':
        "Son derlemeden bu yana ilk kez içe aktarılan bir ad, örneğin bir bağımlılığın bir sabiti ya da fonksiyonu, siz yeniden derleyene kadar Node'u içe aktarmada `does not provide an export named` hatasıyla durdurur.",
    'A `cargo:` or `conan:` import that the config does not declare fails the build.':
        'Yapılandırmanın bildirmediği bir `cargo:` ya da `conan:` içe aktarması derlemeyi başarısız kılar.',
    'A relative import needs its file on disk when the app runs, since Node checks that it exists; a package, `conan:` or `cargo:` import does not.':
        'Göreli bir içe aktarma, uygulama çalışırken dosyasının diskte olmasını gerektirir, çünkü Node dosyanın var olduğunu denetler; bir paket, `conan:` ya da `cargo:` içe aktarması gerektirmez.',
    '`require()` takes the whole module, so the header binds every constant and function it has.':
        "`require()` modülün tamamını alır, bu yüzden başlık dosyası sahip olduğu her sabiti ve fonksiyonu JavaScript'e açar.",
    'A build whose sources import nothing native writes no hooks, and removes those an earlier build wrote.':
        'Kaynakları native hiçbir şey içe aktarmayan bir derleme hook yazmaz ve önceki bir derlemenin yazdıklarını kaldırır.',
    '`crossbind/node/dev` writes the build\'s output to stderr, and a build that fails stops the app with its error; a start with nothing changed costs a few tens of milliseconds. A running process cannot swap the binary it loaded: a native import added while the app runs takes a restart, which `--watch` does, and a dependency rebuilt in place takes a `crossbind build`. A command that starts Node itself takes the hooks as `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"`.':
        '`crossbind/node/dev` derlemenin çıktısını stderr\'e yazar ve başarısız olan bir derleme uygulamayı hatasıyla durdurur; hiçbir şeyin değişmediği bir başlangıç birkaç on milisaniye sürer. Çalışan bir süreç yüklediği ikili dosyayı değiştiremez: uygulama çalışırken eklenen bir native içe aktarma yeniden başlatma gerektirir, bunu `--watch` yapar; yerinde yeniden derlenen bir bağımlılık ise bir `crossbind build` gerektirir. Node\'u kendisi başlatan bir komut hook\'ları `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"` olarak alır.',
    'Files and threads': 'Dosyalar ve iş parçacıkları',
    '`m.FS` is the host filesystem: C++ opens real paths, relative to `process.cwd()`, and `/memfs/` is in memory. Data files a library reads land in `dist/data`; ship them with the loader. Build with `-t mt` for a multithreaded module, which Node runs with no setup, though its first `initNative()` takes longer while the worker threads start; `dist/node/wasm.mjs` covers the single-threaded build only.':
        '`m.FS` ana makinenin dosya sistemidir: C++ gerçek yolları `process.cwd()` dizinine göre açar, `/memfs/` ise bellektedir. Bir kütüphanenin okuduğu veri dosyaları `dist/data` içine gelir; onları yükleyiciyle birlikte gönderin. Çok iş parçacıklı bir modül için `-t mt` ile derleyin; Node onu hiçbir kurulum gerektirmeden çalıştırır, ancak worker iş parçacıkları başlarken ilk `initNative()` çağrısı daha uzun sürer. `dist/node/wasm.mjs` yalnızca tek iş parçacıklı derlemeyi kapsar.',
    'An addon is native code inside the Node process: a `.node` file per platform and architecture, and a CommonJS loader that picks the right one (on Linux, also by C library).':
        "Bir eklenti, Node sürecinin içindeki native koddur: platform ve mimari başına bir `.node` dosyası ve doğrusunu seçen bir CommonJS yükleyicisi (Linux'ta C kütüphanesine göre de).",
    Prebuilt: 'Hazır',
    'Each library publishes its addon prebuilt as `@crossbind/extension-<name>-standalone-napi`: no build, no Docker, no crossbind. npm installs only the addon for the machine. These packages need Node.js 22.12 or later.':
        'Her kütüphane eklentisini hazır olarak `@crossbind/extension-<name>-standalone-napi` adıyla yayınlar: derleme yok, Docker yok, crossbind yok. npm yalnızca makineye uygun eklentiyi kurar. Bu paketler Node.js 22.12 ya da sonrasını gerektirir.',
    'Your own addon': 'Kendi eklentiniz',
    "Build one when the app has C++ of its own. Install the Node-API host next to `crossbind`, keep `outDir: 'dist'` in the config, and build this machine's platform with `-p host`:":
        "Uygulamanın kendi C++ kodu varsa bir eklenti derleyin. `crossbind` paketinin yanına Node-API host paketini kurun, yapılandırmada `outDir: 'dist'` değerini koruyun ve bu makinenin platformunu `-p host` ile derleyin:",
    'That writes an addon per architecture (such as `dist/my-app.darwin-arm64.node`), the loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` with every bound name, and library data files in `dist/data`; a debug build (`-b debug`) writes `my-app.native.debug.cjs` and `.debug.node` addons. A library needs its desktop packages, such as `@crossbind/extension-zlib-linux`, which `crossbind add -p` installs; see [Prebuilt libraries](/guide/prebuilt-libraries/).':
        "Bu komut her mimari için bir eklenti (örneğin `dist/my-app.darwin-arm64.node`), `dist/my-app.native.cjs` yükleyicisini, JavaScript'e açılan her adı içeren `dist/node/napi.mjs` dosyasını ve `dist/data` içine kütüphane veri dosyalarını yazar; bir debug derlemesi (`-b debug`) `my-app.native.debug.cjs` dosyasını ve `.debug.node` eklentilerini yazar. Bir kütüphane, `crossbind add -p` komutunun kurduğu masaüstü paketlerine ihtiyaç duyar, örneğin `@crossbind/extension-zlib-linux`; bkz. [Hazır kütüphaneler](/guide/prebuilt-libraries/).",
    'The import hooks work the same way: with `@crossbind/core-embind-napi` installed, `crossbind/node/dev` builds the addon instead of the wasm, and a deployed app starts with `--import ./dist/node/napi.register.mjs`.':
        "İçe aktarma hook'ları da aynı şekilde çalışır: `@crossbind/core-embind-napi` kuruluysa `crossbind/node/dev` wasm yerine eklentiyi derler; yayınlanan bir uygulama da `--import ./dist/node/napi.register.mjs` ile başlar.",
    'Runs on': 'Nerede çalışır',
    "a Mac with Xcode's command line tools": 'Xcode komut satırı araçları kurulu bir Mac',
    'macOS 11 or later': 'macOS 11 ya da sonrası',
    'any host, in Docker': "her makinede, Docker'da",
    'glibc 2.28 or later': 'glibc 2.28 ya da sonrası',
    'musl 1.2.5 or later (Alpine 3.21 and newer)': 'musl 1.2.5 ya da sonrası (Alpine 3.21 ve sonrası)',
    'Windows 10 or later': 'Windows 10 ya da sonrası',
    "`-p host` picks this machine's platform (on Linux, `linux` or `linuxmusl` by its C library); `-p macos,linux,linuxmusl,windows` builds all four, each for arm64 and x64. A Mac builds its own addons without Docker.":
        "`-p host` bu makinenin platformunu seçer (Linux'ta C kütüphanesine göre `linux` ya da `linuxmusl`); `-p macos,linux,linuxmusl,windows` dördünü de, her birini arm64 ve x64 için derler. Bir Mac kendi eklentilerini Docker olmadan derler.",
    "A Linux or Windows addon carries its C++ runtime; a macOS addon uses the system's. A Windows addon also carries parts of the mingw-w64 runtime and winpthreads, whose licenses ask for their notices when you distribute it: `crossbind licenses --platform windows --notices` lists them.":
        "Bir Linux ya da Windows eklentisi kendi C++ çalışma zamanını taşır; bir macOS eklentisi sistemin çalışma zamanını kullanır. Bir Windows eklentisi ayrıca mingw-w64 çalışma zamanının ve winpthreads'in parçalarını taşır; bunların lisansları, eklentiyi dağıttığınızda bildirimlerinin de verilmesini ister: `crossbind licenses --platform windows --notices` onları listeler.",
    "Rust, a `.rs` file or a `cargo:` crate, builds in Docker for Linux and Windows. A macOS addon builds it with this machine's Rust and the cargo target of each architecture, as `rustup target add x86_64-apple-darwin` on an arm64 Mac.":
        "Rust, yani bir `.rs` dosyası ya da bir `cargo:` crate'i, Linux ve Windows için Docker'da derlenir. Bir macOS eklentisi onu bu makinenin Rust'ı ve her mimarinin cargo hedefiyle derler; örneğin arm64 bir Mac'te `rustup target add x86_64-apple-darwin`.",
    'Publish addons as packages': 'Eklentileri paket olarak yayınlamak',
    'To publish a library so that npm installs only the addon a machine needs, split it as the `@crossbind/extension-<name>-standalone-napi` packages are:':
        "Bir kütüphaneyi, npm'in yalnızca makinenin ihtiyaç duyduğu eklentiyi kuracağı şekilde yayınlamak için onu `@crossbind/extension-<name>-standalone-napi` paketleri gibi bölün:",
    'One package per platform you publish for, named `<package>-<platform>-<arch>`, as `my-lib-linux-x64`. It sets `os`, `cpu` and, on Linux, `libc`, points `main` at its addon in `dist`, and builds it itself: `crossbind build -p linux -a x64 -o node-addon -b release`. Its `crossbind.config.js` binds what the package users install binds.':
        "Yayınladığınız her platform için `<package>-<platform>-<arch>` adında bir paket, örneğin `my-lib-linux-x64`. Bu paket `os`, `cpu` ve Linux'ta `libc` alanlarını ayarlar, `main` alanını `dist` içindeki eklentisine yönlendirir ve eklentiyi kendisi derler: `crossbind build -p linux -a x64 -o node-addon -b release`. `crossbind.config.js` dosyası, kullanıcıların kurduğu paketin JavaScript'e açtıklarını açar.",
    'The package users install lists those in `optionalDependencies`. Its build, `crossbind build -p <platforms> -o node-addon -b release`, links no addon: it writes the loader, `dist/node/napi.mjs` with its types, and the data.':
        'Kullanıcıların kurduğu paket bunları `optionalDependencies` içinde listeler. Onun derlemesi, `crossbind build -p <platforms> -o node-addon -b release`, hiçbir eklenti bağlamaz: yükleyiciyi, türleriyle birlikte `dist/node/napi.mjs` dosyasını ve verileri yazar.',
    "List as many platforms as you publish for. On a machine none of them covers, `initNative()` rejects, naming the platforms the package has addons for. `crossbind licenses -o node --package`, with `--platform <platform>` for one platform, writes each package's `LICENSE`, `sbom.cdx.json` and `license` field.":
        'Yayınladığınız kadar platformu listeleyin. Hiçbirinin kapsamadığı bir makinede `initNative()`, paketin eklentisi bulunan platformları adlandırarak reddeder. `crossbind licenses -o node --package`, tek bir platform için `--platform <platform>` ile, her paketin `LICENSE` ve `sbom.cdx.json` dosyalarını ve `license` alanını yazar.',
    Limits: 'Sınırlar',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker; `initNative()` there rejects with an error.':
        "**Süreç başına tek bir Node ortamı.** Eklenti bir `worker_threads` worker'ında yeniden yüklenemez; orada `initNative()` bir hatayla reddedilir.",
    '**A Linux addon loads only on the C library it was built for.** Ship both `linux` and `linuxmusl` when the app may run on Alpine; the loader picks between them, while a glibc addon loaded by hand under musl crashes the process.':
        "**Bir Linux eklentisi yalnızca derlendiği C kütüphanesinde yüklenir.** Uygulama Alpine'de çalışabilecekse hem `linux` hem `linuxmusl` paketini gönderin; yükleyici aralarından seçer, musl altında elle yüklenen bir glibc eklentisi ise süreci çökertir.",
    '**The browser build does not run in Node.** A `-o browser` loader is built for the web only; build with `-o node`.':
        "**Tarayıcı derlemesi Node'da çalışmaz.** Bir `-o browser` yükleyicisi yalnızca web için derlenir; `-o node` ile derleyin.",
    'Complete apps: {wasm}, {native} and {standalone}. Each is also a template: `{create} my-app Backend Node.js WebAssembly`, with `Node-API` or `Standalone` as the last word.':
        'Eksiksiz uygulamalar: {wasm}, {native} ve {standalone}. Her biri aynı zamanda bir şablondur: `{create} my-app Backend Node.js WebAssembly`; son kelime yerine `Node-API` ya da `Standalone` da yazılabilir.',
    Output: 'Çıktı',
    Files: 'Dosyalar',
    Platform: 'Platform',
};
