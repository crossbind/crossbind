// The tutorial's "A class" lesson (tooling/learn/src/tutorial.js) in Spanish, keyed by its English.
export default {
    Start: 'Primeros pasos',
    'A class': 'Una clase',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lección {number} del tutorial de crossbind.',
    'Declare a class in a C++ header and use it as a JavaScript class.':
        'Declara una clase en un archivo de encabezado de C++ y úsala como una clase de JavaScript.',
    'A C++ class arrives as a JavaScript class: `new` runs its constructor and its public methods are methods.':
        'Una clase de C++ llega como una clase de JavaScript: `new` ejecuta su constructor y sus métodos públicos son métodos.',
    "`native.h` declares `Counter` under a function like the last lesson's. `await new Counter(41)` runs the C++ constructor; `increment` and `value` are its public methods, and `current`, being private, stays inside C++.":
        '`native.h` declara `Counter` debajo de una función como la de la lección anterior. `await new Counter(41)` ejecuta el constructor de C++; `increment` y `value` son sus métodos públicos, y `current`, al ser privado, se queda dentro de C++.',
    'The object lives in C++ and JavaScript holds a handle to it. The garbage collector frees it once the handle is gone; [Object lifetime](/tutorial/lifetime/) shows how to free it sooner.':
        'El objeto vive en C++ y JavaScript guarda un handle que apunta a él. El recolector de basura lo libera cuando el handle desaparece; [Ciclo de vida de los objetos](/tutorial/lifetime/) muestra cómo liberarlo antes.',
    'Try it': 'Pruébalo',
    'Start a second counter at 100, increment it twice and print both values.':
        'Inicia un segundo contador en 100, increméntalo dos veces e imprime ambos valores.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
