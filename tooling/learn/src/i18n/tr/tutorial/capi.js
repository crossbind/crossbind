// The tutorial's "A C API from JavaScript" lesson (tooling/learn/src/tutorial.js) in Turkish, keyed by its English.
export default {
    Libraries: 'Kütüphaneler',
    'A C API from JavaScript': "JavaScript'ten bir C API'si",
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} crossbind öğreticisinin {number}. dersi.',
    "Call a C library's own functions from JavaScript: handles, out-parameters and constants.":
        "Bir C kütüphanesinin kendi fonksiyonlarını JavaScript'ten çağırın: handle'lar, çıkış parametreleri ve sabitler.",
    "A C library's own functions are callable as they are. Its handles, its out-parameters and its constants cross too.":
        "Bir C kütüphanesinin kendi fonksiyonları olduğu gibi çağrılabilir. Handle'ları, çıkış parametreleri ve sabitleri de geçer.",
    '`sqlite3_open` returns the database through a `sqlite3 **`. `allocPointer(1)` makes room for that pointer and `readPointerAt` reads it back as a handle, which later calls take as their `sqlite3 *`. `SQLITE_OK` is a `#define`, bound because `main.js` imports it.':
        "`sqlite3_open`, veritabanını bir `sqlite3 **` üzerinden döndürür. `allocPointer(1)` o işaretçi (pointer) için yer açar, `readPointerAt` da onu bir handle olarak geri okur; sonraki çağrılar bu handle'ı `sqlite3 *` olarak alır. `SQLITE_OK` bir `#define` sabitidir ve `main.js` onu içe aktardığı için JavaScript'e açılır.",
    '`null` stands for a C `NULL`, here for the callback and the two pointers `sqlite3_exec` can do without. Nothing closes the database for you: a C API is tidied up by hand, as `sqlite3_close` does here.':
        "`null`, C'deki `NULL` yerine geçer; burada callback ve `sqlite3_exec` çağrısının onlarsız da çalışabildiği iki işaretçi için kullanılır. Veritabanını sizin yerinize hiçbir şey kapatmaz: bir C API'si elle toparlanır, burada `sqlite3_close` bunu yapar.",
    'Try it': 'Deneyin',
    'Insert three more rows with another `sqlite3_exec` and print `sqlite3_changes` again.':
        'Başka bir `sqlite3_exec` ile üç satır daha ekleyin ve `sqlite3_changes` değerini yeniden yazdırın.',
    'Tutorial: {title}': 'Öğretici: {title}',
};
