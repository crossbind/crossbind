// The tutorial's "A class around a C API" lesson (tooling/learn/src/tutorial.js) in Italian, keyed by its English.
export default {
    Libraries: 'Librerie',
    'A class around a C API': 'Una classe attorno a un’API C',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lezione {number} del tutorial di crossbind.',
    'Wrap a C API in a small C++ class so JavaScript gets an object instead of pointers.':
        'Incapsula un’API C in una piccola classe C++, così JavaScript riceve un oggetto invece di puntatori.',
    'A few lines of C++ turn a C API into a class: the constructor opens, the destructor closes, and a status code becomes an exception.':
        'Poche righe di C++ trasformano un’API C in una classe: il costruttore apre, il distruttore chiude, e un codice di stato diventa un’eccezione.',
    '`database.h` includes `sqlite3.h` and keeps the `sqlite3 *` private, so JavaScript sees no pointer. `await new Database()` opens the database, `run` executes a statement, and `delete()` runs the destructor, which closes it.':
        '`database.h` include `sqlite3.h` e mantiene privato il `sqlite3 *`, quindi JavaScript non vede alcun puntatore. `await new Database()` apre il database, `run` esegue un’istruzione, e `delete()` esegue il distruttore, che lo chiude.',
    'This is the pattern for whatever the generator does not bind as it is, and for an API you want shaped for JavaScript. [Wrapping what does not fit](/guide/bindings/#wrapper) has more of it.':
        'È lo schema per tutto ciò che il generatore non espone così com’è, e per un’API che vuoi adattare a JavaScript. [Incapsulare ciò che non rientra](/guide/bindings/#wrapper) ne parla più a fondo.',
    'Try it': 'Prova tu',
    'Run a statement with a typo in it inside a `try`, and print the error the class throws.':
        'Esegui dentro un `try` un’istruzione con un errore di battitura, e stampa l’errore che la classe lancia.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
