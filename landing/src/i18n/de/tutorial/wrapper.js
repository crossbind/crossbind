// The tutorial's "A class around a C API" lesson (tooling/learn/src/tutorial.js) in German, keyed by its English.
export default {
    Libraries: 'Bibliotheken',
    'A class around a C API': 'Eine Klasse um eine C-API',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lektion {number} des crossbind-Tutorials.',
    'Wrap a C API in a small C++ class so JavaScript gets an object instead of pointers.':
        'Kapsle eine C-API in einer kleinen C++-Klasse, damit JavaScript ein Objekt statt Zeigern bekommt.',
    'A few lines of C++ turn a C API into a class: the constructor opens, the destructor closes, and a status code becomes an exception.':
        'Ein paar Zeilen C++ machen aus einer C-API eine Klasse: Der Konstruktor öffnet, der Destruktor schließt, und ein Statuscode wird zu einer Ausnahme.',
    '`database.h` includes `sqlite3.h` and keeps the `sqlite3 *` private, so JavaScript sees no pointer. `await new Database()` opens the database, `run` executes a statement, and `delete()` runs the destructor, which closes it.':
        '`database.h` bindet `sqlite3.h` ein und hält den `sqlite3 *` privat, daher sieht JavaScript keinen Zeiger. `await new Database()` öffnet die Datenbank, `run` führt eine Anweisung aus, und `delete()` führt den Destruktor aus, der sie schließt.',
    'This is the pattern for whatever the generator does not bind as it is, and for an API you want shaped for JavaScript. [Wrapping what does not fit](/guide/bindings/#wrapper) has more of it.':
        'Das ist das Muster für alles, was der Generator nicht unverändert verfügbar macht, und für eine API, die du für JavaScript zuschneiden willst. [Wrapper für das, was nicht passt](/guide/bindings/#wrapper) zeigt mehr davon.',
    'Try it': 'Ausprobieren',
    'Run a statement with a typo in it inside a `try`, and print the error the class throws.':
        'Führe in einem `try` eine Anweisung mit einem Tippfehler aus und gib den Fehler aus, den die Klasse wirft.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
