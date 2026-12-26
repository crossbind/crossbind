// The tutorial's "Callbacks" lesson (tooling/learn/src/tutorial.js) in Italian, keyed by its English.
export default {
    'C++': 'C++',
    Callbacks: 'Callback',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lezione {number} del tutorial di crossbind.',
    'Pass a JavaScript function to C++ and let C++ call it.':
        'Passa una funzione JavaScript al C++ e lascia che il C++ la chiami.',
    'C++ can call a JavaScript function you pass it: a function pointer parameter takes one.':
        'Il C++ può chiamare una funzione JavaScript che gli passi: un parametro puntatore a funzione ne accetta una.',
    '`countdown` takes a `Visitor`, a pointer to a function, and calls it once for each number; `applyTwice` uses the value its callback returns. A function passed to C++ holds a slot in the module until `releaseCallback` frees it.':
        '`countdown` accetta un `Visitor`, un puntatore a una funzione, e la chiama una volta per ogni numero; `applyTwice` usa il valore restituito dalla sua callback. Una funzione passata al C++ occupa uno slot nel modulo finché `releaseCallback` non lo libera.',
    'A JavaScript function cannot cross into a Web Worker. An app that passes callbacks keeps the module on the page thread, which is what `useWorker: false` asks for; the playground runs there in any case.':
        'Una funzione JavaScript non può entrare in un Web Worker. Un’app che passa callback tiene il modulo sul thread della pagina, ed è ciò che chiede `useWorker: false`; il Playground gira comunque lì.',
    'Try it': 'Prova tu',
    'Pass `applyTwice` a function that squares its value, and count down from 5.':
        'Passa ad `applyTwice` una funzione che eleva al quadrato il suo valore, e conta alla rovescia da 5.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
