// The tutorial's "Callbacks" lesson (tooling/learn/src/tutorial.js) in Brazilian Portuguese, keyed by its English.
export default {
    'C++': 'C++',
    Callbacks: 'Callbacks',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lição {number} do tutorial do crossbind.',
    'Pass a JavaScript function to C++ and let C++ call it.':
        'Passe uma função JavaScript para o C++ e deixe o C++ chamá-la.',
    'C++ can call a JavaScript function you pass it: a function pointer parameter takes one.':
        'O C++ pode chamar uma função JavaScript que você passa para ele: um parâmetro de ponteiro de função recebe uma.',
    '`countdown` takes a `Visitor`, a pointer to a function, and calls it once for each number; `applyTwice` uses the value its callback returns. A function passed to C++ holds a slot in the module until `releaseCallback` frees it.':
        '`countdown` recebe um `Visitor`, um ponteiro para uma função, e o chama uma vez para cada número; `applyTwice` usa o valor que o callback dela retorna. Uma função passada ao C++ ocupa um slot no módulo até `releaseCallback` liberá-lo.',
    'A JavaScript function cannot cross into a Web Worker. An app that passes callbacks keeps the module on the page thread, which is what `useWorker: false` asks for; the playground runs there in any case.':
        'Uma função JavaScript não consegue atravessar para um Web Worker. Um app que passa callbacks mantém o módulo na thread da página, que é o que `useWorker: false` pede; o playground roda ali de qualquer forma.',
    'Try it': 'Experimente',
    'Pass `applyTwice` a function that squares its value, and count down from 5.':
        'Passe para `applyTwice` uma função que eleva o valor ao quadrado, e faça a contagem regressiva a partir de 5.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
