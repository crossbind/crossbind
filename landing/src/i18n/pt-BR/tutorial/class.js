// The tutorial's "A class" lesson (tooling/learn/src/tutorial.js) in Brazilian Portuguese, keyed by its English.
export default {
    Start: 'Primeiros passos',
    'A class': 'Uma classe',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lição {number} do tutorial do crossbind.',
    'Declare a class in a C++ header and use it as a JavaScript class.':
        'Declare uma classe em um arquivo de cabeçalho C++ e use-a como uma classe JavaScript.',
    'A C++ class arrives as a JavaScript class: `new` runs its constructor and its public methods are methods.':
        'Uma classe C++ chega como uma classe JavaScript: `new` executa o construtor dela, e os métodos públicos dela são métodos.',
    "`native.h` declares `Counter` under a function like the last lesson's. `await new Counter(41)` runs the C++ constructor; `increment` and `value` are its public methods, and `current`, being private, stays inside C++.":
        '`native.h` declara `Counter` abaixo de uma função como a da lição anterior. `await new Counter(41)` executa o construtor C++; `increment` e `value` são os métodos públicos dela, e `current`, por ser privado, fica dentro do C++.',
    'The object lives in C++ and JavaScript holds a handle to it. The garbage collector frees it once the handle is gone; [Object lifetime](/tutorial/lifetime/) shows how to free it sooner.':
        'O objeto vive no C++, e o JavaScript guarda um handle para ele. O coletor de lixo o libera assim que o handle some; [Ciclo de vida dos objetos](/tutorial/lifetime/) mostra como liberá-lo antes.',
    'Try it': 'Experimente',
    'Start a second counter at 100, increment it twice and print both values.':
        'Crie um segundo contador começando em 100, incremente-o duas vezes e imprima os dois valores.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
