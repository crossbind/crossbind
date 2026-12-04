// The tutorial's "Files" lesson (tooling/learn/src/tutorial.js) in Russian, keyed by its English.
export default {
    Runtime: 'Среда выполнения',
    Files: 'Файлы',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Урок {number} учебника crossbind.',
    "Read and write files from C++ and from JavaScript in the module's file system.":
        'Читайте и пишите файлы из C++ и из JavaScript в файловой системе модуля.',
    "C++ reads and writes files with its own library. On the web they live in the module's file system, which JavaScript reaches too.":
        'C++ читает и пишет файлы своей собственной библиотекой. В вебе они лежат в файловой системе модуля, до которой дотягивается и JavaScript.',
    '`m.FS` is that file system. `main.js` writes a file under `/memfs`, the folder kept in memory, and C++ then opens the same path with `std::ifstream` and `std::ofstream`, as it would on a disk.':
        '`m.FS`\u00a0— это та самая файловая система. `main.js` записывает файл в `/memfs`, папку, которая хранится в памяти, а затем C++ открывает тот же путь через `std::ifstream` и `std::ofstream`, как на диске.',
    'A file under `/memfs` lasts as long as the page. A browser app that needs it after a reload writes under `/opfs`, which needs the Web Worker. On Node.js the same C++ opens real paths. [Files](/guide/filesystem/) has the details.':
        'Файл в `/memfs` живёт, пока живёт страница. Браузерное приложение, которому он нужен после перезагрузки, пишет в `/opfs`, а для этого нужен Web Worker. В Node.js тот же C++ открывает настоящие пути. Подробности\u00a0— в разделе [Файлы](/guide/filesystem/).',
    'Try it': 'Попробуйте',
    'Append two more lines from JavaScript and count again.':
        'Допишите ещё две строки из JavaScript и посчитайте снова.',
    'Tutorial: {title}': 'Учебник: {title}',
};
