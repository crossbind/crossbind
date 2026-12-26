// The tutorial's "Structs and enums" lesson (tooling/learn/src/tutorial.js) in Spanish, keyed by its English.
export default {
    'C++': 'C++',
    'Structs and enums': 'Structs y enums',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lección {number} del tutorial de crossbind.',
    'Structs with public fields and scoped enums, used from JavaScript.':
        'Structs con campos públicos y enums con ámbito, usados desde JavaScript.',
    'The public fields of a struct become properties, and every member of an enum is there by name.':
        'Los campos públicos de un struct se convierten en propiedades, y cada miembro de un enum está disponible por su nombre.',
    '`await new Point()` makes a `Point` with both fields at zero. A field is a property: `await at.x` reads it and `at.x = 1` writes it. `step` takes the point by value, so C++ works on a copy and returns a new one.':
        '`await new Point()` crea un `Point` con ambos campos a cero. Un campo es una propiedad: `await at.x` lo lee y `at.x = 1` lo escribe. `step` recibe el punto por valor, así que C++ trabaja sobre una copia y devuelve uno nuevo.',
    'The members of `enum class Direction` are `Direction.North`, `Direction.East` and so on, and they pass straight into C++. A field of a number, a `bool` or a `std::string` is a property; one of vector or class type needs accessor methods.':
        'Los miembros de `enum class Direction` son `Direction.North`, `Direction.East`, etc., y pasan directamente a C++. Un campo de tipo número, `bool` o `std::string` es una propiedad; uno de tipo vector o clase necesita métodos de acceso.',
    'Try it': 'Pruébalo',
    'Walk the square the other way round. There is no `turnLeft`: call `turnRight` three times.':
        'Recorre el cuadrado en el sentido contrario. No hay `turnLeft`: llama a `turnRight` tres veces.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
