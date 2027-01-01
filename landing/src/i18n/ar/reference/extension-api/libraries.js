// The reference's "Libraries and package sources" page (src/reference/pages/extension-api/libraries.js) in Arabic, keyed by its English.
export default {
    'Libraries and package sources': 'المكتبات ومصادر الحزم',
    'A library extension describes the native archive, the files consumed with it and how to build it.':
        'يصف ملحق المكتبة الأرشيف الأصلي، والملفات التي تُستهلك معه، وطريقة بنائه.',
    'A library extension describes the native archive, the files consumed with it and how to build it. A project lists the library once in `extensions`.':
        'يصف ملحق المكتبة الأرشيف الأصلي، والملفات التي تُستهلك معه، وطريقة بنائه. ويُدرج المشروع المكتبة مرة واحدة في `extensions`.',
    'Map platform names to the packages that supply their archives. A single package can serve all of its own platforms.':
        'ربط أسماء المنصات بالحزم التي توفّر أرشيفاتها. ويمكن لحزمة واحدة أن تخدم كل منصاتها.',
    'Use `false` to compile from source in the consuming project.':
        'يُستخدم `false` للتحويل البرمجي من المصدر في المشروع الذي يستخدم المكتبة.',
    'A source directory or list of directories. Mutually exclusive with `recipe`.':
        'مجلد مصدر أو قائمة مجلدات. ولا يجتمع مع `recipe`.',
    '[Prepare and build a source tree](/reference/config/crossbind-build/).':
        '[إعداد شجرة مصادر وبناؤها](/reference/config/crossbind-build/).',
    'The library’s output folder, relative to its package.': 'مجلد ناتج المكتبة، نسبةً إلى حزمتها.',
    'Library name or names in link order. A function can choose them per target.':
        'اسم المكتبة أو أسماؤها بترتيب الربط. ويمكن لدالة أن تختارها لكل هدف.',
    'Choose `static` or `shared` where supported.': 'اختيار `static` أو `shared` حيث يكون مدعومًا.',
    'Require a threading mode, for example `mt`.': 'اشتراط وضع لسلاسل التنفيذ، مثل `mt`.',
    'Compiler arguments required by consumers.': 'وسيطات المحوّل البرمجي التي تحتاجها المشاريع التي تستخدم المكتبة.',
    'Linker arguments required by consumers.': 'وسيطات برنامج الربط التي تحتاجها المشاريع التي تستخدم المكتبة.',
    'Default environment for consumers.': 'البيئة الافتراضية للمشاريع التي تستخدم المكتبة.',
    'Data files from the library’s built files.': 'ملفات البيانات من ملفات المكتبة المبنية.',
    'The library’s own environment names or prefixes. A library cannot request every variable with `*`.':
        'أسماء متغيرات البيئة الخاصة بالمكتبة أو بادئاتها. ولا تستطيع المكتبة طلب كل المتغيرات عبر `*`.',
    'Commands the recipe can build from the library’s source.': 'الأوامر التي تستطيع الوصفة بناءها من مصدر المكتبة.',
    'License information for code bundled with the library.': 'معلومات الترخيص للكود المضمَّن مع المكتبة.',
    'Dependency graph': 'مخطط التبعيات',
    'List other libraries in `extensions` and declare their packages in package.json. Use `features` for optional components. The recipe’s `deps` includes the dependencies it uses. A project can [override fields](/reference/config/overrides/) without editing an installed library.':
        'تُدرج المكتبات الأخرى في `extensions`، ويُعلن عن حزمها في package.json. ويُستخدم `features` للمكونات الاختيارية. ويتضمن `deps` في الوصفة التبعيات التي تستخدمها. ويمكن للمشروع [تجاوز الحقول](/reference/config/overrides/) دون تعديل مكتبة مثبّتة.',
    "A Rust library declares `rust({ crate: '.' })` in its descriptor’s `extensions`. A consumer then sees the crate’s bindings while retaining its own language and build options.":
        "تعلن مكتبة Rust عن `rust({ crate: '.' })` في `extensions` ضمن واصفها. ثم يرى المشروع الذي يستخدم المكتبة طبقات الربط الخاصة بحزمة crate، مع احتفاظه بلغته وخيارات البناء الخاصة به.",
    'Package sources': 'مصادر الحزم',
    'Choose one source for each library in a link. The rule includes indirect dependencies. For example, `gdal()` brings the expat port. Conan’s `libkml` also brings expat, even when you omit `expat` from `conan({ … })`. zlib is the exception: Conan’s packages [use the port](/reference/extension-options/conan/#options).':
        'يُختار مصدر واحد لكل مكتبة في الربط. وتشمل القاعدة التبعيات غير المباشرة. فمثلًا، يجلب `gdal()` مكتبة expat المنقولة. ويجلب `libkml` من Conan مكتبة expat أيضًا، حتى حين يُحذف `expat` من `conan({ … })`. و zlib هي الاستثناء: حزم Conan [تستخدم المكتبة المنقولة](/reference/extension-options/conan/#options).',
    'Crossbind checks declared names first. After resolving packages, it checks the package and library names for each target before compiling your code. For example, `tiff()` and Conan’s `libtiff` both provide `tiff`. The error names both sources. Keep the port or get the libraries that need to share a dependency from the same package manager. Changing their order cannot select a version.':
        'يتحقق crossbind من الأسماء المعلنة أولًا. وبعد حل الحزم، يتحقق من أسماء الحزم والمكتبات لكل هدف قبل التحويل البرمجي لكود المشروع. فمثلًا، يوفّر كل من `tiff()` و `libtiff` من Conan المكتبة `tiff`. ويذكر الخطأ المصدرين كليهما. لذا يُحتفظ بالمكتبة المنقولة، أو تُجلب المكتبات التي تحتاج إلى مشاركة تبعية من مدير الحزم نفسه. ولا يمكن لتغيير ترتيبها أن يختار إصدارًا.',
    'A package source resolves named packages from another package manager. For example, [Conan](/reference/extension-options/conan/) supplies C and C++ libraries. List the source in `extensions` where it is needed. Its package names also appear in the recipe’s `deps`.':
        'يحلّ مصدر الحزم حزمًا مسمّاة من مدير حزم آخر. فمثلًا، يوفّر [Conan](/reference/extension-options/conan/) مكتبات C و C++\u200e. ويُدرج المصدر في `extensions` حيث تلزم الحاجة إليه. وتظهر أسماء حزمه أيضًا في `deps` ضمن الوصفة.',
};
