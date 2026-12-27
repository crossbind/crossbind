// The reference's "Module" page (src/reference/pages/js/module.js) in Japanese, keyed by its English.
export default {
    Module: 'モジュール',
    'The object initNative resolves with: its bound names and its helpers.': 'initNative が解決するオブジェクト：バインドされた名前とヘルパー。',
    'What `initNative()` resolves with: the bound functions and classes, and helpers to move data and files in and out.':
        '`initNative()` が解決するもの：バインドされた関数とクラス、そしてデータやファイルを出し入れするためのヘルパー。',
    'The promise of `initNative()` resolves to the module: the bound classes, functions, enums and constants, the same values the named imports get, with these helpers. In a wasm build it is the Emscripten module.':
        '`initNative()` の Promise はモジュールに解決されます：バインドされたクラス、関数、列挙型、定数（名前付きインポートが受け取るものと同じ値）と、次のヘルパーです。wasm のビルドでは Emscripten のモジュールです。',
    Helpers: 'ヘルパー',
    'Returns a bound `std::vector` as an array. Every runtime.': 'バインドされた `std::vector` を配列として返します。すべてのランタイム。',
    'Returns an array as a bound vector; takes the class or its name. Every runtime.':
        '配列をバインドされた vector として返します。クラスかその名前を受け取ります。すべてのランタイム。',
    'The Emscripten virtual file system, as `FS.mkdir` and `FS.writeFile`, in memory on the edge. Wasm builds only: browser, Node.js and edge. In an `st` build it does not reach `/opfs`, which C++ and the helpers below do.':
        '`FS.mkdir` や `FS.writeFile` のような、Emscripten の仮想ファイルシステム。エッジではメモリ上にあります。wasm ビルドのみ：ブラウザー、Node.js、エッジ。`st` ビルドでは `/opfs` に届きませんが、C++ と以下のヘルパーは届きます。',
    'A file as a `Uint8Array`. Browser and Node.js wasm builds.': '`Uint8Array` としてのファイル。ブラウザーと Node.js の wasm ビルド。',
    'Every file under `start`, as `[{ path, size }]`. Browser and Node.js wasm builds.':
        '`start` の下のすべてのファイル。`[{ path, size }]` の形式です。ブラウザーと Node.js の wasm ビルド。',
    "`'/opfs'` or `'/memfs'`, as the options say. Browser only.": "オプションに応じて `'/opfs'` か `'/memfs'`。ブラウザーのみ。",
    'Checks a path, and moves it to `/memfs` where OPFS is not available. Browser only.':
        'パスをチェックし、OPFS が使えない場合は `/memfs` に移します。ブラウザーのみ。',
    'Makes a new folder, `<start>/<app>/automounted/<random>`, with its parents, and returns its path. Browser only.':
        '新しいフォルダー `<start>/<app>/automounted/<random>` を親フォルダーとともに作成し、そのパスを返します。ブラウザーのみ。',
    'Streams `File` objects, as an `<input type=file>` gives them, into the file system, under `parent` or else a `getRandomPath()`, and resolves with the path of each. Browser only; see [Files](/guide/files/).':
        '`<input type=file>` が渡すような `File` オブジェクトを、`parent`、なければ `getRandomPath()` の下にファイルシステムへストリームし、それぞれのパスで解決されます。ブラウザーのみ。[ファイル](/guide/files/)を参照してください。',
    Calls: '呼び出し',
    'Where C++ takes a `std::vector`, a plain array converts on every call in worker mode. Elsewhere it converts only for functions and constructors, so pass `toVector(...)` to a method.':
        'C++ が `std::vector` を受け取る場所では、ワーカーモードではすべての呼び出しで普通の配列が変換されます。それ以外では、関数とコンストラクターでしか変換されないので、メソッドには `toVector(...)` を渡します。',
    'A module that binds a pointer also exports the pointer helpers (`cstring`, `allocBuffer`, `readBuffer` and the rest); see [C++](/guide/cpp/#pointers). Every header module also exports `AllSymbols`, the started module itself; importing it binds every function of that header.':
        'ポインターをバインドするモジュールは、ポインターのヘルパー（`cstring`、`allocBuffer`、`readBuffer` など）もエクスポートします。[C++](/guide/cpp/#pointers) を参照してください。すべてのヘッダーファイルのモジュールは、起動したモジュールそのものである `AllSymbols` もエクスポートし、これをインポートすると、そのヘッダーファイルのすべての関数がバインドされます。',
    'A C++ exception thrown by a call reaches JavaScript as an `Error`; see [Exceptions](/guide/cpp/#exceptions).':
        '呼び出しが投げた C++ の例外は、`Error` として JavaScript に届きます。[例外](/guide/cpp/#exceptions)を参照してください。',
    'In [worker mode](/reference/js/init-native/#worker) the module is a proxy of the one in the worker, and so is each bound object. Every call returns a promise, even where the C++ is synchronous, and `toArray` takes a returned vector as on the page thread.':
        '[ワーカーモード](/reference/js/init-native/#worker)では、モジュールはワーカーの中のモジュールのプロキシで、バインドされた各オブジェクトも同様です。C++ が同期的な場合でも、すべての呼び出しは Promise を返し、`toArray` はページのスレッドと同じように、返されたベクターを受け取ります。',
};
