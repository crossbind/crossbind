// The tutorial's "Structs and enums" lesson (tooling/learn/src/tutorial.js) in Japanese, keyed by its English.
export default {
    'C++': 'C++',
    'Structs and enums': '構造体と列挙型',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind チュートリアルのレッスン {number} です。',
    'Structs with public fields and scoped enums, used from JavaScript.':
        'public フィールドを持つ構造体とスコープ付き列挙型を、JavaScript から使います。',
    'The public fields of a struct become properties, and every member of an enum is there by name.':
        '構造体の public フィールドはプロパティになり、列挙型のすべてのメンバーは名前で参照できます。',
    '`await new Point()` makes a `Point` with both fields at zero. A field is a property: `await at.x` reads it and `at.x = 1` writes it. `step` takes the point by value, so C++ works on a copy and returns a new one.':
        '`await new Point()` は、両方のフィールドが 0 の `Point` を作ります。フィールドはプロパティで、`await at.x` で読み、`at.x = 1` で書き込みます。`step` は点を値で受け取るので、C++ はコピーを操作し、新しい点を返します。',
    'The members of `enum class Direction` are `Direction.North`, `Direction.East` and so on, and they pass straight into C++. A field of a number, a `bool` or a `std::string` is a property; one of vector or class type needs accessor methods.':
        '`enum class Direction` のメンバーは `Direction.North`、`Direction.East` などで、そのまま C++ に渡せます。数値、`bool`、`std::string` のフィールドはプロパティになります。vector 型やクラス型のフィールドには、アクセサーメソッドが必要です。',
    'Try it': '試してみる',
    'Walk the square the other way round. There is no `turnLeft`: call `turnRight` three times.':
        '正方形を逆回りに歩いてみましょう。`turnLeft` はないので、`turnRight` を 3 回呼び出します。',
    'Tutorial: {title}': 'チュートリアル：{title}',
};
