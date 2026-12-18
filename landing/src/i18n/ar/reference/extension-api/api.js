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
    '`build` and `assemble` return a map from produced files to their publication names. A plain name copies files individually into the output directory. Use this for an editable project where Xcode or Gradle adds files. This mode cannot publish symbolic links.':
        'يعيد `build` و `assemble` خريطة من الملفات المنتَجة إلى أسماء نشرها. والاسم العادي ينسخ الملفات واحدًا واحدًا إلى مجلد الناتج. ويُستخدم هذا لمشروع قابل للتعديل يضيف إليه Xcode أو Gradle ملفات. ولا يستطيع هذا الوضع نشر الارتباطات الرمزية.',
    'An object such as `{ name, form, arch }` publishes the item as a unit. It preserves symbolic links. An unrelated file in an existing directory prevents replacement. Choose this for a self-contained bundle such as a macOS app.':
        'أما الكائن مثل `{ name, form, arch }` فينشر العنصر كوحدة واحدة، ويحافظ على الارتباطات الرمزية. ووجود ملف غير ذي صلة في مجلد موجود يمنع الاستبدال. ويُختار هذا لحزمة مكتفية ذاتيًا مثل تطبيق macOS.',
    'The output’s `product` describes properties such as the app identity. The [publisher](/reference/extension-api/publishers/) receives shared properties once and platform-specific values on each file.':
        'يصف `product` الخاص بالناتج خصائص مثل هوية التطبيق. ويتلقى [الناشر](/reference/extension-api/publishers/) الخصائص المشتركة مرة واحدة، والقيم الخاصة بكل منصة مع كل ملف.',
    Diagnostics: 'التشخيص',
    'Use `crossbind doctor` to check the project. A custom command receives its declared arguments and options. Use the supplied `run` service for programs and `settings` for machine settings. Shared build utilities are available from [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).':
        'يُستخدم `crossbind doctor` لفحص المشروع. ويتلقى الأمر المخصص وسيطاته وخياراته المعلنة. وتُستخدم الخدمة المقدَّمة `run` للبرامج، و `settings` لإعدادات الجهاز. وتتوفر أدوات البناء المساعدة المشتركة من [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).',
};
