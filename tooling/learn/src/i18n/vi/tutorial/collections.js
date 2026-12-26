// The tutorial's "Collections and bytes" lesson (tooling/learn/src/tutorial.js) in Vietnamese, keyed by its English.
export default {
    Rust: 'Rust',
    'Collections and bytes': 'Collection và byte',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Bài {number} trong hướng dẫn tương tác của crossbind.',
    'Rust vectors, maps and byte slices as JavaScript arrays, objects and typed arrays.':
        'Vector, map và byte slice của Rust dưới dạng mảng, object và typed array của JavaScript.',
    'Rust collections cross as plain JavaScript values: a `Vec` is an array, a map with string keys is an object, and bytes are a `Uint8Array`.':
        'Collection của Rust đi qua dưới dạng giá trị JavaScript thông thường: một `Vec` là một mảng, một map có key là chuỗi là một object, và byte là một `Uint8Array`.',
    '`sorted` takes an array and returns one, and `word_lengths` returns a `BTreeMap`, which arrives as an object keyed by its strings. Each is a deep copy: JavaScript and Rust share no collection.':
        '`sorted` nhận một mảng và trả về một mảng, còn `word_lengths` trả về một `BTreeMap`, đến dưới dạng object có key là các chuỗi của nó. Mỗi giá trị là một bản sao sâu: JavaScript và Rust không dùng chung collection nào.',
    '`invert` reads its `&[u8]` from a `Uint8Array` and returns a `Vec<u8>`, which arrives as a new `Uint8Array`. `&[f64]` and `Vec<f64>` cross the same way, as a `Float64Array`.':
        '`invert` đọc `&[u8]` của nó từ một `Uint8Array` và trả về một `Vec<u8>`, đến dưới dạng một `Uint8Array` mới. `&[f64]` và `Vec<f64>` đi qua theo cùng cách, dưới dạng `Float64Array`.',
    'Try it': 'Thử ngay',
    'Sort another list, then invert the inverted bytes to get the first array back.':
        'Sắp xếp một danh sách khác, rồi đảo lại các byte đã đảo để lấy lại mảng ban đầu.',
    'Tutorial: {title}': 'Hướng dẫn tương tác: {title}',
};
