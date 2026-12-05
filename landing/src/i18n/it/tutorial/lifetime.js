// The tutorial's "Object lifetime" lesson (tooling/learn/src/tutorial.js) in Italian, keyed by its English.
export default {
    'C++': 'C++',
    'Object lifetime': 'Ciclo di vita degli oggetti',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lezione {number} del tutorial di crossbind.',
    'When a C++ object made from JavaScript is freed, and how to free it at once.':
        'Quando viene liberato un oggetto C++ creato da JavaScript, e come liberarlo subito.',
    'An object made with `new` lives in C++. The garbage collector frees it once its handle is gone, and `delete()` frees it at once.':
        'Un oggetto creato con `new` vive nel C++. Il garbage collector lo libera quando il suo handle non c’è più, e `delete()` lo libera subito.',
    '`Block` counts itself: the constructor adds one and the destructor takes one away. After `await first.delete()` the count drops at once, and `first` cannot be used again. `second` goes whenever the collector reclaims it.':
        '`Block` conta sé stesso: il costruttore aggiunge uno e il distruttore toglie uno. Dopo `await first.delete()` il conteggio scende subito, e `first` non può più essere usato. `second` se ne va quando il garbage collector lo recupera.',
    'The collector weighs only the small JavaScript handle, not the memory behind it. Call `delete()` on an object that holds a lot of memory or a resource such as a file, and on objects made in a loop.':
        'Il garbage collector valuta solo il piccolo handle JavaScript, non la memoria che c’è dietro. Chiama `delete()` su un oggetto che occupa molta memoria o una risorsa come un file, e sugli oggetti creati in un ciclo.',
    'Try it': 'Prova tu',
    'Make ten blocks in a loop and print the count, then delete each block inside the loop and print it again.':
        'Crea dieci blocchi in un ciclo e stampa il conteggio, poi elimina ogni blocco all’interno del ciclo e stampalo di nuovo.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
