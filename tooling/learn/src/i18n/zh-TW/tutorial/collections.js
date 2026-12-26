// The tutorial's "Collections and bytes" lesson (tooling/learn/src/tutorial.js) in Chinese (Taiwan), keyed by its English.
export default {
    Rust: 'Rust',
    'Collections and bytes': '集合與位元組',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教學第 {number} 課。',
    'Rust vectors, maps and byte slices as JavaScript arrays, objects and typed arrays.':
        'Rust 的 vector、map 和位元組切片，在 JavaScript 中分別是陣列、物件和型別陣列。',
    'Rust collections cross as plain JavaScript values: a `Vec` is an array, a map with string keys is an object, and bytes are a `Uint8Array`.':
        'Rust 集合會以一般 JavaScript 值的形式傳遞：`Vec` 是陣列，以字串為鍵的 map 是物件，位元組則是 `Uint8Array`。',
    '`sorted` takes an array and returns one, and `word_lengths` returns a `BTreeMap`, which arrives as an object keyed by its strings. Each is a deep copy: JavaScript and Rust share no collection.':
        '`sorted` 接受一個陣列並回傳一個陣列，`word_lengths` 回傳一個 `BTreeMap`，它會變成以其字串為鍵的物件。每一個都是深層複製：JavaScript 和 Rust 之間不共用任何集合。',
    '`invert` reads its `&[u8]` from a `Uint8Array` and returns a `Vec<u8>`, which arrives as a new `Uint8Array`. `&[f64]` and `Vec<f64>` cross the same way, as a `Float64Array`.':
        '`invert` 從 `Uint8Array` 讀取它的 `&[u8]`，並回傳一個 `Vec<u8>`，後者會變成一個新的 `Uint8Array`。`&[f64]` 和 `Vec<f64>` 也以同樣的方式傳遞，變成 `Float64Array`。',
    'Try it': '試試看',
    'Sort another list, then invert the inverted bytes to get the first array back.':
        '排序另一個清單，然後把反轉後的位元組再反轉一次，取回最初的陣列。',
    'Tutorial: {title}': '教學：{title}',
};
