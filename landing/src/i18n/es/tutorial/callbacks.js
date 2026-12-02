// The tutorial's "Callbacks" lesson (tooling/learn/src/tutorial.js) in Spanish, keyed by its English.
export default {
    'C++': 'C++',
    Callbacks: 'Callbacks',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lección {number} del tutorial de crossbind.',
    'Pass a JavaScript function to C++ and let C++ call it.':
        'Pasa una función de JavaScript a C++ y deja que C++ la llame.',
    'C++ can call a JavaScript function you pass it: a function pointer parameter takes one.':
        'C++ puede llamar a una función de JavaScript que le pases: la admite un parámetro de tipo puntero a función.',
    '`countdown` takes a `Visitor`, a pointer to a function, and calls it once for each number; `applyTwice` uses the value its callback returns. A function passed to C++ holds a slot in the module until `releaseCallback` frees it.':
        '`countdown` recibe un `Visitor`, un puntero a función, y lo llama una vez por cada número; `applyTwice` usa el valor que devuelve su callback. Una función pasada a C++ ocupa una posición en el módulo hasta que `releaseCallback` la libera.',
    'A JavaScript function cannot cross into a Web Worker. An app that passes callbacks keeps the module on the page thread, which is what `useWorker: false` asks for; the playground runs there in any case.':
        'Una función de JavaScript no puede cruzar a un Web Worker. Una app que pasa callbacks mantiene el módulo en el hilo de la página, que es lo que pide `useWorker: false`; el playground se ejecuta allí en cualquier caso.',
    'Try it': 'Pruébalo',
    'Pass `applyTwice` a function that squares its value, and count down from 5.':
        'Pasa a `applyTwice` una función que eleve su valor al cuadrado, y cuenta hacia atrás desde 5.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
