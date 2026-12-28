// The godot extension's page, its README (extensions/godot/README.md), in Arabic, keyed by its English.
export default {
    godot: 'godot',
    "A Godot project's app, with its C++ as a GDExtension: Godot's editor exports it with the project's export preset, and crossbind hands it to its installers and stores.":
        'تطبيق مشروع Godot مع كود C++\u200e الخاص به على هيئة GDExtension: يصدّره محرّر Godot بإعداد التصدير المسبق للمشروع، ويسلّمه crossbind إلى مثبِّتاته ومتاجره.',
    npm: 'npm',
    Source: 'المصدر',
    Install: 'التثبيت',
    "After each install it puts a `.gdignore` in `node_modules`, so that Godot's editor, opened before the first build, does not import the packages' files or load a GDExtension it finds there. A build writes it too.":
        'بعد كل تثبيت يضع `.gdignore` في `node_modules`، حتى لا يستورد محرّر Godot، إذا فُتح قبل أول بناء، ملفات الحزم ولا يحمّل GDExtension يجده هناك. ويكتبه البناء أيضًا.',
    Use: 'الاستخدام',
    "The build exports with Godot's editor of this machine, of the project's Godot version and with its export templates: the one `crossbind config set GODOT /path/to/Godot.app` names, else `godot` on the PATH, else `/Applications/Godot.app`. It exports with the platform's only export preset; `godot({ presets: { macos: 'Name' } })` names one where there are more. Where nothing changed, nothing is exported again.":
        "يصدّر البناء بمحرّر Godot على هذا الجهاز، بإصدار Godot الخاص بالمشروع وبقوالب التصدير الخاصة به: المحرّر الذي يسمّيه `crossbind config set GODOT /path/to/Godot.app`، وإلا يُستخدم `godot` في PATH، وإلا يُستخدم `/Applications/Godot.app`. ويصدّر بإعداد التصدير المسبق الوحيد للمنصة؛ وحين يوجد أكثر من واحد يسمّي `godot({ presets: { macos: 'Name' } })` واحدًا منها. وحيث لم يتغير شيء، لا يُصدَّر شيء من جديد.",
    "`npx crossbind godot open -p android` installs the last build on the connected phone or headset, opens it and shows its log until the game ends. On a Quest the log also has the frame rate: as the game starts, and for each second with late frames. Ctrl+C ends the game too.":
        "يثبّت `npx crossbind godot open -p android` آخر بناء على الهاتف أو النظارة الموصولة، ويفتحه ويعرض سجلّه حتى تنتهي اللعبة. وعلى Quest يعرض السجلّ معدّل الإطارات أيضًا: عند بدء اللعبة، وفي كل ثانية تتأخر فيها إطارات. ويُنهي Ctrl+C اللعبة أيضًا.",
    "Before it exports, the build writes the project's `addons/crossbind`: crossbind's plugin and, for a game with C++, its libraries in `bin/`, which a `.gitignore` there keeps out of git. What crossbind sets over the preset, a build number and what a store asks of the app, the plugin gives Godot: commit its files and enable crossbind in Godot's Project > Project Settings > Plugins. Godot's editor turns off an enabled plugin that a clone lacks.":
        'قبل التصدير، يكتب البناء المجلد `addons/crossbind` في المشروع: مكوّن crossbind الإضافي، ومكتبات اللعبة التي فيها C++\u200e داخل `bin/`، ويُبقيها `.gitignore` هناك خارج git. وما يعيّنه crossbind فوق الإعداد المسبق، أي رقم البناء وما يطلبه المتجر من التطبيق، يعطيه المكوّن الإضافي إلى Godot: أودِع (commit) ملفاته في المستودع وفعّل crossbind في Project > Project Settings > Plugins في Godot. ويوقف محرّر Godot مكوّنًا إضافيًا مفعّلًا لا يوجد في نسخة مستنسخة.',
    "On Android the export makes what the preset names, an APK or an app bundle, and the bundle for a store that takes one, as [Google Play](/guide/google-play/) does. A bundle needs the Android build template and Use Gradle Build in the preset, or the stock template and `godot({ androidBundle: true })`. A release is signed with the key that Godot's preset or environment names, else with crossbind's [upload key](/guide/google-play/#upload-key).":
        "على Android ينتج التصدير ما يسمّيه الإعداد المسبق، ملف APK أو حزمة تطبيق، وينتج الحزمة للمتجر الذي يطلبها، مثل [Google Play](/guide/google-play/). تحتاج الحزمة إلى قالب بناء Android وخيار Use Gradle Build في الإعداد المسبق، أو إلى القالب القياسي و`godot({ androidBundle: true })`. ويُوقَّع الإصدار بالمفتاح الذي يسمّيه إعداد Godot المسبق أو بيئته، وإلا فبـ[مفتاح الرفع](/guide/google-play/#upload-key) الخاص بـ crossbind.",
    'C++': 'C++\u200e',
    "The project's C++ in `src/native`, or the folders `nativeDir` names, becomes a GDExtension, with godot-cpp of this package and the crossbind packages the project depends on. crossbind's entry calls the project's two functions at each level from `SCENE` up:":
        'يصبح كود C++\u200e الخاص بالمشروع في `src/native`، أو في المجلدات التي يسمّيها `nativeDir`، امتداد GDExtension، مع godot-cpp من هذه الحزمة وحزم crossbind التي يعتمد عليها المشروع. وتستدعي نقطة دخول crossbind الدالتين الخاصتين بالمشروع عند كل مستوى بدءًا من `SCENE`:',
    "`godot({ buildProfile: 'profile.json' })` compiles only the engine classes the project's C++ uses, with those they need, instead of all of them. The path is from the project's folder, and the file names the classes:":
        "يحوّل `godot({ buildProfile: 'profile.json' })` برمجيًا أصناف المحرك التي يستخدمها كود C++ في المشروع وما تحتاج إليه فقط، بدلًا من كل الأصناف. والمسار منسوب إلى مجلد المشروع، ويسمّي الملف هذه الأصناف:",
    "A Mac build compiles with this machine's CMake and Xcode, and godot-cpp generates its bindings with Python 3.4 or later. The project's Godot is 4.3 or later. While Godot's editor is open, a debug build reloads the library in it.":
        'يستخدم بناء Mac CMake و Xcode على هذا الجهاز، ويولّد godot-cpp طبقات الربط (binding) الخاصة به باستخدام Python 3.4 أو أحدث. وإصدار Godot للمشروع هو 4.3 أو أحدث. وما دام محرّر Godot مفتوحًا، يعيد بناء التصحيح تحميل المكتبة فيه.',
    Platforms: 'المنصات',
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        'راجع [خيارات التصدير في Godot](/reference/config/crossbind-config/#godot).',
};
