// The reference's "crossbind app" page (src/reference/pages/cli/app.js) in Arabic, keyed by its English.
export default {
    'LAN previews require HTTPS. Set `CROSSBIND_PREVIEW_CERT` and `CROSSBIND_PREVIEW_KEY` to the PEM paths for the certificate and its private key. The device must trust the certificate for the address in `--host`. On Android, use a `.local` name with a user-installed CA.':
        'تتطلب المعاينة على الشبكة المحلية HTTPS. اضبط `CROSSBIND_PREVIEW_CERT` و`CROSSBIND_PREVIEW_KEY` على مساري ملفّي PEM للشهادة ومفتاحها الخاص. يجب أن يثق الجهاز بشهادة العنوان المحدد في `--host`. على Android، استخدم اسمًا ينتهي بـ `.local` إذا ثبّت المستخدم شهادة المرجع المصدّق.',
    'Upload the directory saved by `--stage-package` without rebuilding. Specify one store and platform.':
        'ارفع المجلد المحفوظ باستخدام `--stage-package` دون إعادة البناء. حدّد متجرًا واحدًا ومنصة واحدة.',
    'Stop `release` if the latest tested build has a different number. Send Google Play listing changes separately with `store --send`.':
        'يتوقف `release` إذا اختلف رقم آخر نسخة اختُبرت. أرسل تغييرات صفحة Google Play بشكل منفصل باستخدام `store --send`.',
    'Use `store` to check this build in Google Play production or App Store review.':
        'استخدم `store` للتحقق من حالة هذه النسخة في مسار الإنتاج على Google Play أو في مراجعة App Store.',
    'crossbind app': 'crossbind app',
    app: 'app',
    'Run an app during development or share a preview.': 'تشغيل تطبيق أثناء التطوير أو مشاركة معاينة.',
    "Run an app during development or share a preview. Install [the app extension](/guide/apps/) and select `output: 'app'`. Linux, Windows and Android builds use Docker by default. Build a distributable app with [crossbind build](/reference/cli/build/).":
        "تشغيل تطبيق أثناء التطوير أو مشاركة معاينة. ويُثبَّت [ملحق التطبيقات](/guide/apps/) ويُختار `output: 'app'`. وتستخدم عمليات بناء Linux و Windows و Android أداة Docker افتراضيًا. ويُبنى التطبيق القابل للتوزيع عبر [crossbind build](/reference/cli/build/).",
    Commands: 'الأوامر',
    'Serve the page, open the app and watch for changes. A failed rebuild keeps the last working version open.':
        'خدمة الصفحة وفتح التطبيق ومراقبة التغييرات. وتُبقي إعادة البناء الفاشلة آخر نسخة عاملة مفتوحة.',
    'Build the project that `crossbind build -p ios` or `-p android` wrote and open the app in the iOS Simulator or on the attached Android device, on its own page with no dev server. The page console appears in the terminal, and the command ends when the app ends.':
        'بناء المشروع الذي كتبه `crossbind build -p ios` أو `-p android` وفتح التطبيق في محاكي iOS أو على جهاز Android المتصل، بصفحته الخاصة ومن دون خادم تطوير. وتظهر وحدة التحكم الخاصة بالصفحة في الطرفية، وينتهي الأمر عند انتهاء التطبيق.',
    'Run `crossbind app preview` to open a preview in the crossbind app. Use `--cloud` for a cloud preview.':
        'يُشغَّل `crossbind app preview` لفتح معاينة في تطبيق crossbind. ويُستخدم `--cloud` للمعاينة السحابية.',
    'List the key types. Use `crossbind key create <name>` to generate a key.':
        'سرد أنواع المفاتيح. ويُستخدم `crossbind key create <name>` لتوليد مفتاح.',
    'Build, package and send files to the selected stores. List store names separated by commas. A store receives each group of files in one call with a single version.':
        'بناء الملفات وتحزيمها وإرسالها إلى المتاجر المختارة. وتُذكر أسماء المتاجر مفصولة بفواصل. ويتلقى المتجر كل مجموعة ملفات في استدعاء واحد بإصدار واحد.',
    'Release the pending version in the selected stores. A store must provide a release action. `crossbind release app-store` sends the newest TestFlight build to App Review. `crossbind release microsoft-store` sends the submission to certification.':
        'طرح الإصدار المعلّق في المتاجر المختارة. ويجب أن يوفّر المتجر إجراء طرح. ويرسل `crossbind release app-store` أحدث بناء في TestFlight إلى App Review. ويقدّم `crossbind release microsoft-store` الإرسال للاعتماد.',
    'Prepare a store page. Use `--send` to submit it.': 'إعداد صفحة المتجر. ويُستخدم `--send` لإرسالها.',
    Options: 'الخيارات',
    'Choose platforms, separated by commas. `host` selects this machine.':
        'اختيار المنصات، مفصولة بفواصل. ويختار `host` هذا الجهاز.',
    'Choose one or more outputs. Use `-o app` to select the app when another output produces the same form.':
        'اختيار ناتج واحد أو أكثر. ويُستخدم `-o app` لاختيار التطبيق حين ينتج ناتج آخر الصيغة نفسها.',
    'Choose architectures, such as `arm64` or `x64`.': 'اختيار المعماريات، مثل `arm64` أو `x64`.',
    'Choose `st` for single-threaded or `mt` for multithreaded code where the output supports both.':
        'اختيار `st` لكود أحادي سلسلة التنفيذ أو `mt` لكود متعدد سلاسل التنفيذ حيث يدعم الناتج كليهما.',
    'Choose a connected iPhone or iPad by name when several are connected. Use `-a device` for a physical iOS device.':
        'اختيار جهاز iPhone أو iPad متصل بالاسم حين تتصل عدة أجهزة. ويُستخدم `-a device` لجهاز iOS فعلي.',
    'Choose the host for the development or preview server.': 'اختيار اسم المضيف لخادم التطوير أو المعاينة.',
    'Choose its port.': 'اختيار منفذه.',
    'Remove a preview.': 'إزالة معاينة.',
    'Use crossbind cloud for a preview.': 'استخدام crossbind cloud للمعاينة.',
    'Select the Google Play track on upload, for example `internal`.':
        'اختيار مسار Google Play عند الرفع، مثل `internal`.',
    'Select the Snap Store testing channel on upload: `edge`, `beta` or `candidate`.':
        'اختيار قناة الاختبار في Snap Store عند الرفع: `edge` أو `beta` أو `candidate`.',
    'Limit the release where the store supports a staged rollout. For example, `--rollout 10%` requests ten percent.':
        'تقييد الطرح حيث يدعم المتجر الطرح المرحلي. فمثلًا، يطلب `--rollout 10%` عشرة بالمئة.',
    'Send the store page.': 'إرسال صفحة المتجر.',
    'Open an app that `app open` built earlier instead of building it again.':
        'فتح تطبيق بناه `app open` من قبل بدلًا من بنائه مرة أخرى.',
    'Require this app id. If the app has another, nothing is installed or removed.':
        'اشتراط معرّف التطبيق هذا. إذا كان للتطبيق معرّف آخر، فلا يُثبَّت أي شيء ولا يُزال.',
    'Remove the app and its data before installing it.':
        'إزالة التطبيق وبياناته قبل تثبيته.',
    "Write the app's id, the device and the app's path to this file once the app is open.":
        'كتابة معرّف التطبيق والجهاز ومسار التطبيق في هذا الملف بعد فتح التطبيق.',
    'Page tool': 'أداة الصفحة',
    "crossbind chooses the page tool from the config files in the project root. If it finds more than one, set `page` to the tool name, for example `page: 'webpack'`. To select Rspack or Rolldown, include its config file.":
        "يختار crossbind أداة الصفحة من ملفات الإعدادات في جذر المشروع. وإذا وجد أكثر من ملف، يُعيَّن `page` إلى اسم الأداة، مثل `page: 'webpack'`. ولاختيار Rspack أو Rolldown، يُضمَّن ملف إعداداتها.",
    Tool: 'الأداة',
    Rolldown: 'Rolldown',
    "For a custom script, set `page` to the command and its arguments, for example `page: ['node', 'build.mjs']` for esbuild or `page: ['bun', 'build.ts']` for Bun. For scripts, Rollup and Rolldown, crossbind serves the page itself and reruns the command on edits.":
        "للبرنامج النصي المخصص، يُعيَّن `page` إلى الأمر ووسيطاته، مثل `page: ['node', 'build.mjs']` لأداة esbuild أو `page: ['bun', 'build.ts']` لأداة Bun. ومع البرامج النصية و Rollup و Rolldown، يخدم crossbind الصفحة بنفسه ويعيد تشغيل الأمر عند التعديل.",
    "Pass page arguments after `--`. If the page and app folders overlap, set `outDir: 'release'` in crossbind.config.js and keep the page in `dist`.":
        "تُمرَّر وسيطات الصفحة بعد `--`. وإذا تداخل مجلدا الصفحة والتطبيق، يُعيَّن `outDir: 'release'` في crossbind.config.js وتُبقى الصفحة في `dist`.",
};
