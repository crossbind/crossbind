// The tutorial's "Collections and bytes" lesson (tooling/learn/src/tutorial.js) in Korean, keyed by its English.
export default {
    Rust: 'Rust',
    'Collections and bytes': '컬렉션과 바이트',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} crossbind 자습서 {number}단계입니다.',
    'Rust vectors, maps and byte slices as JavaScript arrays, objects and typed arrays.':
        'JavaScript 배열, 객체, 형식화 배열로 다루는 Rust 벡터, 맵, 바이트 슬라이스.',
    'Rust collections cross as plain JavaScript values: a `Vec` is an array, a map with string keys is an object, and bytes are a `Uint8Array`.':
        'Rust 컬렉션은 일반 JavaScript 값으로 넘어갑니다. `Vec`은 배열, 문자열 키를 가진 맵은 객체, 바이트는 `Uint8Array`가 됩니다.',
    '`sorted` takes an array and returns one, and `word_lengths` returns a `BTreeMap`, which arrives as an object keyed by its strings. Each is a deep copy: JavaScript and Rust share no collection.':
        '`sorted`는 배열을 받아 배열을 반환하고, `word_lengths`는 `BTreeMap`을 반환하며, 이는 문자열을 키로 하는 객체로 도착합니다. 각각은 깊은 복사본이므로 JavaScript와 Rust는 어떤 컬렉션도 공유하지 않습니다.',
    '`invert` reads its `&[u8]` from a `Uint8Array` and returns a `Vec<u8>`, which arrives as a new `Uint8Array`. `&[f64]` and `Vec<f64>` cross the same way, as a `Float64Array`.':
        '`invert`는 `Uint8Array`에서 `&[u8]`을 읽고 `Vec<u8>`을 반환하며, 이는 새 `Uint8Array`로 도착합니다. `&[f64]`와 `Vec<f64>`도 같은 방식으로 `Float64Array`로 넘어갑니다.',
    'Try it': '해 보기',
    'Sort another list, then invert the inverted bytes to get the first array back.':
        '다른 목록을 정렬한 다음, 반전한 바이트를 다시 반전해 처음 배열을 되찾아 보세요.',
    'Tutorial: {title}': '자습서: {title}',
};
