// The reference's "Descriptor and roles" page (src/reference/pages/extension-api/descriptor.js) in Arabic, keyed by its English.
export default {
    'Extension descriptors': 'واصفات الملحقات',
    'Import the package root in the build config and call its default export.':
        'يُستورد جذر الحزمة في إعدادات البناء ويُستدعى تصديره الافتراضي.',
    'Import the package root in the build config and call its default export. The returned descriptor states what this extension supplies and which extensions it needs.':
        'يُستورد جذر الحزمة في إعدادات البناء ويُستدعى تصديره الافتراضي. ويذكر الواصف المُعاد ما يقدّمه هذا الملحق والملحقات التي يحتاجها.',
    'A native app part': 'جزء أصلي من التطبيق',
    'Stable extension name used in diagnostics, `without` and extension commands.':
        'اسم ثابت للملحق يُستخدم في التشخيص و `without` وأوامر الملحق.',
    'Absolute package folder for the extension’s files.': 'المسار المطلق لمجلد الحزمة الذي فيه ملفات الملحق.',
    'Other extensions this one brings. Declare the packages it imports as dependencies.':
        'الملحقات الأخرى التي يجلبها هذا الملحق. ويُعلن عن الحزم التي يستوردها كتبعيات.',
    'Platforms where the extension works.': 'المنصات التي يعمل عليها الملحق.',
    'Options received from the project.': 'الخيارات الواردة من المشروع.',
    'Contributions to a channel opened by another extension. An app opens `app:part`.':
        'المساهمات في قناة يفتحها ملحق آخر. ويفتح التطبيق القناة `app:part`.',
    '`contract` names the version of this API the extension is written for. This crossbind takes versions `13` to `15`. Name the oldest one that has everything the extension uses, so it builds with as many crossbind versions as it can.':
        'يحدّد `contract` إصدار هذه الواجهة الذي كُتب له الملحق. ويقبل crossbind هذا الإصدارات من `13` إلى `15`. ويُذكر أقدم إصدار يضم كل ما يستخدمه الملحق، ليُبنى مع أكبر عدد ممكن من إصدارات crossbind.',
    'The oldest version this crossbind takes.': 'أقدم إصدار يقبله crossbind هذا.',
    'Adds `usePage()` and `nativePart()` to the [native code](/reference/extension-api/native/), `assets`, `hybridManifests` and `window.hybrid` to the [Android part](/reference/extension-api/mobile/), `inStore` to [a part](/reference/extension-api/descriptor/#parts) and `output()` to [a command](/reference/extension-api/publishers/#commands).':
        'يضيف `usePage()` و `nativePart()` إلى [الشيفرة الأصلية](/reference/extension-api/native/)، و `assets` و `hybridManifests` و `window.hybrid` إلى [جزء Android](/reference/extension-api/mobile/)، و `inStore` إلى [الجزء](/reference/extension-api/descriptor/#parts)، و `output()` إلى [الأمر](/reference/extension-api/publishers/#commands).',
    'Adds `tv` and the Java class `BackHolder` to the [Android part](/reference/extension-api/mobile/), and `optIn: false` to [an output](/reference/extension-api/api/#the-api). The `install` of a [package source](/reference/extension-api/libraries/#package-sources) receives `libraries`, those the project links.':
        'يضيف `tv` وصنف Java المسمى `BackHolder` إلى [جزء Android](/reference/extension-api/mobile/)، و `optIn: false` إلى [المخرج](/reference/extension-api/api/#the-api). ويتلقى `install` في [مصدر الحزم](/reference/extension-api/libraries/#package-sources) القيمة `libraries`، وهي المكتبات التي يربطها المشروع.',
    'On any other version the build stops and says what to update: the extension or crossbind. An extension that also works with versions from before a breaking change lists them, as in `contract: [12, 13]`. To use a newer function only where the host has it, check `#if CROSSBIND_EXTENSION_CONTRACT >= 15` in C++ and `Extension.CONTRACT` in Java. [The contract](/guide/using-extensions/#contract) says which changes raise the version.':
        'عند أي إصدار آخر يتوقف البناء ويوضح ما ينبغي تحديثه: الملحق أو crossbind. والملحق الذي يعمل أيضًا مع إصدارات سابقة لتغيير كاسر يسردها، مثل `contract: [12, 13]`. ولاستخدام دالة أحدث فقط حيث يوفرها المضيف، يُفحص `#if CROSSBIND_EXTENSION_CONTRACT >= 15` في C++ و `Extension.CONTRACT` في Java. ويوضح قسم [العقد](/guide/using-extensions/#contract) التغييرات التي ترفع الإصدار.',
    'Parts and roles': 'الأجزاء والأدوار',
    'Set `roles` to the roles a part implements. If a part takes `tray` only on macOS, other platforms keep the host’s tray. Set `app:part.options` to a JSON value or return one from a function of `{ platform, app, project }`. The native entry reads it through `registry.options()`. A part that updates the app provides `update`. List third-party code in `bundled` so `crossbind licenses` can include it.':
        'يُعيَّن `roles` إلى الأدوار التي يطبّقها الجزء. وإذا أخذ الجزء الدور `tray` على macOS وحده، تحتفظ المنصات الأخرى بعلبة النظام الخاصة بالمضيف. ويُعيَّن `app:part.options` إلى قيمة JSON، أو تُعاد قيمة كهذه من دالة تأخذ `{ platform, app, project }`. وتقرؤها نقطة الدخول الأصلية عبر `registry.options()`. والجزء الذي يحدّث التطبيق يقدّم `update`. ويُدرج الكود من أطراف ثالثة في `bundled` كي يتمكن `crossbind licenses` من تضمينه.',
    'A build for a store that updates its apps itself leaves out an extension whose part has `update`. To have another part there instead, give it as `inStore` beside `update`.':
        'البناء المخصص لمتجر يحدّث تطبيقاته بنفسه يستبعد الملحق الذي في جزئه `update`. وليكون هناك جزء آخر بدلًا منه، قدّمه باسم `inStore` بجانب `update`.',
    'Put shared files under `sources` and platform-specific files under `macos`, `linux`, `windows`, `ios` or `android`. A platform may add `frameworks`, `libraries`, `plist`, `entitlements`, `manifest` and `maven` as appropriate. See [mobile parts](/reference/extension-api/mobile/), [native code](/reference/extension-api/native/) and [page requests](/reference/extension-api/page/).':
        'توضع الملفات المشتركة تحت `sources`، والملفات الخاصة بكل منصة تحت `macos` أو `linux` أو `windows` أو `ios` أو `android`. ويمكن للمنصة أن تضيف `frameworks` و `libraries` و `plist` و `entitlements` و `manifest` و `maven` بحسب الحاجة. وللتفاصيل: [الأجزاء على الأجهزة المحمولة](/reference/extension-api/mobile/) و [الكود الأصلي](/reference/extension-api/native/) و [طلبات الصفحة](/reference/extension-api/page/).',
    "On macOS and iOS, `localizedPlist` gives a text of the `plist` in the app’s other languages, as `{ tr: { NSLocalNetworkUsageDescription: '…' } }`. The build writes those of the languages `app({ languages })` lists.":
        "على macOS و iOS، يقدّم `localizedPlist` نصًا من `plist` بلغات التطبيق الأخرى، مثل `{ tr: { NSLocalNetworkUsageDescription: '…' } }`. ويكتب البناء نصوص اللغات التي يسردها `app({ languages })`.",
    'In `app:part`, use `ios.swiftPackages` for Swift products pinned to an exact version, `ios.xcodeSources` for Swift files compiled in the app target and `android.strings` for public identifiers in Android resources.':
        'في `app:part`، استخدم `ios.swiftPackages` لمنتجات Swift المثبّتة على إصدار محدد، و`ios.xcodeSources` لملفات Swift التي تُترجم ضمن هدف التطبيق، و`android.strings` للمعرّفات العامة في موارد Android.',
    'Other contributions': 'مساهمات أخرى',
    '[Archives, recipes and package sources](/reference/extension-api/libraries/).':
        '[الأرشيفات والوصفات ومصادر الحزم](/reference/extension-api/libraries/).',
    '[Source files and bindings](/reference/extension-api/languages/).':
        '[ملفات المصدر وطبقات الربط](/reference/extension-api/languages/).',
    '[Build and serve a page](/reference/extension-api/languages/#integrations).':
        '[بناء صفحة وخدمتها](/reference/extension-api/languages/#integrations).',
    'Describe a platform’s machines and toolchain.': 'وصف أجهزة المنصة وسلسلة أدواتها.',
    'Return one command as an array of strings for each step. The step supplies `image`, `argv`, `cwd`, `env`, `mounts`, `tools`, `secrets` (names only), `hasNetwork` and `isHeavy`. For package sources, `step.sourceRoot` gives a stable `{ host, container }` mount that covers the store and the work directory. A persistent runner can use it in place of the separate mounts. The runner decides how to mount tools and whether heavy jobs must take turns. The app extension requires `runner.usesDocker = true` for its local Docker image builds. It can read its own `settings`. These are omitted when serializing the step. A runner that transfers files sets `runner.transfersFiles = true` so package sources must declare the store folders to return. A runner that handles `step.cache` (the local directory and sccache variable names) sets `runner.supportsSccache = true`. An optional `runner.describe(settings, { exec, hasImage })` returns lines for `crossbind doctor`.':
        'يُعاد أمر واحد لكل خطوة، كمصفوفة من السلاسل النصية. وتقدّم الخطوة `image` و `argv` و `cwd` و `env` و `mounts` و `tools` و `secrets` (الأسماء فقط) و `hasNetwork` و `isHeavy`. ولمصادر الحزم، يعطي `step.sourceRoot` نقطة تركيب ثابتة `{ host, container }` تغطي المخزن ومجلد العمل، ويمكن للمشغّل الدائم استخدامها بدلًا من نقاط التركيب المنفصلة. ويقرر المشغّل كيفية تركيب الأدوات، وما إذا كان على المهام الثقيلة أن تتناوب. ويتطلب ملحق التطبيقات `runner.usesDocker = true` لعمليات بناء صور Docker المحلية الخاصة به. ويمكن للمشغّل قراءة `settings` الخاصة به، التي تُحذف عند سَلسَلة الخطوة. والمشغّل الذي ينقل الملفات يعيّن `runner.transfersFiles = true`، فيتعيّن على مصادر الحزم أن تعلن عن مجلدات المخزن التي يجب إعادتها. والمشغّل الذي يتعامل مع `step.cache` (المجلد المحلي وأسماء متغيرات sccache) يعيّن `runner.supportsSccache = true`. ويعيد `runner.describe(settings, { exec, hasImage })` الاختياري أسطرًا لأمر `crossbind doctor`.',
    '[Build files for selected targets](/reference/extension-api/api/).':
        '[بناء الملفات للأهداف المختارة](/reference/extension-api/api/).',
    '[Make a distribution file](/reference/extension-api/publishers/#installers).':
        '[صنع ملف توزيع](/reference/extension-api/publishers/#installers).',
    '[Send files or a project](/reference/extension-api/publishers/).':
        '[إرسال الملفات أو مشروع](/reference/extension-api/publishers/).',
    '[Add commands](/reference/extension-api/publishers/#commands) under the extension name.':
        '[إضافة أوامر](/reference/extension-api/publishers/#commands) تحت اسم الملحق.',
    'Declare settings the extension reads on this machine.': 'الإعلان عن الإعدادات التي يقرؤها الملحق على هذا الجهاز.',
    'Describe keys the project can manage with `crossbind key`.':
        'وصف المفاتيح التي يستطيع المشروع إدارتها عبر `crossbind key`.',
};
