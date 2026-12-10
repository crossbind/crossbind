// The guide's "Executables" page (src/guide/pages/executables.js) in Arabic, keyed by its English.
export default {
    Executables: 'الملفات التنفيذية',
    'Native executables, WASI commands, prebuilt command-line tools, and library archives in your own build.':
        'ملفات تنفيذية أصلية، وأوامر WASI، وأدوات سطر أوامر مبنية مسبقًا، وأرشيفات المكتبات في بنائك الخاص.',
    "For programs with no JavaScript host, crossbind links your `main()` and the libraries it uses into a native executable for macOS, Linux and Windows, or a WASI command for wasmtime. You can also run the command-line tools of {count} libraries straight from npm, or link the libraries' archives into a build of your own.":
        'للبرامج التي لا مضيف JavaScript لها، يربط crossbind الدالة `main()` لديك والمكتبات التي تستخدمها في ملف تنفيذي أصلي لأنظمة macOS و Linux و Windows، أو في أمر WASI لأداة wasmtime. ويمكنك أيضًا تشغيل أدوات سطر الأوامر لمكتبات عددها {count} مباشرةً من npm، أو ربط أرشيفات المكتبات في بناء خاص بك.',
    '`-e native` links the `main(int, char**)` in `src/native` into an executable. A library joins through its desktop packages, which `crossbind add -p` installs for the platforms you build:':
        'يربط `-e native` الدالة `main(int, char**)` في `src/native` في ملف تنفيذي. وتنضم المكتبة عبر حزم سطح المكتب الخاصة بها، التي يثبّتها `crossbind add -p` للمنصات التي تبنيها:',
    'Writes `dist/<name>.linux-<arch>`. Runs on glibc 2.28 or later and needs only libc, libm, libdl, libpthread and libgcc_s.':
        'يكتب `dist/<name>.linux-<arch>`. ويعمل على glibc 2.28 أو أحدث، ولا يحتاج إلا إلى libc و libm و libdl و libpthread و libgcc_s.',
    'Writes `dist/<name>.linuxmusl-<arch>`, fully static: it runs on any Linux, musl or glibc.':
        'يكتب `dist/<name>.linuxmusl-<arch>`، ثابتًا بالكامل: فيعمل على أي نظام Linux، مع musl أو glibc.',
    'Writes `dist/<name>.darwin-<arch>`. Runs on macOS 11 or later.':
        'يكتب `dist/<name>.darwin-<arch>`. ويعمل على macOS 11 أو أحدث.',
    'Writes `dist/<name>.win32-<arch>.exe`, with the C++ runtime linked in. Runs on Windows 10 or later.':
        'يكتب `dist/<name>.win32-<arch>.exe`، مع وقت تشغيل C++\u200e مربوطًا فيه. ويعمل على Windows 10 أو أحدث.',
    "`<arch>` is `arm64` or `x64`; a debug build adds `.debug` before the extension. `-p host` builds this machine's platform for both; `-p linux,linuxmusl,darwin,win32` builds all four. Linux and Windows executables build in Docker, macOS ones only on a Mac with Xcode's command line tools.":
        'قيمة `<arch>` هي `arm64` أو `x64`؛ ويضيف بناء debug اللاحقة `.debug` قبل الامتداد. ويبني `-p host` منصة هذا الجهاز للمعماريتين؛ ويبني `-p linux,linuxmusl,darwin,win32` المنصات الأربع. وتُبنى الملفات التنفيذية لنظامي Linux و Windows داخل Docker، أما ملفات macOS فلا تُبنى إلا على جهاز Mac عليه أدوات سطر الأوامر في Xcode.',
    "Your own archive links whole; a library's archive keeps only what `main` reaches.":
        'يُربط أرشيفك الخاص كاملًا؛ أما أرشيف المكتبة فلا يُبقى منه إلا ما تصل إليه `main`.',
    "A library's data, such as `GDAL_DATA` and `proj.db`, is copied to `dist/data`, but nothing points the executable at it: set `GDAL_DATA` and `PROJ_DATA` before running it.":
        'تُنسخ بيانات المكتبة، مثل `GDAL_DATA` و `proj.db`، إلى `dist/data`، لكن لا شيء يوجّه الملف التنفيذي إليها: لذا يُعيَّن `GDAL_DATA` و `PROJ_DATA` قبل تشغيله.',
    '`-e node,native` makes the addon and the executable from the same archives. A Rust package (`rust({ crate })`) makes no executable.':
        'يصنع `-e node,native` الإضافة والملف التنفيذي من الأرشيفات نفسها. ولا تصنع حزمة Rust (`rust({ crate })`) ملفًا تنفيذيًا.',
    "An executable also carries toolchain code: LLVM's C++ runtime on Linux and Windows, parts of the mingw-w64 runtime on Windows and musl's C library in the musl build. `npx crossbind licenses --platform <platform> -e native --notices` writes their notices with the packages'.":
        'ويحمل الملف التنفيذي أيضًا كودًا من سلسلة الأدوات: وقت تشغيل C++\u200e من LLVM على Linux و Windows، وأجزاء من وقت تشغيل mingw-w64 على Windows، ومكتبة C من musl في بناء musl. ويكتب `npx crossbind licenses --platform <platform> -e native --notices` إشعاراتها مع إشعارات الحزم.',
    'WASI commands': 'أوامر WASI',
    '`-p wasi -e wasi` builds the same kind of program into a `wasm32-wasip3` command, with no JavaScript. It runs on a WASI 0.3 runtime with Wasm 3.0 exceptions, such as wasmtime 47 or newer. Libraries link from their `-wasi` packages, which `crossbind add -p wasi` installs; the `-wasm` ones do not link here.':
        'يبني `-p wasi -e wasi` النوع نفسه من البرامج في أمر `wasm32-wasip3`، من دون JavaScript. ويعمل على بيئة تشغيل WASI 0.3 تدعم استثناءات Wasm 3.0، مثل wasmtime 47 أو أحدث. وتُربط المكتبات من حزم `-wasi` الخاصة بها، التي يثبّتها `crossbind add -p wasi`؛ ولا تُربط حزم `-wasm` هنا.',
    "The command and its dependencies' `data/` folder land in `paths.output`. The program sees only the folders you preopen with `--dir` and the variables you pass with `--env`; sockets work once granted with `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y`. [PROJ's page](/extensions/proj/#wasi-program) has the whole program, and every library page ends with one like it.":
        'يوضع الأمر ومجلد `data/` الخاص بتبعياته في `paths.output`. ولا يرى البرنامج إلا المجلدات التي تُفتح مسبقًا باستخدام `--dir` والمتغيرات الممرَّرة باستخدام `--env`؛ وتعمل المقابس (sockets) بعد منحها باستخدام `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y`. وتضم [صفحة PROJ](/extensions/proj/#wasi-program) البرنامج كاملًا، وتنتهي كل صفحة مكتبة ببرنامج مثله.',
    "curl's `-wasi` package speaks the protocols of the other platforms over `wasi:sockets`, with TLS from OpenSSL's and no CA path built in: pass `CURLOPT_CAINFO`. OpenSSL's package ships one, `ssl/certs/cacert.pem`.":
        'تتحدث حزمة `-wasi` الخاصة بمكتبة curl البروتوكولات نفسها المتاحة على المنصات الأخرى عبر `wasi:sockets`، مع TLS من حزمة OpenSSL ودون مسار مضمّن لشهادات CA: يُمرَّر `CURLOPT_CAINFO`. وتتضمن حزمة OpenSSL ملفًا كهذا: `ssl/certs/cacert.pem`.',
    'The build runs in the `web` Docker image, which ships the wasi-sdk. To build on the host instead, point crossbind at a wasi-sdk 34 or newer with the `wasm32-wasip3` sysroot:':
        'يعمل البناء في صورة Docker المسماة `web`، التي تحمل wasi-sdk. وللبناء على المضيف بدلًا من ذلك، يُوجَّه crossbind إلى wasi-sdk بالإصدار 34 أو أحدث مع sysroot الخاص بهدف `wasm32-wasip3`:',
    'Single-threaded: the WASI threads ABI is still in flux.':
        'أحادي سلسلة التنفيذ: فواجهة ABI لسلاسل التنفيذ في WASI لا تزال تتغير.',
    'No processes and no dynamic loading. What crossbind stubs out, such as the `dlopen` family, fails at run time instead of at instantiation.':
        'لا عمليات ولا تحميل ديناميكي. وما يستبدله crossbind بدوال وهمية (stubs)، مثل عائلة `dlopen`، يفشل وقت التشغيل بدلًا من وقت إنشاء المثيل.',
    'No Rust: there is no `wasm32-wasip3` Rust target yet.': 'لا Rust: إذ لا يوجد هدف Rust باسم `wasm32-wasip3` بعد.',
    'Prebuilt tools on npm': 'أدوات مبنية مسبقًا على npm',
    'Where an upstream project ships command-line tools, a `-standalone-wasi` package carries them prebuilt for `wasm32-wasip3`. Nothing compiles; wasmtime 47 or newer has to be on `PATH`:':
        'حيث يوفّر المشروع الأصلي أدوات سطر أوامر، تحملها حزمة `-standalone-wasi` مبنية مسبقًا لهدف `wasm32-wasip3`. ولا يُحوَّل أي شيء برمجيًا؛ لكن يجب أن يكون wasmtime 47 أو أحدث في `PATH`:',
    "Each tool installs as `<tool>-wasi`, so it never shadows a native one. It sees only the current folder, so paths must be inside it. The data a package needs (such as GDAL's and PROJ's data and OpenSSL's CA bundle) and network access come set up. To run a tool without installing it: `npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`.":
        'تُثبَّت كل أداة باسم `<tool>-wasi`، فلا تحجب أبدًا أداة أصلية. ولا ترى إلا المجلد الحالي، لذا يجب أن تكون المسارات داخله. وتأتي البيانات التي تحتاج إليها الحزمة (مثل بيانات GDAL و PROJ وحزمة شهادات CA في OpenSSL) والوصول إلى الشبكة مُعدّة مسبقًا. ولتشغيل أداة دون تثبيتها: `npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`.',
    Library: 'المكتبة',
    Commands: 'الأوامر',
    "A package's npm `license` field covers everything linked into it, and the package ships the license texts, an SBOM and a provenance record of its build.":
        'يغطي حقل `license` في npm للحزمة كل ما رُبط فيها، وتضم الحزمة نصوص التراخيص و SBOM وسجل مصدر (provenance) لبنائها.',
    'Your own command on npm': 'أمر خاص في npm',
    "A `main()` of your own becomes an npm command as the libraries' tools do: name it in the config's `bin` map and give the package an output of its own.":
        'تصبح الدالة `main()` الخاصة بك أمرًا في npm كما تفعل أدوات المكتبات: يُذكر اسمه في الخريطة `bin` في الإعدادات، وتُمنح الحزمة ناتجًا خاصًا بها.',
    'Install crossbind as a dependency, beside the libraries the config imports, since the command runs with them. `crossbind build -p wasi -e wasi -b release` then also writes `dist/prebuilt/wasi-wasm32-st-release/bin/wordfreq` with its `crossbind-bin.json`, and `bin/wordfreq-wasi.mjs`, which runs the command through `crossbind/wasi-run` as the `-standalone-wasi` packages do: it mounts the working folder and the data of the libraries the config depends on. Whoever installs the package needs wasmtime 47 or newer on `PATH`:':
        'يُثبَّت crossbind كتبعية، إلى جانب المكتبات التي تستوردها الإعدادات، لأن الأمر يعمل معها. وعندها يكتب `crossbind build -p wasi -e wasi -b release` أيضًا `dist/prebuilt/wasi-wasm32-st-release/bin/wordfreq` مع ملف `crossbind-bin.json` الخاص به، و `bin/wordfreq-wasi.mjs`، الذي يشغّل الأمر عبر `crossbind/wasi-run` كما تفعل حزم `-standalone-wasi`: إذ يركّب مجلد العمل وبيانات المكتبات التي تعتمد عليها الإعدادات. ويحتاج من يثبّتون الحزمة إلى wasmtime 47 أو أحدث في `PATH`:',
    "The map names one command, of `kind: 'binary'`, and it becomes `<tool>-wasi`.":
        "تسمّي الخريطة أمرًا واحدًا، من النوع `kind: 'binary'`، ويصبح `<tool>-wasi`.",
    "Beside the command the build writes the `sbom.cdx.json` and `THIRD-PARTY-LICENSES.md` of what it links, the libraries and the wasi-sdk runtime. Your `LICENSE` and `package.json`'s `license` stay yours.":
        'وبجوار الأمر، يكتب البناء `sbom.cdx.json` و `THIRD-PARTY-LICENSES.md` لما يربطه، أي المكتبات ووقت تشغيل wasi-sdk. ويبقى `LICENSE` الخاص بك والحقل `license` في `package.json` كما هما.',
    "The build stops, naming the line to add, when `paths.output` is the build folder or when `package.json`'s `bin` lacks the command; it never edits `package.json`.":
        'يتوقف البناء، ذاكرًا السطر الذي يجب إضافته، حين يكون `paths.output` هو مجلد البناء أو حين يفتقد الحقل `bin` في `package.json` الأمر؛ ولا يعدّل `package.json` أبدًا.',
    "`files` names `dist/prebuilt/*/bin/*`: the folder's own pattern, `dist/prebuilt/*/bin/`, packs none of its files.":
        'يذكر `files` النمط `dist/prebuilt/*/bin/*`: فنمط المجلد نفسه، `dist/prebuilt/*/bin/`، لا يحزم أيًّا من ملفاته.',
    'Prebuilt archives in your own build': 'الأرشيفات المبنية مسبقًا في بنائك الخاص',
    'Each desktop package, `@crossbind/extension-<name>-<platform>` for `darwin`, `linux`, `linuxmusl` and `win32`, ships one install tree per architecture that a C or C++ build of your own can link:':
        'تضم كل حزمة سطح مكتب، `@crossbind/extension-<name>-<platform>` من أجل `darwin` و `linux` و `linuxmusl` و `win32`، شجرة تثبيت واحدة لكل معمارية، يمكن لبناء C أو C++\u200e خاص بك أن يربطها:',
    'Built with': 'مبنية باستخدام',
    'Runs on': 'يعمل على',
    'clang 19 and a static libc++ 19, against Debian 10 packages':
        'clang 19 و libc++\u200e 19 ثابتة، على حزم Debian 10',
    'glibc 2.28 or later': 'glibc 2.28 أو أحدث',
    'clang 19 and a static libc++ 19, against Alpine packages': 'clang 19 و libc++\u200e 19 ثابتة، على حزم Alpine',
    'musl 1.2.5 or later': 'musl 1.2.5 أو أحدث',
    "Xcode's clang and the system libc++": 'clang من Xcode و libc++\u200e الخاصة بالنظام',
    'macOS 11 or later': 'macOS 11 أو أحدث',
    'llvm-mingw': 'llvm-mingw',
    'Windows 10 or later, through the Universal C Runtime': 'Windows 10 أو أحدث، عبر Universal C Runtime',
    "**pkg-config and CMake.** The pkg-config files work wherever the tree lands, but a package names its dependencies by library name only (`-lproj`), so put every dependency's `lib/pkgconfig` on `PKG_CONFIG_PATH` too. Where upstream installs CMake configs, point `CMAKE_PREFIX_PATH` at the tree.":
        '**pkg-config و CMake.** تعمل ملفات pkg-config أينما وُضعت الشجرة، لكن الحزمة لا تسمّي تبعياتها إلا باسم المكتبة (`-lproj`)، لذا يُضاف `lib/pkgconfig` لكل تبعية إلى `PKG_CONFIG_PATH` أيضًا. وحيث يثبّت المشروع الأصلي ملفات إعداد CMake، يُوجَّه `CMAKE_PREFIX_PATH` إلى الشجرة.',
    '**C++ means libc++.** A package with C++ code, or one that links such a package, needs clang with `-stdlib=libc++`, and libc++ 19 or later on Linux: GEOS, PROJ and Lerc, and what links them, such as libtiff, libgeotiff, SpatiaLite and GDAL. C packages such as zlib, zstd, SQLite and Expat link with any compiler.':
        '**C++\u200e يعني libc++\u200e.** تحتاج الحزمة التي فيها كود C++\u200e، أو التي تربط حزمة كهذه، إلى clang مع `-stdlib=libc++`، وإلى libc++\u200e 19 أو أحدث على Linux: مثل GEOS و PROJ و Lerc، وما يربطها، مثل libtiff و libgeotiff و SpatiaLite و GDAL. أما حزم C مثل zlib و zstd و SQLite و Expat فتُربط بأي محوّل برمجي.',
    '**Data has to be pointed at.** Set `GDAL_DATA` and `PROJ_DATA` to the `share/gdal` and `share/proj` directories of their packages; the path compiled into the archives belongs to the machine that built them.':
        '**يجب توجيه المكتبات إلى بياناتها.** يُعيَّن `GDAL_DATA` و `PROJ_DATA` إلى مجلدي `share/gdal` و `share/proj` في حزمتيهما؛ فالمسار المضمّن في الأرشيفات عند تحويلها برمجيًا يخص الجهاز الذي بناها.',
    '[examples/native-executable]({repo}/tree/main/examples/native-executable) is a complete program, a `main()` with a library linked in for every desktop platform, and `{create} -- my-tool Native Executable` scaffolds it.':
        'يضم [examples/native-executable]({repo}/tree/main/examples/native-executable) برنامجًا كاملًا، أي `main()` مع مكتبة مربوطة فيه لكل منصة سطح مكتب، وينشئه `{create} -- my-tool Native Executable`.',
    '[{name}]({href})': '[{name}]({href})',
    '{count} commands': 'عدد الأوامر: {count}',
    'Native executables': 'ملفات تنفيذية أصلية',
    Package: 'الحزمة',
    Platform: 'المنصة',
};
