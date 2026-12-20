// The reference's "crossbind build" page (src/reference/pages/cli/build.js) in Arabic, keyed by its English.
export default {
    'Save a release in a new directory without uploading. Set `CROSSBIND_BUILD_NUMBER` and choose `-p android` or `-p ios`.':
        'احفظ الإصدار في مجلد جديد دون رفعه. اضبط `CROSSBIND_BUILD_NUMBER` واختر `-p android` أو `-p ios`.',
    'crossbind build': 'crossbind build',
    build: 'build',
    'Build the outputs and platforms selected by the command or the project.':
        'بناء النواتج والمنصات التي يختارها الأمر أو المشروع.',
    'Build the outputs and platforms selected by the command or the project. The [configuration](/reference/config/crossbind-config/) sets the output folder and the project defaults.':
        'بناء النواتج والمنصات التي يختارها الأمر أو المشروع. وتحدد [الإعدادات](/reference/config/crossbind-config/) مجلد الناتج والقيم الافتراضية للمشروع.',
    'Choose platforms, separated by commas. `host` selects this machine.':
        'اختيار المنصات، مفصولة بفواصل. ويختار `host` هذا الجهاز.',
    'Choose one or more outputs. Use `-o app` to select the app when another output produces the same form.':
        'اختيار ناتج واحد أو أكثر. ويُستخدم `-o app` لاختيار التطبيق حين ينتج ناتج آخر الصيغة نفسها.',
    'Choose architectures, such as `arm64` or `x64`.': 'اختيار المعماريات، مثل `arm64` أو `x64`.',
    'Choose `st` for single-threaded or `mt` for multithreaded code where the output supports both.':
        'اختيار `st` لكود أحادي سلسلة التنفيذ أو `mt` لكود متعدد سلاسل التنفيذ حيث يدعم الناتج كليهما.',
    'Select `debug` or `release`.': 'اختيار `debug` أو `release`.',
    'Build dependencies from source. [Clear these builds](/reference/cli/clean-deps/) to use prebuilt archives again.':
        'بناء التبعيات من المصدر. ويُعاد استخدام الأرشيفات المبنية مسبقًا بعد [مسح عمليات البناء هذه](/reference/cli/clean-deps/).',
    'Include JavaScript imports in a browser build when the page resolves them itself. Node always includes imports.':
        'تضمين عمليات استيراد JavaScript في بناء المتصفح حين تحلّها الصفحة بنفسها. ويضمّن Node عمليات الاستيراد دائمًا.',
    'For an output with a page, put the bundler’s arguments after `--`. The bundler builds the page first. The output then assembles the application.':
        'للناتج الذي فيه صفحة، توضع وسيطات أداة التجميع بعد `--`. فتبني أداة التجميع الصفحة أولًا، ثم يجمّع الناتج التطبيق.',
};
