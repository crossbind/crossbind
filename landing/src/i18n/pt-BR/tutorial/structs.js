// The tutorial's "Structs and enums" lesson (tooling/learn/src/tutorial.js) in Brazilian Portuguese, keyed by its English.
export default {
    'C++': 'C++',
    'Structs and enums': 'Structs e enums',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lição {number} do tutorial do crossbind.',
    'Structs with public fields and scoped enums, used from JavaScript.':
        'Structs com campos públicos e enums com escopo, usados a partir do JavaScript.',
    'The public fields of a struct become properties, and every member of an enum is there by name.':
        'Os campos públicos de uma struct viram propriedades, e cada membro de um enum está lá pelo nome.',
    '`await new Point()` makes a `Point` with both fields at zero. A field is a property: `await at.x` reads it and `at.x = 1` writes it. `step` takes the point by value, so C++ works on a copy and returns a new one.':
        '`await new Point()` cria um `Point` com os dois campos em zero. Um campo é uma propriedade: `await at.x` o lê e `at.x = 1` o escreve. `step` recebe o ponto por valor, então o C++ trabalha em uma cópia e retorna uma nova.',
    'The members of `enum class Direction` are `Direction.North`, `Direction.East` and so on, and they pass straight into C++. A field of a number, a `bool` or a `std::string` is a property; one of vector or class type needs accessor methods.':
        'Os membros de `enum class Direction` são `Direction.North`, `Direction.East` e assim por diante, e eles passam direto para o C++. Um campo de número, de `bool` ou de `std::string` é uma propriedade; um de tipo vetor ou classe precisa de métodos de acesso.',
    'Try it': 'Experimente',
    'Walk the square the other way round. There is no `turnLeft`: call `turnRight` three times.':
        'Percorra o quadrado no sentido contrário. Não existe `turnLeft`: chame `turnRight` três vezes.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
