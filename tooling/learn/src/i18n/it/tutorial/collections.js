// The tutorial's "Collections and bytes" lesson (tooling/learn/src/tutorial.js) in Italian, keyed by its English.
export default {
    Rust: 'Rust',
    'Collections and bytes': 'Collezioni e byte',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lezione {number} del tutorial di crossbind.',
    'Rust vectors, maps and byte slices as JavaScript arrays, objects and typed arrays.':
        'Vettori, mappe e slice di byte Rust come array, oggetti e array tipizzati JavaScript.',
    'Rust collections cross as plain JavaScript values: a `Vec` is an array, a map with string keys is an object, and bytes are a `Uint8Array`.':
        'Le collezioni Rust passano come semplici valori JavaScript: un `Vec` è un array, una mappa con chiavi stringa è un oggetto, e i byte sono un `Uint8Array`.',
    '`sorted` takes an array and returns one, and `word_lengths` returns a `BTreeMap`, which arrives as an object keyed by its strings. Each is a deep copy: JavaScript and Rust share no collection.':
        '`sorted` accetta un array e ne restituisce uno, e `word_lengths` restituisce una `BTreeMap`, che arriva come oggetto indicizzato dalle sue stringhe. Ognuno è una copia profonda: JavaScript e Rust non condividono alcuna collezione.',
    '`invert` reads its `&[u8]` from a `Uint8Array` and returns a `Vec<u8>`, which arrives as a new `Uint8Array`. `&[f64]` and `Vec<f64>` cross the same way, as a `Float64Array`.':
        '`invert` legge il suo `&[u8]` da un `Uint8Array` e restituisce un `Vec<u8>`, che arriva come nuovo `Uint8Array`. `&[f64]` e `Vec<f64>` passano allo stesso modo, come `Float64Array`.',
    'Try it': 'Prova tu',
    'Sort another list, then invert the inverted bytes to get the first array back.':
        'Ordina un’altra lista, poi inverti i byte invertiti per riottenere il primo array.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
