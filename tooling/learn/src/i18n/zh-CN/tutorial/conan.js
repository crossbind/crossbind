// The tutorial's "A Conan package" lesson (tooling/learn/src/tutorial.js) in Chinese (China), keyed by its English.
export default {
    Libraries: '库',
    'A Conan package': '一个 Conan 包',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教程第 {number} 课。',
    'Use a C or C++ library from ConanCenter by naming it in the config.': '在配置中写出名称，即可使用 ConanCenter 上的 C 或 C++ 库。',
    "ConanCenter's C and C++ libraries are a line of config away: `conan:zlib/zlib.h` is zlib's header from its Conan package.":
        '只需一行配置，就能用上 ConanCenter 的 C 和 C++ 库：`conan:zlib/zlib.h` 就是 zlib 的 Conan 包中的头文件。',
    "`crossbind.config.js` names the package and its version, and crossbind has Conan build it for the platform. `main.js` imports from the header with `conan:` before the package's name, and the functions it names are bound.":
        '`crossbind.config.js` 写出包及其版本，crossbind 会让 Conan 为目标平台构建它。`main.js` 在包名前加上 `conan:` 从头文件中导入，它写出名称的函数就会被绑定。',
    'That suits a package with a C API. A C++ library that is all templates binds nothing by itself: include it from your own C++, as [A library in your C++](/tutorial/zstd/) does. [ConanCenter](/guide/conan/) covers both.':
        '这适用于提供 C API 的包。全部由模板构成的 C++ 库本身不会绑定任何内容：请在你自己的 C++ 中包含它，就像[在 C++ 中使用库](/tutorial/zstd/)那样。[ConanCenter](/guide/conan/) 介绍了这两种情况。',
    'Try it': '试一试',
    'Ask `compressBound` about 10 bytes and about a million, and see how little the overhead grows.':
        '分别用 10 字节和一百万字节调用 `compressBound`，看看额外开销增长得多么少。',
    'Tutorial: {title}': '教程：{title}',
};
