// The guide's "C++" page (src/guide/pages/cpp.js) in Japanese, keyed by its English.
export default {
    'C++': 'C++',
    'The subset of C++ that binds automatically, the type table, and how to wrap the rest.':
        '自動的にバインドされる C++ のサブセット、型の対応表、それ以外をラップする方法を説明します。',
    'There are no binding macros to write: the generator reads your header and writes the bridge. It handles a subset of C++. Inside it everything binds; outside it, wrap the API in something that does.':
        'バインディング用のマクロを書く必要はありません。ジェネレーターがヘッダーファイルを読んでブリッジを書き出します。扱えるのは C++ のサブセットです。その範囲内のものはすべてバインドされます。範囲外のものは、バインドできるものでその API をラップしてください。',
    'The rules': 'ルール',
    'The public surface belongs in the header': '公開するものはヘッダーファイルに置く',
    'The binder reads only headers: a class defined only in the `.cpp`, an anonymous namespace around the API or a file-scope `static` function is invisible to it. Public members bind; private ones do not.':
        'バインダーが読むのはヘッダーファイルだけです。`.cpp` の中だけで定義したクラス、API を囲む無名名前空間、ファイルスコープの `static` 関数は見えません。public メンバーはバインドされ、private メンバーはバインドされません。',
    'A class binds with its first base': 'クラスは最初の基底クラスとともにバインドされる',
    'Single-base inheritance works, `virtual` methods included. A class with several bases still binds, but with its first base only: the members of the others are missing in JavaScript, and the object is not accepted where another base is expected. For such a member, give the class a method of its own that calls it, or use composition.':
        '単一継承は、`virtual` メソッドを含めて動きます。複数の基底クラスを持つクラスもバインドされますが、対象は最初の基底クラスだけです。ほかの基底クラスのメンバーは JavaScript にはなく、オブジェクトはほかの基底クラスが求められる場所では受け付けられません。そうしたメンバーには、それを呼び出す独自のメソッドをクラスに持たせるか、コンポジションを使ってください。',
    'Templates bind through a plain class or function': 'テンプレートは通常のクラスや関数を通してバインドする',
    'A template does not bind, and an explicit instantiation or an alias does not change that. Put a plain class or function over the instantiation you want in JavaScript:':
        'テンプレートはバインドされず、明示的なインスタンス化やエイリアスがあっても変わりません。JavaScript で使いたいインスタンス化の上に、通常のクラスや関数を置いてください：',
    'To bind `Buffer<int>` itself under a name, register it by hand: [the escape hatch](#escape).':
        '`Buffer<int>` そのものを名前を付けてバインドするには、手動で登録します：[避難ハッチ](#escape)。',
    'Overloads differ by argument count': 'オーバーロードは引数の数で区別する',
    'A call reaches the overload that takes as many arguments as it passes. Of two overloads with the same count the first one declared binds, and the build prints `embind cannot bind another overload of …, ignored.` for the other: give it another name.':
        '呼び出しは、渡した引数と同じ数の引数を取るオーバーロードに届きます。引数の数が同じオーバーロードが 2 つあると、先に宣言したほうがバインドされ、もう一方についてはビルドが `embind cannot bind another overload of …, ignored.` と表示します。別の名前を付けてください。',
    'Fields are properties': 'フィールドはプロパティになる',
    'Public fields of numbers, `bool` and `std::string`, in a class or a C struct, read and write as properties. Fields of vector, `shared_ptr` or class type need accessor methods, and arrays are not bound.':
        'クラスや C の構造体にある、数値、`bool`、`std::string` の public フィールドは、プロパティとして読み書きできます。vector、`shared_ptr`、クラス型のフィールドにはアクセサーメソッドが必要で、配列はバインドされません。',
    'Three static names are taken': '使えない 3 つの静的な名前',
    'A JavaScript class is a function, which already has `length`, `name` and `prototype`. A static method with one of those names is skipped, and the build says so: `Static method length cannot become a property of a JavaScript class, skipped.` Give it another name in a wrapper.':
        'JavaScript のクラスは関数であり、すでに `length`、`name`、`prototype` を持っています。これらのいずれかの名前を持つ静的メソッドはスキップされ、ビルドがそれを知らせます：`Static method length cannot become a property of a JavaScript class, skipped.` ラッパーで別の名前を付けてください。',
    'unique_ptr parameters': 'unique_ptr を受け取る引数',
    'A function may return a `std::unique_ptr`: JavaScript gets the object and owns it. A function, method or constructor that takes one is left out, and the build prints a line for it: the call would destroy the object the JavaScript handle still holds. Take a reference, or a `std::shared_ptr` when C++ keeps the object.':
        '関数は `std::unique_ptr` を返せます。JavaScript はそのオブジェクトを受け取って所有します。それを受け取る関数、メソッド、コンストラクターは除外され、ビルドがそれについて 1 行表示します。呼び出すと、JavaScript のハンドルがまだ保持しているオブジェクトが破棄されてしまうからです。参照を受け取るか、C++ がオブジェクトを保持する場合は `std::shared_ptr` を受け取ってください。',
    'Primitive types': 'プリミティブ型',
    JavaScript: 'JavaScript',
    '`true` / `false`': '`true` / `false`',
    '`char`, `short`, `int` and unsigned forms': '`char`、`short`、`int` とその unsigned 版',
    'a `char` parameter also takes a one-character string': '`char` の引数は 1 文字の文字列も受け付けます',
    'takes a `BigInt` or a safe-integer `Number`': '`BigInt` か、安全な整数の範囲の `Number` を受け付けます',
    '`Number` on wasm32, `BigInt` on React Native': 'wasm32 では `Number`、React Native では `BigInt`',
    'see [pointers](#pointers)': '[ポインター](#pointers)を参照',
    'the value, or `null` when empty; a parameter also takes `undefined`': '値、または空のときは `null`。引数は `undefined` も受け付けます',
    "C++17; may be left out as a function's last argument. `T` is a type a [vector](#containers) holds":
        'C++17。関数の最後の引数なら省略できます。`T` は [vector](#containers) が保持できる型です',
    anything: '任意',
    'the untyped escape hatch': '型のない避難ハッチ',
    'An argument of the wrong type throws a `TypeError` instead of crossing as 0. An enum parameter takes a member of the enum or its number.':
        '型が違う引数は、0 として渡されるのではなく `TypeError` を投げます。列挙型の引数は、その列挙型のメンバーか、その数値を受け付けます。',
    'Vectors, maps and enums': 'vector、map、列挙型',
    'Vectors bind under generated names: `VectorChar`, `VectorUChar`, `VectorShort`, `VectorInt`, `VectorInt64`, `VectorFloat`, `VectorDouble` and `VectorString`. A vector of objects is a `std::vector<std::shared_ptr<MyClass>>`, which becomes `VectorMyClass`; a vector of a class by value does not bind.':
        'vector は生成された名前でバインドされます：`VectorChar`、`VectorUChar`、`VectorShort`、`VectorInt`、`VectorInt64`、`VectorFloat`、`VectorDouble`、`VectorString`。オブジェクトの vector は `std::vector<std::shared_ptr<MyClass>>` で、`VectorMyClass` になります。クラスを値で持つ vector はバインドされません。',
    'To work with plain arrays, convert with two module helpers:': '通常の配列として扱うには、モジュールの 2 つのヘルパーで変換します：',
    'Maps bind the same way (`MapIntInt`, `MapStringString`, `MapStringInt`, `MapIntString`). Enums, `enum` and `enum class` alike, arrive as objects keyed by their member names.':
        'map も同じようにバインドされます（`MapIntInt`、`MapStringString`、`MapStringInt`、`MapIntString`）。列挙型は、`enum` も `enum class` も、メンバー名をキーとするオブジェクトとして届きます。',
    'A function over another type (`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map`, `std::variant`, a vector of `bool` or of vectors) still binds, and throws when called: `Cannot call … due to unbound types`. Return a struct or one of the containers above, or register the type [by hand](#escape).':
        'ほかの型（`std::pair`、`std::tuple`、`std::array`、`std::set`、`std::unordered_map`、`std::variant`、`bool` や vector の vector）を扱う関数もバインドはされますが、呼び出すと例外を投げます：`Cannot call … due to unbound types`。構造体か上のコンテナーのいずれかを返すか、その型を[手動](#escape)で登録してください。',
    'Worker mode returns arrays': 'ワーカーモードは配列を返す',
    'In worker mode a returned `std::vector` arrives as a plain array instead of a vector. `m.toArray()` takes both, so code that uses it works either way.':
        'ワーカーモードでは、返された `std::vector` は vector ではなく通常の配列として届きます。`m.toArray()` はどちらも受け付けるので、それを使うコードはどちらの場合も動きます。',
    Pointers: 'ポインター',
    'Raw pointers bind. What cannot become an object crosses as a handle: an opaque `NativePointer` that holds the address and owns what crossbind allocated for it.':
        '生ポインターはバインドされます。オブジェクトにできないものはハンドルとして渡ります。アドレスを保持し、crossbind がそのために確保したものを所有する、不透明な `NativePointer` です。',
    '`const char *` parameter': '`const char *` の引数',
    'a string, a handle or `null`': '文字列、ハンドル、または `null`',
    '`const char *` return': '`const char *` の戻り値',
    'a string or `null`': '文字列または `null`',
    '`char *`, `void *`, `T **`, pointers to numbers': '`char *`、`void *`、`T **`、数値へのポインター',
    'a handle': 'ハンドル',
    '`T *` to a class or struct the header binds': 'ヘッダーがバインドするクラスや構造体への `T *`',
    'an instance': 'インスタンス',
    '`T *` to a type the header only declares (`sqlite3`, `PJ`)': 'ヘッダーファイルが宣言だけしている型（`sqlite3`、`PJ`）への `T *`',
    '`int &`, `double &`, `std::string &` out-parameters': '`int &`、`double &`、`std::string &` の出力引数',
    'a handle from `allocPointer` or `allocString`, read back afterwards':
        '`allocPointer` か `allocString` によるハンドル。後で読み戻します',
    'function pointer': '関数ポインター',
    'a JavaScript function, a handle or `null`': 'JavaScript の関数、ハンドル、または `null`',
    'Every module that binds a pointer also exports helpers to make and read handles: `cstring` and `readCString`, `allocBuffer` and `allocPointer` (zero-filled), `allocString` and `readString`, `readNumberAt` and `writeNumberAt`, `readPointerAt` and `writePointerAt`, `readBuffer` (a `Uint8Array` copy) and `writeBuffer`, and `releaseCallback`.':
        'ポインターをバインドするモジュールはどれも、ハンドルを作成して読むためのヘルパーもエクスポートします：`cstring` と `readCString`、`allocBuffer` と `allocPointer`（ゼロで埋める）、`allocString` と `readString`、`readNumberAt` と `writeNumberAt`、`readPointerAt` と `writePointerAt`、`readBuffer`（`Uint8Array` のコピー）と `writeBuffer`、そして `releaseCallback`。',
    "Only `const char *` converts to a string. A `char *` result is memory the library hands over: it stays a handle you read and then free the library's way. A string passed for a `const char *` lives only for the call; if C keeps the pointer, pass a `cstring` handle and keep it until C is done.":
        '文字列に変換されるのは `const char *` だけです。`char *` の結果はライブラリが渡すメモリで、ハンドルのまま読み、その後でライブラリの方法で解放します。`const char *` に渡した文字列は呼び出しの間だけ有効です。C がポインターを保持する場合は、`cstring` のハンドルを渡し、C が使い終わるまで保持してください。',
    'A JavaScript function passed for a function pointer holds a slot in the module until `releaseCallback(fn)` frees it. With `useWorker: true`, handles are proxies and JavaScript functions cannot cross into the worker.':
        '関数ポインターに渡した JavaScript の関数は、`releaseCallback(fn)` が解放するまでモジュールのスロットを 1 つ占有します。`useWorker: true` では、ハンドルはプロキシになり、JavaScript の関数はワーカーに渡せません。',
    'Constants and macros': '定数とマクロ',
    'A `#define` with a number, character, string or boolean value, and a `const` or `constexpr` global of those types, bind as module constants. Only the names you import bind, so thousands of macros cost nothing until you use one:':
        '数値、文字、文字列、真偽値を持つ `#define` と、それらの型の `const` や `constexpr` のグローバル変数は、モジュールの定数としてバインドされます。バインドされるのはインポートした名前だけなので、数千のマクロがあっても、使うまではコストがかかりません：',
    'A function-like macro that calls one bound function, a macro that renames one, a variadic function and a mutable global bind as well, but only when you name them in an `import { ... }`; `import * as` reaches none of them. Details: [C++ types](/reference/bindings/cpp/).':
        'バインドされた関数を 1 つ呼び出す関数形式マクロ、関数の名前を変えるマクロ、可変長引数の関数、変更可能なグローバル変数もバインドされますが、`import { ... }` で名前を挙げた場合に限ります。`import * as` ではどれにも届きません。詳細：[C++ の型](/reference/bindings/cpp/)。',
    'What a library header binds': 'ライブラリのヘッダーファイルがバインドするもの',
    "Your own headers bind every function and class. A dependency's header (one of crossbind's [libraries](/guide/prebuilt-libraries/) or a [ConanCenter](/guide/conan/) package) binds its enums, the functions you import and the classes they reach, with their bases. What nothing you import reaches is left out, and so is the library code only it uses.":
        '独自のヘッダーファイルは、すべての関数とクラスをバインドします。依存関係のヘッダーファイル（crossbind の[ライブラリ](/guide/prebuilt-libraries/)や [ConanCenter](/guide/conan/) のパッケージ）がバインドするのは、その列挙型、インポートした関数、それらが到達するクラスとその基底クラスです。インポートしたものから到達しないものは除外され、それだけが使うライブラリのコードも除外されます。',
    "`import * as`, `import()`, `require`, a bare `import 'x.h'` and an import of `initNative` alone bind the whole header. Otherwise a function you call through the module object (`m.GDALVersionInfo()`) still needs a named import; without one the call fails with `m.GDALVersionInfo is not a function`. Dev servers bind a newly imported function when you save the file.":
        "`import * as`、`import()`、`require`、単独の `import 'x.h'`、`initNative` だけのインポートは、ヘッダー全体をバインドします。それ以外の場合、モジュールオブジェクトを通して呼び出す関数（`m.GDALVersionInfo()`）にも名前付きのインポートが必要で、ないと呼び出しは `m.GDALVersionInfo is not a function` で失敗します。開発サーバーは、新しくインポートした関数をファイルの保存時にバインドします。",
    Exceptions: '例外',
    'Report a failure by throwing in C++ and catching in JavaScript, rather than with status codes or out-parameters.':
        '失敗は、ステータスコードや出力引数ではなく、C++ で例外を投げて JavaScript で捕捉して伝えてください。',
    'On wasm the message is `"<type>: <what()>"`, with the halves also available as `e.cppType` and `e.cppMessage`. On React Native (JSI) and in a Node-API addon it is the plain `what()` text.':
        'wasm ではメッセージは `"<type>: <what()>"` で、その 2 つの部分は `e.cppType` と `e.cppMessage` でも取得できます。React Native（JSI）と Node-API アドオンでは、`what()` のテキストそのものです。',
    Memory: 'メモリ',
    'A handle frees only what crossbind allocated for it. When objects are freed, and when to call `.delete()`: [Object lifetime](/guide/object-lifetime/).':
        'ハンドルが解放するのは、crossbind がそのために確保したものだけです。オブジェクトがいつ解放され、いつ `.delete()` を呼ぶべきか：[オブジェクトのライフタイム](/guide/object-lifetime/)。',
    'Wrapping what does not fit': '合わないものをラップする',
    'For a library full of templates, multiple inheritance or pointer-heavy calls, put a clean class in front of it. The wrapper binds; the upstream type stays inside it.':
        'テンプレート、多重継承、ポインターを多用する呼び出しが多いライブラリには、その前にすっきりしたクラスを置いてください。ラッパーがバインドされ、アップストリームの型はその内側にとどまります。',
    'An app keeps its wrappers in `src/native`. A published package carries its own, so everyone who installs it gets them.':
        'アプリはラッパーを `src/native` に置きます。公開するパッケージは独自のラッパーを同梱するので、インストールした誰もがそれを使えます。',
    TypeScript: 'TypeScript',
    "Types for every header and Rust import are generated under `.crossbind/`. Setting them up, and `dts: 'promise'` for worker mode: [Runtime API](/reference/js/init-native/#types).":
        "すべてのヘッダーファイルと Rust のインポートの型は `.crossbind/` に生成されます。その設定方法と、ワーカーモード向けの `dts: 'promise'`：[Runtime API](/reference/js/init-native/#types)。",
    'The escape hatch': '避難ハッチ',
    'When neither the rules nor a wrapper fit, hand-write a SWIG interface file next to the header. It binds a template instance under a name, registers a container the generator does not cover, or adds a method a class lacks: see [Custom bindings](/guide/custom-bindings/).':
        'ルールでもラッパーでも合わない場合は、ヘッダーファイルの隣に SWIG のインターフェイスファイルを手書きします。テンプレートのインスタンスに名前を付けてバインドしたり、ジェネレーターが扱わないコンテナーを登録したり、クラスにないメソッドを追加したりできます：[カスタムバインディング](/guide/custom-bindings/)を参照してください。',
    Note: '注',
};
