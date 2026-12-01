// The tutorial's "Files" lesson (tooling/learn/src/tutorial.js) in Turkish, keyed by its English.
export default {
    Runtime: 'Çalışma zamanı',
    Files: 'Dosyalar',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} crossbind öğreticisinin {number}. dersi.',
    "Read and write files from C++ and from JavaScript in the module's file system.":
        "Modülün dosya sisteminde C++'tan ve JavaScript'ten dosya okuyun ve yazın.",
    "C++ reads and writes files with its own library. On the web they live in the module's file system, which JavaScript reaches too.":
        "C++ dosyaları kendi kütüphanesiyle okur ve yazar. Web'de dosyalar, JavaScript'in de ulaşabildiği modülün dosya sisteminde yaşar.",
    '`m.FS` is that file system. `main.js` writes a file under `/memfs`, the folder kept in memory, and C++ then opens the same path with `std::ifstream` and `std::ofstream`, as it would on a disk.':
        '`m.FS` o dosya sistemidir. `main.js`, bellekte tutulan klasör olan `/memfs` altına bir dosya yazar; C++ da sonra aynı yolu, diskteymiş gibi `std::ifstream` ve `std::ofstream` ile açar.',
    'A file under `/memfs` lasts as long as the page. A browser app that needs it after a reload writes under `/opfs`, which needs the Web Worker. On Node.js the same C++ opens real paths. [Files](/guide/filesystem/) has the details.':
        "`/memfs` altındaki bir dosya sayfa açık kaldığı sürece yaşar. Yenilemeden sonra da ona ihtiyaç duyan bir tarayıcı uygulaması `/opfs` altına yazar; bunun için Web Worker gerekir. Node.js'te aynı C++ kodu gerçek yolları açar. Ayrıntılar [Dosyalar](/guide/filesystem/) sayfasında.",
    'Try it': 'Deneyin',
    'Append two more lines from JavaScript and count again.': "JavaScript'ten iki satır daha ekleyin ve yeniden sayın.",
    'Tutorial: {title}': 'Öğretici: {title}',
};
