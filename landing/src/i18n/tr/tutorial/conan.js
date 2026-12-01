// The tutorial's "A Conan package" lesson (tooling/learn/src/tutorial.js) in Turkish, keyed by its English.
export default {
    Libraries: 'Kütüphaneler',
    'A Conan package': 'Bir Conan paketi',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} crossbind öğreticisinin {number}. dersi.',
    'Use a C or C++ library from ConanCenter by naming it in the config.':
        "ConanCenter'daki bir C ya da C++ kütüphanesini yapılandırmada adlandırarak kullanın.",
    "ConanCenter's C and C++ libraries are a line of config away: `conan:zlib/zlib.h` is zlib's header from its Conan package.":
        "ConanCenter'ın C ve C++ kütüphaneleri tek satırlık bir yapılandırmayla kullanılabilir: `conan:zlib/zlib.h`, zlib Conan paketinden gelen başlık dosyası (header) demektir.",
    "`crossbind.config.js` names the package and its version, and crossbind has Conan build it for the platform. `main.js` imports from the header with `conan:` before the package's name, and the functions it names are bound.":
        "`crossbind.config.js` paketi ve sürümünü adlandırır; crossbind da Conan'a onu platform için derletir. `main.js`, paketin adının önüne `conan:` koyarak başlık dosyasından içe aktarır ve adlandırdığı fonksiyonlar JavaScript'e açılır.",
    'That suits a package with a C API. A C++ library that is all templates binds nothing by itself: include it from your own C++, as [A library in your C++](/tutorial/zstd/) does. [ConanCenter](/guide/conan/) covers both.':
        "Bu, C API'si olan bir pakete uyar. Tamamen şablonlardan (template) oluşan bir C++ kütüphanesi kendi başına hiçbir şeyi JavaScript'e açmaz: onu, [C++'ta bir kütüphane](/tutorial/zstd/) dersinin yaptığı gibi kendi C++ kodunuzdan dahil edin. [ConanCenter](/guide/conan/) ikisini de anlatır.",
    'Try it': 'Deneyin',
    'Ask `compressBound` about 10 bytes and about a million, and see how little the overhead grows.':
        '`compressBound` fonksiyonuna 10 baytı ve bir milyonu sorun; ek yükün ne kadar az büyüdüğünü görün.',
    'Tutorial: {title}': 'Öğretici: {title}',
};
