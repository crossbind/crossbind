// The reference's "Module" page (src/reference/pages/js/module.js) in Turkish, keyed by its English.
export default {
    Module: 'Modül',
    'The object initNative resolves with: its bound names and its helpers.':
        "initNative'in çözüldüğü nesne: JavaScript'e açılan adları ve yardımcıları.",
    'What `initNative()` resolves with: the bound functions and classes, and helpers to move data and files in and out.':
        "`initNative()` çağrısının çözüldüğü değer: JavaScript'e açılan fonksiyonlar ve sınıflar, veriyi ve dosyaları içeri ve dışarı taşıyan yardımcılar.",
    'The promise of `initNative()` resolves to the module: the bound classes, functions, enums and constants, the same values the named imports get, with these helpers. In a wasm build it is the Emscripten module.':
        "`initNative()` çağrısının promise'i modüle çözülür: JavaScript'e açılan sınıflar, fonksiyonlar, enum'lar ve sabitler, yani adlandırılmış içe aktarmaların aldığı aynı değerler, şu yardımcılarla birlikte. Bir wasm derlemesinde bu Emscripten modülüdür.",
    Helpers: 'Yardımcılar',
    'Returns a bound `std::vector` as an array. Every runtime.':
        "JavaScript'e açılmış bir `std::vector` değerini dizi olarak döndürür. Her çalışma ortamında.",
    'Returns an array as a bound vector; takes the class or its name. Every runtime.':
        "Bir diziyi JavaScript'e açılmış bir vector olarak döndürür; sınıfı ya da adını alır. Her çalışma ortamında.",
    'The Emscripten virtual file system, as `FS.mkdir` and `FS.writeFile`, in memory on the edge. Wasm builds only: browser, Node.js and edge. In an `st` build it does not reach `/opfs`, which C++ and the helpers below do.':
        "`FS.mkdir` ve `FS.writeFile` gibi Emscripten sanal dosya sistemi; edge'de bellekte. Yalnızca wasm derlemeleri: tarayıcı, Node.js ve edge. Bir `st` derlemesinde `/opfs` yoluna ulaşmaz; C++ ve aşağıdaki yardımcılar ulaşır.",
    'A file as a `Uint8Array`. Browser and Node.js wasm builds.':
        'Bir dosya, `Uint8Array` olarak. Tarayıcı ve Node.js wasm derlemeleri.',
    'Every file under `start`, as `[{ path, size }]`. Browser and Node.js wasm builds.':
        '`start` altındaki her dosya, `[{ path, size }]` olarak. Tarayıcı ve Node.js wasm derlemeleri.',
    "`'/opfs'` or `'/memfs'`, as the options say. Browser only.":
        "Seçeneklerin söylediğine göre `'/opfs'` ya da `'/memfs'`. Yalnızca tarayıcı.",
    'Checks a path, and moves it to `/memfs` where OPFS is not available. Browser only.':
        "Bir yolu denetler ve OPFS'in kullanılamadığı yerde onu `/memfs` altına taşır. Yalnızca tarayıcı.",
    'Makes a new folder, `<start>/<app>/automounted/<random>`, with its parents, and returns its path. Browser only.':
        'Üst klasörleriyle birlikte yeni bir klasör, `<start>/<app>/automounted/<random>`, oluşturur ve yolunu döndürür. Yalnızca tarayıcı.',
    'Streams `File` objects, as an `<input type=file>` gives them, into the file system, under `parent` or else a `getRandomPath()`, and resolves with the path of each. Browser only; see [Files](/guide/files/).':
        'Bir `<input type=file>` öğesinin verdiği gibi `File` nesnelerini dosya sistemine, `parent` altına ya da yoksa bir `getRandomPath()` altına akıtır ve her birinin yoluyla çözülür. Yalnızca tarayıcı; bkz. [Dosyalar](/guide/files/).',
    Calls: 'Çağrılar',
    'Where C++ takes a `std::vector`, a plain array converts on every call in worker mode. Elsewhere it converts only for functions and constructors, so pass `toVector(...)` to a method.':
        "C++'ın bir `std::vector` aldığı yerde, worker modunda düz bir dizi her çağrıda dönüştürülür. Başka yerlerde yalnızca fonksiyonlar ve yapıcılar için dönüştürülür; bu yüzden bir metoda `toVector(...)` verin.",
    'A module that binds a pointer also exports the pointer helpers (`cstring`, `allocBuffer`, `readBuffer` and the rest); see [C++](/guide/cpp/#pointers). Every header module also exports `AllSymbols`, the started module itself; importing it binds every function of that header.':
        "Bir işaretçiyi (pointer) JavaScript'e açan modül, işaretçi yardımcılarını da dışa aktarır (`cstring`, `allocBuffer`, `readBuffer` ve diğerleri); bkz. [C++](/guide/cpp/#pointers). Her başlık dosyası modülü ayrıca başlatılmış modülün kendisi olan `AllSymbols` değerini dışa aktarır; onu içe aktarmak o başlık dosyasının her fonksiyonunu JavaScript'e açar.",
    'A C++ exception thrown by a call reaches JavaScript as an `Error`; see [Exceptions](/guide/cpp/#exceptions).':
        "Bir çağrının fırlattığı C++ istisnası JavaScript'e `Error` olarak ulaşır; bkz. [İstisnalar](/guide/cpp/#exceptions).",
    'In [worker mode](/reference/js/init-native/#worker) the module is a proxy of the one in the worker, and so is each bound object. Every call returns a promise, even where the C++ is synchronous, and `toArray` takes a returned vector as on the page thread.':
        "[Worker modunda](/reference/js/init-native/#worker) modül, worker'daki modülün bir proxy'sidir; JavaScript'e açılan her nesne de öyle. C++ eşzamanlı olsa bile her çağrı bir promise döndürür; `toArray` da döndürülen bir vector'ü sayfa iş parçacığındaki gibi alır.",
};
