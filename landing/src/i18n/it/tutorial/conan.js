// The tutorial's "A Conan package" lesson (tooling/learn/src/tutorial.js) in Italian, keyed by its English.
export default {
    Libraries: 'Librerie',
    'A Conan package': 'Un pacchetto Conan',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lezione {number} del tutorial di crossbind.',
    'Use a C or C++ library from ConanCenter by naming it in the config.':
        'Usa una libreria C o C++ di ConanCenter indicandola nella configurazione.',
    "ConanCenter's C and C++ libraries are a line of config away: `conan:zlib/zlib.h` is zlib's header from its Conan package.":
        'Le librerie C e C++ di ConanCenter sono a una riga di configurazione di distanza: `conan:zlib/zlib.h` è il file di intestazione (header) di zlib dal suo pacchetto Conan.',
    "`crossbind.config.js` names the package and its version, and crossbind has Conan build it for the platform. `main.js` imports from the header with `conan:` before the package's name, and the functions it names are bound.":
        '`crossbind.config.js` indica il pacchetto e la sua versione, e crossbind lo fa compilare a Conan per la piattaforma. `main.js` importa dal file di intestazione con `conan:` prima del nome del pacchetto, e le funzioni che nomina vengono esposte.',
    'That suits a package with a C API. A C++ library that is all templates binds nothing by itself: include it from your own C++, as [A library in your C++](/tutorial/zstd/) does. [ConanCenter](/guide/conan/) covers both.':
        'Questo va bene per un pacchetto con un’API C. Una libreria C++ fatta solo di template non espone nulla da sola: includila dal tuo C++, come fa [Libreria nel tuo C++](/tutorial/zstd/). [ConanCenter](/guide/conan/) tratta entrambi i casi.',
    'Try it': 'Prova tu',
    'Ask `compressBound` about 10 bytes and about a million, and see how little the overhead grows.':
        'Chiedi a `compressBound` di 10 byte e di un milione, e guarda quanto poco cresce il sovraccarico.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
