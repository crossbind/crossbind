// The tutorial's "A library" lesson (tooling/learn/src/tutorial.js) in Japanese, keyed by its English.
export default {
    Start: '入門',
    'A library': 'ライブラリ',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind チュートリアルのレッスン {number} です。',
    'Add a ready-made library to a project and call it from JavaScript.': '既製のライブラリをプロジェクトに追加し、JavaScript から呼び出します。',
    'A ready-made library is a package. The project names it as a dependency and imports its header like one of its own.':
        '既製のライブラリはパッケージです。プロジェクトはそれを依存関係として指定し、そのヘッダーファイルを自分のものと同じようにインポートします。',
    "This project has no C++ of its own. `crossbind.config.js` lists SQLite's package, a crossbind library from npm, and `main.js` imports two functions from its header. The library comes prebuilt.":
        'このプロジェクトには独自の C++ はありません。`crossbind.config.js` が SQLite のパッケージ（npm にある crossbind のライブラリ）を挙げ、`main.js` がそのヘッダーファイルから 2 つの関数をインポートします。ライブラリはビルド済みで提供されます。',
    "A library's header binds only the functions you import by name, so a large header costs nothing until you use it. [Libraries](/extensions/#libraries) lists the ready-made ones, and the [later lessons](/tutorial/zstd/) use a crate and a Conan package too.":
        'ライブラリのヘッダーからバインドされるのは、名前を指定してインポートした関数だけなので、大きなヘッダーでも使うまではコストがかかりません。既製のライブラリは[ライブラリ](/extensions/#libraries)に一覧があり、[後のレッスン](/tutorial/zstd/)ではクレートと Conan パッケージも使います。',
    'Try it': '試してみる',
    'Take the semicolon off `sql`, or open a quote and leave it open, and ask again whether the statement is complete.':
        '`sql` からセミコロンを取るか、引用符を開いたままにして、文が完結しているかをもう一度確かめてみましょう。',
    'Tutorial: {title}': 'チュートリアル：{title}',
};
