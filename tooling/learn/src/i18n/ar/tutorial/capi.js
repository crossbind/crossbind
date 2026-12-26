// The tutorial's "A C API from JavaScript" lesson (tooling/learn/src/tutorial.js) in Arabic, keyed by its English.
export default {
    Libraries: 'المكتبات',
    'A C API from JavaScript': 'واجهة برمجية بلغة C من JavaScript',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} الدرس {number} من برنامج crossbind التعليمي.',
    "Call a C library's own functions from JavaScript: handles, out-parameters and constants.":
        'استدعاء دوال مكتبة C نفسها من JavaScript: المقابض، ومُعامِلات الإخراج، والثوابت.',
    "A C library's own functions are callable as they are. Its handles, its out-parameters and its constants cross too.":
        'يمكن استدعاء دوال مكتبة C نفسها كما هي. وتعبر أيضًا مقابضها (handles)، ومُعامِلات الإخراج فيها، وثوابتها.',
    '`sqlite3_open` returns the database through a `sqlite3 **`. `allocPointer(1)` makes room for that pointer and `readPointerAt` reads it back as a handle, which later calls take as their `sqlite3 *`. `SQLITE_OK` is a `#define`, bound because `main.js` imports it.':
        'تعيد `sqlite3_open` قاعدة البيانات عبر `sqlite3 **`. ويُفسح `allocPointer(1)` مكانًا لذلك المؤشر (pointer)، ويقرؤه `readPointerAt` من جديد على شكل مقبض، تأخذه الاستدعاءات اللاحقة على أنه `sqlite3 *` الخاص بها. أما `SQLITE_OK` فهو `#define`، مربوط لأن `main.js` يستورده.',
    '`null` stands for a C `NULL`, here for the callback and the two pointers `sqlite3_exec` can do without. Nothing closes the database for you: a C API is tidied up by hand, as `sqlite3_close` does here.':
        'تمثّل `null` قيمة `NULL` في C، وهي هنا لدالة رد النداء (callback) وللمؤشرين اللذين تستغني عنهما `sqlite3_exec`. ولا شيء يغلق قاعدة البيانات نيابةً عنك: فالواجهة البرمجية بلغة C تُرتَّب يدويًا، كما تفعل `sqlite3_close` هنا.',
    'Try it': 'تمرين',
    'Insert three more rows with another `sqlite3_exec` and print `sqlite3_changes` again.':
        'إدراج ثلاثة صفوف أخرى باستدعاء آخر للدالة `sqlite3_exec`، ثم طباعة `sqlite3_changes` من جديد.',
    'Tutorial: {title}': 'البرنامج التعليمي: {title}',
};
