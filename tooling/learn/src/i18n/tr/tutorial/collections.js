// The tutorial's "Collections and bytes" lesson (tooling/learn/src/tutorial.js) in Turkish, keyed by its English.
export default {
    Rust: 'Rust',
    'Collections and bytes': 'Koleksiyon ve baytlar',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} crossbind öğreticisinin {number}. dersi.',
    'Rust vectors, maps and byte slices as JavaScript arrays, objects and typed arrays.':
        "Rust vector'leri, map'leri ve bayt slice'ları; JavaScript dizileri, nesneleri ve tipli dizileri olarak.",
    'Rust collections cross as plain JavaScript values: a `Vec` is an array, a map with string keys is an object, and bytes are a `Uint8Array`.':
        'Rust koleksiyonları düz JavaScript değerleri olarak geçer: bir `Vec` dizi, string anahtarlı bir map nesne, baytlar da bir `Uint8Array` olur.',
    '`sorted` takes an array and returns one, and `word_lengths` returns a `BTreeMap`, which arrives as an object keyed by its strings. Each is a deep copy: JavaScript and Rust share no collection.':
        "`sorted` bir dizi alır ve bir dizi döndürür; `word_lengths` ise string'leriyle anahtarlanmış bir nesne olarak gelen bir `BTreeMap` döndürür. Her biri derin bir kopyadır: JavaScript ile Rust hiçbir koleksiyonu paylaşmaz.",
    '`invert` reads its `&[u8]` from a `Uint8Array` and returns a `Vec<u8>`, which arrives as a new `Uint8Array`. `&[f64]` and `Vec<f64>` cross the same way, as a `Float64Array`.':
        '`invert`, `&[u8]` parametresini bir `Uint8Array` değerinden okur ve yeni bir `Uint8Array` olarak gelen bir `Vec<u8>` döndürür. `&[f64]` ve `Vec<f64>` de aynı şekilde, `Float64Array` olarak geçer.',
    'Try it': 'Deneyin',
    'Sort another list, then invert the inverted bytes to get the first array back.':
        'Başka bir listeyi sıralayın, sonra ilk diziyi geri almak için tersine çevrilmiş baytları yeniden tersine çevirin.',
    'Tutorial: {title}': 'Öğretici: {title}',
};
