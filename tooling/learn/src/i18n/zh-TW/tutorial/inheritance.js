// The tutorial's "Inheritance" lesson (tooling/learn/src/tutorial.js) in Chinese (Taiwan), keyed by its English.
export default {
    'C++': 'C++',
    Inheritance: '繼承',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教學第 {number} 課。',
    'C++ class hierarchies and virtual methods, used from JavaScript.': '在 JavaScript 中使用 C++ 的類別階層和虛擬方法。',
    'A class hierarchy keeps its shape in JavaScript: a derived object goes wherever its base class is expected.':
        '類別階層在 JavaScript 中會保持原樣：需要基底類別的地方，都可以傳入衍生類別的物件。',
    "`Circle` and `Square` derive from `Shape`, whose `area` is virtual. `largerArea` takes two `Shape` references; handed a `Circle` and a `Square`, each call to `area()` runs that class's own code, as it would in C++.":
        '`Circle` 和 `Square` 衍生自 `Shape`，它的 `area` 是虛擬方法。`largerArea` 接受兩個 `Shape` 參考；傳入一個 `Circle` 和一個 `Square` 時，每次呼叫 `area()` 都會執行該類別自己的程式碼，就像在 C++ 中一樣。',
    'A class binds with one base; a second base class is left out. The hierarchy itself stays in C++: a JavaScript class cannot extend `Shape` to override its methods.':
        '類別只會連同一個基底類別一起綁定；第二個基底類別會被略過。類別階層本身留在 C++ 中：JavaScript 類別不能繼承 `Shape` 來覆寫它的方法。',
    'Try it': '試試看',
    'Find the radius at which the circle becomes the larger of the two.': '找出讓圓形成為兩者中較大者的半徑。',
    'Tutorial: {title}': '教學：{title}',
};
