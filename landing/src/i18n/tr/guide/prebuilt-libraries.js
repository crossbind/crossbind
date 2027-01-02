// The guide's "Prebuilt libraries" page (src/guide/pages/prebuilt-libraries.js) in Turkish, keyed by its English.
export default {
    'Prebuilt libraries': 'Hazır kütüphaneler',
    'Use a prebuilt C or C++ library from npm: add it, import its headers.':
        "npm'den hazır bir C ya da C++ kütüphanesi kullanın: ekleyin, başlık dosyalarını içe aktarın.",
    "18 native libraries are published as prebuilt npm packages: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF and more. `crossbind add` installs one with its package for each platform you build and lists it in `crossbind.config.js`; then import the library's own headers.":
        '18 native kütüphane hazır npm paketleri olarak yayınlanır: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF ve daha fazlası. `crossbind add` bunlardan birini, derlediğiniz her platformun paketiyle birlikte kurar ve `crossbind.config.js` içinde listeler; ardından kütüphanenin kendi başlık dosyalarını (header) içe aktarın.',
    'Add, import': 'Ekleyin, içe aktarın',
    '`crossbind add` installs the library with its packages for the platforms the project builds, the web, Android and iOS unless `-p` names others, and lists it in `extensions`. Your build compiles only the bindings for the headers you import, and links the prebuilt library.':
        "`crossbind add`, kütüphaneyi projenin derlediği platformların paketleriyle birlikte kurar ve `extensions` içinde listeler; `-p` başka platformlar belirtmedikçe bunlar web, Android ve iOS'tur. Derlemeniz yalnızca içe aktardığınız başlık dosyalarının binding'lerini derler ve hazır kütüphaneyi bağlar.",
    "The path after `@crossbind/extension-gdal/` is relative to the library's include folder: `@crossbind/extension-gdal/gdal.h` is GDAL's own `gdal.h`. Only what you import binds; see [what a library header binds](/guide/cpp/#imports).":
        "`@crossbind/extension-gdal/` sonrasındaki yol, kütüphanenin include klasörüne görelidir: `@crossbind/extension-gdal/gdal.h`, GDAL'ın kendi `gdal.h` dosyasıdır. Yalnızca içe aktardığınız şey JavaScript'e açılır; [bir kütüphanenin başlık dosyasının neyi JavaScript'e açtığına](/guide/cpp/#imports) bakın.",
    'Meta package and platform variants': 'Meta paket ve platform varyantları',
    'Each library is a family. The meta package, `@crossbind/extension-gdal`, holds the recipe and the license metadata, gives the name you import headers by and is what your config lists; every platform package depends on it. Each build links the platform package of its target: `-p` installs those of other platforms, and a build for a platform whose package is missing stops, naming it.':
        'Her kütüphane bir ailedir. Meta paket olan `@crossbind/extension-gdal`, tarifi ve lisans meta verisini taşır, başlık dosyalarını içe aktarırken kullandığınız adı verir ve yapılandırmanızın listelediği pakettir; her platform paketi ona bağlıdır. Her derleme kendi hedefinin platform paketini bağlar: `-p` başka platformların paketlerini kurar; paketi eksik bir platform için derleme ise o paketin adını vererek durur.',
    'The recipe, the license metadata, the header name and what your config lists. Installed with every variant.':
        'Tarif, lisans meta verisi, başlık dosyası adı ve yapılandırmanızın listelediği. Her varyantla birlikte kurulur.',
    'wasm32 libraries, `st` and `mt`, for the browser, Node.js and edge.':
        'Tarayıcı, Node.js ve edge için `st` ve `mt` wasm32 kütüphaneleri.',
    'arm64-v8a and x86_64 libraries, and armeabi-v7a ones for TVs, for [Apps](/guide/apps/) and [React Native](/guide/react-native/).':
        "[Uygulamalar](/guide/apps/) ve [React Native](/guide/react-native/) için arm64-v8a ve x86_64 kütüphaneleri, TV'ler için de armeabi-v7a kütüphaneleri.",
    'Device and simulator libraries, for [Apps](/guide/apps/) and [React Native](/guide/react-native/).':
        '[Uygulamalar](/guide/apps/) ve [React Native](/guide/react-native/) için cihaz ve simülatör kütüphaneleri.',
    'arm64 and x64 libraries, for [Apps](/guide/apps/) (all but `-linuxmusl`), [Node.js addons](/guide/node/#addon), [Electron](/guide/electron/) and [native executables](/guide/executables/#native).':
        '[Uygulamalar](/guide/apps/) (`-linuxmusl` dışında), [Node.js eklentileri](/guide/node/#addon), [Electron](/guide/electron/) ve [native programlar](/guide/executables/#native) için arm64 ve x64 kütüphaneleri.',
    '`wasm32-wasip3` libraries, for [WASI](/guide/executables/#wasi) commands and components.':
        '[WASI](/guide/executables/#wasi) komutları ve bileşenleri için `wasm32-wasip3` kütüphaneleri.',
    'Prebuilt Node-API addons: Node.js with nothing to build.':
        'Hazır Node-API eklentileri: derlenecek hiçbir şey olmadan Node.js.',
    'The upstream command-line tools, as npm commands that run on wasmtime.':
        'Upstream komut satırı araçları, wasmtime üzerinde çalışan npm komutları olarak.',
    Licenses: 'Lisanslar',
    "A library's npm `license` field is its upstream license, and each platform package ships its license text as `LICENSE` (GDAL's also those of the libraries it compiles in, in `dist/licenses/`). Packages carry no notices file or SBOM: write them for what your build links with `crossbind licenses --notices --sbom`, which also flags copyleft licenses such as the LGPL of GEOS and libiconv ([CLI](/reference/cli/licenses/)).":
        "Bir kütüphanenin npm'deki `license` alanı, onun upstream lisansıdır; her platform paketi lisans metnini `LICENSE` olarak taşır (GDAL'ınki, içine derlediği kütüphanelerinkileri de `dist/licenses/` altında). Paketler bir bildirim dosyası ya da SBOM taşımaz: derlemenizin bağladıkları için bunları `crossbind licenses --notices --sbom` ile yazın; bu komut GEOS ve libiconv'un LGPL'i gibi copyleft lisansları da işaretler ([CLI](/reference/cli/licenses/)).",
    'Your own library can ship the same way: see [Publishing packages](/guide/publishing-a-library/).':
        'Kendi kütüphaneniz de aynı şekilde yayınlanabilir: [Paket yayınlama](/guide/publishing-a-library/) sayfasına bakın.',
    'The catalog': 'Katalog',
    "[The catalog](/extensions/#libraries) lists every library with its upstream version and license. Each library's page has the install commands for every platform and, where it has them, live apps that run in the browser, worked examples and command-line tools.":
        '[Katalog](/extensions/#libraries) her kütüphaneyi upstream sürümü ve lisansıyla listeler. Her kütüphanenin sayfasında her platform için kurulum komutları ve varsa tarayıcıda çalışan canlı uygulamalar, ayrıntılı örnekler ve komut satırı araçları bulunur.',
    'Nothing to build': 'Derlenecek bir şey yok',
    'Two kinds of package need no crossbind build. Every library but Apache Arrow has a `-standalone-napi` package for Node.js: npm installs the prebuilt addon for your machine, and the package exports every function, class and constant of the public headers ([Node.js](/guide/node/#addon)). For {count} libraries, a `-standalone-wasi` package publishes the upstream command-line tools as npm commands (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) that run on wasmtime ([Executables](/guide/executables/#tools)). Both ship an SBOM and a `license` field covering everything linked in.':
        'İki tür paket crossbind derlemesi gerektirmez. Apache Arrow dışında her kütüphanenin Node.js için bir `-standalone-napi` paketi vardır: npm makinenize uygun hazır eklentiyi kurar ve paket, dışa açık başlık dosyalarının her fonksiyonunu, sınıfını ve sabitini dışa aktarır ([Node.js](/guide/node/#addon)). {count} kütüphane için bir `-standalone-wasi` paketi, upstream komut satırı araçlarını wasmtime üzerinde çalışan npm komutları olarak yayınlar (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) ([Programlar](/guide/executables/#tools)). İkisi de içine bağlanan her şeyi kapsayan bir SBOM ve bir `license` alanı taşır.',
    'Rebuilding from source': 'Kaynaktan yeniden derleme',
    "A library's features turn on what its prebuilt leaves out, or off what it has: `gdal({ features: { jpeg2000: true, curl: false } })`. A library asked for features other than its prebuilt's, or named in `overrides` to change its version, a flag or a patch, is rebuilt from source into `.crossbind/deps/` for each platform you build, and linked instead.":
        "Bir kütüphanenin feature'ları, hazır sürümünün dışarıda bıraktığını açar ya da içerdiğini kapatır: `gdal({ features: { jpeg2000: true, curl: false } })`. Hazır sürümününkinden farklı feature'lar istenen ya da sürümünü, bir bayrağını veya bir yamasını değiştirmek için `overrides` içinde adı geçen bir kütüphane, derlediğiniz her platform için kaynaktan `.crossbind/deps/` içine yeniden derlenir ve onun yerine bu bağlanır.",
    "A feature can bring a library of its own, whose platform packages your project installs: GDAL's `parquet` takes `@crossbind/extension-arrow-wasm` on the web. A build that misses one stops and names it.":
        "Bir feature kendi kütüphanesini getirebilir; onun platform paketlerini projeniz kurar: GDAL'ın `parquet` feature'ı web'de `@crossbind/extension-arrow-wasm` ister. Bunlardan biri eksikse derleme durur ve adını yazar.",
    '`without` leaves a library out wherever the graph links it. `overrides` and `without` are read in the project being built alone, and stop the publish of a library that has them. `crossbind build --rebuild-deps <names>` rebuilds once without an override. iOS picks overrides up at `pod install`, so run it again after you change them.':
        '`without`, bir kütüphaneyi bağımlılık grafiğinin onu bağladığı her yerde dışarıda bırakır. `overrides` ve `without` yalnızca derlenen projede okunur ve bunları taşıyan bir kütüphanenin yayınlanmasını durdurur. `crossbind build --rebuild-deps <names>`, bir geçersiz kılma olmadan bir kez yeniden derler. iOS geçersiz kılmaları `pod install` sırasında alır; bu yüzden onları değiştirdikten sonra komutu yeniden çalıştırın.',
};
