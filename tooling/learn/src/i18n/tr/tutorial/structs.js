// The tutorial's "Structs and enums" lesson (tooling/learn/src/tutorial.js) in Turkish, keyed by its English.
export default {
    'C++': 'C++',
    'Structs and enums': "Struct ve enum'lar",
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} crossbind öğreticisinin {number}. dersi.',
    'Structs with public fields and scoped enums, used from JavaScript.':
        "JavaScript'ten kullanılan, public alanlı struct'lar ve kapsamlı enum'lar.",
    'The public fields of a struct become properties, and every member of an enum is there by name.':
        "Bir struct'ın public alanları özellik olur; bir enum'un her üyesine de adıyla ulaşılır.",
    '`await new Point()` makes a `Point` with both fields at zero. A field is a property: `await at.x` reads it and `at.x = 1` writes it. `step` takes the point by value, so C++ works on a copy and returns a new one.':
        '`await new Point()`, iki alanı da sıfır olan bir `Point` oluşturur. Bir alan bir özelliktir: `await at.x` onu okur, `at.x = 1` de yazar. `step` noktayı değer olarak alır; bu yüzden C++ bir kopya üzerinde çalışır ve yeni bir nokta döndürür.',
    'The members of `enum class Direction` are `Direction.North`, `Direction.East` and so on, and they pass straight into C++. A field of a number, a `bool` or a `std::string` is a property; one of vector or class type needs accessor methods.':
        "`enum class Direction` üyeleri `Direction.North`, `Direction.East` ve diğerleridir; doğrudan C++'a geçerler. Sayı, `bool` ya da `std::string` tipindeki bir alan özelliktir; vector ya da sınıf tipindeki bir alan ise erişim metotları ister.",
    'Try it': 'Deneyin',
    'Walk the square the other way round. There is no `turnLeft`: call `turnRight` three times.':
        'Kareyi ters yönde dolaşın. `turnLeft` yok: `turnRight` fonksiyonunu üç kez çağırın.',
    'Tutorial: {title}': 'Öğretici: {title}',
};
