// The tutorial's "A function" lesson (tooling/learn/src/tutorial.js) in Polish, keyed by its English.
export default {
    Start: 'Pierwsze kroki',
    'A function': 'Funkcja',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Lekcja {number} samouczka crossbind.',
    'Declare a function in a C++ header and call it from JavaScript.':
        'Zadeklaruj funkcję w pliku nagłówkowym C++ i wywołaj ją z kodu JavaScript.',
    'crossbind reads your C++ header and binds what it declares: no glue code and no binding file.':
        'crossbind odczytuje Twój plik nagłówkowy C++ i udostępnia w kodzie JavaScript to, co on deklaruje: bez kodu sklejającego i bez pliku bindingów.',
    '`native.h` declares two functions and `native.cpp` defines them. `main.js` imports them from the header like any module, and `await initNative()` loads the native code once.':
        '`native.h` deklaruje dwie funkcje, a `native.cpp` je definiuje. `main.js` importuje je z pliku nagłówkowego jak z każdego innego modułu, a `await initNative()` jednorazowo ładuje kod natywny.',
    "Each call has an `await`: a browser app runs the module in a Web Worker by default, where every call returns a promise. On the playground's page thread the `await` changes nothing, so the same code runs in both.":
        'Każde wywołanie ma `await`: aplikacja przeglądarkowa domyślnie uruchamia moduł w Web Workerze, gdzie każde wywołanie zwraca Promise. W wątku strony Piaskownicy `await` niczego nie zmienia, więc ten sam kod działa w obu miejscach.',
    'Try it': 'Wypróbuj',
    'Greet someone else and add two other numbers. A change below the imports of `main.js` runs at once; a change to the C++ or the imports compiles first.':
        'Przywitaj kogoś innego i dodaj dwie inne liczby. Zmiana poniżej importów w `main.js` działa od razu; zmiana w kodzie C++ lub w importach jest najpierw kompilowana.',
    'Tutorial: {title}': 'Samouczek: {title}',
};
