// The tutorial's "A Conan package" lesson (tooling/learn/src/tutorial.js) in Spanish, keyed by its English.
export default {
    Libraries: 'Bibliotecas',
    'A Conan package': 'Un paquete de Conan',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lección {number} del tutorial de crossbind.',
    'Use a C or C++ library from ConanCenter by naming it in the config.':
        'Usa una biblioteca de C o C++ de ConanCenter nombrándola en la configuración.',
    "ConanCenter's C and C++ libraries are a line of config away: `conan:zlib/zlib.h` is zlib's header from its Conan package.":
        'Las bibliotecas de C y C++ de ConanCenter están a una línea de configuración: `conan:zlib/zlib.h` es el archivo de encabezado de zlib de su paquete de Conan.',
    "`crossbind.config.js` names the package and its version, and crossbind has Conan build it for the platform. `main.js` imports from the header with `conan:` before the package's name, and the functions it names are bound.":
        '`crossbind.config.js` nombra el paquete y su versión, y crossbind hace que Conan lo compile para la plataforma. `main.js` importa desde el archivo de encabezado con `conan:` delante del nombre del paquete, y se exponen las funciones que nombra.',
    'That suits a package with a C API. A C++ library that is all templates binds nothing by itself: include it from your own C++, as [A library in your C++](/tutorial/zstd/) does. [ConanCenter](/guide/conan/) covers both.':
        'Eso sirve para un paquete con una API de C. Una biblioteca de C++ hecha solo de plantillas no expone nada por sí sola: inclúyela desde tu propio C++, como hace [Biblioteca en tu C++](/tutorial/zstd/). [ConanCenter](/guide/conan/) cubre ambos casos.',
    'Try it': 'Pruébalo',
    'Ask `compressBound` about 10 bytes and about a million, and see how little the overhead grows.':
        'Pregunta a `compressBound` por 10 bytes y por un millón, y observa lo poco que crece la sobrecarga.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
