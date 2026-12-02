// The tutorial's "Files" lesson (tooling/learn/src/tutorial.js) in Spanish, keyed by its English.
export default {
    Runtime: 'Tiempo de ejecución',
    Files: 'Archivos',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lección {number} del tutorial de crossbind.',
    "Read and write files from C++ and from JavaScript in the module's file system.":
        'Lee y escribe archivos desde C++ y desde JavaScript en el sistema de archivos del módulo.',
    "C++ reads and writes files with its own library. On the web they live in the module's file system, which JavaScript reaches too.":
        'C++ lee y escribe archivos con su propia biblioteca. En la web viven en el sistema de archivos del módulo, al que JavaScript también llega.',
    '`m.FS` is that file system. `main.js` writes a file under `/memfs`, the folder kept in memory, and C++ then opens the same path with `std::ifstream` and `std::ofstream`, as it would on a disk.':
        '`m.FS` es ese sistema de archivos. `main.js` escribe un archivo en `/memfs`, la carpeta que se guarda en memoria, y después C++ abre la misma ruta con `std::ifstream` y `std::ofstream`, como lo haría en un disco.',
    'A file under `/memfs` lasts as long as the page. A browser app that needs it after a reload writes under `/opfs`, which needs the Web Worker. On Node.js the same C++ opens real paths. [Files](/guide/filesystem/) has the details.':
        'Un archivo en `/memfs` dura lo que dura la página. Una app de navegador que lo necesita después de recargar escribe en `/opfs`, que requiere el Web Worker. En Node.js, el mismo C++ abre rutas reales. [Archivos](/guide/filesystem/) tiene los detalles.',
    'Try it': 'Pruébalo',
    'Append two more lines from JavaScript and count again.':
        'Añade dos líneas más desde JavaScript y vuelve a contar.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
