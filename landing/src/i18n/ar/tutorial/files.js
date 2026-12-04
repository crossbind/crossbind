// The tutorial's "Files" lesson (tooling/learn/src/tutorial.js) in Arabic, keyed by its English.
export default {
    Runtime: 'وقت التشغيل',
    Files: 'الملفات',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} الدرس {number} من برنامج crossbind التعليمي.',
    "Read and write files from C++ and from JavaScript in the module's file system.":
        'قراءة الملفات وكتابتها من C++\u200e ومن JavaScript في نظام ملفات الوحدة.',
    "C++ reads and writes files with its own library. On the web they live in the module's file system, which JavaScript reaches too.":
        'تقرأ C++\u200e الملفات وتكتبها بمكتبتها الخاصة. وعلى الويب تعيش الملفات في نظام ملفات الوحدة، الذي تصل إليه JavaScript أيضًا.',
    '`m.FS` is that file system. `main.js` writes a file under `/memfs`, the folder kept in memory, and C++ then opens the same path with `std::ifstream` and `std::ofstream`, as it would on a disk.':
        'و `m.FS` هو نظام الملفات ذلك. ويكتب `main.js` ملفًا تحت `/memfs`، المجلد المحفوظ في الذاكرة، ثم تفتح C++\u200e المسار نفسه باستخدام `std::ifstream` و `std::ofstream`، كما لو كان على قرص.',
    'A file under `/memfs` lasts as long as the page. A browser app that needs it after a reload writes under `/opfs`, which needs the Web Worker. On Node.js the same C++ opens real paths. [Files](/guide/filesystem/) has the details.':
        'يبقى الملف تحت `/memfs` ما بقيت الصفحة. أما تطبيق المتصفح الذي يحتاج إليه بعد إعادة التحميل فيكتب تحت `/opfs`، الذي يحتاج إلى Web Worker. وفي Node.js يفتح كود C++\u200e نفسه مسارات حقيقية. وتجد التفاصيل في [الملفات](/guide/filesystem/).',
    'Try it': 'تمرين',
    'Append two more lines from JavaScript and count again.': 'إلحاق سطرين آخرين من JavaScript والعد من جديد.',
    'Tutorial: {title}': 'البرنامج التعليمي: {title}',
};
