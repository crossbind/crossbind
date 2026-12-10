// The guide's "Executables" page (src/guide/pages/executables.js) in Turkish, keyed by its English.
export default {
    Executables: 'Programlar',
    'Native executables, WASI commands, prebuilt command-line tools, and library archives in your own build.':
        'Native programlar, WASI komutları, hazır komut satırı araçları ve kendi derlemenizdeki kütüphane arşivleri.',
    "For programs with no JavaScript host, crossbind links your `main()` and the libraries it uses into a native executable for macOS, Linux and Windows, or a WASI command for wasmtime. You can also run the command-line tools of {count} libraries straight from npm, or link the libraries' archives into a build of your own.":
        "JavaScript ortamı olmayan programlar için crossbind, `main()` fonksiyonunuzu ve kullandığı kütüphaneleri macOS, Linux ve Windows için native bir programa ya da wasmtime için bir WASI komutuna bağlar. {count} kütüphanenin komut satırı araçlarını doğrudan npm'den çalıştırabilir ya da kütüphanelerin arşivlerini kendi derlemenize bağlayabilirsiniz.",
    '`-e native` links the `main(int, char**)` in `src/native` into an executable. A library joins through its desktop packages, which `crossbind add -p` installs for the platforms you build:':
        '`-e native`, `src/native` içindeki `main(int, char**)` fonksiyonunu bir programa bağlar. Bir kütüphane, masaüstü paketleriyle katılır; derlediğiniz platformlar için bunları `crossbind add -p` kurar:',
    'Writes `dist/<name>.linux-<arch>`. Runs on glibc 2.28 or later and needs only libc, libm, libdl, libpthread and libgcc_s.':
        '`dist/<name>.linux-<arch>` yazar. glibc 2.28 ya da sonrasında çalışır ve yalnızca libc, libm, libdl, libpthread ve libgcc_s gerektirir.',
    'Writes `dist/<name>.linuxmusl-<arch>`, fully static: it runs on any Linux, musl or glibc.':
        "Tamamen statik `dist/<name>.linuxmusl-<arch>` yazar: musl ya da glibc, her Linux'ta çalışır.",
    'Writes `dist/<name>.darwin-<arch>`. Runs on macOS 11 or later.':
        '`dist/<name>.darwin-<arch>` yazar. macOS 11 ya da sonrasında çalışır.',
    'Writes `dist/<name>.win32-<arch>.exe`, with the C++ runtime linked in. Runs on Windows 10 or later.':
        'C++ çalışma zamanının içine bağlandığı `dist/<name>.win32-<arch>.exe` yazar. Windows 10 ya da sonrasında çalışır.',
    "`<arch>` is `arm64` or `x64`; a debug build adds `.debug` before the extension. `-p host` builds this machine's platform for both; `-p linux,linuxmusl,darwin,win32` builds all four. Linux and Windows executables build in Docker, macOS ones only on a Mac with Xcode's command line tools.":
        "`<arch>`, `arm64` ya da `x64` olur; bir debug derlemesi uzantıdan önce `.debug` ekler. `-p host` bu makinenin platformunu ikisi için de derler; `-p linux,linuxmusl,darwin,win32` dördünü de derler. Linux ve Windows programları Docker'da, macOS programları yalnızca Xcode komut satırı araçları kurulu bir Mac'te derlenir.",
    "Your own archive links whole; a library's archive keeps only what `main` reaches.":
        'Kendi arşiviniz bütünüyle bağlanır; bir kütüphanenin arşivinden yalnızca `main` fonksiyonunun ulaştıkları kalır.',
    "A library's data, such as `GDAL_DATA` and `proj.db`, is copied to `dist/data`, but nothing points the executable at it: set `GDAL_DATA` and `PROJ_DATA` before running it.":
        'Bir kütüphanenin verileri, örneğin `GDAL_DATA` ve `proj.db`, `dist/data` içine kopyalanır, ama programı oraya yönlendiren bir şey yoktur: çalıştırmadan önce `GDAL_DATA` ve `PROJ_DATA` değişkenlerini belirleyin.',
    '`-e node,native` makes the addon and the executable from the same archives. A Rust package (`rust({ crate })`) makes no executable.':
        '`-e node,native`, eklentiyi ve programı aynı arşivlerden üretir. Bir Rust paketi (`rust({ crate })`) program üretmez.',
    "An executable also carries toolchain code: LLVM's C++ runtime on Linux and Windows, parts of the mingw-w64 runtime on Windows and musl's C library in the musl build. `npx crossbind licenses --platform <platform> -e native --notices` writes their notices with the packages'.":
        "Bir program araç zinciri kodu da taşır: Linux ve Windows'ta LLVM'in C++ çalışma zamanı, Windows'ta mingw-w64 çalışma zamanının parçaları ve musl derlemesinde musl'ın C kütüphanesi. `npx crossbind licenses --platform <platform> -e native --notices` bunların bildirimlerini paketlerinkilerle birlikte yazar.",
    'WASI commands': 'WASI komutları',
    '`-p wasi -e wasi` builds the same kind of program into a `wasm32-wasip3` command, with no JavaScript. It runs on a WASI 0.3 runtime with Wasm 3.0 exceptions, such as wasmtime 47 or newer. Libraries link from their `-wasi` packages, which `crossbind add -p wasi` installs; the `-wasm` ones do not link here.':
        '`-p wasi -e wasi` aynı türden bir programı JavaScript olmadan bir `wasm32-wasip3` komutuna derler. Wasm 3.0 istisnalarını destekleyen bir WASI 0.3 çalışma ortamında, örneğin wasmtime 47 ya da sonrasında çalışır. Kütüphaneler, `crossbind add -p wasi` komutunun kurduğu `-wasi` paketlerinden bağlanır; `-wasm` paketleri burada bağlanmaz.',
    "The command and its dependencies' `data/` folder land in `paths.output`. The program sees only the folders you preopen with `--dir` and the variables you pass with `--env`; sockets work once granted with `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y`. [PROJ's page](/extensions/proj/#wasi-program) has the whole program, and every library page ends with one like it.":
        'Komut ve bağımlılıklarının `data/` klasörü `paths.output` içine düşer. Program yalnızca `--dir` ile önceden açtığınız klasörleri ve `--env` ile verdiğiniz değişkenleri görür; soketler `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y` ile izin verildiğinde çalışır. Programın tamamı [PROJ sayfasında](/extensions/proj/#wasi-program); her kütüphane sayfası da buna benzer bir programla biter.',
    "curl's `-wasi` package speaks the protocols of the other platforms over `wasi:sockets`, with TLS from OpenSSL's and no CA path built in: pass `CURLOPT_CAINFO`. OpenSSL's package ships one, `ssl/certs/cacert.pem`.":
        "curl'ün `-wasi` paketi, TLS'i OpenSSL'inkinden alarak `wasi:sockets` üzerinden diğer platformlardakiyle aynı protokolleri konuşur; içinde yerleşik bir CA yolu yoktur: `CURLOPT_CAINFO` verin. OpenSSL'in paketi bir tane taşır: `ssl/certs/cacert.pem`.",
    'The build runs in the `web` Docker image, which ships the wasi-sdk. To build on the host instead, point crossbind at a wasi-sdk 34 or newer with the `wasm32-wasip3` sysroot:':
        "Derleme, wasi-sdk'yı taşıyan `web` Docker imajında çalışır. Bunun yerine ana makinede derlemek için crossbind'ı `wasm32-wasip3` sysroot'u olan wasi-sdk 34 ya da sonrasına yöneltin:",
    'Single-threaded: the WASI threads ABI is still in flux.':
        "Tek iş parçacıklı: WASI iş parçacığı ABI'si hâlâ değişiyor.",
    'No processes and no dynamic loading. What crossbind stubs out, such as the `dlopen` family, fails at run time instead of at instantiation.':
        "Süreç ve dinamik yükleme yok. crossbind'ın boş bıraktığı şeyler, örneğin `dlopen` ailesi, örnekleme sırasında değil çalışma anında başarısız olur.",
    'No Rust: there is no `wasm32-wasip3` Rust target yet.': 'Rust yok: henüz bir `wasm32-wasip3` Rust hedefi yok.',
    'Prebuilt tools on npm': "npm'de hazır araçlar",
    'Where an upstream project ships command-line tools, a `-standalone-wasi` package carries them prebuilt for `wasm32-wasip3`. Nothing compiles; wasmtime 47 or newer has to be on `PATH`:':
        'Upstream bir proje komut satırı araçları yayınlıyorsa, bir `-standalone-wasi` paketi onları `wasm32-wasip3` için hazır derlenmiş olarak taşır. Hiçbir şey derlenmez; `PATH` üzerinde wasmtime 47 ya da sonrası bulunmalıdır:',
    "Each tool installs as `<tool>-wasi`, so it never shadows a native one. It sees only the current folder, so paths must be inside it. The data a package needs (such as GDAL's and PROJ's data and OpenSSL's CA bundle) and network access come set up. To run a tool without installing it: `npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`.":
        "Her araç `<tool>-wasi` adıyla kurulur; böylece native bir aracın önüne asla geçmez. Yalnızca geçerli klasörü görür; bu yüzden yollar onun içinde olmalıdır. Bir paketin ihtiyaç duyduğu veriler (örneğin GDAL'ın ve PROJ'un verileri ile OpenSSL'in CA paketi) ve ağ erişimi hazır gelir. Bir aracı kurmadan çalıştırmak için: `npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`.",
    Library: 'Kütüphane',
    Commands: 'Komutlar',
    "A package's npm `license` field covers everything linked into it, and the package ships the license texts, an SBOM and a provenance record of its build.":
        "Bir paketin npm'deki `license` alanı içine bağlanan her şeyi kapsar; paket lisans metinlerini, bir SBOM'u ve derlemesinin bir provenance kaydını taşır.",
    'Your own command on npm': "npm'de kendi komutunuz",
    "A `main()` of your own becomes an npm command as the libraries' tools do: name it in the config's `bin` map and give the package an output of its own.":
        'Kendi `main()` fonksiyonunuz, kütüphanelerin araçları gibi bir npm komutuna dönüşür: onu yapılandırmanın `bin` eşlemesinde adlandırın ve pakete kendine ait bir çıktı klasörü verin.',
    'Install crossbind as a dependency, beside the libraries the config imports, since the command runs with them. `crossbind build -p wasi -e wasi -b release` then also writes `dist/prebuilt/wasi-wasm32-st-release/bin/wordfreq` with its `crossbind-bin.json`, and `bin/wordfreq-wasi.mjs`, which runs the command through `crossbind/wasi-run` as the `-standalone-wasi` packages do: it mounts the working folder and the data of the libraries the config depends on. Whoever installs the package needs wasmtime 47 or newer on `PATH`:':
        "Komut onlarla çalıştığı için crossbind'ı, yapılandırmanın içe aktardığı kütüphanelerin yanında bir bağımlılık olarak kurun. `crossbind build -p wasi -e wasi -b release` bu durumda ayrıca `crossbind-bin.json` dosyasıyla birlikte `dist/prebuilt/wasi-wasm32-st-release/bin/wordfreq` dosyasını ve komutu `-standalone-wasi` paketleri gibi `crossbind/wasi-run` üzerinden çalıştıran `bin/wordfreq-wasi.mjs` dosyasını yazar: bu dosya çalışma klasörünü ve yapılandırmanın bağımlı olduğu kütüphanelerin verilerini bağlar. Paketi kuran herkesin `PATH` üzerinde wasmtime 47 ya da daha yenisine ihtiyacı vardır:",
    "The map names one command, of `kind: 'binary'`, and it becomes `<tool>-wasi`.":
        "Eşleme, `kind: 'binary'` türünde tek bir komut adlandırır ve bu komut `<tool>-wasi` olur.",
    "Beside the command the build writes the `sbom.cdx.json` and `THIRD-PARTY-LICENSES.md` of what it links, the libraries and the wasi-sdk runtime. Your `LICENSE` and `package.json`'s `license` stay yours.":
        'Derleme, komutun yanına bağladıklarının, yani kütüphanelerin ve wasi-sdk çalışma zamanının `sbom.cdx.json` ve `THIRD-PARTY-LICENSES.md` dosyalarını yazar. `LICENSE` dosyanız ve `package.json` dosyasının `license` alanı size ait kalır.',
    "The build stops, naming the line to add, when `paths.output` is the build folder or when `package.json`'s `bin` lacks the command; it never edits `package.json`.":
        '`paths.output` derleme klasörü olduğunda ya da `package.json` dosyasının `bin` alanında komut bulunmadığında derleme, eklenecek satırı adlandırarak durur; `package.json` dosyasını hiçbir zaman düzenlemez.',
    "`files` names `dist/prebuilt/*/bin/*`: the folder's own pattern, `dist/prebuilt/*/bin/`, packs none of its files.":
        '`files`, `dist/prebuilt/*/bin/*` desenini adlandırır: klasörün kendi deseni olan `dist/prebuilt/*/bin/`, içindeki dosyaların hiçbirini paketlemez.',
    'Prebuilt archives in your own build': 'Kendi derlemenizde hazır arşivler',
    'Each desktop package, `@crossbind/extension-<name>-<platform>` for `darwin`, `linux`, `linuxmusl` and `win32`, ships one install tree per architecture that a C or C++ build of your own can link:':
        'Her masaüstü paketi (`darwin`, `linux`, `linuxmusl` ve `win32` için `@crossbind/extension-<name>-<platform>`), kendi C ya da C++ derlemenizin bağlayabileceği, mimari başına bir kurulum ağacı taşır:',
    'Built with': 'Neyle derlenir',
    'Runs on': 'Nerede çalışır',
    'clang 19 and a static libc++ 19, against Debian 10 packages':
        'clang 19 ve statik libc++ 19 ile, Debian 10 paketlerine karşı',
    'glibc 2.28 or later': 'glibc 2.28 ya da sonrası',
    'clang 19 and a static libc++ 19, against Alpine packages':
        'clang 19 ve statik libc++ 19 ile, Alpine paketlerine karşı',
    'musl 1.2.5 or later': 'musl 1.2.5 ya da sonrası',
    "Xcode's clang and the system libc++": "Xcode'un clang'ı ve sistemin libc++'ı",
    'macOS 11 or later': 'macOS 11 ya da sonrası',
    'llvm-mingw': 'llvm-mingw',
    'Windows 10 or later, through the Universal C Runtime': 'Universal C Runtime üzerinden Windows 10 ya da sonrası',
    "**pkg-config and CMake.** The pkg-config files work wherever the tree lands, but a package names its dependencies by library name only (`-lproj`), so put every dependency's `lib/pkgconfig` on `PKG_CONFIG_PATH` too. Where upstream installs CMake configs, point `CMAKE_PREFIX_PATH` at the tree.":
        '**pkg-config ve CMake.** pkg-config dosyaları ağaç nereye düşerse orada çalışır, ama bir paket bağımlılıklarını yalnızca kütüphane adıyla anar (`-lproj`); bu yüzden her bağımlılığın `lib/pkgconfig` klasörünü de `PKG_CONFIG_PATH` üzerine ekleyin. Upstream CMake yapılandırmaları kuruyorsa `CMAKE_PREFIX_PATH` değişkenini ağaca yöneltin.',
    '**C++ means libc++.** A package with C++ code, or one that links such a package, needs clang with `-stdlib=libc++`, and libc++ 19 or later on Linux: GEOS, PROJ and Lerc, and what links them, such as libtiff, libgeotiff, SpatiaLite and GDAL. C packages such as zlib, zstd, SQLite and Expat link with any compiler.':
        "**C++ demek libc++ demek.** C++ kodu olan ya da böyle bir paketi bağlayan bir paket, `-stdlib=libc++` ile clang ve Linux'ta libc++ 19 ya da sonrasını gerektirir: GEOS, PROJ ve Lerc ile onları bağlayanlar, örneğin libtiff, libgeotiff, SpatiaLite ve GDAL. zlib, zstd, SQLite ve Expat gibi C paketleri her derleyiciyle bağlanır.",
    '**Data has to be pointed at.** Set `GDAL_DATA` and `PROJ_DATA` to the `share/gdal` and `share/proj` directories of their packages; the path compiled into the archives belongs to the machine that built them.':
        '**Verilerin yeri gösterilmelidir.** `GDAL_DATA` ve `PROJ_DATA` değişkenlerini paketlerinin `share/gdal` ve `share/proj` klasörlerine ayarlayın; arşivlerin içine derlenen yol onları derleyen makineye aittir.',
    '[examples/native-executable]({repo}/tree/main/examples/native-executable) is a complete program, a `main()` with a library linked in for every desktop platform, and `{create} -- my-tool Native Executable` scaffolds it.':
        '[examples/native-executable]({repo}/tree/main/examples/native-executable) eksiksiz bir programdır: her masaüstü platformu için içine bir kütüphane bağlanmış bir `main()`; `{create} -- my-tool Native Executable` onu oluşturur.',
    '[{name}]({href})': '[{name}]({href})',
    '{count} commands': '{count} komut',
    'Native executables': 'Native programlar',
    Package: 'Paket',
    Platform: 'Platform',
};
