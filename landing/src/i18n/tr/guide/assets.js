// The guide's "Data files" page (src/guide/pages/assets.js) in Turkish, keyed by its English.
export default {
    'Data files':
        'Veri dosyaları',
    'Ship the data files a native library needs, and point it at them on every platform.':
        'Bir native kütüphanenin ihtiyaç duyduğu veri dosyalarını gönderin ve her platformda kütüphaneyi onlara yönlendirin.',
    'Many C++ libraries need data files: PROJ its coordinate database, GDAL its format tables, OpenSSL a CA bundle. Declare them once in `targetSpecs`, and they are copied to the right place on every platform, with matching environment variables.':
        'Birçok C++ kütüphanesi veri dosyalarına ihtiyaç duyar: PROJ koordinat veritabanına, GDAL biçim tablolarına, OpenSSL bir CA paketine. Onları `targetSpecs` içinde bir kez bildirin; her platformda doğru yere, uygun ortam değişkenleriyle birlikte kopyalanırlar.',
    'The shape':
        'Yapısı',
    'In a `targetSpecs` entry ([how entries match](/guide/configuration/#target-specs)), `specs.data` copies files and `specs.env` sets environment variables in the running module:':
        'Bir `targetSpecs` girdisinde ([girdiler nasıl eşleşir](/guide/configuration/#target-specs)) `specs.data` dosyaları kopyalar, `specs.env` de çalışan modülde ortam değişkenlerini belirler:',
    'How data paths resolve':
        'Veri yolları nasıl çözümlenir',
    'In `data`, the **key** is where the files are in the build (`share/proj`), and the **value** is where they land on the target platform.':
        '`data` içinde **anahtar**, dosyaların derlemedeki yeridir (`share/proj`); **değer** ise hedef platformda varacakları yerdir.',
    "A value starting with `/` is an absolute path in the module's virtual filesystem, as `/usr/share/proj` in the browser entry.":
        '`/` ile başlayan bir değer, tarayıcı girdisindeki `/usr/share/proj` gibi, modülün sanal dosya sisteminde mutlak bir yoldur.',
    "A value without a leading slash is relative to the platform's data folder, which `_CROSSBIND_DATA_PATH_` expands to.":
        'Başında eğik çizgi olmayan bir değer, platformun veri klasörüne göredir; `_CROSSBIND_DATA_PATH_` bu klasöre genişler.',
    'So the browser entry differs: in the browser everything lives in the virtual filesystem, while Node.js and mobile apps have a real data folder on disk.':
        'Bu yüzden tarayıcı girdisi farklıdır: tarayıcıda her şey sanal dosya sisteminde yaşar, Node.js ve mobil uygulamaların ise diskte gerçek bir veri klasörü vardır.',
    'Environment variables':
        'Ortam değişkenleri',
    '`specs.env` values reach the running module, with `_CROSSBIND_DATA_PATH_` replaced by the data folder. A value can also be a function of `(state, target)` that returns a string, for a path known only at build time.':
        '`specs.env` değerleri, `_CROSSBIND_DATA_PATH_` veri klasörüyle değiştirilmiş olarak çalışan modüle ulaşır. Yalnızca derleme anında bilinen bir yol için bir değer, dize döndüren bir `(state, target)` fonksiyonu da olabilir.',
    '`initNative()` takes `env` as well, for values not known at build time ([Runtime API](/guide/runtime-api/#logging)).':
        'Derleme anında bilinmeyen değerler için `initNative()` da `env` alır ([Runtime API](/guide/runtime-api/#logging)).',
    'Assets that come with a package':
        'Bir paketle gelen veri dosyaları',
    "A prebuilt package declares its own data, so installing `@crossbind/extension-proj` brings the coordinate database and its `PROJ_LIB` setting along. Write `targetSpecs` only for data of your own, or to change where a dependency's data goes.":
        'Hazır bir paket kendi verisini bildirir; bu yüzden `@crossbind/extension-proj` kurmak, koordinat veritabanını ve onun `PROJ_LIB` ayarını da getirir. `targetSpecs` yalnızca kendi verileriniz için ya da bir bağımlılığın verisinin gideceği yeri değiştirmek için yazın.',
    'WASI':
        'WASI',
    'A WASI command of your own gets a `data/` folder beside it: pass `--dir` and `--env` to `wasmtime run` yourself ([Executables](/guide/executables/#wasi)). The prebuilt command-line tools set both up for you.':
        'Kendi WASI komutunuzun yanında bir `data/` klasörü olur: `--dir` ve `--env` seçeneklerini `wasmtime run` komutuna kendiniz verin ([Programlar](/guide/executables/#wasi)). Hazır komut satırı araçları ikisini de sizin için ayarlar.',
    'What else targetSpecs carries':
        'targetSpecs başka neler taşır',
    'The same entries hold the build settings of each target:':
        'Aynı girdiler her hedefin derleme ayarlarını da tutar:',
    'Key':
        'Anahtar',
    'Effect':
        'Etkisi',
    'extra compiler flags for the sources crossbind compiles itself':
        "crossbind'ın kendisinin derlediği kaynaklar için ek derleyici bayrakları",
    'extra flags for the emscripten link (wasm only)':
        'emscripten bağlama adımı için ek bayraklar (yalnızca wasm)',
    'extra flags for the wasi command link':
        'wasi komutunun bağlama adımı için ek bayraklar',
    'environment variables for the build and the running module':
        'derleme ve çalışan modül için ortam değişkenleri',
    'data files to ship, as described above':
        'yukarıda anlatıldığı gibi gönderilecek veri dosyaları',
    'drop a specific `.a` from the link line':
        'belirli bir `.a` dosyasını bağlama satırından çıkarır',
    'More in [Configuration](/guide/configuration/#target-specs).':
        'Daha fazlası: [Yapılandırma](/guide/configuration/#target-specs).',
};
