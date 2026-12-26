// The tutorial's "Collections and bytes" lesson (tooling/learn/src/tutorial.js) in Japanese, keyed by its English.
export default {
    Rust: 'Rust',
    'Collections and bytes': 'コレクションとバイト',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind チュートリアルのレッスン {number} です。',
    'Rust vectors, maps and byte slices as JavaScript arrays, objects and typed arrays.':
        'Rust のベクター、マップ、バイトスライスを、JavaScript の配列、オブジェクト、型付き配列として扱います。',
    'Rust collections cross as plain JavaScript values: a `Vec` is an array, a map with string keys is an object, and bytes are a `Uint8Array`.':
        'Rust のコレクションは通常の JavaScript の値として渡ります。`Vec` は配列に、文字列キーのマップはオブジェクトに、バイト列は `Uint8Array` になります。',
    '`sorted` takes an array and returns one, and `word_lengths` returns a `BTreeMap`, which arrives as an object keyed by its strings. Each is a deep copy: JavaScript and Rust share no collection.':
        '`sorted` は配列を受け取って配列を返し、`word_lengths` は `BTreeMap` を返します。これは文字列をキーとするオブジェクトとして届きます。どれもディープコピーで、JavaScript と Rust はコレクションを共有しません。',
    '`invert` reads its `&[u8]` from a `Uint8Array` and returns a `Vec<u8>`, which arrives as a new `Uint8Array`. `&[f64]` and `Vec<f64>` cross the same way, as a `Float64Array`.':
        '`invert` は `&[u8]` を `Uint8Array` から読み取り、`Vec<u8>` を返します。これは新しい `Uint8Array` として届きます。`&[f64]` と `Vec<f64>` も同じように、`Float64Array` として渡ります。',
    'Try it': '試してみる',
    'Sort another list, then invert the inverted bytes to get the first array back.':
        '別のリストを並べ替え、次に反転したバイト列をもう一度反転して、最初の配列に戻してみましょう。',
    'Tutorial: {title}': 'チュートリアル：{title}',
};
