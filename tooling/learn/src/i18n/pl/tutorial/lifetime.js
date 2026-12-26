// The tutorial's "Object lifetime" lesson (tooling/learn/src/tutorial.js) in Polish, keyed by its English.
export default {
    'C++': 'C++',
    'Object lifetime': 'Cykl życia obiektów',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Lekcja {number} samouczka crossbind.',
    'When a C++ object made from JavaScript is freed, and how to free it at once.':
        'Kiedy zwalniany jest obiekt C++ utworzony z kodu JavaScript i jak zwolnić go od razu.',
    'An object made with `new` lives in C++. The garbage collector frees it once its handle is gone, and `delete()` frees it at once.':
        'Obiekt utworzony przez `new` żyje w kodzie C++. Mechanizm odśmiecania pamięci (garbage collector) zwalnia go, gdy znika jego uchwyt, a `delete()` zwalnia go od razu.',
    '`Block` counts itself: the constructor adds one and the destructor takes one away. After `await first.delete()` the count drops at once, and `first` cannot be used again. `second` goes whenever the collector reclaims it.':
        '`Block` liczy własne instancje: konstruktor dodaje jedną, a destruktor jedną odejmuje. Po `await first.delete()` licznik spada od razu, a `first` nie można już użyć. `second` znika wtedy, gdy odzyska go mechanizm odśmiecania.',
    'The collector weighs only the small JavaScript handle, not the memory behind it. Call `delete()` on an object that holds a lot of memory or a resource such as a file, and on objects made in a loop.':
        'Mechanizm odśmiecania uwzględnia tylko mały uchwyt JavaScript, a nie pamięć za nim. Wywołuj `delete()` na obiekcie, który zajmuje dużo pamięci lub zasób taki jak plik, oraz na obiektach tworzonych w pętli.',
    'Try it': 'Wypróbuj',
    'Make ten blocks in a loop and print the count, then delete each block inside the loop and print it again.':
        'Utwórz dziesięć bloków w pętli i wypisz licznik, a potem usuwaj każdy blok wewnątrz pętli i wypisz go ponownie.',
    'Tutorial: {title}': 'Samouczek: {title}',
};
