// The tutorial's "A Conan package" lesson (tooling/learn/src/tutorial.js) in French, keyed by its English.
export default {
    Libraries: 'Bibliothèques',
    'A Conan package': 'Un paquet Conan',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Leçon {number} du tutoriel crossbind.',
    'Use a C or C++ library from ConanCenter by naming it in the config.':
        'Utilisez une bibliothèque C ou C++ de ConanCenter en la nommant dans la configuration.',
    "ConanCenter's C and C++ libraries are a line of config away: `conan:zlib/zlib.h` is zlib's header from its Conan package.":
        'Les bibliothèques C et C++ de ConanCenter ne sont qu’à une ligne de configuration\u00a0: `conan:zlib/zlib.h` est le fichier d’en-tête de zlib, issu de son paquet Conan.',
    "`crossbind.config.js` names the package and its version, and crossbind has Conan build it for the platform. `main.js` imports from the header with `conan:` before the package's name, and the functions it names are bound.":
        '`crossbind.config.js` nomme le paquet et sa version, et crossbind le fait compiler par Conan pour la plateforme. `main.js` importe depuis le fichier d’en-tête en préfixant le nom du paquet par `conan:`, et les fonctions qu’il nomme sont exposées à JavaScript.',
    'That suits a package with a C API. A C++ library that is all templates binds nothing by itself: include it from your own C++, as [A library in your C++](/tutorial/zstd/) does. [ConanCenter](/guide/conan/) covers both.':
        'Cela convient à un paquet doté d’une API C. Une bibliothèque C++ faite uniquement de templates n’expose rien par elle-même\u00a0: incluez-la depuis votre propre C++, comme le fait [Bibliothèque en C++](/tutorial/zstd/). [ConanCenter](/guide/conan/) traite les deux cas.',
    'Try it': 'Essayer',
    'Ask `compressBound` about 10 bytes and about a million, and see how little the overhead grows.':
        'Interrogez `compressBound` pour 10 octets puis pour un million, et voyez à quel point le surcoût augmente peu.',
    'Tutorial: {title}': 'Tutoriel\u00a0: {title}',
};
