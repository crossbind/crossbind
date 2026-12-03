// The tutorial's "Files" lesson (tooling/learn/src/tutorial.js) in French, keyed by its English.
export default {
    Runtime: 'Exécution',
    Files: 'Fichiers',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Leçon {number} du tutoriel crossbind.',
    "Read and write files from C++ and from JavaScript in the module's file system.":
        'Lisez et écrivez des fichiers depuis le C++ et depuis JavaScript dans le système de fichiers du module.',
    "C++ reads and writes files with its own library. On the web they live in the module's file system, which JavaScript reaches too.":
        'Le C++ lit et écrit des fichiers avec sa propre bibliothèque. Sur le Web, ils résident dans le système de fichiers du module, auquel JavaScript accède aussi.',
    '`m.FS` is that file system. `main.js` writes a file under `/memfs`, the folder kept in memory, and C++ then opens the same path with `std::ifstream` and `std::ofstream`, as it would on a disk.':
        '`m.FS` est ce système de fichiers. `main.js` écrit un fichier sous `/memfs`, le dossier gardé en mémoire, puis le C++ ouvre le même chemin avec `std::ifstream` et `std::ofstream`, comme il le ferait sur un disque.',
    'A file under `/memfs` lasts as long as the page. A browser app that needs it after a reload writes under `/opfs`, which needs the Web Worker. On Node.js the same C++ opens real paths. [Files](/guide/filesystem/) has the details.':
        'Un fichier sous `/memfs` dure autant que la page. Une app web qui en a besoin après un rechargement écrit sous `/opfs`, qui nécessite le Web Worker. Sous Node.js, le même C++ ouvre de vrais chemins. [Fichiers](/guide/filesystem/) donne les détails.',
    'Try it': 'Essayer',
    'Append two more lines from JavaScript and count again.':
        'Ajoutez deux lignes à la fin du fichier depuis JavaScript, puis recomptez.',
    'Tutorial: {title}': 'Tutoriel\u00a0: {title}',
};
