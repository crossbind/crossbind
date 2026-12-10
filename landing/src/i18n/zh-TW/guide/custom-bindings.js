// The guide's "Custom bindings" page (src/guide/pages/custom-bindings.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Custom bindings': '自訂綁定',
    'Write a SWIG interface by hand where the generated one is not enough: type mappings, a template registered by hand, a method a class lacks.':
        '在產生的 SWIG 介面不夠用時手寫一個：型別對應、手動註冊的樣板、類別缺少的方法。',
    'crossbind generates a SWIG `.i` interface for every header it binds. Write one by hand only when the generated one is not enough; for anything else a [C++ wrapper](/guide/cpp/#wrapper) is easier to reason about, and does not drift when SWIG changes.':
        'crossbind 會為它綁定的每個標頭檔產生一個 SWIG `.i` 介面。只有在產生的介面不夠用時才手寫一個；其他情況下，[C++ 包裝類別](/guide/cpp/#wrapper)更容易理解，而且不會隨著 SWIG 的變更而失效。',
    'When to write one': '何時手寫介面',
    'Write your own `.i` for one of these:': '在以下情況下撰寫你自己的 `.i`：',
    '**Type mappings** with `%typemap`, as turning an unusual upstream type into one JavaScript takes.':
        '**型別對應**，使用 `%typemap`，例如把一個不常見的上游型別轉換成 JavaScript 能接受的型別。',
    '**Some names only:** a header has 100 and you want 10, while a generated `.i` binds them all.':
        '**只需要部分名稱：**標頭檔有 100 個名稱，你只需要其中 10 個，而產生的 `.i` 會把它們全部綁定。',
    '**Renaming** with `%rename`, for a C++ name that is a reserved word in JavaScript, or a more idiomatic one.':
        '**重新命名**，使用 `%rename`，用於在 JavaScript 中是保留字的 C++ 名稱，或換成一個更道地的名稱。',
    "**Leaving members out** with `%ignore`: a declaration the library never defines, or a member you do not want bound, in a header you cannot change. For whole names, cpp's `ignoredDeclarations` does the same without a `.i` file ([cpp()](/reference/extension-options/cpp/)).":
        '**略去成員**，使用 `%ignore`：在你無法修改的標頭檔中，函式庫從未定義的宣告，或你不想綁定的成員。對於整個名稱，cpp 的 `ignoredDeclarations` 不需要 `.i` 檔也能做到同樣的事（[cpp()](/reference/extension-options/cpp/)）。',
    '**Directors**, for polymorphism across the two languages (rare).': '**Director**，用於跨兩種語言的多型（很少用到）。',
    '**A type the generator leaves out**, as a template instance or a container outside the [type table](/guide/cpp/#types), registered by hand ([below](#register)).':
        '**產生器略過的型別**，例如樣板實例或[型別表](/guide/cpp/#types)之外的容器，需要手動註冊（[見下文](#register)）。',
    "**A method or a constructor the class lacks**, with `%extend`, written in the `.i` and called from JavaScript as the class's own ([below](#extend)).":
        '**類別缺少的方法或建構子**，使用 `%extend`，寫在 `.i` 中，並像類別自身的方法一樣從 JavaScript 呼叫（[見下文](#extend)）。',
    'Where crossbind finds it': 'crossbind 在哪裡尋找它',
    'crossbind uses a hand-written `.i` instead of generating one when it finds it in one of two places, in this order.':
        '如果在以下兩個位置之一（依此順序）找到手寫的 `.i`，crossbind 就會使用它，而不再產生。',
    'Beside the header': '在標頭檔旁邊',
    'When `src/native/foo.h` has `src/native/foo.i` beside it, crossbind uses that file:':
        '當 `src/native/foo.h` 旁邊有 `src/native/foo.i` 時，crossbind 會使用該檔案：',
    'In another folder': '在其他資料夾中',
    'Point cpp at the folder that holds the `.i` files, in `crossbind.config.js`:':
        '在 `crossbind.config.js` 中讓 cpp 指向存放 `.i` 檔的資料夾：',
    "cpp reads `paths.module`, which defaults to `paths.native`, for `.i` files, and `ext.module` names the endings it takes, `['i']` by default.":
        "cpp 從 `paths.module`（預設為 `paths.native`）中讀取 `.i` 檔，`ext.module` 指定它接受的副檔名，預設為 `['i']`。",
    'A minimal interface': '最小介面',
    'Name the module after the file in upper case, as generated files do, and save the file beside the header it includes.':
        '與產生的檔案一樣，用大寫的檔名作為模組名稱，並把檔案儲存在它所包含的標頭檔旁邊。',
    'Register a type by hand': '手動註冊型別',
    'A `.i` file can carry embind registrations of its own, for a type the generator leaves out: a template instantiation, or a container outside the type table. This one stands beside `box.h`, whose `Box<T>` is a template, as `src/native/boxes.i`:':
        '`.i` 檔可以包含它自己的 embind 註冊，用於產生器略過的型別：樣板具現化，或型別表之外的容器。`box.h` 中的 `Box<T>` 是一個樣板，下面這個檔案位於它旁邊，名為 `src/native/boxes.i`：',
    'Import it from JavaScript, beside the header:': '在 JavaScript 中把它與標頭檔一起匯入：',
    "The module then has the classes `BoxInt` and `MapStringDouble`, and a function of `box.h` that takes or returns a `Box<int>` can be called. A template instance also binds through SWIG's own `%template`, in the `.i` beside its header after the `%include`: `%template(BoxInt) Box<int>;` binds the class `BoxInt`, and `%template(largerInt) larger<int>;` the function `largerInt`.":
        '這樣模組中就有了 `BoxInt` 和 `MapStringDouble` 類別，`box.h` 中接受或回傳 `Box<int>` 的函式也可以呼叫了。樣板實例也可以透過 SWIG 自己的 `%template` 綁定，寫在標頭檔旁邊的 `.i` 中、`%include` 之後：`%template(BoxInt) Box<int>;` 綁定類別 `BoxInt`，`%template(largerInt) larger<int>;` 綁定函式 `largerInt`。',
    'Add a method to a class': '為類別加上方法',
    "`%extend` gives a class methods its header does not have. A method's body is C++ and reaches the object as `$self`. This one stands beside `reading.h` as `src/native/reading.i`. `Reading::as<T>()` is a member template, which the generator leaves out, and the added methods call it with a type:":
        '`%extend` 為類別加上其標頭檔中沒有的方法。方法本體是 C++ 程式碼，透過 `$self` 存取物件。下面這個檔案位於 `reading.h` 旁邊，名為 `src/native/reading.i`。`Reading::as<T>()` 是一個成員樣板，產生器會略過它，而加上的方法會用一個型別來呼叫它：',
    'An added method takes strings, numbers and objects as a method of the class does, may be `static`, and may overload a method the class has itself under another argument count.':
        '加上的方法和類別自身的方法一樣接受字串、數字和物件，可以是 `static` 的，也可以用不同的引數個數多載類別自身已有的方法。',
    'A constructor is added the same way, as a function that returns the new object: with `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` in the block, `new m.Reading(21, 6).value()` is `21.6`. Its argument count must be one that no constructor of the class has. When the class has a constructor of the same argument count, the build leaves the added one out with a line; give the class a static method that returns the object instead, as `fromFahrenheit` does.':
        '建構子也以同樣的方式加上，寫成一個回傳新物件的函式：在程式碼區塊中寫入 `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` 後，`new m.Reading(21, 6).value()` 的值為 `21.6`。它的引數個數必須是該類別現有建構子都沒有的。如果類別已有引數個數相同的建構子，建置會略去加上的建構子並輸出一行提示；這時請改為給類別加上一個回傳該物件的靜態方法，就像 `fromFahrenheit` 那樣。',
    'When a .i file is not enough': '當 .i 檔不夠用時',
    'Wrap the code in C++: a plain class over it, with types that bind, binds as any other ([Wrapping what does not fit](/guide/cpp/#wrapper)). How the generator writes an interface, and what it cannot do: [SWIG directives](/reference/bindings/swig/).':
        '用 C++ 包裝程式碼：在其外面包一層使用可綁定型別的一般類別，它就能像其他類別一樣被綁定（[包裝不適用的部分](/guide/cpp/#wrapper)）。產生器如何撰寫介面，以及它做不到什麼：[SWIG 指示詞](/reference/bindings/swig/)。',
};
