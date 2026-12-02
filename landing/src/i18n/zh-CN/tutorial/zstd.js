// The tutorial's "A library in your C++" lesson (tooling/learn/src/tutorial.js) in Chinese (China), keyed by its English.
export default {
    Libraries: '库',
    'A library in your C++': '在 C++ 中使用库',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教程第 {number} 课。',
    'Include a ready-made library from your own C++ and expose a function of your own.':
        '在你自己的 C++ 中包含一个现成的库，并对外提供你自己的函数。',
    'A library is also there for your own C++: include its header and call it.': '库也可以供你自己的 C++ 使用：包含它的头文件并调用即可。',
    "`crossbind.config.js` lists zstd's package, a crossbind port, as a dependency. That puts `zstd.h` on the include path and links the library, so `native.h` uses it as any C++ project would.":
        '`crossbind.config.js` 把 zstd 的包（一个 crossbind port）列为依赖。这样 `zstd.h` 就会进入 include 路径，库也会被链接，因此 `native.h` 可以像任何 C++ 项目那样使用它。',
    'JavaScript sees only the two functions the header defines. This is the way in for a library whose API is all templates, and for one you would rather keep behind a few functions of your own.':
        'JavaScript 只能看到头文件中定义的两个函数。对于 API 全部由模板构成的库，以及你更愿意藏在自己几个函数后面的库，都可以通过这种方式使用。',
    'Try it': '试一试',
    'Compress a text that repeats less, the alphabet say, and compare the two sizes.': '压缩一段重复较少的文本（比如字母表），然后比较两个大小。',
    'Tutorial: {title}': '教程：{title}',
};
