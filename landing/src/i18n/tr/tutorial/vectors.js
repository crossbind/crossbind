// The tutorial's "Vectors and maps" lesson (tooling/learn/src/tutorial.js) in Turkish, keyed by its English.
export default {
    'C++': 'C++',
    'Vectors and maps': "Vector ve map'ler",
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} crossbind öğreticisinin {number}. dersi.',
    'Pass arrays to C++ vectors and read the vectors and maps C++ returns.':
        "C++ vector'lerine dizi verin ve C++'ın döndürdüğü vector ve map'leri okuyun.",
    'A `std::vector` parameter takes a plain array. A vector or a map that C++ returns arrives as an object with methods of its own.':
        "Bir `std::vector` parametresi düz bir dizi alır. C++'ın döndürdüğü bir vector ya da map, kendi metotları olan bir nesne olarak gelir.",
    '`mean` takes a `std::vector<double>` and `main.js` hands it an array. `split` returns a `std::vector<std::string>`, which `m.toArray` turns into an array; `m` is the module `initNative()` resolves to.':
        '`mean` bir `std::vector<double>` alır ve `main.js` ona bir dizi verir. `split` bir `std::vector<std::string>` döndürür; `m.toArray` onu diziye çevirir. `m`, `initNative()` çağrısının çözümlendiği modüldür.',
    '`countWords` returns a `std::map<std::string, int>`, read with `get(key)` and `size()`. In a Web Worker a returned vector is a plain array already; `toArray` takes both, so the same line works there.':
        "`countWords` bir `std::map<std::string, int>` döndürür; `get(key)` ve `size()` ile okunur. Bir Web Worker'da dönen vector zaten düz bir dizidir; `toArray` ikisini de kabul eder, bu yüzden aynı satır orada da çalışır.",
    'Try it': 'Deneyin',
    'Split a sentence on its spaces, and look up a word that is not in `counts`.':
        'Bir cümleyi boşluklarından bölün ve `counts` içinde olmayan bir kelimeyi arayın.',
    'Tutorial: {title}': 'Öğretici: {title}',
};
