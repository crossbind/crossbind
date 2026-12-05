// The tutorial's "Files" lesson (tooling/learn/src/tutorial.js) in Italian, keyed by its English.
export default {
    Runtime: 'Runtime',
    Files: 'File',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lezione {number} del tutorial di crossbind.',
    "Read and write files from C++ and from JavaScript in the module's file system.":
        'Leggi e scrivi file dal C++ e da JavaScript nel file system del modulo.',
    "C++ reads and writes files with its own library. On the web they live in the module's file system, which JavaScript reaches too.":
        'Il C++ legge e scrive file con la propria libreria. Sul web i file vivono nel file system del modulo, che raggiunge anche JavaScript.',
    '`m.FS` is that file system. `main.js` writes a file under `/memfs`, the folder kept in memory, and C++ then opens the same path with `std::ifstream` and `std::ofstream`, as it would on a disk.':
        '`m.FS` è quel file system. `main.js` scrive un file sotto `/memfs`, la cartella tenuta in memoria, e il C++ apre poi lo stesso percorso con `std::ifstream` e `std::ofstream`, come farebbe su un disco.',
    'A file under `/memfs` lasts as long as the page. A browser app that needs it after a reload writes under `/opfs`, which needs the Web Worker. On Node.js the same C++ opens real paths. [Files](/guide/filesystem/) has the details.':
        'Un file sotto `/memfs` dura quanto la pagina. Un’app nel browser che ne ha bisogno dopo un ricaricamento scrive sotto `/opfs`, che richiede il Web Worker. Su Node.js lo stesso C++ apre percorsi reali. [File](/guide/filesystem/) spiega i dettagli.',
    'Try it': 'Prova tu',
    'Append two more lines from JavaScript and count again.':
        'Aggiungi altre due righe da JavaScript e conta di nuovo.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
