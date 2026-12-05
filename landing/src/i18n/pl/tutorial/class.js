// The tutorial's "A class" lesson (tooling/learn/src/tutorial.js) in Polish, keyed by its English.
export default {
    Start: 'Pierwsze kroki',
    'A class': 'Klasa',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Lekcja {number} samouczka crossbind.',
    'Declare a class in a C++ header and use it as a JavaScript class.':
        'Zadeklaruj klasę w pliku nagłówkowym C++ i używaj jej jak klasy JavaScript.',
    'A C++ class arrives as a JavaScript class: `new` runs its constructor and its public methods are methods.':
        'Klasa C++ trafia do kodu JavaScript jako klasa: `new` uruchamia jej konstruktor, a jej publiczne metody są metodami.',
    "`native.h` declares `Counter` under a function like the last lesson's. `await new Counter(41)` runs the C++ constructor; `increment` and `value` are its public methods, and `current`, being private, stays inside C++.":
        '`native.h` deklaruje `Counter` pod funkcją podobną do tej z poprzedniej lekcji. `await new Counter(41)` uruchamia konstruktor C++; `increment` i `value` to jego publiczne metody, a prywatne `current` pozostaje w kodzie C++.',
    'The object lives in C++ and JavaScript holds a handle to it. The garbage collector frees it once the handle is gone; [Object lifetime](/tutorial/lifetime/) shows how to free it sooner.':
        'Obiekt żyje w kodzie C++, a JavaScript trzyma do niego uchwyt. Mechanizm odśmiecania pamięci (garbage collector) zwalnia go, gdy uchwytu już nie ma; lekcja [Cykl życia obiektów](/tutorial/lifetime/) pokazuje, jak zwolnić go wcześniej.',
    'Try it': 'Wypróbuj',
    'Start a second counter at 100, increment it twice and print both values.':
        'Uruchom drugi licznik od 100, zwiększ go dwa razy i wypisz obie wartości.',
    'Tutorial: {title}': 'Samouczek: {title}',
};
