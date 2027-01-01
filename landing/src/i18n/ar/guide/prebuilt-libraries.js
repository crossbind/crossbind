// The guide's "Prebuilt libraries" page (src/guide/pages/prebuilt-libraries.js) in Arabic, keyed by its English.
export default {
    'Prebuilt libraries': 'المكتبات المبنية مسبقًا',
    'Use a prebuilt C or C++ library from npm: add it, import its headers.':
        'استخدام مكتبة C أو C++\u200e مبنية مسبقًا من npm: إضافتها، واستيراد ملفات الرأس الخاصة بها.',
    "17 native libraries are published as prebuilt npm packages: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF and more. `crossbind add` installs one with its package for each platform you build and lists it in `crossbind.config.js`; then import the library's own headers.":
        'تُنشر 17 مكتبة أصلية كحزم npm مبنية مسبقًا: GDAL و OpenSSL و SQLite و GEOS و PROJ و libTIFF وغيرها. ويثبّت `crossbind add` إحداها مع حزمتها لكل منصة تبنيها ويدرجها في `crossbind.config.js`؛ ثم تُستورد ملفات الرأس الخاصة بالمكتبة نفسها.',
    'Add, import': 'الإضافة والاستيراد',
    '`crossbind add` installs the library with its packages for the platforms the project builds, the web, Android and iOS unless `-p` names others, and lists it in `extensions`. Your build compiles only the bindings for the headers you import, and links the prebuilt library.':
        'يثبّت `crossbind add` المكتبة مع حزمها للمنصات التي يبنيها المشروع، أي الويب و Android و iOS ما لم يسمِّ `-p` غيرها، ويدرجها في `extensions`. ولا يترجم بناؤك إلا طبقات الربط لملفات الرأس التي تستوردها، ويربط المكتبة المبنية مسبقًا.',
    "The path after `@crossbind/extension-gdal/` is relative to the library's include folder: `@crossbind/extension-gdal/gdal.h` is GDAL's own `gdal.h`. Only what you import binds; see [what a library header binds](/guide/cpp/#imports).":
        'المسار بعد `@crossbind/extension-gdal/` نسبي إلى مجلد التضمين (include) في المكتبة: فالملف `@crossbind/extension-gdal/gdal.h` هو `gdal.h` الخاص بمكتبة GDAL نفسها. ولا يُتاح إلا ما يُستورد؛ والتفاصيل في [ما يتيحه ملف رأس المكتبة](/guide/cpp/#imports).',
    'Meta package and platform variants': 'الحزمة الجامعة ومتغيّرات المنصات',
    'Each library is a family. The meta package, `@crossbind/extension-gdal`, holds the recipe and the license metadata, gives the name you import headers by and is what your config lists; every platform package depends on it. Each build links the platform package of its target: `-p` installs those of other platforms, and a build for a platform whose package is missing stops, naming it.':
        'كل مكتبة عائلة. فالحزمة الوصفية، `@crossbind/extension-gdal`، تحمل الوصفة وبيانات تعريف الترخيص، وتعطي الاسم الذي تستورد به ملفات الرأس، وهي ما يدرجه إعدادك؛ وتعتمد عليها كل حزمة منصة. ويربط كل بناء حزمة المنصة الخاصة بهدفه: يثبّت `-p` حزم المنصات الأخرى، ويتوقف البناء لمنصة تنقصها حزمتها ذاكرًا اسمها.',
    'The recipe, the license metadata, the header name and what your config lists. Installed with every variant.':
        'الوصفة، وبيانات تعريف الترخيص، واسم ملفات الرأس، وما يدرجه إعدادك. تُثبَّت مع كل متغيّر.',
    'wasm32 libraries, `st` and `mt`, for the browser, Node.js and edge.':
        'مكتبات wasm32، بنوعي `st` و `mt`، للمتصفح و Node.js والحافة.',
    'arm64-v8a and x86_64 libraries, and armeabi-v7a ones for TVs, for [Apps](/guide/apps/) and [React Native](/guide/react-native/).':
        'مكتبات arm64-v8a و x86_64، ومكتبات armeabi-v7a لأجهزة التلفاز، من أجل [التطبيقات](/guide/apps/) وتطبيقات [React Native](/guide/react-native/).',
    'Device and simulator libraries, for [Apps](/guide/apps/) and [React Native](/guide/react-native/).':
        'مكتبات الجهاز والمحاكي، من أجل [التطبيقات](/guide/apps/) وتطبيقات [React Native](/guide/react-native/).',
    'arm64 and x64 libraries, for [Apps](/guide/apps/) (all but `-linuxmusl`), [Node.js addons](/guide/node/#addon), [Electron](/guide/electron/) and [native executables](/guide/executables/#native).':
        'مكتبات arm64 و x64، من أجل [التطبيقات](/guide/apps/) (عدا `-linuxmusl`) و [إضافات Node.js](/guide/node/#addon) و [Electron](/guide/electron/) و [الملفات التنفيذية الأصلية](/guide/executables/#native).',
    '`wasm32-wasip3` libraries, for [WASI](/guide/executables/#wasi) commands and components.':
        'مكتبات `wasm32-wasip3`، لأوامر [WASI](/guide/executables/#wasi) ومكوّناته.',
    'Prebuilt Node-API addons: Node.js with nothing to build.':
        'إضافات Node-API مبنية مسبقًا: Node.js دون بناء أي شيء.',
    'The upstream command-line tools, as npm commands that run on wasmtime.':
        'أدوات سطر الأوامر من المشروع الأصلي، كأوامر npm تعمل على wasmtime.',
    Licenses: 'التراخيص',
    "A library's npm `license` field is its upstream license, and each platform package ships its license text as `LICENSE` (GDAL's also those of the libraries it compiles in, in `dist/licenses/`). Packages carry no notices file or SBOM: write them for what your build links with `crossbind licenses --notices --sbom`, which also flags copyleft licenses such as the LGPL of GEOS and libiconv ([CLI](/reference/cli/licenses/)).":
        'حقل `license` في npm للمكتبة هو ترخيص مشروعها الأصلي، وتضم كل حزمة منصة نص ترخيصها في `LICENSE` (وتضم حزمة GDAL أيضًا تراخيص المكتبات المضمّنة فيها، في `dist/licenses/`). ولا تحمل الحزم ملف إشعارات ولا SBOM: ويُكتبان لما يربطه بناؤك باستخدام `crossbind licenses --notices --sbom`، الذي ينبّه أيضًا إلى تراخيص الحقوق المتروكة (copyleft) مثل ترخيص LGPL لمكتبتي GEOS و libiconv ([CLI](/reference/cli/licenses/)).',
    'Your own library can ship the same way: see [Publishing packages](/guide/publishing-a-library/).':
        'ويمكن نشر مكتبتك الخاصة بالطريقة نفسها: والتفاصيل في [نشر الحزم](/guide/publishing-a-library/).',
    'The catalog': 'الفهرس',
    "[The catalog](/extensions/#libraries) lists every library with its upstream version and license. Each library's page has the install commands for every platform and, where it has them, live apps that run in the browser, worked examples and command-line tools.":
        'يسرد [الفهرس](/extensions/#libraries) كل مكتبة مع إصدار المشروع الأصلي وترخيصه. وتضم صفحة كل مكتبة أوامر التثبيت لكل منصة، وحيث توجد، تطبيقات حية تعمل في المتصفح، وأمثلة مشروحة، وأدوات سطر أوامر.',
    'Nothing to build': 'دون بناء',
    'Two kinds of package need no crossbind build. Every library but Apache Arrow has a `-standalone-napi` package for Node.js: npm installs the prebuilt addon for your machine, and the package exports every function, class and constant of the public headers ([Node.js](/guide/node/#addon)). For {count} libraries, a `-standalone-wasi` package publishes the upstream command-line tools as npm commands (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) that run on wasmtime ([Executables](/guide/executables/#tools)). Both ship an SBOM and a `license` field covering everything linked in.':
        'نوعان من الحزم لا يحتاجان إلى بناء crossbind. فلكل مكتبة ما عدا Apache Arrow حزمة `-standalone-napi` من أجل Node.js: يثبّت npm الإضافة المبنية مسبقًا الخاصة بجهازك، وتصدّر الحزمة كل دالة وفئة وثابت من ملفات الرأس العامة ([Node.js](/guide/node/#addon)). ولمكتبات عددها {count}، تنشر حزمة `-standalone-wasi` أدوات سطر الأوامر من المشروع الأصلي كأوامر npm (`gdalinfo-wasi` و `ogr2ogr-wasi` و `sqlite3-wasi`) تعمل على wasmtime ([الملفات التنفيذية](/guide/executables/#tools)). وتحمل الحزمتان SBOM وحقل `license` يغطيان كل ما رُبط فيهما.',
    'Rebuilding from source': 'إعادة البناء من المصدر',
    "A library's features turn on what its prebuilt leaves out, or off what it has: `gdal({ features: { jpeg2000: true, curl: false } })`. A library asked for features other than its prebuilt's, or named in `overrides` to change its version, a flag or a patch, is rebuilt from source into `.crossbind/deps/` for each platform you build, and linked instead.":
        'تفعّل ميزات (features) المكتبة ما يستبعده بناؤها المسبق، أو تعطّل ما فيه: `gdal({ features: { jpeg2000: true, curl: false } })`. والمكتبة التي تُطلب منها ميزات غير ميزات بنائها المسبق، أو التي تُسمّى في `overrides` لتغيير إصدارها أو علامة أو تصحيح، يُعاد بناؤها من المصدر في `.crossbind/deps/` لكل منصة تبنيها، وتُربط بدلًا منه.',
    "A feature can bring a library of its own, whose platform packages your project installs: GDAL's `parquet` takes `@crossbind/extension-arrow-wasm` on the web. A build that misses one stops and names it.":
        'قد تجلب الميزة مكتبة خاصة بها، ويثبّت مشروعك حزم منصاتها: فميزة `parquet` في GDAL تحتاج إلى `@crossbind/extension-arrow-wasm` على الويب. والبناء الذي تنقصه إحداها يتوقف ويذكر اسمها.',
    '`without` leaves a library out wherever the graph links it. `overrides` and `without` are read in the project being built alone, and stop the publish of a library that has them. `crossbind build --rebuild-deps <names>` rebuilds once without an override. iOS picks overrides up at `pod install`, so run it again after you change them.':
        'يستبعد `without` مكتبة حيثما يربطها الرسم البياني. ولا يُقرأ `overrides` و `without` إلا في المشروع الجاري بناؤه، ويوقفان نشر المكتبة التي تحتويهما. ويعيد `crossbind build --rebuild-deps <names>` البناء مرة واحدة دون تجاوز. ويلتقط iOS التجاوزات عند `pod install`، لذا يُشغَّل مجددًا بعد تغييرها.',
};
