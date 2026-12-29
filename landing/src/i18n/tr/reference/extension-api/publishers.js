// The reference's "Publishers, installers, commands and keys" page (src/reference/pages/extension-api/publishers.js) in Turkish, keyed by its English.
export default {
    'Publishers, packagers and commands': 'Yayıncılar, paket oluşturucular ve komutlar',
    'A publisher declares the files it accepts.': 'Bir yayıncı kabul ettiği dosyaları bildirir.',
    'A publisher declares the files it accepts. Crossbind finds the path from each output through any packagers that can make the requested form.':
        'Bir yayıncı kabul ettiği dosyaları bildirir. Crossbind, istenen biçimi üretebilen paket oluşturucular üzerinden her çıktıdan giden yolu bulur.',
    'What a store takes': 'Bir mağazanın aldıkları',
    'Use platform names for one call per platform, `any` for a single call across platforms or `project` to receive the project itself.':
        'Her platform için ayrı bir çağrı istiyorsanız platform adlarını, bütün platformlar için tek bir çağrı istiyorsanız `any` değerini, projenin kendisini almak için de `project` değerini kullanın.',
    'Request a form from one output. If two outputs qualify, use `-o` to select one. Omit the form to receive all matching files.':
        'Bir çıktıdan bir biçim isteyin. İki çıktı da uygunsa birini seçmek için `-o` kullanın. Eşleşen bütün dosyaları almak için biçimi yazmayın.',
    'Declare options for the upload command.': 'Yükleme komutunun seçeneklerini bildirin.',
    'Validate the request before building. A returned session is available to the upload.':
        'İsteği derlemeden önce doğrulayın. Dönen oturum yüklemede kullanılabilir.',
    'Send the selected files or the project.': 'Seçilen dosyaları ya da projeyi gönderin.',
    'A project upload': 'Bir proje yüklemesi',
    'A call groups one version. Crossbind rejects different versions and conflicting filenames before sending files.':
        'Bir çağrı tek bir sürümü bir araya getirir. Crossbind, dosyaları göndermeden önce farklı sürümleri ve çakışan dosya adlarını reddeder.',
    '`files` contains each file’s path, form, architecture and product. `product` at the call level contains the facts shared by the whole group.':
        '`files` her dosyanın yolunu, biçimini, mimarisini ve ürününü içerir. Çağrı düzeyindeki `product` ise bütün grubun paylaştığı bilgileri içerir.',
    'A packager': 'Bir paket oluşturucu',
    'Declare `packager.from` as a map of platforms to input forms. `makes` names the resulting form. The `make` callback receives the file, platform, architecture, product and work directory and returns the files it produced. An installer is one use of a packager.':
        "`packager.from` değerini platformları girdi biçimleriyle eşleyen bir nesne olarak bildirin. `makes` ortaya çıkan biçimi adlandırır. `make` callback'i dosyayı, platformu, mimariyi, ürünü ve çalışma dizinini alır ve ürettiği dosyaları döndürür. Yükleyici, paket oluşturucunun kullanımlarından biridir.",
    'Extension commands': 'Uzantı komutları',
    'An extension named `notes` exposes that command as `crossbind notes open todo.md --theme dark`. Missing arguments, extra words and unknown options stop the command.':
        '`notes` adlı bir uzantı bu komutu `crossbind notes open todo.md --theme dark` olarak sunar. Eksik argümanlar, fazla kelimeler ve bilinmeyen seçenekler komutu durdurur.',
    "With `platform: true` the command works for one platform, which `-p` names. `run` also gets `output(name)`, a release of one of the project’s outputs: `await output('app')` gives its `product`, the facts a publisher gets, and `page()`, which builds its page and resolves to the folder.":
        "`platform: true` ile komut, `-p` seçeneğinin adını verdiği tek bir platform için çalışır. `run` ayrıca projenin çıktılarından birinin yayın derlemesi olan `output(name)` fonksiyonunu alır: `await output('app')`, bir yayınlayıcının aldığı bilgiler olan `product` ile sayfasını derleyip klasörünü döndüren `page()` fonksiyonunu verir.",
    'Settings and keys': 'Ayarlar ve anahtarlar',
    'A setting declares `help` and may supply a default or mark a path or secret. Use `keys` to describe how to create or import a key. The core saves declared settings and puts secrets in the system keychain when available. See [crossbind config](/reference/cli/config/).':
        "Bir ayar `help` bildirir; bir varsayılan değer verebilir ya da kendini yol veya secret olarak işaretleyebilir. Bir anahtarın nasıl oluşturulacağını ya da içe aktarılacağını tanımlamak için `keys` kullanın. Çekirdek, bildirilen ayarları kaydeder; secret'ları da mümkünse sistemin anahtar zincirine koyar. Bkz. [crossbind config](/reference/cli/config/).",
    Installers: 'Yükleyiciler',
};
