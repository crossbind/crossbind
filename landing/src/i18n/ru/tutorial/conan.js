// The tutorial's "A Conan package" lesson (tooling/learn/src/tutorial.js) in Russian, keyed by its English.
export default {
    Libraries: 'Библиотеки',
    'A Conan package': 'Пакет Conan',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Урок {number} учебника crossbind.',
    'Use a C or C++ library from ConanCenter by naming it in the config.':
        'Используйте библиотеку C или C++ из ConanCenter, назвав её в конфигурации.',
    "ConanCenter's C and C++ libraries are a line of config away: `conan:zlib/zlib.h` is zlib's header from its Conan package.":
        'Библиотеки C и C++ из ConanCenter\u00a0— на расстоянии одной строки конфигурации: `conan:zlib/zlib.h`\u00a0— это заголовочный файл zlib из его пакета Conan.',
    "`crossbind.config.js` names the package and its version, and crossbind has Conan build it for the platform. `main.js` imports from the header with `conan:` before the package's name, and the functions it names are bound.":
        '`crossbind.config.js` называет пакет и его версию, а crossbind поручает Conan собрать его для платформы. `main.js` импортирует из заголовочного файла с `conan:` перед именем пакета, и названные функции становятся доступны.',
    'That suits a package with a C API. A C++ library that is all templates binds nothing by itself: include it from your own C++, as [A library in your C++](/tutorial/zstd/) does. [ConanCenter](/guide/conan/) covers both.':
        'Это подходит пакету с C API. Библиотека C++, целиком состоящая из шаблонов, сама по себе ничего не делает доступным: подключите её из своего C++, как в уроке [Библиотека в C++](/tutorial/zstd/). Оба случая описаны в разделе [ConanCenter](/guide/conan/).',
    'Try it': 'Попробуйте',
    'Ask `compressBound` about 10 bytes and about a million, and see how little the overhead grows.':
        'Спросите `compressBound` про 10 байт и про миллион и посмотрите, как мало растут накладные расходы.',
    'Tutorial: {title}': 'Учебник: {title}',
};
