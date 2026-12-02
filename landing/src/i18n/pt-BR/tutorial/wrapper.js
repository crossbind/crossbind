// The tutorial's "A class around a C API" lesson (tooling/learn/src/tutorial.js) in Brazilian Portuguese, keyed by its English.
export default {
    Libraries: 'Bibliotecas',
    'A class around a C API': 'Uma classe em volta de uma API C',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lição {number} do tutorial do crossbind.',
    'Wrap a C API in a small C++ class so JavaScript gets an object instead of pointers.':
        'Encapsule uma API C em uma pequena classe C++ para que o JavaScript receba um objeto em vez de ponteiros.',
    'A few lines of C++ turn a C API into a class: the constructor opens, the destructor closes, and a status code becomes an exception.':
        'Algumas linhas de C++ transformam uma API C em uma classe: o construtor abre, o destrutor fecha, e um código de status vira uma exceção.',
    '`database.h` includes `sqlite3.h` and keeps the `sqlite3 *` private, so JavaScript sees no pointer. `await new Database()` opens the database, `run` executes a statement, and `delete()` runs the destructor, which closes it.':
        '`database.h` inclui `sqlite3.h` e mantém o `sqlite3 *` privado, então o JavaScript não vê nenhum ponteiro. `await new Database()` abre o banco de dados, `run` executa uma instrução, e `delete()` executa o destrutor, que o fecha.',
    'This is the pattern for whatever the generator does not bind as it is, and for an API you want shaped for JavaScript. [Wrapping what does not fit](/guide/bindings/#wrapper) has more of it.':
        'Este é o padrão para tudo o que o gerador não expõe como está, e para uma API que você quer moldada para o JavaScript. [Encapsulando o que não se encaixa](/guide/bindings/#wrapper) tem mais sobre isso.',
    'Try it': 'Experimente',
    'Run a statement with a typo in it inside a `try`, and print the error the class throws.':
        'Rode uma instrução com um erro de digitação dentro de um `try` e imprima o erro que a classe lança.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
