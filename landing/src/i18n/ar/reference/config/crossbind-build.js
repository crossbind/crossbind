// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in Arabic, keyed by its English.
export default {
    'Library recipes': 'وصفات المكتبات',
    'Describe how to build a library under library.recipe in the extension descriptor.':
        'تُوصف طريقة بناء المكتبة ضمن library.recipe في واصف الملحق.',
    'Describe how to build a library under `library.recipe` in the extension descriptor. Its paths start at the package root.':
        'تُوصف طريقة بناء المكتبة ضمن `library.recipe` في واصف الملحق. وتبدأ مساراتها من جذر الحزمة.',
    'A local CMake library': 'مكتبة CMake محلية',
    'Source trees': 'أشجار المصادر',
    'A local directory or a download URL. A function can choose a source for a version or platform.':
        'مجلد محلي أو عنوان URL للتنزيل. ويمكن لدالة أن تختار مصدرًا لإصدار أو منصة.',
    'Required for a download. Pin the source version and verify the digest when updating it.':
        'مطلوب للتنزيل. ويُثبَّت إصدار المصدر ويُتحقق من الملخص عند تحديثه.',
    'A local copy skips `.git`, `node_modules`, `.crossbind`, a `dist` next to a package.json, build, cache and output folders, the library’s own `outDir` and separate projects inside the package. A nested project has its own package.json and crossbind config. This also applies when the package is a subfolder of the source.':
        'تتخطى النسخة المحلية `.git` و `node_modules` و `.crossbind`، ومجلد `dist` بجوار package.json، ومجلدات البناء والتخزين المؤقت والناتج، و `outDir` الخاص بالمكتبة، والمشاريع المنفصلة داخل الحزمة. والمشروع المتداخل له package.json وإعدادات crossbind الخاصة به. وينطبق ذلك أيضًا حين تكون الحزمة مجلدًا فرعيًا من المصدر.',
    'Prepare a copy': 'إعداد نسخة',
    'Patch files applied to the prepared source.': 'ملفات التصحيح التي تُطبَّق على المصدر المُعدّ.',
    'Text changes, each with `files`, `find` and a string `replace`.':
        'تغييرات نصية، لكل منها `files` و `find` وقيمة نصية `replace`.',
    'Map files from the package to paths inside the prepared source.':
        'ربط ملفات من الحزمة بمسارات داخل المصدر المُعدّ.',
    'Map files to destinations in the package.': 'ربط الملفات بوجهات في الحزمة.',
    'Build the archive': 'بناء الأرشيف',
    'Arguments for the build system. A function can inspect the platform and the paths in `deps`.':
        'وسيطات نظام البناء. ويمكن لدالة أن تفحص المنصة والمسارات في `deps`.',
    'Environment for the build tools.': 'البيئة الخاصة بأدوات البناء.',
    'Use `cmake`, `configure` or `make` from `crossbind/kit`, or supply your own build function.':
        'يُستخدم `cmake` أو `configure` أو `make` من `crossbind/kit`، أو تُقدَّم دالة بناء خاصة.',
    'The kit also provides `download`, `cacheDir`, `withLock`, `withLockSync`, `findFiles`, `writeIfChanged`, `copySource`, `joinPrograms`, `iconIco` and `iconPng`.':
        'ويوفّر kit أيضًا `download` و `cacheDir` و `withLock` و `withLockSync` و `findFiles` و `writeIfChanged` و `copySource` و `joinPrograms` و `iconIco` و `iconPng`.',
    'For page outputs, import `localPage` from `crossbind/kit`. Set `name` and `files`. Supply a `source` directory or let the project build the page. Use `prepare(directory, context)` to edit the staged copy.':
        'لإخراج الصفحات، يمكنك استيراد `localPage` من `crossbind/kit` وضبط `name` و `files`. يمكنك تحديد مجلد في `source` أو ترك بناء الصفحة للمشروع. تُستخدم `prepare(directory, context)` لتعديل النسخة المعدّة للتحزيم.',
    '`checkProgram(source, { target, machine, loader })` checks an ELF64 executable from a file path or a `Buffer`. Optional settings include `abi`, `libraries` and `allowStatic`.':
        'تتحقق `checkProgram(source, { target, machine, loader })` من ملف تنفيذي بتنسيق ELF64 باستخدام مسار الملف أو كائن `Buffer`. تشمل الإعدادات الاختيارية `abi` و`libraries` و`allowStatic`.',
    '`checkFiles(page, files)` rejects duplicate paths and symbolic links. `copyPage(page, directory, files)` checks and copies the listed files into a new or empty directory. `await embedWasm(file, bytes)` replaces one `/* crossbind.wasm */` marker with the validated Wasm bytes as a list of decimal numbers.':
        'ترفض `checkFiles(page, files)` المسارات المكررة والروابط الرمزية. تتحقق `copyPage(page, directory, files)` من الملفات المدرجة وتنسخها إلى مجلد جديد أو فارغ. تستبدل `await embedWasm(file, bytes)` بالعلامة الوحيدة `/* crossbind.wasm */` قائمة أعداد عشرية تمثل بايتات Wasm بعد التحقق منها.',
    'Use `args` for project-specific configuration flags. Resolve dependency paths from `deps`, including packages supplied by package sources.':
        'يُستخدم `args` لعلامات الإعداد الخاصة بالمشروع. وتُحلّ مسارات التبعيات من `deps`، بما فيها الحزم التي تقدّمها مصادر الحزم.',
    Reuse: 'إعادة الاستخدام',
    'Several targets may share one prepared tree. Changes to source or edits create a new tree. Once no target uses the old tree, the build can discard it.':
        'قد تتشارك عدة أهداف شجرة مُعدّة واحدة. وتُنشئ التغييرات في المصدر أو في التعديلات شجرة جديدة. ومتى لم يعد أي هدف يستخدم الشجرة القديمة، يمكن للبناء التخلص منها.',
    'Consumer builds': 'البناء في المشاريع التي تستخدم المكتبة',
    '[Override a recipe](/reference/config/overrides/#dependencies) to try a patch before publishing a new version.':
        'يمكن [تجاوز وصفة](/reference/config/overrides/#dependencies) لتجربة تصحيح قبل نشر إصدار جديد.',
    Source: 'المصدر',
};
