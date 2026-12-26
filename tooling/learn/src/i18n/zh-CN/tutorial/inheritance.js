// The tutorial's "Inheritance" lesson (tooling/learn/src/tutorial.js) in Chinese (China), keyed by its English.
export default {
    'C++': 'C++',
    Inheritance: '继承',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教程第 {number} 课。',
    'C++ class hierarchies and virtual methods, used from JavaScript.': '在 JavaScript 中使用 C++ 的类层次结构和虚方法。',
    'A class hierarchy keeps its shape in JavaScript: a derived object goes wherever its base class is expected.':
        '类层次结构在 JavaScript 中保持原样：在需要基类的地方，都可以传入派生类的对象。',
    "`Circle` and `Square` derive from `Shape`, whose `area` is virtual. `largerArea` takes two `Shape` references; handed a `Circle` and a `Square`, each call to `area()` runs that class's own code, as it would in C++.":
        '`Circle` 和 `Square` 派生自 `Shape`，它的 `area` 是虚方法。`largerArea` 接受两个 `Shape` 引用；传入一个 `Circle` 和一个 `Square` 时，每次调用 `area()` 都会运行该类自己的代码，就像在 C++ 中一样。',
    'A class binds with one base; a second base class is left out. The hierarchy itself stays in C++: a JavaScript class cannot extend `Shape` to override its methods.':
        '类只随一个基类绑定；第二个基类会被舍弃。类层次结构本身留在 C++ 中：JavaScript 类不能继承 `Shape` 来重写它的方法。',
    'Try it': '试一试',
    'Find the radius at which the circle becomes the larger of the two.': '找出让圆成为两者中较大者的半径。',
    'Tutorial: {title}': '教程：{title}',
};
