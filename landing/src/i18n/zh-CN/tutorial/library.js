// The tutorial's "A library" lesson (tooling/learn/src/tutorial.js) in Chinese (China), keyed by its English.
export default {
    Start: '入门',
    'A library': '一个库',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教程第 {number} 课。',
    'Add a ready-made library to a project and call it from JavaScript.': '把一个现成的库加入项目，并从 JavaScript 中调用它。',
    'A ready-made library is a package. The project names it as a dependency and imports its header like one of its own.':
        '现成的库就是一个包。项目把它列为依赖，并像导入自己的头文件一样导入它的头文件。',
    "This project has no C++ of its own. `crossbind.config.js` lists SQLite's package, a crossbind port from npm, and `main.js` imports two functions from its header. The library comes prebuilt.":
        '这个项目没有自己的 C++ 代码。`crossbind.config.js` 列出了 SQLite 的包（一个来自 npm 的 crossbind port），`main.js` 从它的头文件中导入了两个函数。这个库是预编译好的。',
    "A library's header binds only the functions you import by name, so a large header costs nothing until you use it. [Libraries](/extensions/#libraries) lists the ready-made ones, and the [later lessons](/tutorial/zstd/) use a crate and a Conan package too.":
        '库的头文件只会绑定你按名称导入的函数，所以在你使用之前，再大的头文件也不会带来任何开销。[库](/extensions/#libraries)页面列出了现成的库，[后面的课程](/tutorial/zstd/)还会用到 crate 和 Conan 包。',
    'Try it': '试一试',
    'Take the semicolon off `sql`, or open a quote and leave it open, and ask again whether the statement is complete.':
        '去掉 `sql` 末尾的分号，或者加一个不闭合的引号，然后再问一次这条语句是否完整。',
    'Tutorial: {title}': '教程：{title}',
};
