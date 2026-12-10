// The guide's "Custom bindings" page (src/guide/pages/custom-bindings.js) in Turkish, keyed by its English.
export default {
    'Custom bindings': "Özel binding'ler",
    'Write a SWIG interface by hand where the generated one is not enough: type mappings, a template registered by hand, a method a class lacks.':
        'Üretilen arayüz yetmediğinde bir SWIG arayüzünü elle yazın: tür eşlemeleri, elle kaydedilen bir şablon, bir sınıfta olmayan bir metot.',
    'crossbind generates a SWIG `.i` interface for every header it binds. Write one by hand only when the generated one is not enough; for anything else a [C++ wrapper](/guide/cpp/#wrapper) is easier to reason about, and does not drift when SWIG changes.':
        "crossbind, JavaScript'e açtığı her başlık dosyası için bir SWIG `.i` arayüzü üretir. Yalnızca üretilen yetmediğinde elle bir tane yazın; diğer her durumda bir [C++ sarmalayıcısı](/guide/cpp/#wrapper) üzerine düşünmesi daha kolaydır ve SWIG değiştiğinde kaymaz.",
    'When to write one': 'Ne zaman yazılır',
    'Write your own `.i` for one of these:': 'Şunlardan biri için kendi `.i` dosyanızı yazın:',
    '**Type mappings** with `%typemap`, as turning an unusual upstream type into one JavaScript takes.':
        "`%typemap` ile **tür eşlemeleri**: örneğin alışılmadık bir upstream türünü JavaScript'in aldığı bir türe dönüştürmek.",
    '**Some names only:** a header has 100 and you want 10, while a generated `.i` binds them all.':
        "**Yalnızca bazı adlar:** bir başlık dosyasında 100 ad var ve siz 10 tanesini istiyorsunuz; üretilen bir `.i` ise hepsini JavaScript'e açar.",
    '**Renaming** with `%rename`, for a C++ name that is a reserved word in JavaScript, or a more idiomatic one.':
        "`%rename` ile **yeniden adlandırma**: JavaScript'te ayrılmış bir sözcük olan bir C++ adı için ya da daha alışılmış bir ad için.",
    "**Leaving members out** with `%ignore`: a declaration the library never defines, or a member you do not want bound, in a header you cannot change. For whole names, cpp's `ignoredDeclarations` does the same without a `.i` file ([cpp()](/reference/extension-options/cpp/)).":
        "`%ignore` ile **üyeleri dışarıda bırakma**: değiştiremediğiniz bir başlık dosyasında, kütüphanenin hiç tanımlamadığı bir bildirim ya da JavaScript'e açılmasını istemediğiniz bir üye. Bütün adlar için cpp'nin `ignoredDeclarations` seçeneği aynısını bir `.i` dosyası olmadan yapar ([cpp()](/reference/extension-options/cpp/)).",
    '**Directors**, for polymorphism across the two languages (rare).':
        "İki dil arasında çok biçimlilik için **director'lar** (nadiren).",
    '**A type the generator leaves out**, as a template instance or a container outside the [type table](/guide/cpp/#types), registered by hand ([below](#register)).':
        '**Üreticinin dışarıda bıraktığı bir tür**, örneğin bir şablon örneği ya da [tür tablosunun](/guide/cpp/#types) dışında kalan bir container; elle kaydedilir ([aşağıda](#register)).',
    "**A method or a constructor the class lacks**, with `%extend`, written in the `.i` and called from JavaScript as the class's own ([below](#extend)).":
        "`%extend` ile **sınıfta olmayan bir metot ya da yapıcı**: `.i` içinde yazılır ve JavaScript'ten sınıfın kendi metodu gibi çağrılır ([aşağıda](#extend)).",
    'Where crossbind finds it': 'crossbind onu nerede bulur',
    'crossbind uses a hand-written `.i` instead of generating one when it finds it in one of two places, in this order.':
        'crossbind, elle yazılmış bir `.i` dosyasını şu iki yerden birinde, bu sırayla bulduğunda, bir tane üretmek yerine onu kullanır.',
    'Beside the header': 'Başlık dosyasının yanında',
    'When `src/native/foo.h` has `src/native/foo.i` beside it, crossbind uses that file:':
        '`src/native/foo.h` dosyasının yanında `src/native/foo.i` bulunduğunda crossbind o dosyayı kullanır:',
    'In another folder': 'Başka bir klasörde',
    'Point cpp at the folder that holds the `.i` files, in `crossbind.config.js`:':
        "`crossbind.config.js` içinde cpp'yi `.i` dosyalarını tutan klasöre yönlendirin:",
    "cpp reads `paths.module`, which defaults to `paths.native`, for `.i` files, and `ext.module` names the endings it takes, `['i']` by default.":
        "cpp, `.i` dosyaları için varsayılanı `paths.native` olan `paths.module` yolunu okur; `ext.module` ise aldığı uzantıları adlandırır, varsayılanı `['i']`.",
    'A minimal interface': 'En küçük arayüz',
    'Name the module after the file in upper case, as generated files do, and save the file beside the header it includes.':
        'Modülü, üretilen dosyalar gibi, dosyanın büyük harfli adıyla adlandırın ve dosyayı içerdiği başlık dosyasının yanına kaydedin.',
    'Register a type by hand': 'Bir türü elle kaydetmek',
    'A `.i` file can carry embind registrations of its own, for a type the generator leaves out: a template instantiation, or a container outside the type table. This one stands beside `box.h`, whose `Box<T>` is a template, as `src/native/boxes.i`:':
        'Bir `.i` dosyası, üreticinin dışarıda bıraktığı bir tür için kendi embind kayıtlarını taşıyabilir: bir şablon örneği ya da tür tablosunun dışında kalan bir container. Bu dosya, `Box<T>` bir şablon olan `box.h` dosyasının yanında `src/native/boxes.i` olarak durur:',
    'Import it from JavaScript, beside the header:': "Onu JavaScript'ten, başlık dosyasının yanında içe aktarın:",
    "The module then has the classes `BoxInt` and `MapStringDouble`, and a function of `box.h` that takes or returns a `Box<int>` can be called. A template instance also binds through SWIG's own `%template`, in the `.i` beside its header after the `%include`: `%template(BoxInt) Box<int>;` binds the class `BoxInt`, and `%template(largerInt) larger<int>;` the function `largerInt`.":
        "Modülde artık `BoxInt` ve `MapStringDouble` sınıfları bulunur ve `box.h` dosyasının `Box<int>` alan ya da döndüren bir fonksiyonu çağrılabilir. Bir şablon örneği SWIG'in kendi `%template` yönergesiyle de JavaScript'e açılır; bunu başlık dosyasının yanındaki `.i` içinde, `%include` satırından sonra yazın: `%template(BoxInt) Box<int>;` `BoxInt` sınıfını, `%template(largerInt) larger<int>;` ise `largerInt` fonksiyonunu JavaScript'e açar.",
    'Add a method to a class': 'Bir sınıfa metot eklemek',
    "`%extend` gives a class methods its header does not have. A method's body is C++ and reaches the object as `$self`. This one stands beside `reading.h` as `src/native/reading.i`. `Reading::as<T>()` is a member template, which the generator leaves out, and the added methods call it with a type:":
        "`%extend` bir sınıfa, başlık dosyasında olmayan metotlar verir. Bir metodun gövdesi C++'tır ve nesneye `$self` olarak ulaşır. Bu dosya `reading.h` dosyasının yanında `src/native/reading.i` olarak durur. `Reading::as<T>()` üreticinin dışarıda bıraktığı bir üye şablonudur ve eklenen metotlar onu bir türle çağırır:",
    'An added method takes strings, numbers and objects as a method of the class does, may be `static`, and may overload a method the class has itself under another argument count.':
        'Eklenen bir metot, sınıfın bir metodu gibi string, sayı ve nesne alır; `static` olabilir ve sınıfın kendi metotlarından birini başka bir argüman sayısıyla aşırı yükleyebilir.',
    'A constructor is added the same way, as a function that returns the new object: with `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` in the block, `new m.Reading(21, 6).value()` is `21.6`. Its argument count must be one that no constructor of the class has. When the class has a constructor of the same argument count, the build leaves the added one out with a line; give the class a static method that returns the object instead, as `fromFahrenheit` does.':
        'Bir yapıcı da aynı şekilde, yeni nesneyi döndüren bir fonksiyon olarak eklenir: blokta `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` varken `new m.Reading(21, 6).value()` değeri `21.6` olur. Argüman sayısı, sınıfın hiçbir yapıcısında olmayan bir sayı olmalıdır. Sınıfın aynı argüman sayısında bir yapıcısı varsa derleme, eklenen yapıcıyı bir satırla bildirerek dışarıda bırakır; bunun yerine sınıfa, `fromFahrenheit` gibi, nesneyi döndüren statik bir metot verin.',
    'When a .i file is not enough': 'Bir .i dosyası yetmediğinde',
    'Wrap the code in C++: a plain class over it, with types that bind, binds as any other ([Wrapping what does not fit](/guide/cpp/#wrapper)). How the generator writes an interface, and what it cannot do: [SWIG directives](/reference/bindings/swig/).':
        "Kodu C++'ta sarmalayın: üzerine yazılan ve JavaScript'e açılan türler kullanan düz bir sınıf, diğerleri gibi JavaScript'e açılır ([Uymayanı sarmalamak](/guide/cpp/#wrapper)). Üreticinin bir arayüzü nasıl yazdığı ve neyi yapamadığı: [SWIG yönergeleri](/reference/bindings/swig/).",
};
