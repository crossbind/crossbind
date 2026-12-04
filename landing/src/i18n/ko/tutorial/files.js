// The tutorial's "Files" lesson (tooling/learn/src/tutorial.js) in Korean, keyed by its English.
export default {
    Runtime: '런타임',
    Files: '파일',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} crossbind 자습서 {number}단계입니다.',
    "Read and write files from C++ and from JavaScript in the module's file system.":
        'C++와 JavaScript에서 모듈의 파일 시스템에 있는 파일을 읽고 쓰세요.',
    "C++ reads and writes files with its own library. On the web they live in the module's file system, which JavaScript reaches too.":
        'C++는 자체 라이브러리로 파일을 읽고 씁니다. 웹에서는 파일이 모듈의 파일 시스템에 있으며, JavaScript도 그곳에 닿을 수 있습니다.',
    '`m.FS` is that file system. `main.js` writes a file under `/memfs`, the folder kept in memory, and C++ then opens the same path with `std::ifstream` and `std::ofstream`, as it would on a disk.':
        '`m.FS`가 그 파일 시스템입니다. `main.js`가 메모리에 유지되는 폴더인 `/memfs` 아래에 파일을 쓰면, C++는 디스크에서처럼 `std::ifstream`과 `std::ofstream`으로 같은 경로를 엽니다.',
    'A file under `/memfs` lasts as long as the page. A browser app that needs it after a reload writes under `/opfs`, which needs the Web Worker. On Node.js the same C++ opens real paths. [Files](/guide/filesystem/) has the details.':
        '`/memfs` 아래의 파일은 페이지가 있는 동안만 유지됩니다. 새로고침 후에도 파일이 필요한 브라우저 앱은 `/opfs` 아래에 쓰며, 이를 위해서는 Web Worker가 필요합니다. Node.js에서는 같은 C++가 실제 경로를 엽니다. 자세한 내용은 [파일](/guide/filesystem/)에 있습니다.',
    'Try it': '해 보기',
    'Append two more lines from JavaScript and count again.': 'JavaScript에서 두 줄을 더 덧붙이고 다시 세어 보세요.',
    'Tutorial: {title}': '자습서: {title}',
};
