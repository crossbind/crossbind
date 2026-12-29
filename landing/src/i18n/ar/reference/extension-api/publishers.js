// The reference's "Publishers, installers, commands and keys" page (src/reference/pages/extension-api/publishers.js) in Arabic, keyed by its English.
export default {
    'Publishers, packagers and commands': 'الناشرون وأدوات التحزيم والأوامر',
    'A publisher declares the files it accepts.': 'يعلن الناشر عن الملفات التي يقبلها.',
    'A publisher declares the files it accepts. Crossbind finds the path from each output through any packagers that can make the requested form.':
        'يعلن الناشر عن الملفات التي يقبلها. ويجد crossbind المسار من كل ناتج عبر أي أدوات تحزيم تستطيع صنع الصيغة المطلوبة.',
    'What a store takes': 'ما يأخذه المتجر',
    'Use platform names for one call per platform, `any` for a single call across platforms or `project` to receive the project itself.':
        'تُستخدم أسماء المنصات لاستدعاء واحد لكل منصة، أو `any` لاستدعاء واحد عبر المنصات، أو `project` لتلقي المشروع نفسه.',
    'Request a form from one output. If two outputs qualify, use `-o` to select one. Omit the form to receive all matching files.':
        'طلب صيغة من ناتج واحد. وإذا انطبق الطلب على ناتجين، يُستخدم `-o` لاختيار أحدهما. ودون ذكر الصيغة، تُتلقى كل الملفات المطابقة.',
    'Declare options for the upload command.': 'الإعلان عن خيارات أمر الرفع.',
    'Validate the request before building. A returned session is available to the upload.':
        'التحقق من الطلب قبل البناء. وتكون الجلسة المُعادة متاحة للرفع.',
    'Send the selected files or the project.': 'إرسال الملفات المختارة أو المشروع.',
    'A project upload': 'رفع مشروع',
    'A call groups one version. Crossbind rejects different versions and conflicting filenames before sending files.':
        'يجمع الاستدعاء إصدارًا واحدًا. ويرفض crossbind الإصدارات المختلفة وأسماء الملفات المتعارضة قبل إرسال الملفات.',
    '`files` contains each file’s path, form, architecture and product. `product` at the call level contains the facts shared by the whole group.':
        'يحتوي `files` على مسار كل ملف وصيغته ومعماريته ومنتجه. ويحتوي `product` على مستوى الاستدعاء على المعلومات المشتركة بين المجموعة كلها.',
    'A packager': 'أداة تحزيم',
    'Declare `packager.from` as a map of platforms to input forms. `makes` names the resulting form. The `make` callback receives the file, platform, architecture, product and work directory and returns the files it produced. An installer is one use of a packager.':
        'يُعلَن عن `packager.from` كخريطة من المنصات إلى صيغ الإدخال. ويسمّي `makes` الصيغة الناتجة. وتتلقى دالة رد النداء `make` الملف والمنصة والمعمارية والمنتج ومجلد العمل، وتعيد الملفات التي أنتجتها. والمثبِّت أحد استخدامات أداة التحزيم.',
    'Extension commands': 'أوامر الملحقات',
    'An extension named `notes` exposes that command as `crossbind notes open todo.md --theme dark`. Missing arguments, extra words and unknown options stop the command.':
        'يعرض الملحق المسمّى `notes` ذلك الأمر بالشكل `crossbind notes open todo.md --theme dark`. والوسيطات الناقصة والكلمات الزائدة والخيارات غير المعروفة توقف الأمر.',
    "With `platform: true` the command works for one platform, which `-p` names. `run` also gets `output(name)`, a release of one of the project’s outputs: `await output('app')` gives its `product`, the facts a publisher gets, and `page()`, which builds its page and resolves to the folder.":
        "مع `platform: true` يعمل الأمر لمنصة واحدة يحددها `-p`. ويحصل `run` أيضًا على `output(name)`، وهو بناء إصدار لأحد مخرجات المشروع: يعطي `await output('app')` قيمة `product` الخاصة به، أي المعلومات التي يحصل عليها الناشر، و `page()` التي تبني صفحته وتعيد المجلد.",
    'Settings and keys': 'الإعدادات والمفاتيح',
    'A setting declares `help` and may supply a default or mark a path or secret. Use `keys` to describe how to create or import a key. The core saves declared settings and puts secrets in the system keychain when available. See [crossbind config](/reference/cli/config/).':
        'يعلن الإعداد عن `help`، ويمكنه أن يقدّم قيمة افتراضية أو أن يُعلَّم على أنه مسار أو سر. ويُستخدم `keys` لوصف طريقة إنشاء مفتاح أو استيراده. وتحفظ النواة الإعدادات المعلنة، وتضع الأسرار في سلسلة المفاتيح في النظام حين تتوفر. وللتفاصيل: [crossbind config](/reference/cli/config/).',
    Installers: 'المثبِّتات',
};
