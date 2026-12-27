// The reference's "C++ types" page (src/reference/pages/bindings/cpp.js) in Japanese, keyed by its English.
export default {
    'C++ types': 'C++ の型',
    'The rules for C++ that crossbind binds, and the JSPI flag.': 'crossbind がバインドする C++ のルールと、JSPI フラグ。',
    'crossbind generates the bindings: there are no `EMSCRIPTEN_BINDINGS` macros to write. It binds a subset of C++; these are its rules.':
        'crossbind はバインディングを生成します：`EMSCRIPTEN_BINDINGS` マクロを書く必要はありません。crossbind がバインドするのは C++ のサブセットで、以下がそのルールです。',
    '1. Pointers cross as handles, const char * as strings': '1. ポインターはハンドルとして、const char * は文字列として渡る',
    'Raw pointers bind. What the generator cannot turn into an object crosses as a `NativePointer` handle: an opaque JS object that carries the address and owns whatever crossbind allocated for it.':
        '生ポインターはバインドされます。ジェネレーターがオブジェクトにできないものは `NativePointer` ハンドルとして渡ります：アドレスを持ち、crossbind がそのために確保したものを所有する、不透明な JS オブジェクトです。',
    '`const char *` parameter: a `string`, a handle or `null`.': '`const char *` の引数：`string`、ハンドル、`null` のいずれか。',
    '`const char *` return, or callback argument without a following integer: a `string` or `null`.':
        '`const char *` の戻り値、または後に整数が続かないコールバックの引数：`string` か `null`。',
    '`const char *` callback argument immediately followed by an integer: a handle or `null`; read it with `readBuffer(pointer, length)`.':
        '直後に整数が続く `const char *` のコールバックの引数：ハンドルか `null`。`readBuffer(pointer, length)` で読みます。',
    '`char *`, `unsigned char *`, `void *`, `T **`, and pointers to numbers, enums or types the bridge does not know: a handle.':
        '`char *`、`unsigned char *`、`void *`、`T **`、そして数値、列挙型、ブリッジが知らない型へのポインター：ハンドル。',
    '`T *` returning a class the bridge knows: an instance.': 'ブリッジが知っているクラスを返す `T *`：インスタンス。',
    '`T *` parameter of a struct the imported header defines, `extern "C"` or not: an instance.':
        'インポートしたヘッダーファイルが定義する構造体の `T *` 引数（`extern "C"` かどうかを問わない）：インスタンス。',
    '`T *` parameter of a struct the bridge only sees declared (`sqlite3`, `PJ`): a handle.':
        'ブリッジが宣言しか見ていない構造体（`sqlite3`、`PJ`）の `T *` 引数：ハンドル。',
    '`T *` field of a struct: reads as an instance when `T` is a struct the same header binds, otherwise as a handle; takes either, or `null`.':
        '構造体の `T *` フィールド：`T` が同じヘッダーファイルでバインドされる構造体ならインスタンスとして、それ以外ならハンドルとして読めます。書き込みにはどちらか、または `null` を受け付けます。',
    '`int &`, `double &`, `std::string &` out-parameters: a handle from `allocPointer` or `allocString`, read back afterwards.':
        '`int &`、`double &`、`std::string &` の出力引数：`allocPointer` か `allocString` によるハンドル。後で読み戻します。',
    'Function pointer parameter or field: a JavaScript function, a handle another binding returned, or `null`; a field reads as a handle.':
        '関数ポインターの引数やフィールド：JavaScript の関数、ほかのバインディングが返したハンドル、`null` のいずれか。フィールドはハンドルとして読めます。',
    'Any other pointer argument inside a callback: always a handle.': 'コールバック内のそのほかのポインター引数：常にハンドル。',
    'Every module that binds a pointer also exports these helpers:': 'ポインターをバインドするすべてのモジュールは、次のヘルパーもエクスポートします：',
    '`cstring(text)` and `readCString(handle)`;': '`cstring(text)` と `readCString(handle)`',
    '`allocBuffer(bytes)` and `allocPointer(count)`, both zero-filled;':
        '`allocBuffer(bytes)` と `allocPointer(count)`（どちらもゼロで埋められます）',
    '`allocString(text)` and `readString(handle)`;': '`allocString(text)` と `readString(handle)`',
    '`readNumberAt(handle, index, kind)` and `writeNumberAt(handle, index, kind, value)`, with kinds `int8` … `uint64`, `float32` and `float64`;':
        '`readNumberAt(handle, index, kind)` と `writeNumberAt(handle, index, kind, value)`（種類は `int8` … `uint64`、`float32`、`float64`）',
    '`readPointerAt` and `writePointerAt`;': '`readPointerAt` と `writePointerAt`',
    '`readBytes(handle, length)` and `writeBytes(handle, u16string)`, one byte per character;':
        '`readBytes(handle, length)` と `writeBytes(handle, u16string)`（1 文字につき 1 バイト）',
    '`readBuffer(handle, length)`, which returns a `Uint8Array` copy, and `writeBuffer(handle, bytes)`, which copies any `ArrayBuffer` or view of one (a `Uint8Array`, a Node `Buffer`);':
        '`Uint8Array` のコピーを返す `readBuffer(handle, length)` と、任意の `ArrayBuffer` やそのビュー（`Uint8Array`、Node の `Buffer`）をコピーする `writeBuffer(handle, bytes)`',
    '`releaseCallback(fn)`, which frees a callback slot.': 'コールバックのスロットを解放する `releaseCallback(fn)`。',
    'Only the const form converts: C APIs copy a `const char *` input, while a `char *` result is memory the library handed over, so it stays a handle you read and free explicitly. On worker-backed browser builds handles and instances are proxies, `instanceof NativePointer` holds only on direct runtimes, and JS functions cannot cross into a worker.':
        '変換されるのは const の形だけです：C の API は `const char *` の入力をコピーしますが、`char *` の結果はライブラリが渡したメモリなので、明示的に読んで解放するハンドルのままです。ワーカーを使うブラウザーのビルドでは、ハンドルとインスタンスはプロキシになり、`instanceof NativePointer` が成り立つのは直接実行のランタイムだけで、JS の関数はワーカーに渡せません。',
    'A string passed for a `const char *` is a copy that lives for the call. When C keeps the pointer afterwards (`sqlite3_bind_text` with `SQLITE_STATIC`), pass a `cstring` handle and keep it until C is done with it, or let C take its own copy (`SQLITE_TRANSIENT`).':
        '`const char *` に渡した文字列は、呼び出しの間だけ存在するコピーです。C がその後もポインターを保持する場合（`SQLITE_STATIC` を指定した `sqlite3_bind_text`）は、`cstring` のハンドルを渡して C が使い終わるまで保持するか、C に独自のコピーを取らせます（`SQLITE_TRANSIENT`）。',
    "A callback's `const char *` followed by an integer may describe bytes with embedded NULs or no terminator. It stays a handle, so Expat's character-data handler can read exactly `readBuffer(text, length)`. If that integer is a status rather than a length and the library guarantees a terminated string, use `readCString(text)`. Read the data while the callback runs; the handle does not keep the library's buffer alive.":
        '整数が後に続くコールバックの `const char *` は、途中に NUL を含むバイトや、終端のないバイトを表すことがあります。これはハンドルのままなので、Expat の文字データハンドラーは `readBuffer(text, length)` で正確に読めます。その整数が長さではなくステータスで、ライブラリが終端された文字列を保証している場合は、`readCString(text)` を使います。データはコールバックの実行中に読んでください。ハンドルはライブラリのバッファーを生かしておきません。',
    'Integer and enum parameters take numbers. An enum parameter also takes a member (`await Mode.Fast`), an integer parameter takes an enum member as its value, and a `char` parameter takes a one-character string as its code; anything else throws a `TypeError` instead of crossing as 0. A 64-bit integer (`int64_t`, `long long`, and on React Native also `long` and `size_t`) crosses as a BigInt and takes a BigInt or a safe-integer Number; on wasm32 `long` and `size_t` are 32-bit Numbers.':
        '整数と列挙型の引数は数値を受け付けます。列挙型の引数はメンバー（`await Mode.Fast`）も、整数の引数は列挙型のメンバーをその値として受け付け、`char` の引数は 1 文字の文字列をその文字コードとして受け付けます。それ以外は、0 として渡されるのではなく `TypeError` を投げます。64 ビット整数（`int64_t`、`long long`、React Native では `long` と `size_t` も）は BigInt として渡り、BigInt か安全な整数の Number を受け付けます。wasm32 では、`long` と `size_t` は 32 ビットの Number です。',
    '2. C++11 minimum, C++17 recommended': '2. C++11 以上、C++17 を推奨',
    'Build defaults assume modern C++. Use:': 'ビルドの既定値はモダンな C++ を前提としています。次のものを使ってください：',
    '`std::vector` of `char`, `unsigned char`, `short`, `int`, `int64_t`, `float`, `double` or `std::string`, and of `std::shared_ptr<T>` for a class the header binds':
        '`char`、`unsigned char`、`short`、`int`、`int64_t`、`float`、`double`、`std::string` の `std::vector`、およびヘッダーがバインドするクラスの `std::shared_ptr<T>` のもの',
    '`std::map` from `int` or `std::string` to `int` or `std::string`':
        '`int` か `std::string` から `int` か `std::string` への `std::map`',
    '`std::shared_ptr<T>` for heap-allocated objects you return to JS': 'JS に返すヒープ上のオブジェクトには `std::shared_ptr<T>`',
    '`std::optional<T>` (C++17) of a type the vector line names': 'vector の行に挙げた型の `std::optional<T>`（C++17）',
    'Range-based for, `auto`, lambdas, `nullptr`': '範囲ベースの for、`auto`、ラムダ、`nullptr`',
    "A vector parameter takes a vector instance, which `Module.toVector` builds. A wasm build also takes a plain array: for every vector parameter in worker mode, and for a module function's or constructor's in direct mode. A `std::vector` returned by value is a vector on direct runtimes (wasm and JSI), freed like any value JavaScript owns ([Object lifetime](/guide/object-lifetime/)), and a plain array on worker runtimes; `Module.toArray` takes both.":
        'vector の引数は、`Module.toVector` が作る vector のインスタンスを受け付けます。wasm のビルドは通常の配列も受け付けます：ワーカーモードではすべての vector の引数で、直接実行モードではモジュールの関数やコンストラクターの引数で受け付けます。値で返された `std::vector` は、直接実行のランタイム（wasm と JSI）では vector になり、JavaScript が所有するほかの値と同じように解放されます（[オブジェクトのライフタイム](/guide/object-lifetime/)）。ワーカーのランタイムでは通常の配列になります。`Module.toArray` はどちらも受け付けます。',
    "An empty `std::optional` arrives as `null` on every runtime, as a null pointer does. An optional parameter takes `null` or `undefined` for an empty one, and a function's or method's last one can be left out; a constructor's cannot.":
        '空の `std::optional` は、null ポインターと同じく、どのランタイムでも `null` として届きます。optional の引数は空の値として `null` か `undefined` を受け付け、関数やメソッドの最後の optional の引数は省略できます。コンストラクターの場合は省略できません。',
    'A function whose signature names another type still binds, and throws when it is called: `Cannot call minMax due to unbound types`. That goes for `std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map` and `std::variant`, and for a vector, map or optional the list above leaves out, such as a vector of `bool`, of vectors, or of a class by value. Return a struct or a listed container, or register the type by hand ([Register a type by hand](/guide/custom-bindings/#register)).':
        'シグネチャにほかの型を含む関数もバインドはされますが、呼び出すと例外を投げます：`Cannot call minMax due to unbound types`。これは `std::pair`、`std::tuple`、`std::array`、`std::set`、`std::unordered_map`、`std::variant` と、`bool` の vector、vector の vector、クラスの値の vector のように、上の一覧にない vector、map、optional に当てはまります。構造体か一覧にあるコンテナーを返すか、その型を手動で登録してください（[型を手作業で登録する](/guide/custom-bindings/#register)）。',
    'Avoid:': '避けるもの：',
    "A `std::unique_ptr` parameter, by value, as an rvalue or through a const reference, an alias such as GEOS's `Geometry::Ptr` included. The call would destroy the object the JavaScript handle still holds, so the function, method or constructor is left out, and the build prints a line for it: `crossbind: native.h:21: takeTool takes a std::unique_ptr, so embind cannot bind it; skipped.` Take a reference, or a `std::shared_ptr` when C++ keeps the object. Returning a `std::unique_ptr` is fine: JavaScript gets the instance and owns it.":
        '値、右辺値、const 参照のいずれかで受け取る `std::unique_ptr` の引数（GEOS の `Geometry::Ptr` のような別名を含む）。呼び出すと、JavaScript のハンドルがまだ保持しているオブジェクトが破棄されてしまうので、その関数、メソッド、コンストラクターは除外され、ビルドはそれについて 1 行表示します：`crossbind: native.h:21: takeTool takes a std::unique_ptr, so embind cannot bind it; skipped.` 参照を受け取るか、C++ がオブジェクトを保持する場合は `std::shared_ptr` を受け取ってください。`std::unique_ptr` を返すのは問題ありません：JavaScript はインスタンスを受け取り、それを所有します。',
    'C-style strings (`char*`) and C-style arrays (`int[]`) in public API':
        '公開 API での C 形式の文字列（`char*`）と C 形式の配列（`int[]`）',
    'Custom allocators, placement new, manual `malloc`/`free` exposed to JS':
        'JS に公開するカスタムアロケーター、placement new、手動の `malloc`/`free`',
    '3. Class members must be public to bind': '3. バインドするにはクラスのメンバーが public でなければならない',
    'Private members simply do not appear in JavaScript.': 'private のメンバーは、単に JavaScript に現れません。',
    "Public value fields (numbers, `bool`, `std::string`) bind on every runtime as properties, so `m.rows` reads and writes from JavaScript on Node.js, in the browser (in worker mode through the proxy: `await b.rows`) and on React Native. Fields of vector, `shared_ptr` or class type need accessor methods. The same goes for C structs, `typedef struct { ... } Name;` and `typedef struct tag { ... } alias;` included: fields of arithmetic types, directly or through a typedef such as `uInt` or `size_t`, are properties, read as the build's preprocessor sees them. An enum field reads and writes its underlying integer and also takes a member of the enum. A pointer field, `T *` or a pointer typedef such as `voidpf`, reads as an instance when it points to a struct the same header binds (`cinfo.comp_info`, `marker.next`) and as a handle otherwise (a pointer typedef declared in another header reads as a handle), read-only for a pointer to const. The instance owns nothing: deleting it leaves the library's memory alone. The field takes a handle, `null` or such an instance, so `stream.next_in = input` points zlib at an `allocBuffer` block; C keeps only the address, so keep that handle while the library uses it. On worker runtimes a field write reaches the worker ahead of the calls made after it. A function-pointer field, directly declared or through a typedef, reads as a handle and takes a C function handle, a JavaScript function on direct runtimes, or `null`. Clear a retained JavaScript callback from the field before calling `releaseCallback(fn)`. Arrays and struct fields are not bound.":
        '値の public フィールド（数値、`bool`、`std::string`）は、どのランタイムでもプロパティとしてバインドされるので、Node.js、ブラウザー（ワーカーモードではプロキシを通じて：`await b.rows`）、React Native で、JavaScript から `m.rows` を読み書きできます。vector、`shared_ptr`、クラス型のフィールドにはアクセサーメソッドが必要です。`typedef struct { ... } Name;` や `typedef struct tag { ... } alias;` を含む C の構造体も同じです：算術型のフィールドは、直接でも `uInt` や `size_t` のような typedef を通じてでもプロパティになり、ビルドのプリプロセッサーが見るとおりに読まれます。列挙型のフィールドは基になる整数を読み書きし、列挙型のメンバーも受け付けます。ポインターのフィールド（`T *` や `voidpf` のようなポインターの typedef）は、同じヘッダーがバインドする構造体を指す場合はインスタンスとして（`cinfo.comp_info`、`marker.next`）、それ以外の場合はハンドルとして読めます（別のヘッダーで宣言されたポインターの typedef はハンドルとして読めます）。const へのポインターは読み取り専用です。インスタンスは何も所有しません：削除してもライブラリのメモリには影響しません。フィールドはハンドル、`null`、そのようなインスタンスを受け付けるので、`stream.next_in = input` で zlib に `allocBuffer` のブロックを指させることができます。C が保持するのはアドレスだけなので、ライブラリが使う間はそのハンドルを保持してください。ワーカーのランタイムでは、フィールドへの書き込みは、その後に行った呼び出しより先にワーカーに届きます。関数ポインターのフィールドは、直接宣言されていても typedef を通じていても、ハンドルとして読め、C の関数のハンドル、直接実行のランタイムでは JavaScript の関数、または `null` を受け付けます。`releaseCallback(fn)` を呼び出す前に、保持されている JavaScript のコールバックをフィールドから外してください。配列と構造体のフィールドはバインドされません。',
    '4. A class binds with its first base': '4. クラスは最初の基底クラスとともにバインドされる',
    'Single-base inheritance binds, `virtual` methods and a `virtual` base included.':
        '単一継承は、`virtual` メソッドと `virtual` 基底クラスを含めてバインドされます。',
    'Of several bases only the first is bound. The class still binds and the build says nothing, but the members of its other bases are missing in JavaScript (`both.size is not a function`), `instanceof` holds for the first base only, and passing the object where another base is expected throws. A diamond binds the same way, along its first base. For a member of another base, give the class a method of its own that calls it, or use composition.':
        '複数の基底クラスがある場合、バインドされるのは最初のものだけです。クラス自体はバインドされ、ビルドは何も表示しませんが、ほかの基底クラスのメンバーは JavaScript にはなく（`both.size is not a function`）、`instanceof` が成り立つのは最初の基底クラスだけで、ほかの基底クラスが求められる場所にオブジェクトを渡すと例外が投げられます。ダイヤモンド継承も、最初の基底クラスに沿って同じようにバインドされます。ほかの基底クラスのメンバーには、それを呼び出す独自のメソッドをクラスに持たせるか、コンポジションを使ってください。',
    '5. Templates bind through a plain class or function': '5. テンプレートは通常のクラスや関数を通してバインドされる',
    'A class or function template does not bind, and naming an instantiation does not change that: an explicit instantiation (`template class Buffer<int>;`) and an alias (`using IntBuffer = Buffer<int>;`) bind nothing, and a class derived from `Buffer<int>` binds with its own members only. The build says nothing. A function that takes or returns a `Buffer<int>` binds, and throws when it is called: `Cannot call makeBuffer due to unbound types`.':
        'クラステンプレートや関数テンプレートはバインドされず、インスタンス化に名前を付けてもそれは変わりません：明示的なインスタンス化（`template class Buffer<int>;`）や別名（`using IntBuffer = Buffer<int>;`）は何もバインドせず、`Buffer<int>` から派生したクラスは自身のメンバーだけでバインドされます。ビルドは何も表示しません。`Buffer<int>` を受け取るか返す関数はバインドされますが、呼び出すと例外を投げます：`Cannot call makeBuffer due to unbound types`。',
    'Put a plain class or function over the instantiation:': 'インスタンス化の上に通常のクラスや関数を置きます：',
    'To bind `Buffer<int>` itself under a name, register it by hand: [Register a type by hand](/guide/custom-bindings/#register).':
        '`Buffer<int>` そのものを名前を付けてバインドするには、手動で登録します：[型を手作業で登録する](/guide/custom-bindings/#register)。',
    '6. The garbage collector frees what JS owns; .delete() frees it now':
        '6. JS が所有するものはガベージコレクターが解放し、.delete() はすぐに解放する',
    "An instance made with `new`, a value a call returns and a vector `toVector` builds are freed when the garbage collector reclaims their handle, on every runtime with `FinalizationRegistry`; `.delete()` frees one at once, and is the only way on React Native before 0.88, whose Hermes has none. A handle releases what crossbind allocated for it (`allocBuffer`, `allocPointer`, `allocString`, `cstring`) when it goes away. An object reached through a raw pointer, and memory a library returns through one, stay the library's: free it through the library's own function. A pointer a method or a field hands out keeps the object it came from alive while its handle lives. See [Object lifetime](/guide/object-lifetime/).":
        '`new` で作ったインスタンス、呼び出しが返す値、`toVector` が作る vector は、`FinalizationRegistry` のあるすべての実行環境で、ガベージコレクターがそのハンドルを回収すると解放されます。`.delete()` はすぐに解放し、Hermes にそれがない 0.88 より前の React Native では唯一の方法です。ハンドルは、なくなるときに crossbind がそのために確保したもの（`allocBuffer`、`allocPointer`、`allocString`、`cstring`）を解放します。生ポインターを通じて得たオブジェクトや、ライブラリが生ポインターを通じて返すメモリは、ライブラリのものです：ライブラリ自身の関数で解放してください。メソッドやフィールドが渡すポインターは、そのハンドルが存在する間、元のオブジェクトを生かしておきます。[オブジェクトのライフタイム](/guide/object-lifetime/)を参照してください。',
    '7. Exceptions: thrown C++ exceptions become JS exceptions': '7. 例外：投げられた C++ の例外は JS の例外になる',
    '`throw std::runtime_error("...")` in C++ arrives as a thrown JavaScript `Error` with the message. Report failures this way rather than with out-parameters or status codes.':
        'C++ の `throw std::runtime_error("...")` は、メッセージを持つ JavaScript の `Error` として投げられて届きます。失敗は、出力引数やステータスコードではなく、この方法で伝えてください。',
    'In JS:': 'JS では：',
    'The exception arrives as a JavaScript `Error` with its text on every runtime. On wasm, `.message` is `"<type>: <what()>"` (e.g. `std::invalid_argument: sqrt of negative`), with the parts also in `e.cppType` and `e.cppMessage`. On React Native (JSI) and in a Node-API addon, `.message` is the plain `what()` text.':
        '例外は、どのランタイムでもそのテキストを持つ JavaScript の `Error` として届きます。wasm では `.message` は `"<type>: <what()>"`（例：`std::invalid_argument: sqrt of negative`）で、その各部分は `e.cppType` と `e.cppMessage` でも取得できます。React Native（JSI）と Node-API アドオンでは、`.message` は `what()` のテキストそのものです。',
    '8. Constants bind when the app imports them': '8. 定数はアプリがインポートするとバインドされる',
    'A `#define` whose value is a number, a character, a string or a boolean, and a `const` or `constexpr` global of those types, bind as module constants. Only the names the app imports from the header bind, so a header with thousands of macros costs nothing until one is used:':
        '値が数値、文字、文字列、真偽値の `#define` と、それらの型の `const` や `constexpr` のグローバル変数は、モジュールの定数としてバインドされます。バインドされるのはアプリがヘッダーファイルからインポートした名前だけなので、数千のマクロを持つヘッダーファイルでも、どれかを使うまではコストがかかりません：',
    "Numbers of every width arrive as Numbers, exact up to 2^53; a `char` arrives as its code (`'A'` is 65), a string as a string, `true` and `false` as booleans.":
        "どの幅の数値も Number として届き、2^53 まで正確です。`char` は文字コードとして（`'A'` は 65）、文字列は文字列として、`true` と `false` は真偽値として届きます。",
    'In a worker, the browser default, a constant arrives like every name of the module: read it with `await` (`const ok = await Z_OK`). Unread, it is a proxy, so `code === Z_OK` is false and `A | B` is 0.':
        'ブラウザーの既定であるワーカーでは、定数はモジュールのほかのすべての名前と同じように届きます：`await` で読みます（`const ok = await Z_OK`）。読む前はプロキシなので、`code === Z_OK` は false になり、`A | B` は 0 になります。',
    "A macro the header takes from another header imports through it, as in C: zlib's `MAX_WBITS` comes from `zconf.h`.":
        'ヘッダーファイルがほかのヘッダーファイルから取り込むマクロは、C と同じように、そのヘッダーファイルを通じてインポートできます：zlib の `MAX_WBITS` は `zconf.h` から来ています。',
    "A value with a cast, as in Expat's `#define XML_TRUE ((XML_Bool)1)` or curl's `(((unsigned long)1) << 4)`, binds when the app imports it by name and every cast is to a number type: a built-in one, a standard typedef such as `size_t`, or a typedef of one that the header declares. SWIG itself drops such a `#define`, so `import * as` does not bind it.":
        'Expat の `#define XML_TRUE ((XML_Bool)1)` や curl の `(((unsigned long)1) << 4)` のようにキャストを含む値は、アプリが名前でインポートし、すべてのキャストが数値型（組み込みの型、`size_t` のような標準の typedef、ヘッダーファイルが宣言するそれらの typedef）へのものである場合にバインドされます。SWIG 自体はそのような `#define` を捨てるので、`import * as` ではバインドされません。',
    "Each platform's compiler reads the macro itself, so a value inside `#if` follows the target.":
        '各プラットフォームのコンパイラーがマクロ自体を読むので、`#if` の中の値はターゲットに従います。',
    "`import * as zlib from '@crossbind/extension-zlib/zlib.h'` binds every constant SWIG sees in the header, as do `import()`, `import 'x.h'` and `require`, which hand the app the whole module too.":
        "`import * as zlib from '@crossbind/extension-zlib/zlib.h'` は、SWIG がヘッダーファイルに見つけるすべての定数をバインドします。`import()`、`import 'x.h'`、`require` も同様で、これらもモジュール全体をアプリに渡します。",
    'Macros whose value is a pointer and arrays other than a single string stay unbound: Vite and Rollup reject the import as a missing export, and elsewhere the name is `undefined`. Function-like macros and globals that are not `const` bind as rule 10 describes.':
        '値がポインターのマクロと、単一の文字列以外の配列はバインドされません：Vite と Rollup はそのインポートを存在しないエクスポートとして拒否し、それ以外では名前は `undefined` になります。関数形式のマクロと `const` でないグローバル変数は、ルール 10 の説明どおりにバインドされます。',
    '`crossbind build` output for a plain browser page or an edge runtime binds no constant: those apps import no header. A Node.js app imports headers through the hooks the build writes, so its constants bind as in a bundler app ([Node.js](/guide/node/#import)).':
        '通常のブラウザーのページやエッジランタイム向けの `crossbind build` の出力は、定数をバインドしません：それらのアプリはヘッダーファイルをインポートしないからです。Node.js アプリはビルドが書き出すフックを通じてヘッダーファイルをインポートするので、その定数はバンドラーのアプリと同じようにバインドされます（[Node.js](/guide/node/#import)）。',
    'A constant first imported while a dev server runs binds the way rule 9 describes for a function.':
        '開発サーバーの実行中に初めてインポートした定数は、ルール 9 が関数について説明するのと同じようにバインドされます。',
    "9. A dependency's functions and classes bind when the app imports them": '9. 依存関係の関数とクラスはアプリがインポートするとバインドされる',
    "A header of a dependency (one of crossbind's libraries or a `conan:` package) binds the free functions the app imports from it and the classes those names reach, along with all its enums and the constants rule 8 binds. A class is reached when the app imports it by name, when a function bound for the app takes or returns it, or when a class already reached uses it: as a base, or in the signature of a public member, in this header or another. A function or class no import reaches is left out, and so is the library code only it reaches:":
        '依存関係（crossbind のライブラリや `conan:` パッケージ）のヘッダーは、アプリがそこからインポートするフリー関数と、それらの名前がたどるクラスを、ヘッダーのすべての列挙型とルール 8 がバインドする定数とともにバインドします。クラスがたどられるのは、アプリがそのクラスを名前でインポートしたとき、アプリのためにバインドされる関数がそれを受け取るか返すとき、またはすでにたどられたクラスが、このヘッダーかほかのヘッダーで、それを基底クラスとして、または public メンバーのシグネチャで使うときです。どのインポートからもたどられない関数やクラスは除外され、それだけがたどるライブラリのコードも除外されます：',
    "The project's own headers bind every function and class, as do the headers a package binds whole (cpp's `bindings.headers`).":
        'プロジェクト自身のヘッダーは、パッケージが丸ごとバインドするヘッダー（cpp の `bindings.headers`）と同じく、すべての関数とクラスをバインドします。',
    "`import * as`, `export *`, `import()`, `import 'x.h'`, `require` and an import of `AllSymbols` hand the app the whole module, so the header binds every function and class. So does a header whose only imports take `initNative` alone. Its constants still follow rule 8.":
        "`import * as`、`export *`、`import()`、`import 'x.h'`、`require`、`AllSymbols` のインポートはモジュール全体をアプリに渡すので、ヘッダーはすべての関数とクラスをバインドします。`initNative` だけをインポートするヘッダーも同様です。その定数は引き続きルール 8 に従います。",
    'A function or class the app reaches only through the module object (`const m = await initNative(); m.GDALVersionInfo()`) needs a named import too. Without one the call fails with `crossbind: GDALVersionInfo is not bound in the native module` in a worker, and with `m.GDALVersionInfo is not a function` on the page thread.':
        'アプリがモジュールオブジェクトを通じてだけ使う関数やクラス（`const m = await initNative(); m.GDALVersionInfo()`）にも、名前付きのインポートが必要です。それがないと、呼び出しはワーカーでは `crossbind: GDALVersionInfo is not bound in the native module` で、ページのスレッドでは `m.GDALVersionInfo is not a function` で失敗します。',
    "A header bound only for the types another one uses (`cpl_error.h` for the `CPLErr` of `gdal.h`) registers the classes the app's imports reach in it and all its enums, but none of its functions. Importing a function of GDAL's C++ header `ogrsf_frmts.h` (`RegisterOGRGeoJSON`) binds that function alone, none of the header's classes.":
        'ほかのヘッダーが使う型のためだけにバインドされるヘッダー（`gdal.h` の `CPLErr` のための `cpl_error.h`）は、アプリのインポートがその中でたどるクラスとすべての列挙型を登録しますが、関数は登録しません。GDAL の C++ のヘッダー `ogrsf_frmts.h` の関数（`RegisterOGRGeoJSON`）をインポートすると、その関数だけがバインドされ、ヘッダーのクラスはバインドされません。',
    "An object whose own class no import reaches comes to JavaScript as the reached class it derives from, with that class's members; importing its own class by name gives it its own.":
        '自身のクラスがどのインポートからもたどられないオブジェクトは、その派生元のたどられたクラスとして、そのクラスのメンバーとともに JavaScript に届きます。自身のクラスを名前でインポートすると、自身のメンバーを持ちます。',
    "A function declared through a function typedef (OpenSSL's `OSSL_provider_init_fn OSSL_provider_init;`) binds only when imported too, like any free function.":
        '関数の typedef を通じて宣言された関数（OpenSSL の `OSSL_provider_init_fn OSSL_provider_init;`）も、ほかのフリー関数と同じく、インポートしたときだけバインドされます。',
    "A Vite or webpack/Rspack dev server binds a newly imported function when the file is saved, and Rollup's watch mode on its next rebuild. Metro binds it when the file is saved too, but the running app gets it only from its next native build (React Native) or a page reload (Expo web), with Metro left running; until then a call fails with `crossbind: compressBound is not bound in the native module`.":
        'Vite や webpack/Rspack の開発サーバーは、新しくインポートした関数をファイルの保存時にバインドし、Rollup のウォッチモードは次の再ビルドでバインドします。Metro もファイルの保存時にバインドしますが、実行中のアプリがそれを受け取るのは、Metro を動かしたままでの次のネイティブビルド（React Native）かページの再読み込み（Expo web）の後です。それまでは、呼び出しは `crossbind: compressBound is not bound in the native module` で失敗します。',
    "A Node.js app binds it on its next `crossbind build`, which `node --import crossbind/node/dev` runs before the app starts once its imports changed; until then Node stops at the import with `does not provide an export named 'compressBound'`.":
        "Node.js アプリは次の `crossbind build` でバインドします。インポートが変わると、`node --import crossbind/node/dev` がアプリの開始前にそれを実行します。それまでは、Node はインポートの時点で `does not provide an export named 'compressBound'` を出して停止します。",
    "The scan reads JavaScript, TypeScript, Vue, Svelte, HTML scripts, Astro and MDX sources, including nested source folders named `build`, `ios` or `android`. It also follows imports and re-exports through the app's declared dependencies, including their import and browser entry points; it does not scan unrelated installed packages. Root build outputs stay excluded.":
        'スキャンは、JavaScript、TypeScript、Vue、Svelte、HTML のスクリプト、Astro、MDX のソースを、`build`、`ios`、`android` という名前の入れ子のソースフォルダーも含めて読みます。また、アプリが宣言した依存関係を通じて、その import とブラウザー向けのエントリポイントも含め、インポートと再エクスポートをたどります。関係のないインストール済みのパッケージはスキャンしません。ルートのビルド出力は除外されたままです。',
    'The build warns when a header has no name requested by those sources. An import constructed dynamically from variables cannot be discovered by the scan; import its required functions explicitly or bind the header whole.':
        'それらのソースがヘッダーの名前を 1 つも要求していない場合、ビルドは警告します。変数から動的に組み立てたインポートはスキャンで見つけられないので、必要な関数を明示的にインポートするか、ヘッダーを丸ごとバインドしてください。',
    '10. Macros, variadic functions and mutable globals bind when the app imports them by name':
        '10. マクロ、可変長引数の関数、変更可能なグローバル変数はアプリが名前でインポートするとバインドされる',
    'SWIG binds none of these; crossbind binds the ones the app names in an `import { … }` from the header, also when another import takes the header whole. `import * as` reaches none of them.':
        'SWIG はこれらをどれもバインドしません。crossbind は、アプリがヘッダーファイルからの `import { … }` で名前を挙げたものを、ほかのインポートがヘッダーファイルを丸ごと取り込む場合でもバインドします。`import * as` ではどれにもアクセスできません。',
    "A function-like macro that calls one function the header binds, passing each of its parameters whole (in parentheses or through a cast too), binds as a function taking that function's parameter types at those places: `deflateInit2(strm, level, method, windowBits, memLevel, strategy)` takes what `deflateInit2_` takes for them, and `deflateInit2_` binds too. A macro whose body is any other expression, or that calls a builtin, a type, another function-like macro or an overloaded function, stays unbound, and the build prints a line for it.":
        'ヘッダーファイルがバインドする関数を 1 つ呼び出し、各引数を（括弧の中やキャストを通じても）そのまま渡す関数形式マクロは、その位置でその関数の引数の型を受け取る関数としてバインドされます：`deflateInit2(strm, level, method, windowBits, memLevel, strategy)` はそれらの引数に `deflateInit2_` が受け取るものを受け取り、`deflateInit2_` もバインドされます。本体がそれ以外の式であるマクロや、組み込み関数、型、ほかの関数形式マクロ、オーバーロードされた関数を呼び出すマクロはバインドされず、ビルドはそれについて 1 行表示します。',
    "A macro naming a function the header binds (`#define iconv_open libiconv_open`) binds that function under the macro's name.":
        'ヘッダーファイルがバインドする関数を指すマクロ（`#define iconv_open libiconv_open`）は、その関数をマクロの名前でバインドします。',
    'A variadic function takes its fixed parameters as declared and each extra argument by its JavaScript type, up to six of them. A function taking a `va_list` stays unbound.':
        '可変長引数の関数は、固定の引数を宣言どおりに受け取り、追加の引数をそれぞれ JavaScript の型に応じて最大 6 個まで受け取ります。`va_list` を受け取る関数はバインドされません。',
    'Extra argument': '追加の引数',
    'Passed as': '渡し方',
    'an integer Number, a boolean or an enum member': '整数の Number、真偽値、列挙型のメンバー',
    'a fractional Number, or `vaDouble(x)`': '小数部のある Number、または `vaDouble(x)`',
    'a BigInt': 'BigInt',
    'a string': '文字列',
    '`const char *` to a copy that lives for the call': '呼び出しの間だけ存在するコピーへの `const char *`',
    'a handle, or `null`': 'ハンドル、または `null`',
    'its pointer, or `NULL`': 'そのポインター、または `NULL`',
    '`vaDouble`, which the module exports beside the function, marks a double whose value is a whole number: `TIFFSetField(tif, TIFFTAG_XRESOLUTION, vaDouble(72))`. A `float` is read as a `double`, as C promotes it. A `long` is 32 bits on wasm32 and Windows, so a larger integer takes a BigInt, which passes its 64 bits whether the function reads them signed or not. Each variadic function adds about 25 KB to a wasm module.':
        'モジュールが関数と一緒にエクスポートする `vaDouble` は、値が整数である double を示します：`TIFFSetField(tif, TIFFTAG_XRESOLUTION, vaDouble(72))`。`float` は、C が昇格させるのと同じく `double` として読まれます。wasm32 と Windows では `long` は 32 ビットなので、それより大きな整数には BigInt を使います。BigInt は、関数が符号付きで読むかどうかにかかわらず 64 ビットを渡します。可変長引数の関数は、1 つにつき wasm モジュールに約 25 KB を追加します。',
    'A global that is not `const` arrives as a handle to its storage: read and write it with `readNumberAt` and `writeNumberAt`, or `readPointerAt` and `writePointerAt` for a pointer, and keep a handle written into it alive while C uses it.':
        '`const` でないグローバル変数は、その記憶領域へのハンドルとして届きます：`readNumberAt` と `writeNumberAt`、ポインターの場合は `readPointerAt` と `writePointerAt` で読み書きし、そこに書き込んだハンドルは C が使う間は生かしておいてください。',
    "The parameters and results of these bindings are numbers, enums, booleans, strings (`const char *`) and pointers; a function taking or returning another type throws when called. An integer out of its parameter's range, a BigInt included, throws instead of wrapping. A string argument is a copy that lives for the call, as in rule 1, so a pointer the function returns into it is not valid afterwards.":
        'これらのバインディングの引数と結果は、数値、列挙型、真偽値、文字列（`const char *`）、ポインターです。ほかの型を受け取るか返す関数は、呼び出すと例外を投げます。引数の範囲外の整数は、BigInt も含め、ラップアラウンドせずに例外を投げます。ルール 1 と同じく、文字列の引数は呼び出しの間だけ存在するコピーなので、関数がその中を指して返すポインターは、その後は有効ではありません。',
    '11. Overloads are told apart by their number of arguments': '11. オーバーロードは引数の数で区別される',
    'A call reaches the overload that takes as many arguments as it passes, whatever their types. Of the overloads with the same number of parameters the first one declared binds, and the build prints a line for each of the others:':
        '呼び出しは、型にかかわらず、渡した引数と同じ数の引数を取るオーバーロードに届きます。引数の数が同じオーバーロードは、最初に宣言したものがバインドされ、ほかのものについてはビルドがそれぞれ 1 行表示します：',
    'That goes for functions, methods, static methods and constructors. A call meant for an overload that was left out reaches the bound one and fails on its argument with a `TypeError`: `describe(\'seven\')` throws `int takes a number, got "seven"` in a release wasm build, and `Cannot convert "seven" to int` in a debug one and in a Node-API addon. Give that overload another name, in the header or in a wrapper.':
        'これは関数、メソッド、静的メソッド、コンストラクターに当てはまります。除外されたオーバーロード向けの呼び出しは、バインドされたものに届き、その引数で `TypeError` によって失敗します：`describe(\'seven\')` は、wasm のリリースビルドでは `int takes a number, got "seven"` を、デバッグビルドと Node-API アドオンでは `Cannot convert "seven" to int` を投げます。そのオーバーロードには、ヘッダーファイルかラッパーで別の名前を付けてください。',
    'C++ that waits: JSPI': '待機する C++：JSPI',
    "In WebAssembly, C++ linked with Emscripten's `-sJSPI` (JavaScript Promise Integration) can wait for what JavaScript only gives later: a request of curl, a file under `/opfs`, a `sleep`, or a promise, through `EM_ASYNC_JS` or `emscripten::val::await()`. The call stays where it is in the C++, and the thread goes on with other work.":
        'WebAssembly では、Emscripten の `-sJSPI`（JavaScript Promise Integration）でリンクした C++ は、JavaScript が後から渡すものを待てます：curl のリクエスト、`/opfs` の下のファイル、`sleep`、そして `EM_ASYNC_JS` や `emscripten::val::await()` を通した Promise です。呼び出しは C++ の中のその場所にとどまり、スレッドはほかの処理を続けます。',
    'Every call of such a module gives a promise, in Node.js, on the edge and with `useWorker: false` as in a worker. So any function, method, constructor or `delete()` may wait:':
        'このようなモジュールの呼び出しは、ワーカーの中と同じように、Node.js、エッジ、`useWorker: false` でもすべて Promise を返します。そのため、どの関数、メソッド、コンストラクター、`delete()` も待機できます：',
    'The flag changes every call': 'このフラグはすべての呼び出しを変えます',
    'Without the flag, a call outside a worker gives its value at once. With it, write `await` before each call, each `new` and each `delete()`: `if (m.isValid())` without one is always true. The generated types change too, so TypeScript finds such places.':
        'フラグがなければ、ワーカーの外の呼び出しはすぐに値を返します。フラグを付けたら、すべての呼び出し、`new`、`delete()` の前に `await` を書いてください。書かないと `if (m.isValid())` は常に真になります。生成される型も変わるので、TypeScript がそうした箇所を見つけます。',
    'Calls that wait do not hold each other up. As a thread does, each has a C stack, an `errno` and pthread values of its own, and a mutex that one holds makes another wait. Only `await` puts them in order, and two calls must not use one object at the same time. A `thread_local` variable is one for all calls.':
        '待機中の呼び出しは互いを止めません。スレッドと同じように、それぞれが自分の C のスタック、`errno`、pthread の値を持ち、1 つが保持しているミューテックスは別の呼び出しを待たせます。順序を決めるのは `await` だけで、2 つの呼び出しが同じオブジェクトを同時に使ってはいけません。`thread_local` 変数は、すべての呼び出しで 1 つです。',
    'Reading a property and `m.FS` cannot wait. When C++ has to wait there, it throws `crossbind: C++ has to wait here, and this call cannot wait`.':
        'プロパティの読み取りと `m.FS` は待機できません。そこで C++ が待つ必要があるときは、`crossbind: C++ has to wait here, and this call cannot wait` を投げます。',
    '**A JavaScript function that C++ calls** gets promises from the module too, so it cannot return the result of another C++ function at once. The pointer helpers, such as `readCString`, still answer at once.':
        '**C++ が呼び出す JavaScript の関数**もモジュールから Promise を受け取るので、別の C++ の関数の結果をすぐに返すことはできません。`readCString` などのポインターのヘルパーは、これまでどおりすぐに応答します。',
    '**Write `await using`**, not `using`: deleting an object may wait too.':
        '**`using` ではなく `await using` と書きます**。オブジェクトの削除も待機することがあるためです。',
    '**A returned `std::vector`** is an array from a worker and a vector object elsewhere. `await m.toArray(v)` gives an array from both.':
        '**返された `std::vector`** は、ワーカーからは配列、それ以外では vector のオブジェクトになります。`await m.toArray(v)` はどちらからも配列を返します。',
    'Where it works:': '動作する環境：',
    '**With JSPI**: Chrome 137, Firefox 153, Safari 27 and Node.js 24.20 or later, and Cloudflare Workers.':
        '**JSPI あり：** Chrome 137、Firefox 153、Safari 27、Node.js 24.20 以降と、Cloudflare Workers。',
    '**In an older browser** the same build runs. A call that need not wait works, one that has to throws `crossbind: C++ has to wait here, and this browser or runtime cannot let it`, and `/opfs` falls back to `/memfs`.':
        '**古いブラウザー**でも、同じビルドが動きます。待つ必要のない呼び出しは動作し、待つ必要のある呼び出しは `crossbind: C++ has to wait here, and this browser or runtime cannot let it` を投げ、`/opfs` は `/memfs` にフォールバックします。',
    "**With `threading: 'mt'`**, C++ in a worker can also wait without JSPI, by blocking the worker. With `-sJSPI`, other calls go on meanwhile, except while a file is read or written. In Node.js, a thread that C++ starts itself cannot send a request with curl.":
        "**`threading: 'mt'` では**、ワーカーの中の C++ は、ワーカーをブロックすることで JSPI なしでも待機できます。`-sJSPI` を付けると、ファイルの読み書きの間を除いて、その間もほかの呼び出しが進みます。Node.js では、C++ が自分で開始したスレッドは curl でリクエストを送信できません。",
};
