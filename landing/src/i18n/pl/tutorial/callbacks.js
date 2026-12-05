// The tutorial's "Callbacks" lesson (tooling/learn/src/tutorial.js) in Polish, keyed by its English.
export default {
    'C++': 'C++',
    Callbacks: 'Funkcje zwrotne',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Lekcja {number} samouczka crossbind.',
    'Pass a JavaScript function to C++ and let C++ call it.':
        'Przekaż funkcję JavaScript do kodu C++ i pozwól, by kod C++ ją wywołał.',
    'C++ can call a JavaScript function you pass it: a function pointer parameter takes one.':
        'Kod C++ może wywołać przekazaną mu funkcję JavaScript: przyjmuje ją parametr będący wskaźnikiem do funkcji.',
    '`countdown` takes a `Visitor`, a pointer to a function, and calls it once for each number; `applyTwice` uses the value its callback returns. A function passed to C++ holds a slot in the module until `releaseCallback` frees it.':
        '`countdown` przyjmuje `Visitor`, wskaźnik do funkcji, i wywołuje ją raz dla każdej liczby; `applyTwice` używa wartości zwracanej przez swoją funkcję zwrotną (callback). Funkcja przekazana do kodu C++ zajmuje miejsce w module, dopóki nie zwolni go `releaseCallback`.',
    'A JavaScript function cannot cross into a Web Worker. An app that passes callbacks keeps the module on the page thread, which is what `useWorker: false` asks for; the playground runs there in any case.':
        'Funkcja JavaScript nie może przejść do Web Workera. Aplikacja, która przekazuje funkcje zwrotne, trzyma moduł w wątku strony, o co prosi `useWorker: false`; Piaskownica i tak działa właśnie tam.',
    'Try it': 'Wypróbuj',
    'Pass `applyTwice` a function that squares its value, and count down from 5.':
        'Przekaż do `applyTwice` funkcję, która podnosi swoją wartość do kwadratu, i odlicz od 5.',
    'Tutorial: {title}': 'Samouczek: {title}',
};
