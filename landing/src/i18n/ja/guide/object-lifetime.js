// The guide's "Object lifetime" page (src/guide/pages/object-lifetime.js) in Japanese, keyed by its English.
export default {
    'Object lifetime': 'オブジェクトのライフタイム',
    'When the C++ and Rust objects JavaScript holds are freed, when to free one yourself, and what stays for C++ to free.':
        'JavaScript が保持する C++ と Rust のオブジェクトがいつ解放されるか、いつ自分で解放するか、そして C++ が解放するものとして残るもの。',
    "An object crossbind hands to JavaScript is freed when the garbage collector reclaims its last handle, and `.delete()` frees it at once. Most objects need nothing more: call `.delete()` for the few that hold a lot of memory or a resource, and free what a library returns through a raw pointer with the library's own function.":
        'crossbind が JavaScript に渡すオブジェクトは、ガベージコレクターが最後のハンドルを回収したときに解放され、`.delete()` を呼べばすぐに解放されます。ほとんどのオブジェクトはそれ以上何もする必要がありません：大量のメモリやリソースを持つ少数のオブジェクトには `.delete()` を呼び、ライブラリが生ポインターで返すものはライブラリ自身の関数で解放してください。',
    'What the collector frees': 'ガベージコレクターが解放するもの',
    'Where the runtime has `FinalizationRegistry` (browsers, on the page thread and in a worker; Node.js, in wasm and Node-API builds; React Native 0.88 and later), the collector frees:':
        '実行環境に `FinalizationRegistry` がある場合（ブラウザーのページスレッドとワーカー、wasm と Node-API のビルドの Node.js、React Native 0.88 以降）、ガベージコレクターは次のものを解放します：',
    'an instance of a C++ class made with `new`, which C++ holds through a `std::shared_ptr`;':
        '`new` で作った C++ クラスのインスタンス。C++ はこれを `std::shared_ptr` で保持します。',
    'a value a function or a method returns, a struct, a class or a `std::vector`, which crosses as a copy;':
        '関数やメソッドが返す値（構造体、クラス、`std::vector`）。これはコピーとして渡されます。',
    'a vector `toVector` builds, and an instance of a Rust struct made with `new`;':
        '`toVector` が作るベクターと、`new` で作った Rust の構造体のインスタンス。',
    "in worker mode, the worker's object behind each handle the main thread lets go of. A vector the worker returns arrives as a plain array, and its C++ copy is freed as it crosses.":
        'ワーカーモードでは、メインスレッドが手放した各ハンドルの背後にあるワーカー側のオブジェクト。ワーカーが返すベクターは通常の配列として届き、その C++ のコピーは渡されるときに解放されます。',
    "The collector runs when it chooses, and it weighs only a handle's small JavaScript object, not the C++ memory behind it. Call `.delete()` on an object that holds a lot of memory or a resource, and on objects made in a loop; the handle cannot be used after it. On React Native before 0.88, whose Hermes engine has no `FinalizationRegistry`, `.delete()` is the only way to free an object.":
        'ガベージコレクターは自身が選んだタイミングで動き、考慮するのはハンドルの小さな JavaScript オブジェクトだけで、その背後にある C++ のメモリは考慮しません。大量のメモリやリソースを持つオブジェクトや、ループの中で作るオブジェクトには `.delete()` を呼んでください。呼んだ後はそのハンドルを使えません。Hermes エンジンに `FinalizationRegistry` がない 0.88 より前の React Native では、オブジェクトを解放する方法は `.delete()` だけです。',
    'What stays with C++': 'C++ 側に残るもの',
    "An object a function returns through a raw pointer (`T *`): the instance points at it and frees nothing, and nor does a `NativePointer` handle for memory a library returns ([rule 1](/reference/bindings/cpp/#1-pointers-cross-as-handles-const-char-as-strings)). Free that memory with the library's own function. A handle does free what crossbind allocated for it (`allocBuffer`, `allocPointer`, `allocString`, `cstring`).":
        '関数が生ポインター（`T *`）で返すオブジェクト：インスタンスはそれを指すだけで何も解放せず、ライブラリが返すメモリに対する `NativePointer` のハンドルも同様です（[ルール 1](/reference/bindings/cpp/#1-pointers-cross-as-handles-const-char-as-strings)）。そのメモリはライブラリ自身の関数で解放してください。crossbind がハンドルのために確保したもの（`allocBuffer`、`allocPointer`、`allocString`、`cstring`）は、ハンドルが解放します。',
    'An object C++ keeps: a C++ function that stores an object it gets from JavaScript takes it as a `std::shared_ptr`, or the object goes when JavaScript lets go of it.':
        'C++ が保持するオブジェクト：JavaScript から受け取ったオブジェクトを保存する C++ の関数は、それを `std::shared_ptr` で受け取ってください。そうしないと、JavaScript が手放したときにオブジェクトが解放されます。',
    'The handle a mutable global arrives as ([rule 10](/reference/bindings/cpp/#10-macros-variadic-functions-and-mutable-globals-bind-when-the-app-imports-them-by-name)): the module keeps it while it runs, so letting go of it frees nothing.':
        '変更可能なグローバル変数が届くときのハンドル（[ルール 10](/reference/bindings/cpp/#10-macros-variadic-functions-and-mutable-globals-bind-when-the-app-imports-them-by-name)）：モジュールは実行中それを保持するので、手放しても何も解放されません。',
    'Pointers into an object': 'オブジェクトの内部を指すポインター',
    "A pointer a method or a field hands out can point into the object it came from: a raw pointer or a reference to an object that cannot be copied, a member behind a `std::unique_ptr`, the object itself from a fluent call, or a `NativePointer` into its memory. The pointer's handle keeps that object alive, so the object goes once nothing reaches either handle, and `.delete()` on the object's own handle frees it only after the pointer's handle goes too:":
        'メソッドやフィールドが渡すポインターは、取得元のオブジェクトの内部を指すことがあります：コピーできないオブジェクトへの生ポインターや参照、`std::unique_ptr` の背後のメンバー、メソッドチェーンの呼び出しが返すオブジェクト自身、そのメモリを指す `NativePointer` などです。ポインターのハンドルがそのオブジェクトを生かしておくので、オブジェクトはどちらのハンドルからも参照されなくなったときに解放され、オブジェクト自身のハンドルで `.delete()` を呼んでも、解放されるのはポインターのハンドルもなくなった後です：',
    'A pointer a free function or a static method returns keeps nothing alive: hold the object it points into for as long as you use the pointer.':
        'フリー関数や静的メソッドが返すポインターは、何も生かしておきません：ポインターを使う間は、それが指すオブジェクトを保持しておいてください。',
    'Files, sockets and other resources': 'ファイル、ソケット、そのほかのリソース',
    'A C++ class that wraps a file, a GPU buffer or a socket releases it in its destructor (RAII), so `.delete()` closes it at once:':
        'ファイル、GPU のバッファー、ソケットをラップする C++ のクラスは、デストラクターでそれを解放する（RAII）ので、`.delete()` を呼べばすぐに閉じられます：',
    'Reference cycles': '循環参照',
    "Handles follow JavaScript's rules. A handle of a C++ `shared_ptr` held by a closure that the same object keeps makes a cycle the collector does not break: capture no such handle in a long-lived closure, or break the cycle when you are done. The full rules of pointers and handles: [C++ types](/reference/bindings/cpp/).":
        'ハンドルは JavaScript のルールに従います。同じオブジェクトが保持するクロージャが C++ の `shared_ptr` のハンドルを保持すると、ガベージコレクターが断ち切れない循環ができます：長く生きるクロージャにそのようなハンドルを取り込まないか、使い終わったら循環を断ち切ってください。ポインターとハンドルのすべてのルール：[C++ の型](/reference/bindings/cpp/)。',
};
