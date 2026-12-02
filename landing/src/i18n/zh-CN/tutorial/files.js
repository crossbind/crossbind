// The tutorial's "Files" lesson (tooling/learn/src/tutorial.js) in Chinese (China), keyed by its English.
export default {
    Runtime: '运行时',
    Files: '文件',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教程第 {number} 课。',
    "Read and write files from C++ and from JavaScript in the module's file system.":
        '在模块的文件系统中，从 C++ 和 JavaScript 读写文件。',
    "C++ reads and writes files with its own library. On the web they live in the module's file system, which JavaScript reaches too.":
        'C++ 用自己的标准库读写文件。在 Web 上，这些文件位于模块的文件系统中，JavaScript 也可以访问。',
    '`m.FS` is that file system. `main.js` writes a file under `/memfs`, the folder kept in memory, and C++ then opens the same path with `std::ifstream` and `std::ofstream`, as it would on a disk.':
        '`m.FS` 就是这个文件系统。`main.js` 在 `/memfs`（保存在内存中的文件夹）下写入一个文件，然后 C++ 用 `std::ifstream` 和 `std::ofstream` 打开同一个路径，就像在磁盘上一样。',
    'A file under `/memfs` lasts as long as the page. A browser app that needs it after a reload writes under `/opfs`, which needs the Web Worker. On Node.js the same C++ opens real paths. [Files](/guide/filesystem/) has the details.':
        '`/memfs` 下的文件只在页面存在期间保留。需要在重新加载后仍保留文件的浏览器应用，要写入 `/opfs` 下，这需要 Web Worker。在 Node.js 上，同样的 C++ 打开的是真实路径。详见[文件](/guide/filesystem/)。',
    'Try it': '试一试',
    'Append two more lines from JavaScript and count again.': '从 JavaScript 再追加两行，然后重新计数。',
    'Tutorial: {title}': '教程：{title}',
};
