// The tutorial's "Files" lesson (tooling/learn/src/tutorial.js) in Vietnamese, keyed by its English.
export default {
    Runtime: 'Runtime',
    Files: 'File',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Bài {number} trong hướng dẫn tương tác của crossbind.',
    "Read and write files from C++ and from JavaScript in the module's file system.":
        'Đọc và ghi file từ C++ và từ JavaScript trong hệ thống file của module.',
    "C++ reads and writes files with its own library. On the web they live in the module's file system, which JavaScript reaches too.":
        'C++ đọc và ghi file bằng thư viện riêng của nó. Trên web, file nằm trong hệ thống file của module, nơi JavaScript cũng truy cập được.',
    '`m.FS` is that file system. `main.js` writes a file under `/memfs`, the folder kept in memory, and C++ then opens the same path with `std::ifstream` and `std::ofstream`, as it would on a disk.':
        '`m.FS` là hệ thống file đó. `main.js` ghi một file dưới `/memfs`, thư mục được giữ trong bộ nhớ, rồi C++ mở cùng đường dẫn đó bằng `std::ifstream` và `std::ofstream`, như trên ổ đĩa.',
    'A file under `/memfs` lasts as long as the page. A browser app that needs it after a reload writes under `/opfs`, which needs the Web Worker. On Node.js the same C++ opens real paths. [Files](/guide/filesystem/) has the details.':
        'Một file dưới `/memfs` tồn tại chừng nào trang còn mở. Ứng dụng trình duyệt cần file sau khi tải lại trang thì ghi dưới `/opfs`, việc này cần Web Worker. Trên Node.js, cùng code C++ đó mở các đường dẫn thật. [File](/guide/filesystem/) có chi tiết.',
    'Try it': 'Thử ngay',
    'Append two more lines from JavaScript and count again.': 'Thêm hai dòng nữa từ JavaScript và đếm lại.',
    'Tutorial: {title}': 'Hướng dẫn tương tác: {title}',
};
