// The tutorial's "A class around a C API" lesson (tooling/learn/src/tutorial.js) in Arabic, keyed by its English.
export default {
    Libraries: 'المكتبات',
    'A class around a C API': 'فئة حول واجهة برمجية بلغة C',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} الدرس {number} من برنامج crossbind التعليمي.',
    'Wrap a C API in a small C++ class so JavaScript gets an object instead of pointers.':
        'تغليف واجهة برمجية بلغة C في فئة C++\u200e صغيرة لتحصل JavaScript على كائن بدلًا من مؤشرات.',
    'A few lines of C++ turn a C API into a class: the constructor opens, the destructor closes, and a status code becomes an exception.':
        'بضعة أسطر من C++\u200e تحوّل واجهة برمجية بلغة C إلى فئة: الدالة الإنشائية تفتح، والدالة الهادمة تغلق، ورمز الحالة يصبح استثناءً.',
    '`database.h` includes `sqlite3.h` and keeps the `sqlite3 *` private, so JavaScript sees no pointer. `await new Database()` opens the database, `run` executes a statement, and `delete()` runs the destructor, which closes it.':
        'يضمّن `database.h` ملف `sqlite3.h` ويُبقي `sqlite3 *` خاصًا، فلا ترى JavaScript أي مؤشر (pointer). ويفتح `await new Database()` قاعدة البيانات، وتنفّذ `run` عبارة، ويشغّل `delete()` الدالة الهادمة، التي تغلقها.',
    'This is the pattern for whatever the generator does not bind as it is, and for an API you want shaped for JavaScript. [Wrapping what does not fit](/guide/bindings/#wrapper) has more of it.':
        'هذا هو النمط لكل ما لا يربطه المولّد كما هو، وللواجهة البرمجية التي يُراد تشكيلها لتناسب JavaScript. وتجد المزيد في [تغليف ما لا يناسب](/guide/bindings/#wrapper).',
    'Try it': 'تمرين',
    'Run a statement with a typo in it inside a `try`, and print the error the class throws.':
        'تشغيل عبارة فيها خطأ مطبعي داخل `try`، وطباعة الخطأ الذي ترميه الفئة.',
    'Tutorial: {title}': 'البرنامج التعليمي: {title}',
};
