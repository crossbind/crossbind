// The reference's "crossbind app" page (src/reference/pages/cli/app.js) in Arabic, keyed by its English.
export default {
    "VR previews in crossbind Lab":
        "معاينة الواقع الافتراضي في crossbind Lab",
    "In hybrid builds, **Open in window** blocks `openxr.*` calls. **Open with VR** allows only the verified project to make those calls while its preview is open. After `session.end()` the project can start another session. After pressing Back in VR, reopen the project from Lab to grant access again.":
        "في النسخ الهجينة، يحظر خيار **فتح في نافذة** استدعاءات `openxr.*`. ويسمح خيار **فتح مع تفعيل الواقع الافتراضي** بهذه الاستدعاءات للمشروع الذي جرى التحقق منه وحده، ما دامت معاينته مفتوحة. بعد `session.end()` يمكن للمشروع بدء جلسة أخرى. بعد الضغط على زر الرجوع في الواقع الافتراضي، يمكن منح الإذن مجددًا بإعادة فتح المشروع من Lab.",
    "Override Lab detection with `window`, `vr` or `hybrid`.":
        "تجاوز اكتشاف Lab باختيار `window` أو `vr` أو `hybrid`.",
    'Add this option to `app preview --web --snapshot <id>` to print a private browser link. The recipient needs their own project key with `snapshots:read` permission. The browser displays the offline web build in a sandbox. For the local simulator, omit `--link`.':
        'يمكن إضافة هذا الخيار إلى `app preview --web --snapshot <id>` لعرض رابط خاص. يحتاج المستلم إلى مفتاح مشروع خاص به مع إذن `snapshots:read`. يعرض المتصفح نسخة الويب التي تعمل دون اتصال في بيئة معزولة. لاستخدام المحاكي المحلي، يمكن حذف `--link`.',
    'Use `crossbind app preview --web` or `crossbind app dev --web` to simulate native controls in a browser without signing in. It uses the web build on 127.0.0.1 and excludes `--cloud` and `--remove`. Check appearance and system features with `app dev`.':
        'يمكنك استخدام `crossbind app preview --web` أو `crossbind app dev --web` لمحاكاة عناصر التحكم الأصلية في المتصفح دون تسجيل الدخول. يقدّم الأمر نسخة الويب على 127.0.0.1 ولا يقبل `--cloud` أو `--remove`. يمكن التحقق من المظهر وميزات النظام باستخدام `app dev`.',
    'With `app preview --web`, open a trusted build from `crossbind cloud previews`. You need `snapshots:read` access. The build must work offline with `index.html` at the root. The CLI serves it from memory on a fresh local port. Omit `--host` and `--port`.':
        'يمكنك استخدام `app preview --web` لفتح نسخة موثوقة من قائمة `crossbind cloud previews`. يتطلب ذلك إذن `snapshots:read`. يجب أن تعمل النسخة دون اتصال وأن تضمّ `index.html` في المجلد الجذر. تتيح أداة سطر الأوامر النسخة من الذاكرة عبر منفذ محلي جديد. لا يُستخدم `--host` أو `--port` هنا.',
    'For `--snapshot`, supply both IDs or set `CROSSBIND_WORKSPACE` and `CROSSBIND_PROJECT`.':
        'يتطلب `--snapshot` تحديد المعرّفين أو ضبط `CROSSBIND_WORKSPACE` و`CROSSBIND_PROJECT`.',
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
    'Build the project that `crossbind build -p ios` or `-p android` wrote and open the app in the iOS Simulator, on an iPhone or iPad with `-a device`, or on the attached Android device, on its own page with no dev server. The page console appears in the terminal, and the command ends when the app ends.':
        'بناء المشروع الذي كتبه `crossbind build -p ios` أو `-p android` وفتح التطبيق في محاكي iOS، أو على جهاز iPhone أو iPad باستخدام `-a device`، أو على جهاز Android المتصل، بصفحته الخاصة ومن دون خادم تطوير. وتظهر وحدة التحكم الخاصة بالصفحة في الطرفية، وينتهي الأمر عند انتهاء التطبيق.',
    'Run `crossbind app preview` to open a preview in the crossbind app. Use `--cloud` for a cloud preview.':
        'يُشغَّل `crossbind app preview` لفتح معاينة في تطبيق crossbind. ويُستخدم `--cloud` للمعاينة السحابية.',
    'List the key types. Use `crossbind key create <name>` to generate a key.':
        'سرد أنواع المفاتيح. ويُستخدم `crossbind key create <name>` لتوليد مفتاح.',
    'Build, package and send files to the selected stores. List store names separated by commas. A store receives each group of files in one call with a single version.':
        'بناء الملفات وتحزيمها وإرسالها إلى المتاجر المختارة. وتُذكر أسماء المتاجر مفصولة بفواصل. ويتلقى المتجر كل مجموعة ملفات في استدعاء واحد بإصدار واحد.',
    'Release the pending version in the selected stores. A store must provide a release action. `crossbind release app-store` sends the newest TestFlight build to App Review. `crossbind release microsoft-store` sends the submission to certification.':
        'طرح الإصدار المعلّق في المتاجر المختارة. ويجب أن يوفّر المتجر إجراء طرح. ويرسل `crossbind release app-store` أحدث بناء في TestFlight إلى App Review. ويقدّم `crossbind release microsoft-store` الإرسال للاعتماد.',
    "Build and sign an update of the app's page for one platform. Installed apps get it from the `pageUrl` of `updater()`.":
        'يبني تحديثًا لصفحة التطبيق لمنصة واحدة ويوقّعه. تحصل عليه التطبيقات المثبّتة من `pageUrl` في `updater()`.',
    'Upload the updates that `updater build` made to the bucket that `uploadTo` of `updater()` names.':
        'يرفع التحديثات التي بناها `updater build` إلى الحاوية التي يذكرها `uploadTo` في `updater()`.',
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
    'Select the testing channel on upload: `edge`, `beta` or `candidate` in the Snap Store, `alpha`, `beta`, `rc` or one of your own in the Meta Horizon Store.':
        'اختيار قناة الاختبار عند الرفع: `edge` أو `beta` أو `candidate` في Snap Store، و`alpha` أو `beta` أو `rc` أو قناة خاصة بك في Meta Horizon Store.',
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
