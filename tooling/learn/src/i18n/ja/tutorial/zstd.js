// The tutorial's "A library in your C++" lesson (tooling/learn/src/tutorial.js) in Japanese, keyed by its English.
export default {
    Libraries: 'ライブラリ',
    'A library in your C++': 'C++ で使うライブラリ',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind チュートリアルのレッスン {number} です。',
    'Include a ready-made library from your own C++ and expose a function of your own.':
        '既製のライブラリを自分の C++ からインクルードし、独自の関数を公開します。',
    'A library is also there for your own C++: include its header and call it.':
        'ライブラリは自分の C++ からも使えます。ヘッダーファイルをインクルードして呼び出します。',
    "`crossbind.config.js` lists zstd's package, a crossbind library, as a dependency. That puts `zstd.h` on the include path and links the library, so `native.h` uses it as any C++ project would.":
        '`crossbind.config.js` は、zstd のパッケージ（crossbind のライブラリ）を依存関係として挙げます。これで `zstd.h` がインクルードパスに入り、ライブラリがリンクされるので、`native.h` は普通の C++ プロジェクトと同じようにそれを使えます。',
    'JavaScript sees only the two functions the header defines. This is the way in for a library whose API is all templates, and for one you would rather keep behind a few functions of your own.':
        'JavaScript から見えるのは、ヘッダーファイルが定義する 2 つの関数だけです。API がテンプレートだけのライブラリや、少数の独自関数の裏に隠しておきたいライブラリには、この方法を使います。',
    'Try it': '試してみる',
    'Compress a text that repeats less, the alphabet say, and compare the two sizes.':
        'アルファベットのように繰り返しの少ないテキストを圧縮し、2 つのサイズを比べてみましょう。',
    'Tutorial: {title}': 'チュートリアル：{title}',
};
