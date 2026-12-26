// The tutorial's "Collections and bytes" lesson (tooling/learn/src/tutorial.js) in Spanish, keyed by its English.
export default {
    Rust: 'Rust',
    'Collections and bytes': 'Colecciones y bytes',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lección {number} del tutorial de crossbind.',
    'Rust vectors, maps and byte slices as JavaScript arrays, objects and typed arrays.':
        'Vectores, mapas y slices de bytes de Rust como arrays, objetos y arrays tipados de JavaScript.',
    'Rust collections cross as plain JavaScript values: a `Vec` is an array, a map with string keys is an object, and bytes are a `Uint8Array`.':
        'Las colecciones de Rust cruzan como valores simples de JavaScript: un `Vec` es un array, un mapa con claves de tipo string es un objeto, y los bytes son un `Uint8Array`.',
    '`sorted` takes an array and returns one, and `word_lengths` returns a `BTreeMap`, which arrives as an object keyed by its strings. Each is a deep copy: JavaScript and Rust share no collection.':
        '`sorted` recibe un array y devuelve otro, y `word_lengths` devuelve un `BTreeMap`, que llega como un objeto con sus strings como claves. Cada uno es una copia profunda: JavaScript y Rust no comparten ninguna colección.',
    '`invert` reads its `&[u8]` from a `Uint8Array` and returns a `Vec<u8>`, which arrives as a new `Uint8Array`. `&[f64]` and `Vec<f64>` cross the same way, as a `Float64Array`.':
        '`invert` lee su `&[u8]` de un `Uint8Array` y devuelve un `Vec<u8>`, que llega como un `Uint8Array` nuevo. `&[f64]` y `Vec<f64>` cruzan del mismo modo, como un `Float64Array`.',
    'Try it': 'Pruébalo',
    'Sort another list, then invert the inverted bytes to get the first array back.':
        'Ordena otra lista y luego invierte los bytes invertidos para recuperar el primer array.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
