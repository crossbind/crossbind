// The reference's "Override points" page (src/reference/pages/config/overrides.js) in Arabic, keyed by its English.
export default {
    'Changing a build': 'تغيير البناء',
    'Use a command option for a single build, a project setting for a repeatable choice and a library override for a dependency.':
        'يُستخدم خيار الأمر لبناء واحد، وإعداد المشروع لخيار متكرر، وتجاوز المكتبة لتبعية.',
    'Select targets': 'اختيار الأهداف',
    'Measure performance with `-b release`. Debug builds use `-O0` and skip optimization. Explicit selections must have a job to run. A default list can cover several platforms and outputs. See [configuration](/reference/config/crossbind-config/#target).':
        'يُقاس الأداء عبر `-b release`. وتستخدم عمليات بناء تصحيح الأخطاء `-O0` وتتخطى التحسين. ويجب أن يكون للاختيارات الصريحة عمل يُشغَّل. ويمكن أن تغطي القائمة الافتراضية عدة منصات ونواتج. وللتفاصيل: [الإعدادات](/reference/config/crossbind-config/#target).',
    'Choose flags per target': 'اختيار العلامات لكل هدف',
    'Change a dependency': 'تغيير تبعية',
    'Each key of `overrides` names an extension. Write the field directly under that key, even for a [recipe](/reference/config/crossbind-build/) field. A function receives the original value in `own` together with the recipe context.':
        'يسمّي كل مفتاح في `overrides` ملحقًا. ويُكتب الحقل مباشرة تحت ذلك المفتاح، حتى حقل [الوصفة](/reference/config/crossbind-build/). وتتلقى الدالة القيمة الأصلية في `own` مع سياق الوصفة.',
    'Changing a recipe, version, native folder, archive type or dependencies requests a source build. Relative override paths start in the project. Relative paths from the original recipe stay relative to its package.':
        'تغيير الوصفة أو الإصدار أو المجلد الأصلي أو نوع الأرشيف أو التبعيات يطلب البناء من المصدر. وتبدأ مسارات التجاوز النسبية في المشروع. وتبقى المسارات النسبية من الوصفة الأصلية نسبية إلى حزمتها.',
    Defaults: 'القيم الافتراضية',
    'Omit a setting to keep the extension’s default. In a function setting, return `null` to leave the target unchanged. Use [crossbind config](/reference/cli/config/) to set the runner for this machine.':
        'يُحذف الإعداد للإبقاء على القيمة الافتراضية للملحق. وفي الإعداد الذي هو دالة، تُعاد `null` لترك الهدف دون تغيير. ويُستخدم [crossbind config](/reference/cli/config/) لتعيين المشغّل لهذا الجهاز.',
    Source: 'المصدر',
};
