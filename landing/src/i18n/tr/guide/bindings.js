// The guide's "C++" page (src/guide/pages/bindings.js) in Turkish, keyed by its English.
export default {
    'C++':
        'C++',
    'The subset of C++ that binds automatically, the type table, and how to wrap the rest.':
        "C++'ın otomatik olarak JavaScript'e açılan alt kümesi, tip tablosu ve geri kalanının nasıl sarmalanacağı.",
    'There are no binding macros to write: the generator reads your header and writes the bridge. It handles a subset of C++. Inside it everything binds; outside it, wrap the API in something that does.':
        "Yazmanız gereken binding makroları yok: üretici başlık dosyanızı (header) okur ve köprüyü yazar. C++'ın bir alt kümesini işler. Bu alt kümenin içindeki her şey JavaScript'e açılır; dışında kalanlar için API'yi açılabilen bir şeyle sarmalayın.",
    'The rules':
        'Kurallar',
    'The public surface belongs in the header':
        'Dışa açık API başlık dosyasında durmalı',
    'The binder reads only headers: a class defined only in the `.cpp`, an anonymous namespace around the API or a file-scope `static` function is invisible to it. Public members bind; private ones do not.':
        "Binding üreticisi yalnızca başlık dosyalarını okur: yalnızca `.cpp` içinde tanımlanan bir sınıf, API'yi saran anonim bir namespace ya da dosya kapsamındaki bir `static` fonksiyon ona görünmez. Public üyeler JavaScript'e açılır; private olanlar açılmaz.",
    'A class binds with its first base':
        "Bir sınıf ilk taban sınıfıyla JavaScript'e açılır",
    'Single-base inheritance works, `virtual` methods included. A class with several bases still binds, but with its first base only: the members of the others are missing in JavaScript, and the object is not accepted where another base is expected. For such a member, give the class a method of its own that calls it, or use composition.':
        "Tek taban sınıflı kalıtım çalışır, `virtual` metotlar dahil. Birden fazla taban sınıfı olan bir sınıf da JavaScript'e açılır, ama yalnızca ilk taban sınıfıyla: diğerlerinin üyeleri JavaScript'te yoktur ve nesne başka bir taban sınıfın beklendiği yerde kabul edilmez. Böyle bir üye için sınıfa onu çağıran kendi metodunu ekleyin ya da kompozisyon kullanın.",
    'Templates bind through a plain class or function':
        "Şablonlar sade bir sınıf ya da fonksiyon üzerinden JavaScript'e açılır",
    'A template does not bind, and an explicit instantiation or an alias does not change that. Put a plain class or function over the instantiation you want in JavaScript:':
        "Bir şablon (template) JavaScript'e açılmaz; açık bir örnekleme (explicit instantiation) ya da bir takma ad (alias) da bunu değiştirmez. JavaScript'te istediğiniz örneklemenin önüne sade bir sınıf ya da fonksiyon koyun:",
    'To bind `Buffer<int>` itself under a name, register it by hand: [the escape hatch](#escape).':
        "`Buffer<int>` tipini kendisi bir adla JavaScript'e açmak için onu elle kaydedin: [kaçış yolu](#escape).",
    'Overloads differ by argument count':
        'Aşırı yüklemeler argüman sayısıyla ayrılır',
    'A call reaches the overload that takes as many arguments as it passes. Of two overloads with the same count the first one declared binds, and the build prints `embind cannot bind another overload of …, ignored.` for the other: give it another name.':
        "Bir çağrı, verdiği kadar argüman alan aşırı yüklemeye ulaşır. Argüman sayısı aynı olan iki aşırı yüklemeden ilk bildirilen JavaScript'e açılır ve derleme diğeri için `embind cannot bind another overload of …, ignored.` yazar: ona başka bir ad verin.",
    'Fields are properties':
        'Alanlar özellik olur',
    'Public fields of numbers, `bool` and `std::string`, in a class or a C struct, read and write as properties. Fields of vector, `shared_ptr` or class type need accessor methods, and arrays are not bound.':
        "Bir sınıfta ya da C struct'ında sayı, `bool` ve `std::string` tipindeki public alanlar özellik olarak okunur ve yazılır. Vector, `shared_ptr` ya da sınıf tipindeki alanlar için erişim metotları gerekir; diziler JavaScript'e açılmaz.",
    'unique_ptr parameters':
        'unique_ptr parametreleri',
    'A function may return a `std::unique_ptr`: JavaScript gets the object and owns it. A function, method or constructor that takes one is left out, and the build prints a line for it: the call would destroy the object the JavaScript handle still holds. Take a reference, or a `std::shared_ptr` when C++ keeps the object.':
        "Bir fonksiyon `std::unique_ptr` döndürebilir: JavaScript nesneyi alır ve sahibi olur. Parametre olarak bir tane alan fonksiyon, metot ya da yapıcı dışarıda bırakılır ve derleme bunun için bir satır yazar: çağrı, JavaScript handle'ının hâlâ tuttuğu nesneyi yok ederdi. Bunun yerine bir referans alın; C++ nesneyi tutacaksa `std::shared_ptr` alın.",
    'Primitive types':
        'Temel tipler',
    'JavaScript':
        'JavaScript',
    'Note':
        'Not',
    '`true` / `false`':
        '`true` / `false`',
    '`char`, `short`, `int` and unsigned forms':
        '`char`, `short`, `int` ve unsigned biçimleri',
    'a `char` parameter also takes a one-character string':
        '`char` parametresi tek karakterlik bir string de alır',
    'takes a `BigInt` or a safe-integer `Number`':
        'bir `BigInt` ya da güvenli tamsayı aralığındaki bir `Number` alır',
    '`Number` on wasm32, `BigInt` on React Native':
        "wasm32'de `Number`, React Native'de `BigInt`",
    'see [pointers](#pointers)':
        '[işaretçiler](#pointers) bölümüne bakın',
    'the value, or `null` when empty; a parameter also takes `undefined`':
        'değer ya da boşsa `null`; parametre olarak `undefined` da alır',
    "C++17; may be left out as a function's last argument. `T` is a type a [vector](#containers) holds":
        'C++17; bir fonksiyonun son argümanıysa verilmeyebilir. `T`, bir [vector](#containers) içinde tutulabilen bir tiptir',
    'anything':
        'herhangi bir değer',
    'the untyped escape hatch':
        'tipsiz kaçış yolu',
    'An argument of the wrong type throws a `TypeError` instead of crossing as 0. An enum parameter takes a member of the enum or its number.':
        "Yanlış tipteki bir argüman 0 olarak geçmek yerine `TypeError` fırlatır. Bir enum parametresi enum'un bir üyesini ya da onun sayısını alır.",
    'Vectors, maps and enums':
        "Vector'ler, map'ler ve enum'lar",
    'Vectors bind under generated names: `VectorChar`, `VectorUChar`, `VectorShort`, `VectorInt`, `VectorInt64`, `VectorFloat`, `VectorDouble` and `VectorString`. A vector of objects is a `std::vector<std::shared_ptr<MyClass>>`, which becomes `VectorMyClass`; a vector of a class by value does not bind.':
        "Vector'ler üretilen adlarla JavaScript'e açılır: `VectorChar`, `VectorUChar`, `VectorShort`, `VectorInt`, `VectorInt64`, `VectorFloat`, `VectorDouble` ve `VectorString`. Nesnelerden oluşan bir vector `std::vector<std::shared_ptr<MyClass>>` olarak yazılır ve `VectorMyClass` olur; bir sınıfı değer olarak tutan bir vector açılmaz.",
    'To work with plain arrays, convert with two module helpers:':
        'Düz dizilerle çalışmak için modülün iki yardımcısıyla dönüştürün:',
    'Maps bind the same way (`MapIntInt`, `MapStringString`, `MapStringInt`, `MapIntString`). Enums, `enum` and `enum class` alike, arrive as objects keyed by their member names.':
        "Map'ler de aynı şekilde JavaScript'e açılır (`MapIntInt`, `MapStringString`, `MapStringInt`, `MapIntString`). Enum'lar, `enum` da olsa `enum class` da olsa, üye adlarıyla anahtarlanmış nesneler olarak gelir.",
    'A function over another type (`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map`, `std::variant`, a vector of `bool` or of vectors) still binds, and throws when called: `Cannot call … due to unbound types`. Return a struct or one of the containers above, or register the type [by hand](#escape).':
        "Başka bir tip üzerinde çalışan bir fonksiyon (`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map`, `std::variant`, `bool` ya da vector tutan bir vector) yine JavaScript'e açılır, ama çağrıldığında hata fırlatır: `Cannot call … due to unbound types`. Bir struct ya da yukarıdaki container'lardan birini döndürün veya tipi [elle](#escape) kaydedin.",
    'Worker mode returns arrays':
        'Worker modu dizi döndürür',
    'In worker mode a returned `std::vector` arrives as a plain array instead of a vector. `m.toArray()` takes both, so code that uses it works either way.':
        'Worker modunda döndürülen bir `std::vector` vector olarak değil, düz bir dizi olarak gelir. `m.toArray()` ikisini de kabul eder; onu kullanan kod her iki durumda da çalışır.',
    'Pointers':
        'İşaretçiler',
    'Raw pointers bind. What cannot become an object crosses as a handle: an opaque `NativePointer` that holds the address and owns what crossbind allocated for it.':
        "Ham işaretçiler (pointer) JavaScript'e açılır. Nesneye dönüşemeyen bir değer handle olarak geçer: adresi tutan ve crossbind'ın onun için ayırdığı belleğin sahibi olan opak bir `NativePointer`.",
    '`const char *` parameter':
        '`const char *` parametresi',
    'a string, a handle or `null`':
        'bir string, bir handle ya da `null`',
    '`const char *` return':
        '`const char *` dönüş değeri',
    'a string or `null`':
        'bir string ya da `null`',
    '`char *`, `void *`, `T **`, pointers to numbers':
        '`char *`, `void *`, `T **`, sayıları gösteren işaretçiler',
    'a handle':
        'bir handle',
    '`T *` to a class or struct the header binds':
        "başlık dosyasının JavaScript'e açtığı bir sınıfı ya da struct'ı gösteren `T *`",
    'an instance':
        'bir örnek (instance)',
    '`T *` to a type the header only declares (`sqlite3`, `PJ`)':
        'başlık dosyasının yalnızca bildirdiği bir tipi gösteren `T *` (`sqlite3`, `PJ`)',
    '`int &`, `double &`, `std::string &` out-parameters':
        '`int &`, `double &`, `std::string &` çıkış parametreleri',
    'a handle from `allocPointer` or `allocString`, read back afterwards':
        '`allocPointer` ya da `allocString` ile alınan bir handle; çağrıdan sonra geri okunur',
    'function pointer':
        'fonksiyon işaretçisi',
    'a JavaScript function, a handle or `null`':
        'bir JavaScript fonksiyonu, bir handle ya da `null`',
    'Every module that binds a pointer also exports helpers to make and read handles: `cstring` and `readCString`, `allocBuffer` and `allocPointer` (zero-filled), `allocString` and `readString`, `readNumberAt` and `writeNumberAt`, `readPointerAt` and `writePointerAt`, `readBuffer` (a `Uint8Array` copy) and `writeBuffer`, and `releaseCallback`.':
        "Bir işaretçiyi JavaScript'e açan her modül, handle oluşturmak ve okumak için yardımcılar da dışa aktarır: `cstring` ve `readCString`, `allocBuffer` ve `allocPointer` (sıfırla doldurulmuş), `allocString` ve `readString`, `readNumberAt` ve `writeNumberAt`, `readPointerAt` ve `writePointerAt`, `readBuffer` (bir `Uint8Array` kopyası) ve `writeBuffer`, bir de `releaseCallback`.",
    "Only `const char *` converts to a string. A `char *` result is memory the library hands over: it stays a handle you read and then free the library's way. A string passed for a `const char *` lives only for the call; if C keeps the pointer, pass a `cstring` handle and keep it until C is done.":
        "Yalnızca `const char *` string'e dönüşür. Bir `char *` sonucu, kütüphanenin size devrettiği bellektir: okuyup sonra kütüphanenin yöntemiyle serbest bıraktığınız bir handle olarak kalır. `const char *` için verilen bir string yalnızca çağrı süresince yaşar; C işaretçiyi saklıyorsa bir `cstring` handle'ı verin ve C işini bitirene kadar onu tutun.",
    'A JavaScript function passed for a function pointer holds a slot in the module until `releaseCallback(fn)` frees it. With `useWorker: true`, handles are proxies and JavaScript functions cannot cross into the worker.':
        "Fonksiyon işaretçisi yerine verilen bir JavaScript fonksiyonu, `releaseCallback(fn)` onu serbest bırakana kadar modülde bir yuva tutar. `useWorker: true` ile handle'lar proxy'dir ve JavaScript fonksiyonları worker'a geçemez.",
    'Constants and macros':
        'Sabitler ve makrolar',
    'A `#define` with a number, character, string or boolean value, and a `const` or `constexpr` global of those types, bind as module constants. Only the names you import bind, so thousands of macros cost nothing until you use one:':
        "Değeri sayı, karakter, string ya da boolean olan bir `#define` ile bu tiplerde bir `const` ya da `constexpr` global değişken, modül sabiti olarak JavaScript'e açılır. Yalnızca içe aktardığınız adlar açılır; böylece binlerce makro, birini kullanana kadar hiçbir maliyet getirmez:",
    'A function-like macro that calls one bound function, a macro that renames one, a variadic function and a mutable global bind as well, but only when you name them in an `import { ... }`; `import * as` reaches none of them. Details: [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md).':
        "JavaScript'e açılan bir fonksiyonu çağıran fonksiyon benzeri bir makro, birini yeniden adlandıran bir makro, değişken sayıda argüman alan bir fonksiyon ve değiştirilebilir bir global değişken de JavaScript'e açılır; ama yalnızca onları bir `import { ... }` içinde adıyla andığınızda. `import * as` hiçbirine ulaşmaz. Ayrıntılar: [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md).",
    'What a library header binds':
        "Bir kütüphanenin başlık dosyası neyi JavaScript'e açar",
    "Your own headers bind every function and class. A dependency's header (one of crossbind's [libraries](/guide/libraries/) or a [ConanCenter](/guide/conan/) package) binds its enums, the functions you import and the classes they reach, with their bases. What nothing you import reaches is left out, and so is the library code only it uses.":
        "Kendi başlık dosyalarınız her fonksiyonu ve sınıfı JavaScript'e açar. Bir bağımlılığın başlık dosyası (crossbind'ın [kütüphanelerinden](/guide/libraries/) biri ya da bir [ConanCenter](/guide/conan/) paketi) kendi enum'larını, içe aktardığınız fonksiyonları ve bunların ulaştığı sınıfları taban sınıflarıyla birlikte JavaScript'e açar. İçe aktardığınız hiçbir şeyin ulaşmadığı kısım dışarıda kalır; yalnızca onun kullandığı kütüphane kodu da öyle.",
    "`import * as`, `import()`, `require`, a bare `import 'x.h'` and an import of `initNative` alone bind the whole header. Otherwise a function you call through the module object (`m.GDALVersionInfo()`) still needs a named import; without one the call fails with `m.GDALVersionInfo is not a function`. Dev servers bind a newly imported function when you save the file.":
        "`import * as`, `import()`, `require`, yalın bir `import 'x.h'` ve yalnızca `initNative` alan bir içe aktarma, başlık dosyasının tamamını JavaScript'e açar. Bunların dışında, modül nesnesi üzerinden çağırdığınız bir fonksiyon (`m.GDALVersionInfo()`) yine de adıyla içe aktarılmalıdır; aksi hâlde çağrı `m.GDALVersionInfo is not a function` hatasıyla başarısız olur. Geliştirme sunucuları, dosyayı kaydettiğinizde yeni içe aktarılan bir fonksiyonu JavaScript'e açar.",
    'Exceptions':
        'İstisnalar',
    'Report a failure by throwing in C++ and catching in JavaScript, rather than with status codes or out-parameters.':
        "Bir hatayı durum kodları ya da çıkış parametreleriyle değil, C++'ta fırlatıp JavaScript'te yakalayarak bildirin.",
    'On wasm the message is `"<type>: <what()>"`, with the halves also available as `e.cppType` and `e.cppMessage`. On React Native (JSI) and in a Node-API addon it is the plain `what()` text.':
        'Wasm\'da mesaj `"<type>: <what()>"` biçimindedir; iki parçası ayrıca `e.cppType` ve `e.cppMessage` olarak da alınabilir. React Native\'de (JSI) ve bir Node-API eklentisinde mesaj yalnızca `what()` metnidir.',
    'Memory':
        'Bellek',
    'A handle frees only what crossbind allocated for it. When objects are freed, and when to call `.delete()`: [Object lifetime](/guide/runtime-api/#lifecycle).':
        "Bir handle yalnızca crossbind'ın onun için ayırdığı belleği serbest bırakır. Nesnelerin ne zaman serbest bırakıldığı ve `.delete()` fonksiyonunun ne zaman çağrılacağı: [Nesne ömrü](/guide/runtime-api/#lifecycle).",
    'Wrapping what does not fit':
        'Uymayanı sarmalamak',
    'For a library full of templates, multiple inheritance or pointer-heavy calls, put a clean class in front of it. The wrapper binds; the upstream type stays inside it.':
        "Şablonlarla, çoklu kalıtımla ya da işaretçi ağırlıklı çağrılarla dolu bir kütüphanenin önüne temiz bir sınıf koyun. Sarmalayıcı JavaScript'e açılır; upstream tipi onun içinde kalır.",
    'An app keeps its wrappers in `src/native`. A published package carries its own, so everyone who installs it gets them.':
        'Bir uygulama sarmalayıcılarını `src/native` içinde tutar. Yayınlanan bir paket kendi sarmalayıcılarını taşır; böylece onu kuran herkes bunlara sahip olur.',
    'TypeScript':
        'TypeScript',
    "Types for every header and Rust import are generated under `.crossbind/`. Setting them up, and `dts: 'promise'` for worker mode: [Runtime API](/guide/runtime-api/#types).":
        "Her başlık dosyası ve Rust içe aktarması için tipler `.crossbind/` altında üretilir. Kurulumları ve worker modu için `dts: 'promise'`: [Runtime API](/guide/runtime-api/#types).",
    'The escape hatch':
        'Kaçış yolu',
    'When neither the rules nor a wrapper fit, hand-write a SWIG interface file next to the header and import it from JavaScript. It is also how you bind a template instantiation under a name, or register a container the generator does not cover:':
        "Ne kurallar ne de bir sarmalayıcı işe yararsa, başlık dosyasının yanına elle bir SWIG arayüz dosyası yazın ve onu JavaScript'ten içe aktarın. Bir şablon örneklemesini bir adla JavaScript'e açmanın ya da üreticinin kapsamadığı bir container'ı kaydetmenin yolu da budur:",
    'The module `initNative()` resolves to then has `BoxInt` and `MapStringDouble`, and a function that takes or returns a `Box<int>` can be called.':
        '`initNative()` fonksiyonunun döndürdüğü modülde artık `BoxInt` ve `MapStringDouble` bulunur; bir `Box<int>` alan ya da döndüren bir fonksiyon da çağrılabilir.',
};
