// The tutorial's "Collections and bytes" lesson (tooling/learn/src/tutorial.js) in German, keyed by its English.
export default {
    Rust: 'Rust',
    'Collections and bytes': 'Sammlungen und Bytes',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lektion {number} des crossbind-Tutorials.',
    'Rust vectors, maps and byte slices as JavaScript arrays, objects and typed arrays.':
        'Rust-Vektoren, -Maps und -Byte-Slices als JavaScript-Arrays, -Objekte und Typed Arrays.',
    'Rust collections cross as plain JavaScript values: a `Vec` is an array, a map with string keys is an object, and bytes are a `Uint8Array`.':
        'Rust-Sammlungen gelangen als einfache JavaScript-Werte herüber: Ein `Vec` ist ein Array, eine Map mit String-Schlüsseln ein Objekt, und Bytes sind ein `Uint8Array`.',
    '`sorted` takes an array and returns one, and `word_lengths` returns a `BTreeMap`, which arrives as an object keyed by its strings. Each is a deep copy: JavaScript and Rust share no collection.':
        '`sorted` nimmt ein Array und gibt eines zurück, und `word_lengths` gibt eine `BTreeMap` zurück, die als Objekt mit ihren Strings als Schlüsseln ankommt. Jedes ist eine tiefe Kopie: JavaScript und Rust teilen sich keine Sammlung.',
    '`invert` reads its `&[u8]` from a `Uint8Array` and returns a `Vec<u8>`, which arrives as a new `Uint8Array`. `&[f64]` and `Vec<f64>` cross the same way, as a `Float64Array`.':
        '`invert` liest sein `&[u8]` aus einem `Uint8Array` und gibt einen `Vec<u8>` zurück, der als neues `Uint8Array` ankommt. `&[f64]` und `Vec<f64>` gelangen genauso herüber, als `Float64Array`.',
    'Try it': 'Ausprobieren',
    'Sort another list, then invert the inverted bytes to get the first array back.':
        'Sortiere eine andere Liste und invertiere dann die invertierten Bytes, um das erste Array zurückzubekommen.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
