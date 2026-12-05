// The tutorial's "A class" lesson (tooling/learn/src/tutorial.js) in Italian, keyed by its English.
export default {
    Start: 'Primi passi',
    'A class': 'Una classe',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lezione {number} del tutorial di crossbind.',
    'Declare a class in a C++ header and use it as a JavaScript class.':
        'Dichiara una classe in un file di intestazione (header) C++ e usala come classe JavaScript.',
    'A C++ class arrives as a JavaScript class: `new` runs its constructor and its public methods are methods.':
        'Una classe C++ arriva come classe JavaScript: `new` esegue il suo costruttore e i suoi metodi pubblici sono metodi.',
    "`native.h` declares `Counter` under a function like the last lesson's. `await new Counter(41)` runs the C++ constructor; `increment` and `value` are its public methods, and `current`, being private, stays inside C++.":
        '`native.h` dichiara `Counter` sotto una funzione come quella della lezione precedente. `await new Counter(41)` esegue il costruttore C++; `increment` e `value` sono i suoi metodi pubblici, e `current`, essendo privato, resta all’interno del C++.',
    'The object lives in C++ and JavaScript holds a handle to it. The garbage collector frees it once the handle is gone; [Object lifetime](/tutorial/lifetime/) shows how to free it sooner.':
        'L’oggetto vive nel C++ e JavaScript ne tiene un handle. Il garbage collector lo libera quando l’handle non c’è più; [Ciclo di vita degli oggetti](/tutorial/lifetime/) mostra come liberarlo prima.',
    'Try it': 'Prova tu',
    'Start a second counter at 100, increment it twice and print both values.':
        'Avvia un secondo contatore a 100, incrementalo due volte e stampa entrambi i valori.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
