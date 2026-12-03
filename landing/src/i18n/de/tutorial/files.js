// The tutorial's "Files" lesson (tooling/learn/src/tutorial.js) in German, keyed by its English.
export default {
    Runtime: 'Laufzeit',
    Files: 'Dateien',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lektion {number} des crossbind-Tutorials.',
    "Read and write files from C++ and from JavaScript in the module's file system.":
        'Lies und schreibe Dateien aus C++ und aus JavaScript im Dateisystem des Moduls.',
    "C++ reads and writes files with its own library. On the web they live in the module's file system, which JavaScript reaches too.":
        'C++ liest und schreibt Dateien mit seiner eigenen Bibliothek. Im Web liegen sie im Dateisystem des Moduls, das auch JavaScript erreicht.',
    '`m.FS` is that file system. `main.js` writes a file under `/memfs`, the folder kept in memory, and C++ then opens the same path with `std::ifstream` and `std::ofstream`, as it would on a disk.':
        '`m.FS` ist dieses Dateisystem. `main.js` schreibt eine Datei unter `/memfs`, den Ordner im Speicher, und C++ öffnet dann denselben Pfad mit `std::ifstream` und `std::ofstream`, wie es das auf einer Festplatte tun würde.',
    'A file under `/memfs` lasts as long as the page. A browser app that needs it after a reload writes under `/opfs`, which needs the Web Worker. On Node.js the same C++ opens real paths. [Files](/guide/filesystem/) has the details.':
        'Eine Datei unter `/memfs` hält so lange wie die Seite. Eine Browser-App, die sie nach einem Neuladen braucht, schreibt unter `/opfs`, was den Web Worker voraussetzt. Unter Node.js öffnet dasselbe C++ echte Pfade. [Dateien](/guide/filesystem/) enthält die Details.',
    'Try it': 'Ausprobieren',
    'Append two more lines from JavaScript and count again.':
        'Hänge aus JavaScript zwei weitere Zeilen an und zähle erneut.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
