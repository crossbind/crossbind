// The tutorial's "Inheritance" lesson (tooling/learn/src/tutorial.js) in Russian, keyed by its English.
export default {
    'C++': 'C++',
    Inheritance: 'Наследование',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Урок {number} учебника crossbind.',
    'C++ class hierarchies and virtual methods, used from JavaScript.':
        'Иерархии классов C++ и виртуальные методы в JavaScript.',
    'A class hierarchy keeps its shape in JavaScript: a derived object goes wherever its base class is expected.':
        'Иерархия классов сохраняет свою форму в JavaScript: производный объект подходит везде, где ожидается его базовый класс.',
    "`Circle` and `Square` derive from `Shape`, whose `area` is virtual. `largerArea` takes two `Shape` references; handed a `Circle` and a `Square`, each call to `area()` runs that class's own code, as it would in C++.":
        '`Circle` и `Square` наследуются от `Shape`, у которого `area` виртуальный. `largerArea` принимает две ссылки на `Shape`; если передать ей `Circle` и `Square`, каждый вызов `area()` выполняет код своего класса, как в C++.',
    'A class binds with one base; a second base class is left out. The hierarchy itself stays in C++: a JavaScript class cannot extend `Shape` to override its methods.':
        'Класс становится доступным с одним базовым классом; второй базовый класс пропускается. Сама иерархия остаётся в C++: класс JavaScript не может расширить `Shape`, чтобы переопределить его методы.',
    'Try it': 'Попробуйте',
    'Find the radius at which the circle becomes the larger of the two.':
        'Найдите радиус, при котором круг становится больше квадрата.',
    'Tutorial: {title}': 'Учебник: {title}',
};
