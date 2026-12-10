// The tutorial's "A Conan package" lesson (tooling/learn/src/tutorial.js) in Japanese, keyed by its English.
export default {
    Libraries: 'ライブラリ',
    'A Conan package': 'Conan パッケージ',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind チュートリアルのレッスン {number} です。',
    'Use a C or C++ library from ConanCenter by naming it in the config.':
        'ConanCenter の C や C++ のライブラリを、設定で名前を指定して使います。',
    "ConanCenter's C and C++ libraries are a line of config away: `conan:zlib/zlib.h` is zlib's header from its Conan package.":
        'ConanCenter の C と C++ のライブラリは、設定を 1 行書くだけで使えます。`conan:zlib/zlib.h` は、zlib の Conan パッケージにあるヘッダーファイルです。',
    "`crossbind.config.js` names the package and its version, and crossbind has Conan build it for the platform. `main.js` imports from the header with `conan:` before the package's name, and the functions it names are bound.":
        '`crossbind.config.js` がパッケージとそのバージョンを指定し、crossbind は Conan にプラットフォーム向けのビルドをさせます。`main.js` はパッケージ名の前に `conan:` を付けてヘッダーファイルからインポートし、名前を挙げた関数がバインドされます。',
    'That suits a package with a C API. A C++ library that is all templates binds nothing by itself: include it from your own C++, as [A library in your C++](/tutorial/zstd/) does. [ConanCenter](/guide/conan/) covers both.':
        'これは C API を持つパッケージに向いています。テンプレートだけの C++ ライブラリは、それだけでは何もバインドされません。[C++ で使うライブラリ](/tutorial/zstd/)のように、自分の C++ からインクルードしてください。どちらの場合も [ConanCenter](/guide/conan/) で説明しています。',
    'Try it': '試してみる',
    'Ask `compressBound` about 10 bytes and about a million, and see how little the overhead grows.':
        '`compressBound` に 10 バイトと 100 万バイトの場合を尋ね、オーバーヘッドがほとんど増えないことを確かめてみましょう。',
    'Tutorial: {title}': 'チュートリアル：{title}',
};
