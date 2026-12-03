// The tutorial's "A class around a C API" lesson (tooling/learn/src/tutorial.js) in French, keyed by its English.
export default {
    Libraries: 'Bibliothèques',
    'A class around a C API': 'Une classe autour d’une API C',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Leçon {number} du tutoriel crossbind.',
    'Wrap a C API in a small C++ class so JavaScript gets an object instead of pointers.':
        'Enveloppez une API C dans une petite classe C++ pour que JavaScript obtienne un objet plutôt que des pointeurs.',
    'A few lines of C++ turn a C API into a class: the constructor opens, the destructor closes, and a status code becomes an exception.':
        'Quelques lignes de C++ font d’une API C une classe\u00a0: le constructeur ouvre, le destructeur ferme, et un code d’état devient une exception.',
    '`database.h` includes `sqlite3.h` and keeps the `sqlite3 *` private, so JavaScript sees no pointer. `await new Database()` opens the database, `run` executes a statement, and `delete()` runs the destructor, which closes it.':
        '`database.h` inclut `sqlite3.h` et garde privé le `sqlite3 *`\u00a0: JavaScript ne voit aucun pointeur. `await new Database()` ouvre la base de données, `run` exécute une instruction, et `delete()` exécute le destructeur, qui la ferme.',
    'This is the pattern for whatever the generator does not bind as it is, and for an API you want shaped for JavaScript. [Wrapping what does not fit](/guide/bindings/#wrapper) has more of it.':
        'C’est le modèle à suivre pour tout ce que le générateur n’expose pas tel quel, et pour une API que vous voulez adapter à JavaScript. [Envelopper ce qui sort des règles](/guide/bindings/#wrapper) va plus loin.',
    'Try it': 'Essayer',
    'Run a statement with a typo in it inside a `try`, and print the error the class throws.':
        'Exécutez dans un `try` une instruction contenant une faute de frappe, et affichez l’erreur que lève la classe.',
    'Tutorial: {title}': 'Tutoriel\u00a0: {title}',
};
