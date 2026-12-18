// The guide's "Data files" page (src/guide/pages/data-files.js) in Turkish, keyed by its English.
export default {
    'Data files': 'Veri dosyaları',
    'Ship the data files a native library needs, and point it at them on every platform.':
        'Bir native kütüphanenin ihtiyaç duyduğu veri dosyalarını gönderin ve her platformda kütüphaneyi onlara yönlendirin.',
    'Many C++ libraries need data files: PROJ its coordinate database, GDAL its format tables, OpenSSL a CA bundle. Declare them once in `data`, and they are copied to the right place on every platform, with matching environment variables.':
        'Birçok C++ kütüphanesi veri dosyalarına ihtiyaç duyar: PROJ koordinat veritabanına, GDAL biçim tablolarına, OpenSSL bir CA paketine. Onları `data` içinde bir kez bildirin; her platformda doğru yere, uygun ortam değişkenleriyle birlikte kopyalanırlar.',
    'The shape': 'Yapısı',
    'Use `data` for the files to copy and `env` for the names your native code reads. Both can be functions of the target.':
        'Kopyalanacak dosyalar için `data`, native kodunuzun okuduğu ortam değişkenleri için `env` kullanın. İkisi de hedefe göre değer döndüren bir fonksiyon olabilir.',
    'How data paths resolve': 'Veri yolları nasıl çözümlenir',
    'In `data`, the **key** is where the files are in the build (`share/proj`), and the **value** is where they land on the target platform.':
        '`data` içinde **anahtar**, dosyaların derlemedeki yeridir (`share/proj`); **değer** ise hedef platformda varacakları yerdir.',
    "A value starting with `/` is an absolute path in the module's virtual filesystem, as `/usr/share/proj` in the browser entry.":
        '`/` ile başlayan bir değer, tarayıcı girdisindeki `/usr/share/proj` gibi, modülün sanal dosya sisteminde mutlak bir yoldur.',
    "A value without a leading slash is relative to the platform's data folder, which `_CROSSBIND_DATA_PATH_` expands to.":
        'Başında eğik çizgi olmayan bir değer, platformun veri klasörüne göredir; `_CROSSBIND_DATA_PATH_` bu klasöre genişler.',
    'So the browser entry differs: in the browser everything lives in the virtual filesystem, while Node.js and mobile apps have a real data folder on disk.':
        'Bu yüzden tarayıcı girdisi farklıdır: tarayıcıda her şey sanal dosya sisteminde yaşar, Node.js ve mobil uygulamaların ise diskte gerçek bir veri klasörü vardır.',
    'Environment variables': 'Ortam değişkenleri',
    '`env` values reach the running module, with `_CROSSBIND_DATA_PATH_` replaced by the data folder.':
        '`env` değerleri çalışan modüle ulaşır; içlerindeki `_CROSSBIND_DATA_PATH_` veri klasörüyle değiştirilir.',
    '`initNative()` takes `env` as well, for values not known at build time ([Runtime API](/reference/js/init-native/#logging)).':
        'Derleme anında bilinmeyen değerler için `initNative()` da `env` alır ([Runtime API](/reference/js/init-native/#logging)).',
    'Assets that come with a package': 'Bir paketle gelen veri dosyaları',
    "A prebuilt package declares its own data, so installing `@crossbind/extension-proj` brings the coordinate database and its `PROJ_LIB` setting along. Write `data` only for data of your own, or to change where a dependency's data goes.":
        'Hazır bir paket kendi verisini bildirir; bu yüzden `@crossbind/extension-proj` kurmak, koordinat veritabanını ve onun `PROJ_LIB` ayarını da getirir. `data` yalnızca kendi verileriniz için ya da bir bağımlılığın verisinin gideceği yeri değiştirmek için yazın.',
    WASI: 'WASI',
    'A WASI command of your own gets a `data/` folder beside it: pass `--dir` and `--env` to `wasmtime run` yourself ([Executables](/guide/executables/#wasi)). The prebuilt command-line tools set both up for you.':
        'Kendi WASI komutunuzun yanında bir `data/` klasörü olur: `--dir` ve `--env` seçeneklerini `wasmtime run` komutuna kendiniz verin ([Programlar](/guide/executables/#wasi)). Hazır komut satırı araçları ikisini de sizin için ayarlar.',
    'Other target settings': 'Diğer hedef ayarları',
    'The same entries hold the build settings of each target:':
        'Aynı girdiler her hedefin derleme ayarlarını da tutar:',
    Key: 'Anahtar',
    Effect: 'Etkisi',
    'extra compiler flags for the sources crossbind compiles itself':
        "crossbind'ın kendisinin derlediği kaynaklar için ek derleyici bayrakları",
    'extra flags for the linker on the selected targets': 'seçilen hedeflerde bağlayıcıya verilen ek bayraklar',
    'environment variables for the build and the running module': 'derleme ve çalışan modül için ortam değişkenleri',
    'data files to ship, as described above': 'yukarıda anlatıldığı gibi gönderilecek veri dosyaları',
    'leave out named extensions': 'adı verilen uzantıları dışarıda bırakır',
    'More in [Configuration](/reference/config/crossbind-config/#target-specs).':
        'Daha fazlası: [Yapılandırma](/reference/config/crossbind-config/#target-specs).',
};
