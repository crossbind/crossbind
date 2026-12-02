// The tutorial's "A function" lesson (tooling/learn/src/tutorial.js) in Brazilian Portuguese, keyed by its English.
export default {
    Start: 'Primeiros passos',
    'A function': 'Uma função',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lição {number} do tutorial do crossbind.',
    'Declare a function in a C++ header and call it from JavaScript.':
        'Declare uma função em um arquivo de cabeçalho C++ e chame-a a partir do JavaScript.',
    'crossbind reads your C++ header and binds what it declares: no glue code and no binding file.':
        'O crossbind lê o seu arquivo de cabeçalho C++ e expõe o que ele declara: sem código de ligação e sem arquivo de binding.',
    '`native.h` declares two functions and `native.cpp` defines them. `main.js` imports them from the header like any module, and `await initNative()` loads the native code once.':
        '`native.h` declara duas funções e `native.cpp` as define. O `main.js` as importa do arquivo de cabeçalho como qualquer módulo, e `await initNative()` carrega o código nativo uma vez.',
    "Each call has an `await`: a browser app runs the module in a Web Worker by default, where every call returns a promise. On the playground's page thread the `await` changes nothing, so the same code runs in both.":
        'Cada chamada tem um `await`: um app de navegador roda o módulo em um Web Worker por padrão, onde toda chamada retorna uma promise. Na thread da página do playground, o `await` não muda nada, então o mesmo código roda nos dois.',
    'Try it': 'Experimente',
    'Greet someone else and add two other numbers. A change below the imports of `main.js` runs at once; a change to the C++ or the imports compiles first.':
        'Cumprimente outra pessoa e some outros dois números. Uma mudança abaixo das importações do `main.js` roda na hora; uma mudança no C++ ou nas importações compila primeiro.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
