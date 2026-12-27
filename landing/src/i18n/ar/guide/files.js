// The guide's "Files" page (src/guide/pages/files.js) in Arabic, keyed by its English.
export default {
    'Where files live per runtime (OPFS, memory, the host disk) and how to open the files a user picks.':
        'أين توجد الملفات في كل وقت تشغيل (OPFS، والذاكرة، وقرص المضيف)، وكيف تُفتح الملفات التي يختارها المستخدم.',
    "C++ wants paths. What a path means depends on where the module runs: the real disk in Node.js, an origin-private store or memory in the browser, and the isolate's memory on the edge.":
        'يحتاج C++\u200e إلى مسارات. ومعنى المسار يعتمد على مكان عمل الوحدة: القرص الحقيقي في Node.js، ومخزن خاص بالأصل (origin-private) أو الذاكرة في المتصفح، وذاكرة البيئة المعزولة على الحافة.',
    'The two browser roots': 'جذرا المتصفح',
    'The Origin Private File System: files survive a reload. It needs `fs.opfs` on (the default in `mt` builds), the module in a worker, and a browser that supports it. An `st` build also needs [`-sJSPI`](/reference/bindings/cpp/#jspi).':
        'نظام الملفات الخاص بالأصل (Origin Private File System): تبقى الملفات بعد إعادة التحميل. ويحتاج إلى تفعيل `fs.opfs` (الافتراضي في عمليات بناء `mt`)، وإلى أن تعمل الوحدة في عامل، وإلى متصفح يدعمه. ويحتاج بناء `st` أيضًا إلى [`-sJSPI`](/reference/bindings/cpp/#jspi).',
    "Memory: files last for the tab's session. Always there.":
        'الذاكرة: تدوم الملفات طوال جلسة علامة التبويب. وهو متاح دائمًا.',
    '`<app>` is `name` from `crossbind.config.js`. Browsers give OPFS its synchronous file access only in workers, so:':
        'يمثّل `<app>` قيمة `name` من `crossbind.config.js`. ولا تمنح المتصفحات OPFS وصوله المتزامن إلى الملفات إلا داخل العاملين (workers)، لذا:',
    'OPFS requires useWorker: true': 'يتطلب OPFS الإعداد useWorker: true',
    'Mounting `/opfs/...` on the page thread throws. Where the browser has no OPFS, blocks it, or lacks the JSPI an `st` build needs, the path falls back to `/memfs/` and the reason is logged: writes keep working but no longer persist.':
        'تركيب `/opfs/...` على سلسلة تنفيذ الصفحة يرمي خطأً. وحيث لا يتوفر OPFS في المتصفح، أو يحظره، أو لا يتوفر فيه JSPI الذي يحتاج إليه بناء `st`، يعود المسار إلى `/memfs/` ويُسجَّل السبب: فتستمر الكتابة في العمل لكنها لا تبقى.',
    'Module helpers': 'الدوال المساعدة في الوحدة',
    'The virtual filesystem: `mkdirTree`, `writeFile`, `readFile` and the rest.':
        'نظام الملفات الافتراضي: `mkdirTree` و `writeFile` و `readFile` وغيرها.',
    'Returns `/opfs` or `/memfs`, for the current configuration.': 'تعيد `/opfs` أو `/memfs`، حسب الإعدادات الحالية.',
    'Checks a path, falling back when OPFS is unavailable.': 'تتحقق من مسار، وتعود إلى البديل حين لا يتوفر OPFS.',
    'Creates `<start>/<app>/automounted/<random>` and returns it.': 'تنشئ `<start>/<app>/automounted/<random>` وتعيده.',
    'Streams `File[]` into the filesystem and returns their paths.':
        'تنقل `File[]` على شكل دفق إلى نظام الملفات وتعيد مساراتها.',
    "A file's contents as a `Uint8Array`.": 'محتوى الملف في `Uint8Array`.',
    'A recursive listing as `[{ path, size }]`.': 'قائمة تعاودية بصيغة `[{ path, size }]`.',
    'm.FS exists only after init': 'لا يوجد m.FS إلا بعد التهيئة',
    'Use it after `initNative()` resolves, or in `onRuntimeInitialized`.':
        'يُستخدم بعد اكتمال `initNative()`، أو داخل `onRuntimeInitialized`.',
    'Files the user picked': 'الملفات التي يختارها المستخدم',
    'A `File` from an `<input type=file>` has no path your C++ can open. `autoMountFiles` streams it in and returns paths that work, with no size limit beyond storage.':
        'ليس للكائن `File` القادم من `<input type=file>` مسار يستطيع كود C++\u200e لديك فتحه. وينقله `autoMountFiles` على شكل دفق ويعيد مسارات صالحة، دون حد للحجم سوى سعة التخزين.',
    "Pass a second argument to mount into a known folder instead of a random one: `await m.autoMountFiles(files, '/opfs/myapp/uploads')`.":
        "ويُمرَّر وسيط ثانٍ للتركيب في مجلد معروف بدلًا من مجلد عشوائي: `await m.autoMountFiles(files, '/opfs/myapp/uploads')`.",
    'Getting results back to JavaScript': 'إعادة النتائج إلى JavaScript',
    'C++ writes to a path; JavaScript reads the bytes back:': 'يكتب C++\u200e في مسار؛ ويقرأ JavaScript البايتات منه:',
    'Per-runtime cheat sheet': 'ملخص سريع لكل وقت تشغيل',
    "`/opfs` throws; `/memfs` lasts for the tab's session.":
        'يرمي `/opfs` خطأً؛ ويدوم `/memfs` طوال جلسة علامة التبويب.',
    "`/opfs` persists in `mt` builds and in `st` ones with `-sJSPI`, or falls back to `/memfs`; `/memfs` lasts for the tab's session.":
        'يبقى `/opfs` في عمليات بناء `mt` وفي عمليات بناء `st` مع `-sJSPI`، أو يعود إلى `/memfs`؛ ويدوم `/memfs` طوال جلسة علامة التبويب.',
    '`m.FS` reads and writes the real disk; `/memfs` is a folder in memory. `fsync` on a file of the disk returns once the system has the data, without forcing it to disk.':
        'يقرأ `m.FS` من القرص الحقيقي ويكتب عليه؛ و `/memfs` مجلد في الذاكرة. ويعود `fsync` على ملف من القرص بمجرد أن يتسلم النظام البيانات، دون إجبارها على الكتابة إلى القرص.',
    '`m.FS` lives in memory and is gone with the isolate; there is no `/opfs`.':
        'يعيش `m.FS` في الذاكرة ويزول بزوال البيئة المعزولة؛ ولا يوجد `/opfs`.',
    "C++ opens real files in the app's sandbox; there is no `m.FS`.":
        'يفتح C++\u200e ملفات حقيقية في البيئة المعزولة للتطبيق؛ ولا يوجد `m.FS`.',
    Pitfalls: 'المزالق',
    '**No worker, no OPFS.** Mounting `/opfs` on the page thread throws: keep the worker on (the browser default), or write under `/memfs/`.':
        '**لا OPFS دون عامل.** تركيب `/opfs` على سلسلة تنفيذ الصفحة يرمي خطأً: يُبقى العامل مفعّلًا (الافتراضي في المتصفح)، أو تُكتب الملفات تحت `/memfs/`.',
    '**OPFS off.** An `/opfs/...` path throws too while OPFS is off, the default in `st` builds or with `fs: { opfs: false }`: `OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.`':
        '**OPFS معطّل.** يرمي المسار `/opfs/...` خطأً أيضًا ما دام OPFS معطّلًا، وهو الافتراضي في عمليات بناء `st` أو مع `fs: { opfs: false }`: `OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.`',
    '**A path outside the app folder.** Writes to `/memfs/foo` work but sit outside `/memfs/<app>/`, which is cleaned up on terminate.':
        '**مسار خارج مجلد التطبيق.** تعمل الكتابة في `/memfs/foo` لكنها تقع خارج `/memfs/<app>/`، الذي يُنظَّف عند الإنهاء.',
    '**Expecting OPFS to cross origins.** It does not: files written by one origin are invisible to another.':
        '**توقّع أن يعبر OPFS بين الأصول.** وهو لا يفعل: فالملفات التي يكتبها أصل ما غير مرئية لأصل آخر.',
    Files: 'الملفات',
};
