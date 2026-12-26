// The tutorial's "Inheritance" lesson (tooling/learn/src/tutorial.js) in Japanese, keyed by its English.
export default {
    'C++': 'C++',
    Inheritance: '継承',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind チュートリアルのレッスン {number} です。',
    'C++ class hierarchies and virtual methods, used from JavaScript.': 'C++ のクラス階層と仮想メソッドを、JavaScript から使います。',
    'A class hierarchy keeps its shape in JavaScript: a derived object goes wherever its base class is expected.':
        'クラス階層は JavaScript でもそのままの形を保ちます。派生クラスのオブジェクトは、基底クラスが期待されるところならどこにでも渡せます。',
    "`Circle` and `Square` derive from `Shape`, whose `area` is virtual. `largerArea` takes two `Shape` references; handed a `Circle` and a `Square`, each call to `area()` runs that class's own code, as it would in C++.":
        '`Circle` と `Square` は `Shape` から派生し、その `area` は仮想メソッドです。`largerArea` は 2 つの `Shape` 参照を受け取ります。`Circle` と `Square` を渡すと、C++ と同じように、`area()` の各呼び出しはそれぞれのクラス自身のコードを実行します。',
    'A class binds with one base; a second base class is left out. The hierarchy itself stays in C++: a JavaScript class cannot extend `Shape` to override its methods.':
        'クラスは 1 つの基底クラスとともにバインドされ、2 つ目の基底クラスは除外されます。階層そのものは C++ の中にとどまります。JavaScript のクラスで `Shape` を継承し、そのメソッドをオーバーライドすることはできません。',
    'Try it': '試してみる',
    'Find the radius at which the circle becomes the larger of the two.': '円のほうが大きくなる半径を見つけてみましょう。',
    'Tutorial: {title}': 'チュートリアル：{title}',
};
