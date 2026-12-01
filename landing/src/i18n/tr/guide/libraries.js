// The guide's "crossbind ports" page (src/guide/pages/libraries.js) in Turkish, keyed by its English.
export default {
    'crossbind ports':
        'crossbind portları',
    'Use a prebuilt C or C++ library from npm: install it per platform, list it, import its headers.':
        "npm'den hazır bir C ya da C++ kütüphanesi kullanın: platform başına kurun, listeleyin, başlık dosyalarını içe aktarın.",
    "16 native libraries are published as prebuilt npm packages: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF and more. Install the package for each platform you target, list it in `crossbind.config.js` and import the library's own headers.":
        '16 native kütüphane hazır npm paketleri olarak yayınlanır: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF ve daha fazlası. Hedeflediğiniz her platform için paketi kurun, `crossbind.config.js` içinde listeleyin ve kütüphanenin kendi başlık dosyalarını (header) içe aktarın.',
    'Install, list, import':
        'Kurun, listeleyin, içe aktarın',
    'Install the package for your platform and list its config in `dependencies`. Your build compiles only the bindings for the headers you import, and links the prebuilt library.':
        "Platformunuzun paketini kurun ve yapılandırmasını `dependencies` içinde listeleyin. Derlemeniz yalnızca içe aktardığınız başlık dosyalarının binding'lerini derler ve hazır kütüphaneyi bağlar.",
    "The path after `@crossbind/port-gdal/` is relative to the library's include folder: `@crossbind/port-gdal/gdal.h` is GDAL's own `gdal.h`. Only what you import binds; see [what a library header binds](/guide/bindings/#imports).":
        "`@crossbind/port-gdal/` sonrasındaki yol, kütüphanenin include klasörüne görelidir: `@crossbind/port-gdal/gdal.h`, GDAL'ın kendi `gdal.h` dosyasıdır. Yalnızca içe aktardığınız şey JavaScript'e açılır; [bir kütüphanenin başlık dosyasının neyi JavaScript'e açtığına](/guide/bindings/#imports) bakın.",
    'Meta package and platform variants':
        'Meta paket ve platform varyantları',
    'Each library is a family. The meta package, `@crossbind/port-gdal`, holds the recipe and the license metadata and gives the name you import headers by; every platform package depends on it. Install and list the platform packages you build for: each build links the one for its target. A React Native app lists two:':
        'Her kütüphane bir ailedir. Meta paket olan `@crossbind/port-gdal`, tarifi ve lisans meta verisini taşır ve başlık dosyalarını içe aktarırken kullandığınız adı verir; her platform paketi ona bağlıdır. Derlediğiniz platformların paketlerini kurun ve listeleyin: her derleme kendi hedefine uyanı bağlar. Bir React Native uygulaması ikisini listeler:',
    'The recipe, the license metadata and the header name. Installed with every variant.':
        'Tarif, lisans meta verisi ve başlık dosyası adı. Her varyantla birlikte kurulur.',
    'wasm32 libraries, `st` and `mt`, for the browser, Node.js and edge.':
        'Tarayıcı, Node.js ve edge için `st` ve `mt` wasm32 kütüphaneleri.',
    'arm64-v8a and x86_64 libraries, for [React Native](/guide/react-native/).':
        '[React Native](/guide/react-native/) için arm64-v8a ve x86_64 kütüphaneleri.',
    'Device and simulator libraries as an xcframework, for [React Native](/guide/react-native/).':
        '[React Native](/guide/react-native/) için xcframework olarak cihaz ve simülatör kütüphaneleri.',
    'arm64 and x64 libraries, for [Node.js addons](/guide/node/#addon), [Electron](/guide/electron/) and [native executables](/guide/executables/#native).':
        '[Node.js eklentileri](/guide/node/#addon), [Electron](/guide/electron/) ve [native programlar](/guide/executables/#native) için arm64 ve x64 kütüphaneleri.',
    '`wasm32-wasip3` libraries, for [WASI](/guide/executables/#wasi) commands and components.':
        '[WASI](/guide/executables/#wasi) komutları ve bileşenleri için `wasm32-wasip3` kütüphaneleri.',
    'Prebuilt Node-API addons: Node.js with nothing to build.':
        'Hazır Node-API eklentileri: derlenecek hiçbir şey olmadan Node.js.',
    'The upstream command-line tools, as npm commands that run on wasmtime.':
        'Upstream komut satırı araçları, wasmtime üzerinde çalışan npm komutları olarak.',
    'Licenses':
        'Lisanslar',
    "A port's npm `license` field is the wrapped library's license, and each platform package ships its license text as `LICENSE` (GDAL's also those of the libraries it compiles in, in `dist/licenses/`). Packages carry no notices file or SBOM: write them for what your build links with `crossbind licenses --notices --sbom`, which also flags copyleft licenses such as the LGPL of GEOS and libiconv ([CLI](/guide/cli/#licenses)).":
        "Bir portun npm'deki `license` alanı, sarmaladığı kütüphanenin lisansıdır; her platform paketi lisans metnini `LICENSE` olarak taşır (GDAL'ınki, içine derlediği kütüphanelerinkileri de `dist/licenses/` altında). Paketler bir bildirim dosyası ya da SBOM taşımaz: derlemenizin bağladıkları için bunları `crossbind licenses --notices --sbom` ile yazın; bu komut GEOS ve libiconv'un LGPL'i gibi copyleft lisansları da işaretler ([CLI](/guide/cli/#licenses)).",
    'Your own library can ship the same way: see [Publishing packages](/guide/publishing/).':
        'Kendi kütüphaneniz de aynı şekilde yayınlanabilir: [Paket yayınlama](/guide/publishing/) sayfasına bakın.',
    'The catalog':
        'Katalog',
    "[The catalog](/ports/) lists every library with its upstream version and license. Each library's page has the install commands for every platform and, where it has them, live apps that run in the browser, worked examples and command-line tools.":
        '[Katalog](/ports/) her kütüphaneyi upstream sürümü ve lisansıyla listeler. Her kütüphanenin sayfasında her platform için kurulum komutları ve varsa tarayıcıda çalışan canlı uygulamalar, ayrıntılı örnekler ve komut satırı araçları bulunur.',
    'Nothing to build':
        'Derlenecek bir şey yok',
    'Two kinds of package need no crossbind build. Every port has a `-standalone-napi` package for Node.js: npm installs the prebuilt addon for your machine, and the package exports every function, class and constant of the public headers ([Node.js](/guide/node/#addon)). For {count} ports, a `-standalone-wasi` package publishes the upstream command-line tools as npm commands (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) that run on wasmtime ([Executables](/guide/executables/#tools)). Both ship an SBOM and a `license` field covering everything linked in.':
        'İki tür paket crossbind derlemesi gerektirmez. Her portun Node.js için bir `-standalone-napi` paketi vardır: npm makinenize uygun hazır eklentiyi kurar ve paket, dışa açık başlık dosyalarının her fonksiyonunu, sınıfını ve sabitini dışa aktarır ([Node.js](/guide/node/#addon)). {count} port için bir `-standalone-wasi` paketi, upstream komut satırı araçlarını wasmtime üzerinde çalışan npm komutları olarak yayınlar (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) ([Programlar](/guide/executables/#tools)). İkisi de içine bağlanan her şeyi kapsayan bir SBOM ve bir `license` alanı taşır.',
    'Rebuilding from source':
        'Kaynaktan yeniden derleme',
    "To change a port's version, a flag or a patch, add `crossbind.overrides.js` next to your config. crossbind then rebuilds that dependency from source into `.crossbind/deps/` for each platform you build, and links it instead.":
        'Bir portun sürümünü, bir bayrağını ya da bir yamasını değiştirmek için yapılandırmanızın yanına `crossbind.overrides.js` ekleyin. crossbind bu bağımlılığı derlediğiniz her platform için kaynaktan `.crossbind/deps/` içine yeniden derler ve onun yerine bunu bağlar.',
    '`crossbind build --rebuild-deps <names>` rebuilds once without the file. iOS picks overrides up at `pod install`, so run it again after you change them.':
        '`crossbind build --rebuild-deps <names>`, dosya olmadan bir kez yeniden derler. iOS geçersiz kılmaları `pod install` sırasında alır; bu yüzden onları değiştirdikten sonra komutu yeniden çalıştırın.',
};
