// The tutorial's "Files" lesson (tooling/learn/src/tutorial.js) in Japanese, keyed by its English.
export default {
    Runtime: 'ランタイム',
    Files: 'ファイル',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind チュートリアルのレッスン {number} です。',
    "Read and write files from C++ and from JavaScript in the module's file system.":
        'モジュールのファイルシステムで、C++ と JavaScript の両方からファイルを読み書きします。',
    "C++ reads and writes files with its own library. On the web they live in the module's file system, which JavaScript reaches too.":
        'C++ は自身の標準ライブラリでファイルを読み書きします。Web では、ファイルはモジュールのファイルシステムにあり、JavaScript からもアクセスできます。',
    '`m.FS` is that file system. `main.js` writes a file under `/memfs`, the folder kept in memory, and C++ then opens the same path with `std::ifstream` and `std::ofstream`, as it would on a disk.':
        '`m.FS` がそのファイルシステムです。`main.js` はメモリ上に置かれるフォルダー `/memfs` の下にファイルを書き、C++ はディスク上と同じように、`std::ifstream` と `std::ofstream` で同じパスを開きます。',
    'A file under `/memfs` lasts as long as the page. A browser app that needs it after a reload writes under `/opfs`, which needs the Web Worker. On Node.js the same C++ opens real paths. [Files](/guide/filesystem/) has the details.':
        '`/memfs` の下のファイルは、ページが開いている間だけ残ります。再読み込み後も必要なブラウザーのアプリは `/opfs` の下に書きます。これには Web Worker が必要です。Node.js では、同じ C++ が実際のパスを開きます。詳しくは[ファイル](/guide/filesystem/)を参照してください。',
    'Try it': '試してみる',
    'Append two more lines from JavaScript and count again.': 'JavaScript からさらに 2 行追加して、もう一度数えてみましょう。',
    'Tutorial: {title}': 'チュートリアル：{title}',
};
