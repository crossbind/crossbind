// The tutorial's "A class around a C API" lesson (tooling/learn/src/tutorial.js) in Spanish, keyed by its English.
export default {
    Libraries: 'Bibliotecas',
    'A class around a C API': 'Una clase sobre una API de C',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lección {number} del tutorial de crossbind.',
    'Wrap a C API in a small C++ class so JavaScript gets an object instead of pointers.':
        'Envuelve una API de C en una pequeña clase de C++ para que JavaScript reciba un objeto en lugar de punteros.',
    'A few lines of C++ turn a C API into a class: the constructor opens, the destructor closes, and a status code becomes an exception.':
        'Unas pocas líneas de C++ convierten una API de C en una clase: el constructor abre, el destructor cierra, y un código de estado se convierte en una excepción.',
    '`database.h` includes `sqlite3.h` and keeps the `sqlite3 *` private, so JavaScript sees no pointer. `await new Database()` opens the database, `run` executes a statement, and `delete()` runs the destructor, which closes it.':
        '`database.h` incluye `sqlite3.h` y mantiene privado el `sqlite3 *`, así que JavaScript no ve ningún puntero. `await new Database()` abre la base de datos, `run` ejecuta una sentencia, y `delete()` ejecuta el destructor, que la cierra.',
    'This is the pattern for whatever the generator does not bind as it is, and for an API you want shaped for JavaScript. [Wrapping what does not fit](/guide/bindings/#wrapper) has more of it.':
        'Este es el patrón para todo lo que el generador no expone tal cual, y para una API a la que quieres dar forma para JavaScript. [Envolver lo que no encaja](/guide/bindings/#wrapper) cuenta más.',
    'Try it': 'Pruébalo',
    'Run a statement with a typo in it inside a `try`, and print the error the class throws.':
        'Ejecuta dentro de un `try` una sentencia con una errata e imprime el error que lanza la clase.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
