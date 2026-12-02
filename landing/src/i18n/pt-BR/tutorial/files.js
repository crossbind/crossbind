// The tutorial's "Files" lesson (tooling/learn/src/tutorial.js) in Brazilian Portuguese, keyed by its English.
export default {
    Runtime: 'Tempo de execução',
    Files: 'Arquivos',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lição {number} do tutorial do crossbind.',
    "Read and write files from C++ and from JavaScript in the module's file system.":
        'Leia e escreva arquivos a partir do C++ e do JavaScript no sistema de arquivos do módulo.',
    "C++ reads and writes files with its own library. On the web they live in the module's file system, which JavaScript reaches too.":
        'O C++ lê e escreve arquivos com a própria biblioteca dele. Na web, eles ficam no sistema de arquivos do módulo, que o JavaScript também alcança.',
    '`m.FS` is that file system. `main.js` writes a file under `/memfs`, the folder kept in memory, and C++ then opens the same path with `std::ifstream` and `std::ofstream`, as it would on a disk.':
        '`m.FS` é esse sistema de arquivos. O `main.js` escreve um arquivo em `/memfs`, a pasta mantida na memória, e o C++ então abre o mesmo caminho com `std::ifstream` e `std::ofstream`, como faria em um disco.',
    'A file under `/memfs` lasts as long as the page. A browser app that needs it after a reload writes under `/opfs`, which needs the Web Worker. On Node.js the same C++ opens real paths. [Files](/guide/filesystem/) has the details.':
        'Um arquivo em `/memfs` dura o mesmo que a página. Um app de navegador que precisa dele depois de recarregar escreve em `/opfs`, o que exige o Web Worker. No Node.js, o mesmo C++ abre caminhos reais. [Arquivos](/guide/filesystem/) tem os detalhes.',
    'Try it': 'Experimente',
    'Append two more lines from JavaScript and count again.':
        'Acrescente mais duas linhas a partir do JavaScript e conte de novo.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
