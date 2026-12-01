// The tutorial's "A class around a C API" lesson (tooling/learn/src/tutorial.js) in Turkish, keyed by its English.
export default {
    Libraries: 'Kütüphaneler',
    'A class around a C API': "C API'sini saran bir sınıf",
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} crossbind öğreticisinin {number}. dersi.',
    'Wrap a C API in a small C++ class so JavaScript gets an object instead of pointers.':
        "Bir C API'sini küçük bir C++ sınıfıyla sarın; JavaScript işaretçiler yerine bir nesne alsın.",
    'A few lines of C++ turn a C API into a class: the constructor opens, the destructor closes, and a status code becomes an exception.':
        "Birkaç satır C++ bir C API'sini sınıfa dönüştürür: yapıcı açar, yıkıcı kapatır, bir durum kodu da istisnaya dönüşür.",
    '`database.h` includes `sqlite3.h` and keeps the `sqlite3 *` private, so JavaScript sees no pointer. `await new Database()` opens the database, `run` executes a statement, and `delete()` runs the destructor, which closes it.':
        '`database.h`, `sqlite3.h` dosyasını dahil eder ve `sqlite3 *` değerini private tutar; böylece JavaScript hiçbir işaretçi (pointer) görmez. `await new Database()` veritabanını açar, `run` bir ifade çalıştırır, `delete()` da veritabanını kapatan yıkıcıyı çalıştırır.',
    'This is the pattern for whatever the generator does not bind as it is, and for an API you want shaped for JavaScript. [Wrapping what does not fit](/guide/bindings/#wrapper) has more of it.':
        "Bu kalıp, üreticinin olduğu gibi JavaScript'e açmadığı her şey ve JavaScript'e göre biçimlendirmek istediğiniz bir API içindir. Daha fazlası [Uymayanı sarmalamak](/guide/bindings/#wrapper) bölümünde.",
    'Try it': 'Deneyin',
    'Run a statement with a typo in it inside a `try`, and print the error the class throws.':
        'Yazım hatası içeren bir ifadeyi bir `try` içinde çalıştırın ve sınıfın fırlattığı hatayı yazdırın.',
    'Tutorial: {title}': 'Öğretici: {title}',
};
