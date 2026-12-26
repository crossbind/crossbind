// The tutorial's "A Conan package" lesson (tooling/learn/src/tutorial.js) in Brazilian Portuguese, keyed by its English.
export default {
    Libraries: 'Bibliotecas',
    'A Conan package': 'Um pacote Conan',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lição {number} do tutorial do crossbind.',
    'Use a C or C++ library from ConanCenter by naming it in the config.':
        'Use uma biblioteca C ou C++ do ConanCenter indicando-a na configuração.',
    "ConanCenter's C and C++ libraries are a line of config away: `conan:zlib/zlib.h` is zlib's header from its Conan package.":
        'As bibliotecas C e C++ do ConanCenter estão a uma linha de configuração de distância: `conan:zlib/zlib.h` é o arquivo de cabeçalho da zlib, do pacote Conan dela.',
    "`crossbind.config.js` names the package and its version, and crossbind has Conan build it for the platform. `main.js` imports from the header with `conan:` before the package's name, and the functions it names are bound.":
        'O `crossbind.config.js` indica o pacote e a versão dele, e o crossbind faz o Conan compilá-lo para a plataforma. O `main.js` importa do arquivo de cabeçalho com `conan:` antes do nome do pacote, e as funções que ele nomeia são expostas.',
    'That suits a package with a C API. A C++ library that is all templates binds nothing by itself: include it from your own C++, as [A library in your C++](/tutorial/zstd/) does. [ConanCenter](/guide/conan/) covers both.':
        'Isso serve para um pacote com uma API C. Uma biblioteca C++ feita só de templates não expõe nada sozinha: inclua-a a partir do seu próprio C++, como faz a lição [Biblioteca no seu C++](/tutorial/zstd/). [ConanCenter](/guide/conan/) cobre os dois casos.',
    'Try it': 'Experimente',
    'Ask `compressBound` about 10 bytes and about a million, and see how little the overhead grows.':
        'Pergunte a `compressBound` sobre 10 bytes e sobre um milhão, e veja como a sobrecarga cresce pouco.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
