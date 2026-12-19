// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in Arabic, keyed by its English.
export default {
    'Customizing a build': 'تخصيص البناء',
    'Start with one command, then move repeatable choices into the project.':
        'يُبدأ بأمر واحد، ثم تُنقل الخيارات المتكررة إلى المشروع.',
    'Start with one command, then move repeatable choices into the project. Look at the [configuration reference](/reference/config/crossbind-config/) for the complete set of settings.':
        'يُبدأ بأمر واحد، ثم تُنقل الخيارات المتكررة إلى المشروع. ويضم [مرجع الإعدادات](/reference/config/crossbind-config/) الإعدادات كاملة.',
    'Select one build': 'اختيار بناء واحد',
    'For a setting that varies with the target, write a function. Return the whole list for that target. A compiler can reuse an object across outputs, so select by platform or build type in `compileFlags`.':
        'للإعداد الذي يختلف باختلاف الهدف، تُكتب دالة تعيد القائمة كاملة لذلك الهدف. وقد يعيد المحوّل البرمجي استخدام ملف الكائن (object) نفسه عبر النواتج، لذا يكون الاختيار في `compileFlags` حسب المنصة أو نوع البناء.',
    'Choose dependencies': 'اختيار التبعيات',
    'Install a library with `crossbind add`. To choose a dependency per platform, make `extensions` a function of `{ platform }`. Use `without` to leave out a named extension brought in by another package.':
        'تُثبَّت المكتبة باستخدام `crossbind add`. ولاختيار تبعية لكل منصة، يُجعل `extensions` دالةً تأخذ `{ platform }`. ويُستخدم `without` لاستبعاد ملحق بعينه جلبته حزمة أخرى.',
    'Change a recipe': 'تغيير وصفة',
    'Set [overrides](/reference/config/overrides/) to patch one library in this project. Rebuild after changing the recipe. Use `crossbind clean-deps` to discard locally rebuilt dependencies when you return to the published archives.':
        'تُعيَّن [عمليات التجاوز](/reference/config/overrides/) لتعديل مكتبة واحدة في هذا المشروع. ويُعاد البناء بعد تغيير الوصفة. ويُستخدم `crossbind clean-deps` للتخلص من التبعيات المعاد بناؤها محليًا عند العودة إلى الأرشيفات المنشورة.',
    'Keep the settings separate': 'إبقاء الإعدادات منفصلة',
    'Use `outDir` for files and `output` for the kind of build. Put C++ options on [cpp()](/reference/extension-options/cpp/), bundler arguments after `--` and runtime options in [initNative](/reference/js/init-native/).':
        'يُستخدم `outDir` للملفات و `output` لنوع البناء. وتوضع خيارات C++\u200e في [cpp()](/reference/extension-options/cpp/)، ووسيطات أداة التجميع بعد `--`، وخيارات وقت التشغيل في [initNative](/reference/js/init-native/).',
};
