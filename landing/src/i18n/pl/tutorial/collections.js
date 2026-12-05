// The tutorial's "Collections and bytes" lesson (tooling/learn/src/tutorial.js) in Polish, keyed by its English.
export default {
    Rust: 'Rust',
    'Collections and bytes': 'Kolekcje i bajty',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Lekcja {number} samouczka crossbind.',
    'Rust vectors, maps and byte slices as JavaScript arrays, objects and typed arrays.':
        'Wektory, mapy i wycinki bajtów z języka Rust jako tablice, obiekty i tablice typowane JavaScript.',
    'Rust collections cross as plain JavaScript values: a `Vec` is an array, a map with string keys is an object, and bytes are a `Uint8Array`.':
        'Kolekcje Rust przechodzą jako zwykłe wartości JavaScript: `Vec` to tablica, mapa z kluczami tekstowymi to obiekt, a bajty to `Uint8Array`.',
    '`sorted` takes an array and returns one, and `word_lengths` returns a `BTreeMap`, which arrives as an object keyed by its strings. Each is a deep copy: JavaScript and Rust share no collection.':
        '`sorted` przyjmuje tablicę i zwraca tablicę, a `word_lengths` zwraca `BTreeMap`, który trafia do kodu JavaScript jako obiekt z kluczami będącymi jego ciągami znaków. Za każdym razem to głęboka kopia: JavaScript i Rust nie współdzielą żadnej kolekcji.',
    '`invert` reads its `&[u8]` from a `Uint8Array` and returns a `Vec<u8>`, which arrives as a new `Uint8Array`. `&[f64]` and `Vec<f64>` cross the same way, as a `Float64Array`.':
        '`invert` odczytuje swój `&[u8]` z `Uint8Array` i zwraca `Vec<u8>`, który trafia do kodu JavaScript jako nowa tablica `Uint8Array`. `&[f64]` i `Vec<f64>` przechodzą tak samo, jako `Float64Array`.',
    'Try it': 'Wypróbuj',
    'Sort another list, then invert the inverted bytes to get the first array back.':
        'Posortuj inną listę, a potem odwróć odwrócone bajty, aby odzyskać pierwszą tablicę.',
    'Tutorial: {title}': 'Samouczek: {title}',
};
