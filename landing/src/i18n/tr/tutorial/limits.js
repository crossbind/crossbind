// The tutorial's "What does not bind" lesson (tooling/learn/src/tutorial.js) in Turkish, keyed by its English.
export default {
    'C++': 'C++',
    'What does not bind': "Binding'in sınırları",
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} crossbind öğreticisinin {number}. dersi.',
    'The C++ that crossbind leaves out, such as templates and overloads by type, and how to wrap it.':
        "crossbind'ın dışarıda bıraktığı C++ (şablonlar, tipe göre aşırı yüklemeler gibi) ve onu nasıl saracağınız.",
    'crossbind binds a subset of C++. What falls outside is left out without an error, and a small wrapper brings it back.':
        "crossbind, C++'ın bir alt kümesini JavaScript'e açar. Bunun dışında kalanlar hata vermeden dışarıda bırakılır; küçük bir sarmalayıcı onları geri getirir.",
    "A template has no single type, so `larger` does not bind; `largerInt`, a plain function over it, does. Overloads are told apart by their number of arguments: `describe(7, 'km')` works, but the `std::string` one has the same count as the `int` one and cannot be reached.":
        "Bir şablonun (template) tek bir tipi yoktur; bu yüzden `larger` JavaScript'e açılmaz, onun önündeki sade bir fonksiyon olan `largerInt` ise açılır. Aşırı yüklemeler argüman sayısıyla ayırt edilir: `describe(7, 'km')` çalışır, ama `std::string` alan, `int` alanla aynı sayıda argüman aldığı için ona ulaşılamaz.",
    'Also left out: private members, operators, a second base class, and array or struct fields. A function over a type it does not know, such as `std::pair`, fails when called. [C++ bindings](/guide/bindings/#rules) has the rules.':
        "Dışarıda kalan diğerleri: private üyeler, operatörler, ikinci bir taban sınıf ve dizi ya da struct tipindeki alanlar. `std::pair` gibi tanımadığı bir tip üzerinden çalışan bir fonksiyon, çağrıldığında başarısız olur. Kurallar [C++ binding'lerinde](/guide/bindings/#rules).",
    'Try it': 'Deneyin',
    "Call `describe('seven', 'km')` and read the error: which overload answered?":
        "`describe('seven', 'km')` çağrısını yapın ve hatayı okuyun: hangi aşırı yükleme yanıt verdi?",
    'Tutorial: {title}': 'Öğretici: {title}',
};
