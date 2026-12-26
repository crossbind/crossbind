// The tutorial's "Collections and bytes" lesson (tooling/learn/src/tutorial.js) in French, keyed by its English.
export default {
    Rust: 'Rust',
    'Collections and bytes': 'Collections et octets',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Leçon {number} du tutoriel crossbind.',
    'Rust vectors, maps and byte slices as JavaScript arrays, objects and typed arrays.':
        'Vecteurs, maps et slices d’octets Rust sous forme de tableaux, d’objets et de tableaux typés JavaScript.',
    'Rust collections cross as plain JavaScript values: a `Vec` is an array, a map with string keys is an object, and bytes are a `Uint8Array`.':
        'Les collections Rust passent sous forme de valeurs JavaScript ordinaires\u00a0: un `Vec` est un tableau, une map dont les clés sont des chaînes est un objet, et des octets sont un `Uint8Array`.',
    '`sorted` takes an array and returns one, and `word_lengths` returns a `BTreeMap`, which arrives as an object keyed by its strings. Each is a deep copy: JavaScript and Rust share no collection.':
        '`sorted` prend un tableau et en renvoie un, et `word_lengths` renvoie une `BTreeMap`, qui arrive sous forme d’objet indexé par ses chaînes. Chaque valeur est une copie profonde\u00a0: JavaScript et Rust ne partagent aucune collection.',
    '`invert` reads its `&[u8]` from a `Uint8Array` and returns a `Vec<u8>`, which arrives as a new `Uint8Array`. `&[f64]` and `Vec<f64>` cross the same way, as a `Float64Array`.':
        '`invert` lit son `&[u8]` depuis un `Uint8Array` et renvoie un `Vec<u8>`, qui arrive sous forme d’un nouveau tableau `Uint8Array`. `&[f64]` et `Vec<f64>` passent de la même façon, sous forme de `Float64Array`.',
    'Try it': 'Essayer',
    'Sort another list, then invert the inverted bytes to get the first array back.':
        'Triez une autre liste, puis inversez les octets inversés pour retrouver le tableau de départ.',
    'Tutorial: {title}': 'Tutoriel\u00a0: {title}',
};
