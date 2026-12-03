// The tutorial's "Structs and enums" lesson (tooling/learn/src/tutorial.js) in German, keyed by its English.
export default {
    'C++': 'C++',
    'Structs and enums': 'Structs und Enums',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lektion {number} des crossbind-Tutorials.',
    'Structs with public fields and scoped enums, used from JavaScript.':
        'Structs mit öffentlichen Feldern und Scoped Enums, aus JavaScript genutzt.',
    'The public fields of a struct become properties, and every member of an enum is there by name.':
        'Die öffentlichen Felder eines Structs werden zu Eigenschaften, und jeder Wert eines Enums steht über seinen Namen bereit.',
    '`await new Point()` makes a `Point` with both fields at zero. A field is a property: `await at.x` reads it and `at.x = 1` writes it. `step` takes the point by value, so C++ works on a copy and returns a new one.':
        '`await new Point()` erzeugt einen `Point` mit beiden Feldern auf null. Ein Feld ist eine Eigenschaft: `await at.x` liest es, und `at.x = 1` schreibt es. `step` nimmt den Punkt als Wert, daher arbeitet C++ an einer Kopie und gibt einen neuen zurück.',
    'The members of `enum class Direction` are `Direction.North`, `Direction.East` and so on, and they pass straight into C++. A field of a number, a `bool` or a `std::string` is a property; one of vector or class type needs accessor methods.':
        'Die Werte von `enum class Direction` sind `Direction.North`, `Direction.East` und so weiter, und sie gehen direkt an C++. Ein Feld vom Typ Zahl, `bool` oder `std::string` ist eine Eigenschaft; eines vom Typ Vektor oder Klasse braucht Zugriffsmethoden.',
    'Try it': 'Ausprobieren',
    'Walk the square the other way round. There is no `turnLeft`: call `turnRight` three times.':
        'Lauf das Quadrat in die andere Richtung ab. Es gibt kein `turnLeft`: Rufe `turnRight` dreimal auf.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
