// The guide's "CLI" page (src/guide/pages/cli.js) in Arabic, keyed by its English.
export default {
    CLI: 'CLI',
    'Every crossbind command and its options.': 'كل أوامر crossbind وخياراتها.',
    'The `crossbind` command builds native code, builds and opens apps, and manages extensions, licenses, build containers and settings. Bundler plugins and React Native run `crossbind build` for you.':
        'يبني الأمر `crossbind` الكود الأصلي، ويبني التطبيقات ويفتحها، ويدير الملحقات والتراخيص وحاويات البناء والإعدادات. وتشغّل المكوّنات الإضافية لأدوات التجميع و React Native الأمر `crossbind build` تلقائيًا.',
    'Commands at a glance': 'الأوامر في لمحة',
    Command: 'الأمر',
    Does: 'ما يفعله',
    'compiles the project': 'يحوّل المشروع برمجيًا',
    'builds an app, opens it on the dev server, or makes the key pair for its updates':
        'يبني تطبيقًا، أو يفتحه على خادم التطوير، أو يصنع زوج المفاتيح لتحديثاته',
    'installs an extension and adds it to `crossbind.config.js`': 'يثبّت ملحقًا ويضيفه إلى `crossbind.config.js`',
    'lists the licenses of the native dependencies': 'يسرد تراخيص التبعيات الأصلية',
    'deletes the dependencies built from source': 'يحذف التبعيات المبنية من المصدر',
    'manages the toolchain containers': 'يدير حاويات سلسلة الأدوات',
    'starts, removes or scaffolds build runners': 'يبدأ مشغّلات البناء أو يزيلها أو ينشئ هيكلها',
    'checks this machine and the project for what a build needs':
        'يتحقق من أن هذا الجهاز والمشروع فيهما ما يحتاجه البناء',
    'your crossbind cloud account': 'حسابك في crossbind cloud',
    'the machine settings in `~/.crossbind/config.json`': 'إعدادات الجهاز في `~/.crossbind/config.json`',
    'Run it from a package script or with `npx crossbind`. `doctor`, `login`, `logout`, `usage`, `account`, `config` and `--version` (`-V`) work anywhere; the other commands need a project in the current folder. `--help` after a command lists its options. Set `DEBUG=1` to see the whole error of a failure.':
        'يُشغَّل من نص برمجي في الحزمة أو باستخدام `npx crossbind`. وتعمل `doctor` و `login` و `logout` و `usage` و `account` و `config` و `--version` (`-V`) في أي مكان؛ أما الأوامر الأخرى فتحتاج إلى مشروع في المجلد الحالي. ويسرد `--help` بعد الأمر خياراته. ولرؤية الخطأ الكامل لأي فشل، يُعيَّن `DEBUG=1`.',
    build: 'build',
    "`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, or `host` for this machine's desktop platform.":
        '`wasm` أو `wasi` أو `android` أو `ios` أو `darwin` أو `linux` أو `linuxmusl` أو `win32`، أو `host` لمنصة سطح المكتب في هذا الجهاز.',
    '`wasm`, `wasi`, `android` and `ios`; desktop platforms build only when named':
        '`wasm` و `wasi` و `android` و `ios`؛ ولا تُبنى منصات سطح المكتب إلا إذا ذُكرت',
    '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` or `x64`.':
        '`wasm32` أو `wasm64` أو `arm64-v8a` أو `x86_64` أو `iphoneos` أو `iphonesimulator` أو `arm64` أو `x64`.',
    'every arch but `wasm64`': 'كل المعماريات عدا `wasm64`',
    '`st` (single-threaded) or `mt` (multithreaded).': '`st` (أحادي سلسلة التنفيذ) أو `mt` (متعدد سلاسل التنفيذ).',
    both: 'كلاهما',
    '`release` or `debug`.': '`release` أو `debug`.',
    'The binaries to make: `browser`, `edge`, `node`, `native`, `wasi`, `http` or `app`. See below.':
        'الملفات الثنائية المطلوب صنعها: `browser` أو `edge` أو `node` أو `native` أو `wasi` أو `http` أو `app`. والتفاصيل أدناه.',
    '`target.runtimeEnv` from `crossbind.config.js`; without it, only the archives':
        '`target.runtimeEnv` من `crossbind.config.js`؛ ودونه، الأرشيفات فقط',
    'Builds `all` dependencies, or the ones named (comma-separated), from source into `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` does the same.':
        'يبني كل التبعيات (`all`)، أو المذكورة منها (مفصولة بفواصل)، من المصدر في `.crossbind/deps/`. ويفعل `CROSSBIND_REBUILD_DEPS` الشيء نفسه.',
    'the prebuilt dependencies': 'التبعيات المبنية مسبقًا',
    "Also binds what the app's JavaScript imports into a `browser` module and writes `browser/imports.json`, for a page that resolves its imports itself, as the playground does. With a bundler, the plugin does this.":
        'ويتيح أيضًا في JavaScript ما يستورده كود JavaScript في التطبيق ضمن وحدة `browser` ويكتب `browser/imports.json`، لصفحة تحل استيراداتها بنفسها، كما يفعل الـ playground. ومع أداة التجميع، تتولى الإضافة (plugin) ذلك.',
    'a `browser` module binds only the headers in `paths.native`':
        'لا تتيح وحدة `browser` إلا ملفات الرأس في `paths.native`',
    'A list option takes commas or repeats: `-p darwin,linux` or `-p darwin -p linux`. Not every combination exists: `android`, `ios` and the desktop platforms build `mt` only, `wasi` and `edge` are single-threaded, and `ios` and `darwin` build only on a Mac (elsewhere they are skipped).':
        'يقبل الخيار الذي يأخذ قائمة فواصل أو تكرارًا: `-p darwin,linux` أو `-p darwin -p linux`. وليست كل التركيبات موجودة: فلا تُبنى `android` و `ios` ومنصات سطح المكتب إلا `mt`، و `wasi` و `edge` أحادية سلسلة التنفيذ، ولا تُبنى `ios` و `darwin` إلا على جهاز Mac (وفي غيره تُتخطى).',
    'What `-e` makes on each platform:': 'ما يصنعه `-e` على كل منصة:',
    'On `wasm`: `browser`, `edge` and `node` each make a module and its loader.':
        'على `wasm`: يصنع كل من `browser` و `edge` و `node` وحدة وأداة تحميلها.',
    'On a desktop platform: `node` makes a Node-API addon, `native` an executable.':
        'على منصة سطح مكتب: يصنع `node` إضافة Node-API، ويصنع `native` ملفًا تنفيذيًا.',
    'On `wasi`: `wasi` makes a command, `http` a wasi:http component.':
        'على `wasi`: يصنع `wasi` أمرًا، ويصنع `http` مكوّن wasi:http.',
    'On any app platform: `app` makes the app without its page, which `app build` adds. That is the app itself on `darwin`, `linux` and `win32`, and an Xcode or Gradle project on `ios` and `android`.':
        'على أي منصة تطبيقات: يصنع `app` التطبيق دون صفحته، التي يضيفها `app build`. وهذا هو التطبيق نفسه على `darwin` و `linux` و `win32`، ومشروع Xcode أو Gradle على `ios` و `android`.',
    'Android and iOS take no other value: React Native links their archives.':
        'لا يقبل Android و iOS أي قيمة أخرى: إذ يربط React Native أرشيفاتهما.',
    'More in [Browser](/guide/browser/), [Node.js](/guide/node/) and [Executables](/guide/executables/).':
        'والمزيد في [المتصفح](/guide/browser/) و [Node.js](/guide/node/) و[الملفات التنفيذية](/guide/executables/).',
    '**What it touches:**': '**ما يمسّه:**',
    'Each step runs in a container of the pinned toolchain image, or where [Remote builds](/guide/remote-builds/) sends it. `ios` and `darwin` compile with Xcode on the Mac.':
        'تعمل كل خطوة في حاوية من صورة سلسلة الأدوات المثبَّتة الإصدار، أو حيث ترسلها [عمليات البناء البعيدة](/guide/remote-builds/). وتُحوَّل `ios` و `darwin` برمجيًا باستخدام Xcode على جهاز Mac.',
    'It writes the cache in `.crossbind/`, the output folder (`paths.output`, by default `.crossbind/build`) and shared caches in `~/.crossbind/cache/`, which can be deleted whenever no build runs; a `DOCKER_EXEC` container is made again after.':
        'يكتب ذاكرة التخزين المؤقت في `.crossbind/`، ومجلد الناتج (`paths.output`، وافتراضيًا `.crossbind/build`)، وذاكرات التخزين المؤقت المشتركة في `~/.crossbind/cache/`، التي يمكن حذفها متى لم يكن هناك بناء قيد التشغيل؛ وتُنشأ حاوية `DOCKER_EXEC` من جديد بعد ذلك.',
    'A project with Conan packages or crates gets `conan.lock` and `crossbind.cargo.lock` next to its config.':
        'ويحصل المشروع الذي يستخدم حزم Conan أو حزم crate على `conan.lock` و `crossbind.cargo.lock` بجوار إعداداته.',
    'It downloads the crates, Conan packages and sources a build needs.':
        'وينزّل حزم crate وحزم Conan والمصادر التي يحتاج إليها البناء.',
    app: 'app',
    'Opens the app on the dev server. Editing the page reloads it; editing native code rebuilds the host and opens the app again.':
        'يفتح التطبيق على خادم التطوير. وتعديل الصفحة يعيد تحميلها؛ أما تعديل الكود الأصلي فيعيد بناء المضيف ويفتح التطبيق من جديد.',
    'Opens an iOS app on the connected iPhone or iPad, or the one named, instead of the Simulator.':
        'يفتح تطبيق iOS على جهاز iPhone أو iPad المتصل، أو على الجهاز المذكور، بدلًا من Simulator.',
    'Builds the page and the host and writes the app to `dist/`.': 'يبني الصفحة والمضيف ويكتب التطبيق في `dist/`.',
    "Says which keys sign the app and where each is kept. `app key upload` makes this machine's upload key for Google Play; `app key updater` prints a new key pair for a desktop app's updates: the public key for `updater({ publicKey })`, the private key for `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built.":
        'يبيّن المفاتيح التي توقّع التطبيق ومكان حفظ كل منها. ويصنع `app key upload` مفتاح الرفع لهذا الجهاز من أجل Google Play؛ ويطبع `app key updater` زوج مفاتيح جديدًا لتحديثات تطبيق سطح المكتب: المفتاح العام من أجل `updater({ publicKey })`، والمفتاح الخاص من أجل `CROSSBIND_UPDATER_PRIVATE_KEY` حيث يُبنى التطبيق.',
    "`app` runs the project's tool, with `crossbind()` in its config: Vite, Rsbuild, Rspack, webpack, Next.js, Rollup or Rolldown, or the command `app({ build })` names in `crossbind.config.js`, as an esbuild or Bun script. `-p` is `macos`, `linux`, `windows`, `ios` or `android`; without it, crossbind takes `CROSSBIND_APP_PLATFORM`, else this machine's desktop platform. The tool's own options, such as `--port` or `--mode`, pass through to it.":
        'يشغّل `app` أداة المشروع، مع `crossbind()` في إعداداتها: Vite أو Rsbuild أو Rspack أو webpack أو Next.js أو Rollup أو Rolldown، أو الأمر الذي يحدده `app({ build })` في `crossbind.config.js`، كنص برمجي لأداة esbuild أو Bun. وقيمة `-p` هي `macos` أو `linux` أو `windows` أو `ios` أو `android`؛ ودونه، يأخذ crossbind القيمة `CROSSBIND_APP_PLATFORM`، وإلا فمنصة سطح المكتب في هذا الجهاز. وتُمرَّر خيارات الأداة نفسها، مثل `--port` أو `--mode`، إليها.',
    "What each platform's build writes is listed in [Apps](/guide/apps/#develop). `app build -p android` signs with this machine's debug key, or with the upload key `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS` and `CROSSBIND_ANDROID_KEYSTORE_PASSWORD` name, and then also writes `dist/<name>-android.aab`, the bundle Google Play takes.":
        'ما يكتبه بناء كل منصة مدرج في [التطبيقات](/guide/apps/#develop). ويوقّع `app build -p android` بمفتاح التصحيح (debug) في هذا الجهاز، أو بمفتاح الرفع الذي تحدده `CROSSBIND_ANDROID_KEYSTORE` و `CROSSBIND_ANDROID_KEY_ALIAS` و `CROSSBIND_ANDROID_KEYSTORE_PASSWORD`، وعندها يكتب أيضًا `dist/<name>-android.aab`، وهي الحزمة التي يقبلها Google Play.',
    "**What it touches:** Linux, Windows and Android apps build in the pinned Docker images, so they need `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`. Android's Gradle caches stay in `~/.crossbind/cache/android/` and its debug key in `~/.crossbind/android/`. An Android app opens through this machine's `adb`, which crossbind does not install. With `--device`, Xcode signs the app for its team with an account Xcode is signed in to, and registers the device with that team.":
        '**ما يمسّه:** تُبنى تطبيقات Linux و Windows و Android في صور Docker المثبَّتة الإصدار، لذا تحتاج إلى `RUNNER=DOCKER_RUN` أو `DOCKER_EXEC`. وتبقى ذاكرات Gradle المؤقتة لنظام Android في `~/.crossbind/cache/android/` ومفتاح التصحيح في `~/.crossbind/android/`. ويُفتح تطبيق Android عبر `adb` في هذا الجهاز، الذي لا يثبّته crossbind. ومع `--device`، يوقّع Xcode التطبيق لفريقه بحساب مسجّل الدخول به في Xcode، ويسجّل الجهاز لدى ذلك الفريق.',
    add: 'add',
    "Installs an extension package (a name, `name@version` or a path) with your project's package manager and adds it to `extensions` in `crossbind.config.js`. A library comes with its packages for the platforms the project builds, or those `-p` names. Running it again for the same package changes nothing. On Windows, the name or path cannot hold spaces, quotes or other characters the shell reads.":
        'يثبّت حزمة ملحق (اسمًا أو `name@version` أو مسارًا) بمدير حزم مشروعك ويضيفها إلى `extensions` في `crossbind.config.js`. وتأتي المكتبة مع حزمها للمنصات التي يبنيها المشروع، أو التي يسمّيها `-p`. وتشغيله مرة أخرى للحزمة نفسها لا يغيّر شيئًا. وفي Windows، لا يمكن أن يحتوي الاسم أو المسار على مسافات أو علامات اقتباس أو أحرف أخرى تقرؤها الصدفة.',
    licenses: 'licenses',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        'يطبع كل تبعية أصلية مضمّنة مع ترخيص SPDX الخاص بها وإصدارها الأصلي وعنوان URL لمصدرها، ويعلّم تراخيص الحقوق المتروكة (copyleft) بالعلامة `!`. ولا يكتب ملفًا إلا إذا طلبه خيار.',
    'Writes a third-party notices file in Markdown.': 'يكتب ملف إشعارات الجهات الخارجية بصيغة Markdown.',
    'Writes a CycloneDX SBOM.': 'يكتب SBOM بصيغة CycloneDX.',
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json`، أو المسار في `crossbind.provenance.sbom` الخاص بالحزمة',
    'Writes the list with each license text.': 'يكتب القائمة مع نص كل ترخيص.',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        'ينتهي برمز غير الصفر حين يكون حقل الترخيص مفقودًا أو غير صالح وفق SPDX. ومع `-e`، أيضًا حين يفتقر الملف الثنائي إلى إشعار يطلبه ترخيص وقت تشغيل مضمّن.',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        'يضيف ما يربطه الملف الثنائي لتلك المنصة ربطًا ثابتًا خارج مخطط الحزم: النسخ المضمّنة (vendored) ووقت تشغيل سلسلة الأدوات.',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        'يضيف وقت تشغيل crossbind الذي تضمّنه إضافة `--platform` عند تحويلها برمجيًا؛ ودون `--platform`، الذي تضمّنه أداة تحميلها.',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        'يضيف ما يحمله التطبيق إلى جانب حزمه: وقت تشغيل crossbind، و Hermes، و `jsi.cpp` من JSI، و webview/webview، للتطبيق الذي يحدده `--platform`.',
    "Adds musl's libc, which a static musl executable links.":
        'يضيف libc الخاصة بمكتبة musl، التي يربطها الملف التنفيذي الثابت المبني على musl.',
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        'مع `-e node`: يكتب `LICENSE` و `sbom.cdx.json` لحزمة Node-API، وحقل الترخيص في `package.json` الخاص بها.',
    'clean-deps': 'clean-deps',
    '`crossbind clean-deps [names...]` deletes the dependencies `--rebuild-deps` built from source (`.crossbind/deps/`), or only the ones named. The next build uses their prebuilt archives again.':
        'يحذف `crossbind clean-deps [names...]` التبعيات التي بناها `--rebuild-deps` من المصدر (`.crossbind/deps/`)، أو المذكورة منها فقط. ويستخدم البناء التالي أرشيفاتها المبنية مسبقًا من جديد.',
    docker: 'docker',
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        'حاوية واحدة لكل صورة سلسلة أدوات ومشروع. وقيمة `[image]` هي `web` (الافتراضية) أو `android` أو `android-app` أو `linux` أو `windows`.',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in':
        'ينشئ الحاوية طويلة العمر التي يشغّل فيها `RUNNER=DOCKER_EXEC` الخطوات',
    'starts it': 'يبدؤها',
    'stops it': 'يوقفها',
    'removes it': 'يزيلها',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        'يشغّل برنامجًا واحدًا في صورة web كما تفعل خطوة البناء، في `.crossbind/build`',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        'لا يحتاج الافتراضي، `RUNNER=DOCKER_RUN`، إلى أي من هذه: إذ يبدأ حاوية جديدة من الصورة المثبَّتة الإصدار لكل خطوة.',
    runner: 'runner',
    'Starts `crossbind-local-runner-<role>` in the local Docker and prints the commands that point builds at it.':
        'يبدأ `crossbind-local-runner-<role>` في Docker المحلي ويطبع الأوامر التي توجّه عمليات البناء إليه.',
    'Stops and removes that container.': 'يوقف تلك الحاوية ويزيلها.',
    'Writes a deploy folder for `fly`, `cloudflare`, `cloudrun` or `azure` and prints its steps with a new token. It starts nothing.':
        'يكتب مجلد نشر من أجل `fly` أو `cloudflare` أو `cloudrun` أو `azure`، ويطبع خطواته مع رمز مميز جديد. ولا يبدأ أي شيء.',
    'Their options:': 'خياراتها:',
    'The toolchain the runner has: `web`, `android`, `linux` or `windows`. Every runner command takes it.':
        'سلسلة الأدوات الموجودة في المشغّل: `web` أو `android` أو `linux` أو `windows`. ويقبله كل أمر من أوامر runner.',
    '`start`: the port it listens on.': '`start`: المنفذ الذي يستمع إليه.',
    '8787 to 8790, by role': 'من 8787 إلى 8790، حسب الدور',
    '`start`: the address it listens on.': '`start`: العنوان الذي يستمع إليه.',
    '`start`: the token builds send to it.': '`start`: الرمز المميز الذي ترسله عمليات البناء إليه.',
    '`$CROSSBIND_RUNNER_TOKEN`, else a new one': '`$CROSSBIND_RUNNER_TOKEN`، وإلا فرمز جديد',
    '`init`: the folder to write.': '`init`: المجلد المطلوب كتابته.',
    '`init` for `cloudflare` only: 1 to 4 vCPUs.': '`init` من أجل `cloudflare` فقط: من 1 إلى 4 وحدات vCPU.',
    'How builds use a runner: [Remote builds](/guide/remote-builds/#own-runner).':
        'كيف تستخدم عمليات البناء مشغّلًا: [عمليات البناء البعيدة](/guide/remote-builds/#own-runner).',
    doctor: 'doctor',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        'يتحقق من أن هذا الجهاز والمشروع في المجلد الحالي فيهما ما تحتاجه عمليات البناء في crossbind: Node، و Docker أو مشغّلات `RUNNER=REMOTE`، وعلى Mac كلٌّ من Xcode و CMake و `@crossbind/bridge-tools`، وهل تُحمَّل إعدادات المشروع وملحقاته، وفي التطبيق أداته و `adb` وما يحتاجه كل مثبِّت. ويمكن للملحق أن يضيف فحوصًا خاصة به؛ فمثلًا يتحقق `@crossbind/extension-conan` من الأمر `conan` في `PATH`.',
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        'يطبع كل فحص سطرًا: `✓` عند النجاح، و `!` للتحذير الذي يوقف بعض عمليات البناء، و `✗` للمشكلة التي توقف البناء، مع ما ينبغي فعله. وينتهي برمز 1 عند وجود مشكلة. ولا يسأل عن شيء ولا يغيّر شيئًا، لذا يمكن تشغيله في CI أيضًا؛ وخارج المشروع لا يتحقق إلا من الجهاز. ولمعرفة ما تحتاجه المتاجر والمفاتيح التي توقّع التطبيق، شغّل `crossbind app store` و `crossbind app key`.',
    'login, logout, usage, account': 'login و logout و usage و account',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        'يسجّل الدخول إلى crossbind cloud: يُدخل الرمز المطبوع في crossbind.dev/device، بعد تسجيل الدخول هناك عبر Apple أو Google أو GitHub، ثم يُكتب الرقم الذي تعرضه الصفحة، لذا يحتاج إلى طرفية. ويُحفظ الرمز المميز في `~/.crossbind/credentials.json`.',
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        'ينسى الرمز المميز لهذا الجهاز ويلغيه. ويلغي `--all` الرموز المميزة لكل جهاز مسجّل الدخول إلى الحساب.',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        'وقت البناء السحابي لهذا الشهر حسب الصورة وما تبقى منه، وعدد عمليات التحويل البرمجي المتبقية اليوم في حقل التجارب.',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        'يحذف الحساب ويسجّل خروج كل جهاز. ودون `--yes` لا يحذف شيئًا.',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        'تتصل هذه الأوامر بعنوان `CLOUD_URL`: وهو `https://api.crossbind.dev` ما لم يحدد `~/.crossbind/config.json` أو `CROSSBIND_CLOUD_URL` عنوانًا آخر. والحدود، وما تحتفظ به السحابة: [عمليات البناء البعيدة](/guide/remote-builds/#cloud).',
    config: 'config',
    'Prints the value and default of `<key>` and of every key whose name contains it.':
        'يطبع قيمة `<key>` وقيمته الافتراضية، وقيمة كل مفتاح يحتوي اسمه عليه.',
    'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.':
        'يعيّن مفتاحًا في `~/.crossbind/config.json`. ويُرفض المفتاح غير المعروف.',
    'Removes a key, so its default applies again.': 'يزيل مفتاحًا، فتُطبَّق قيمته الافتراضية من جديد.',
    "Prints the machine settings (`system`, the default). `all` adds the project's resolved configuration and `project` prints only that, so both need a project.":
        'يطبع إعدادات الجهاز (`system`، الافتراضي). ويضيف `all` إعدادات المشروع المحلولة، ولا يطبع `project` إلا هي، لذا يحتاج الاثنان إلى مشروع.',
    'Lists every key with its description and default.': 'يسرد كل مفتاح مع وصفه وقيمته الافتراضية.',
    'The keys:': 'المفاتيح:',
    'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.':
        'مكان تشغيل خطوات سلسلة الأدوات: `DOCKER_RUN` أو `DOCKER_EXEC` أو `LOCAL` أو `REMOTE`. متغير البيئة: `CROSSBIND_RUNNER`.',
    'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.':
        'عناوين المشغّلات من أجل `RUNNER=REMOTE`. متغيرات البيئة: الأسماء نفسها مع البادئة `CROSSBIND_`.',
    'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.':
        'خدمة crossbind cloud التي تستخدمها أوامر الحساب وعمليات البناء السحابية. متغير البيئة: `CROSSBIND_CLOUD_URL`.',
    'The Xcode development team iOS builds sign with.': 'فريق التطوير في Xcode الذي توقّع به عمليات بناء iOS.',
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        'wasi-sdk محلي، بالإصدار 34 أو أحدث، لعمليات بناء WASI مع `RUNNER=LOCAL`. متغير البيئة: `CROSSBIND_WASI_SDK_PATH`.',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        'بادئة سجل تُسحب منها الصور المثبَّتة الإصدار؛ وتبقى قيمة التجزئة (digest) للإصدار كما هي. متغير البيئة: `CROSSBIND_REGISTRY_MIRROR`.',
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        'صورة تُستخدم بدلًا من الصورة المثبَّتة الإصدار. ودون قيمة التجزئة للإصدار، لا تعود عمليات البناء قابلة لإعادة الإنتاج. متغيرات البيئة: `CROSSBIND_IMAGE_WEB` وما شابهه.',
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        'الرموز المميزة للمشغّلات ليست مفاتيح: إذ لا يأتي `CROSSBIND_TOKEN` و `CROSSBIND_TOKEN_<IMAGE>` إلا من البيئة.',
    'npm create crossbind': 'npm create crossbind',
    'A separate package, `create-crossbind`, scaffolds a project from a template. It asks for a name, a folder and a template, and arguments answer in order: `<dir> <group> <framework|variant> [<variant>]`. The groups are Web, Mobile, Desktop, Backend, Cloud, Native, Library and Extension; `-- --help` lists every template. It writes the folder and prints the next steps; it installs nothing.':
        'تنشئ حزمة منفصلة، `create-crossbind`، مشروعًا من قالب. وتسأل عن اسم ومجلد وقالب، وتجيب الوسائط عن الأسئلة بالترتيب: `<dir> <group> <framework|variant> [<variant>]`. والمجموعات هي Web و Mobile و Desktop و Backend و Cloud و Native و Library و Extension؛ ويسرد `-- --help` كل القوالب. وتكتب المجلد وتطبع الخطوات التالية؛ ولا تثبّت أي شيء.',
};
