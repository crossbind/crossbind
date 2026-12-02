// The tutorial's "Collections and bytes" lesson (tooling/learn/src/tutorial.js) in Chinese (China), keyed by its English.
export default {
    Rust: 'Rust',
    'Collections and bytes': '集合与字节',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教程第 {number} 课。',
    'Rust vectors, maps and byte slices as JavaScript arrays, objects and typed arrays.':
        'Rust 的 vector、map 和字节切片，在 JavaScript 中分别是数组、对象和类型化数组。',
    'Rust collections cross as plain JavaScript values: a `Vec` is an array, a map with string keys is an object, and bytes are a `Uint8Array`.':
        'Rust 集合会以普通 JavaScript 值的形式传递：`Vec` 是数组，以字符串为键的 map 是对象，字节则是 `Uint8Array`。',
    '`sorted` takes an array and returns one, and `word_lengths` returns a `BTreeMap`, which arrives as an object keyed by its strings. Each is a deep copy: JavaScript and Rust share no collection.':
        '`sorted` 接受一个数组并返回一个数组，`word_lengths` 返回一个 `BTreeMap`，它会变成以其字符串为键的对象。每一个都是深拷贝：JavaScript 和 Rust 之间不共享任何集合。',
    '`invert` reads its `&[u8]` from a `Uint8Array` and returns a `Vec<u8>`, which arrives as a new `Uint8Array`. `&[f64]` and `Vec<f64>` cross the same way, as a `Float64Array`.':
        '`invert` 从 `Uint8Array` 中读取它的 `&[u8]`，并返回一个 `Vec<u8>`，后者会变成一个新的 `Uint8Array`。`&[f64]` 和 `Vec<f64>` 也以同样的方式传递，变成 `Float64Array`。',
    'Try it': '试一试',
    'Sort another list, then invert the inverted bytes to get the first array back.':
        '对另一个列表排序，然后把反转后的字节再反转一次，得到最初的数组。',
    'Tutorial: {title}': '教程：{title}',
};
