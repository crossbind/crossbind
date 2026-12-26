// The tutorial's "A Conan package" lesson (tooling/learn/src/tutorial.js) in German, keyed by its English.
export default {
    Libraries: 'Bibliotheken',
    'A Conan package': 'Ein Conan-Paket',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lektion {number} des crossbind-Tutorials.',
    'Use a C or C++ library from ConanCenter by naming it in the config.':
        'Nutze eine C- oder C++-Bibliothek aus ConanCenter, indem du sie in der Konfiguration nennst.',
    "ConanCenter's C and C++ libraries are a line of config away: `conan:zlib/zlib.h` is zlib's header from its Conan package.":
        'Die C- und C++-Bibliotheken von ConanCenter sind nur eine Konfigurationszeile entfernt: `conan:zlib/zlib.h` ist die Header-Datei von zlib aus seinem Conan-Paket.',
    "`crossbind.config.js` names the package and its version, and crossbind has Conan build it for the platform. `main.js` imports from the header with `conan:` before the package's name, and the functions it names are bound.":
        '`crossbind.config.js` nennt das Paket und seine Version, und crossbind lässt Conan es für die Plattform bauen. `main.js` importiert aus der Header-Datei mit `conan:` vor dem Namen des Pakets, und die Funktionen, die es nennt, werden verfügbar.',
    'That suits a package with a C API. A C++ library that is all templates binds nothing by itself: include it from your own C++, as [A library in your C++](/tutorial/zstd/) does. [ConanCenter](/guide/conan/) covers both.':
        'Das passt zu einem Paket mit einer C-API. Eine C++-Bibliothek, die nur aus Templates besteht, macht von sich aus nichts verfügbar: Binde sie aus deinem eigenen C++ ein, wie es [C++ mit Bibliothek](/tutorial/zstd/) tut. [ConanCenter](/guide/conan/) behandelt beides.',
    'Try it': 'Ausprobieren',
    'Ask `compressBound` about 10 bytes and about a million, and see how little the overhead grows.':
        'Frag `compressBound` nach 10 Bytes und nach einer Million und sieh, wie wenig der Overhead wächst.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
