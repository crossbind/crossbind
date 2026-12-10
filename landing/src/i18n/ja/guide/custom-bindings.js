// The guide's "Custom bindings" page (src/guide/pages/custom-bindings.js) in Japanese, keyed by its English.
export default {
    'Custom bindings': 'カスタムバインディング',
    'Write a SWIG interface by hand where the generated one is not enough: type mappings, a template registered by hand, a method a class lacks.':
        '生成されたものでは足りない場合に、SWIG のインターフェイスを手書きします：型のマッピング、手作業で登録するテンプレート、クラスにないメソッド。',
    'crossbind generates a SWIG `.i` interface for every header it binds. Write one by hand only when the generated one is not enough; for anything else a [C++ wrapper](/guide/cpp/#wrapper) is easier to reason about, and does not drift when SWIG changes.':
        'crossbind は、バインドするヘッダーファイルごとに SWIG の `.i` インターフェイスを生成します。手書きするのは、生成されたものでは足りない場合だけにしてください。それ以外は [C++ のラッパー](/guide/cpp/#wrapper)のほうが理解しやすく、SWIG が変わってもずれません。',
    'When to write one': '手書きする場面',
    'Write your own `.i` for one of these:': '次のいずれかの場合は、独自の `.i` を書きます：',
    '**Type mappings** with `%typemap`, as turning an unusual upstream type into one JavaScript takes.':
        '`%typemap` による**型のマッピング**。アップストリームの特殊な型を、JavaScript が扱える型に変換する場合などです。',
    '**Some names only:** a header has 100 and you want 10, while a generated `.i` binds them all.':
        '**一部の名前だけ：** ヘッダーファイルに 100 個の名前があり、必要なのは 10 個なのに、生成された `.i` はすべてをバインドする場合。',
    '**Renaming** with `%rename`, for a C++ name that is a reserved word in JavaScript, or a more idiomatic one.':
        '`%rename` による**名前の変更**。JavaScript の予約語である C++ の名前や、より JavaScript らしい名前にしたい場合。',
    "**Leaving members out** with `%ignore`: a declaration the library never defines, or a member you do not want bound, in a header you cannot change. For whole names, cpp's `ignoredDeclarations` does the same without a `.i` file ([cpp()](/reference/extension-options/cpp/)).":
        '`%ignore` による**メンバーの除外**：変更できないヘッダーファイルにある、ライブラリが定義していない宣言や、バインドしたくないメンバー。名前全体を除外するなら、cpp の `ignoredDeclarations` が `.i` ファイルなしで同じことをします（[cpp()](/reference/extension-options/cpp/)）。',
    '**Directors**, for polymorphism across the two languages (rare).': '**ディレクター**：2 つの言語にまたがるポリモーフィズムのため（まれです）。',
    '**A type the generator leaves out**, as a template instance or a container outside the [type table](/guide/cpp/#types), registered by hand ([below](#register)).':
        '**ジェネレーターが除外する型**：テンプレートのインスタンスや、[型の表](/guide/cpp/#types)にないコンテナーを手作業で登録します（[下記](#register)）。',
    "**A method or a constructor the class lacks**, with `%extend`, written in the `.i` and called from JavaScript as the class's own ([below](#extend)).":
        '**クラスにないメソッドやコンストラクター**：`%extend` で `.i` に書き、JavaScript からはクラス自身のものとして呼び出します（[下記](#extend)）。',
    'Where crossbind finds it': 'crossbind が探す場所',
    'crossbind uses a hand-written `.i` instead of generating one when it finds it in one of two places, in this order.':
        'crossbind は次の 2 か所をこの順に探し、手書きの `.i` が見つかれば、生成する代わりにそれを使います。',
    'Beside the header': 'ヘッダーファイルの隣',
    'When `src/native/foo.h` has `src/native/foo.i` beside it, crossbind uses that file:':
        '`src/native/foo.h` の隣に `src/native/foo.i` があれば、crossbind はそのファイルを使います：',
    'In another folder': '別のフォルダー',
    'Point cpp at the folder that holds the `.i` files, in `crossbind.config.js`:':
        '`crossbind.config.js` で、`.i` ファイルを置いたフォルダーを cpp に指定します：',
    "cpp reads `paths.module`, which defaults to `paths.native`, for `.i` files, and `ext.module` names the endings it takes, `['i']` by default.":
        "cpp は `.i` ファイルを `paths.module`（既定値は `paths.native`）から読み、受け付ける拡張子は `ext.module`（既定値は `['i']`）で指定します。",
    'A minimal interface': '最小限のインターフェイス',
    'Name the module after the file in upper case, as generated files do, and save the file beside the header it includes.':
        '生成されるファイルと同じように、モジュールにはファイル名を大文字にした名前を付け、インクルードするヘッダーファイルの隣に保存します。',
    'Register a type by hand': '型を手作業で登録する',
    'A `.i` file can carry embind registrations of its own, for a type the generator leaves out: a template instantiation, or a container outside the type table. This one stands beside `box.h`, whose `Box<T>` is a template, as `src/native/boxes.i`:':
        '`.i` ファイルには、ジェネレーターが除外する型（テンプレートのインスタンス化や、型の表にないコンテナー）のために、独自の embind の登録を書けます。次の例は、`Box<T>` がテンプレートである `box.h` の隣に、`src/native/boxes.i` として置いたものです：',
    'Import it from JavaScript, beside the header:': 'ヘッダーファイルと一緒に、JavaScript からインポートします：',
    "The module then has the classes `BoxInt` and `MapStringDouble`, and a function of `box.h` that takes or returns a `Box<int>` can be called. A template instance also binds through SWIG's own `%template`, in the `.i` beside its header after the `%include`: `%template(BoxInt) Box<int>;` binds the class `BoxInt`, and `%template(largerInt) larger<int>;` the function `largerInt`.":
        'これでモジュールには `BoxInt` と `MapStringDouble` のクラスができ、`Box<int>` を受け取るか返す `box.h` の関数を呼び出せます。テンプレートのインスタンスは、ヘッダーファイルの隣の `.i` で、`%include` の後に SWIG 自身の `%template` を書いてもバインドできます：`%template(BoxInt) Box<int>;` は `BoxInt` クラスを、`%template(largerInt) larger<int>;` は `largerInt` 関数をバインドします。',
    'Add a method to a class': 'クラスにメソッドを追加する',
    "`%extend` gives a class methods its header does not have. A method's body is C++ and reaches the object as `$self`. This one stands beside `reading.h` as `src/native/reading.i`. `Reading::as<T>()` is a member template, which the generator leaves out, and the added methods call it with a type:":
        '`%extend` は、ヘッダーファイルにないメソッドをクラスに与えます。メソッドの本体は C++ で、オブジェクトには `$self` としてアクセスします。次の例は、`reading.h` の隣に `src/native/reading.i` として置いたものです。`Reading::as<T>()` はジェネレーターが除外するメンバーテンプレートで、追加したメソッドが型を指定してそれを呼び出します：',
    'An added method takes strings, numbers and objects as a method of the class does, may be `static`, and may overload a method the class has itself under another argument count.':
        '追加したメソッドは、クラスのメソッドと同じように文字列、数値、オブジェクトを受け取り、`static` にもでき、引数の数が違えばクラス自身のメソッドをオーバーロードすることもできます。',
    'A constructor is added the same way, as a function that returns the new object: with `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` in the block, `new m.Reading(21, 6).value()` is `21.6`. Its argument count must be one that no constructor of the class has. When the class has a constructor of the same argument count, the build leaves the added one out with a line; give the class a static method that returns the object instead, as `fromFahrenheit` does.':
        'コンストラクターも同じように、新しいオブジェクトを返す関数として追加します：ブロックに `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` があれば、`new m.Reading(21, 6).value()` は `21.6` になります。その引数の数は、クラスのどのコンストラクターとも異なる必要があります。同じ引数の数のコンストラクターがクラスにある場合、ビルドは 1 行のメッセージを出して追加したものを除外します。代わりに、`fromFahrenheit` のように、オブジェクトを返す静的メソッドをクラスに追加してください。',
    'When a .i file is not enough': '.i ファイルでは足りないとき',
    'Wrap the code in C++: a plain class over it, with types that bind, binds as any other ([Wrapping what does not fit](/guide/cpp/#wrapper)). How the generator writes an interface, and what it cannot do: [SWIG directives](/reference/bindings/swig/).':
        'コードを C++ でラップします：バインドできる型を使った通常のクラスでラップすれば、ほかのクラスと同じようにバインドされます（[合わないものをラップする](/guide/cpp/#wrapper)）。ジェネレーターがインターフェイスをどう書くか、何ができないか：[SWIG ディレクティブ](/reference/bindings/swig/)。',
};
