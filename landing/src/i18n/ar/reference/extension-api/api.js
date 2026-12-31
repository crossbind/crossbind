// The reference's "The api and doctor" page (src/reference/pages/extension-api/api.js) in Arabic, keyed by its English.
export default {
    'Outputs and build services': 'النواتج وخدمات البناء',
    'An output declares how to make its files and what kind of file each one is.':
        'يعلن الناتج عن كيفية صنع ملفاته ونوع كل ملف منها.',
    'An output declares how to make its files and what kind of file each one is. An extension uses the services passed into its callbacks.':
        'يعلن الناتج عن كيفية صنع ملفاته ونوع كل ملف منها. ويستخدم الملحق الخدمات الممرَّرة إلى دوال رد النداء الخاصة به.',
    'Output callbacks': 'دوال رد النداء للنواتج',
    'The `outputs` map keys are the names selected by `-o`. An output that needs a web page sets `page: true`. The core asks the selected tool for the page before calling `assemble`. A development session serves the page separately.':
        'مفاتيح الخريطة `outputs` هي الأسماء التي يختارها `-o`. والناتج الذي يحتاج إلى صفحة ويب يعيّن `page: true`. وتطلب النواة الصفحة من الأداة المختارة قبل استدعاء `assemble`. وتخدم جلسة التطوير الصفحة على حدة.',
    'Return `true` from `optIn(target)` to require an explicit `arch` selection. Set `optIn: false` to also build by default the machines that their platform leaves to an explicit selection, as Android’s 32-bit `arm`. Set `native: false` on an output that handles its own native inputs. This requires `product` and excludes `binding` and `compiles`.':
        'أرجع `true` من `optIn(target)` لاشتراط تحديد `arch` صراحةً. اضبط `optIn: false` لتُبنى افتراضيًا أيضًا الأجهزة التي تتركها منصتها للاختيار الصريح، مثل `arm` بنظام 32 بت في Android. اضبط `native: false` للمخرج الذي يدير مدخلاته الأصلية بنفسه. يتطلب ذلك `product` ويستبعد `binding` و`compiles`.',
    '`build` and `assemble` return a map from produced files to their publication names. A plain name copies files individually into the output directory. Use this for an editable project where Xcode or Gradle adds files. This mode cannot publish symbolic links.':
        'يعيد `build` و `assemble` خريطة من الملفات المنتَجة إلى أسماء نشرها. والاسم العادي ينسخ الملفات واحدًا واحدًا إلى مجلد الناتج. ويُستخدم هذا لمشروع قابل للتعديل يضيف إليه Xcode أو Gradle ملفات. ولا يستطيع هذا الوضع نشر الارتباطات الرمزية.',
    'An object such as `{ name, form, arch }` publishes the item as a unit. It preserves symbolic links. An unrelated file in an existing directory prevents replacement. Choose this for a self-contained bundle such as a macOS app.':
        'أما الكائن مثل `{ name, form, arch }` فينشر العنصر كوحدة واحدة، ويحافظ على الارتباطات الرمزية. ووجود ملف غير ذي صلة في مجلد موجود يمنع الاستبدال. ويُختار هذا لحزمة مكتفية ذاتيًا مثل تطبيق macOS.',
    'The output’s `product` describes properties such as the app identity. The [publisher](/reference/extension-api/publishers/) receives shared properties once and platform-specific values on each file.':
        'يصف `product` الخاص بالناتج خصائص مثل هوية التطبيق. ويتلقى [الناشر](/reference/extension-api/publishers/) الخصائص المشتركة مرة واحدة، والقيم الخاصة بكل منصة مع كل ملف.',
    'An output with a `product` or a `page` can write a folder of the project, such as a game engine’s plugin folder. `into.folder` names it relative to the project. It lies outside `node_modules`, `.git`, `.crossbind` and the output directory, and no symbolic link leads to it.':
        'يمكن للناتج الذي له `product` أو `page` أن يكتب مجلدًا من المشروع، مثل مجلد المكوّنات الإضافية لمحرك ألعاب. ويسمّيه `into.folder` نسبةً إلى المشروع. ويقع خارج `node_modules` و `.git` و `.crossbind` ومجلد الناتج، ولا يقود إليه أي ارتباط رمزي.',
    'The core calls `into.files` once, after all of a run’s builds and before `assemble`. The call receives every target of the config as `targets`, each with the files of its latest build: from this run, from an earlier one, or none. `into.files` returns a map from files to their paths in the folder. The core writes them in that order and skips those already in place. It removes a file it wrote earlier, unchanged since, that the map no longer names.':
        'تستدعي النواة `into.files` مرة واحدة، بعد كل عمليات البناء في التشغيل الواحد وقبل `assemble`. ويتلقى الاستدعاء كل هدف في الإعدادات ضمن `targets`، ومع كل هدف ملفات آخر بناء له: من هذا التشغيل، أو من تشغيل سابق، أو لا شيء. ويعيد `into.files` خريطة من الملفات إلى مساراتها في المجلد. وتكتبها النواة بهذا الترتيب وتتخطى ما هو في مكانه بالفعل. وتحذف ملفًا كتبته من قبل ولم يتغير منذ ذلك الحين إذا لم تعد الخريطة تذكره.',
    Diagnostics: 'التشخيص',
    'Use `crossbind doctor` to check the project. A custom command receives its declared arguments and options. Use the supplied `run` service for programs and `settings` for machine settings. Shared build utilities are available from [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).':
        'يُستخدم `crossbind doctor` لفحص المشروع. ويتلقى الأمر المخصص وسيطاته وخياراته المعلنة. وتُستخدم الخدمة المقدَّمة `run` للبرامج، و `settings` لإعدادات الجهاز. وتتوفر أدوات البناء المساعدة المشتركة من [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).',
};
