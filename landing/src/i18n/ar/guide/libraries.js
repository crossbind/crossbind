// The guide's "crossbind ports" page (src/guide/pages/libraries.js) in Arabic, keyed by its English.
export default {
    'crossbind ports': 'المكتبات المنقولة',
    'Use a prebuilt C or C++ library from npm: install it per platform, list it, import its headers.':
        'استخدام مكتبة C أو C++\u200e مبنية مسبقًا من npm: تثبيتها لكل منصة، وإدراجها، واستيراد ملفات الرأس الخاصة بها.',
    "16 native libraries are published as prebuilt npm packages: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF and more. Install the package for each platform you target, list it in `crossbind.config.js` and import the library's own headers.":
        'تُنشر 16 مكتبة أصلية كحزم npm مبنية مسبقًا: GDAL و OpenSSL و SQLite و GEOS و PROJ و libTIFF وغيرها. وتُثبَّت الحزمة لكل منصة مستهدفة، وتُدرج في `crossbind.config.js`، وتُستورد ملفات الرأس الخاصة بالمكتبة نفسها.',
    'Install, list, import': 'التثبيت والإدراج والاستيراد',
    'Install the package for your platform and list its config in `dependencies`. Your build compiles only the bindings for the headers you import, and links the prebuilt library.':
        'تُثبَّت الحزمة الخاصة بمنصتك، وتُدرج إعداداتها في `dependencies`. ولا يحوّل بناؤك برمجيًا إلا طبقات الربط لملفات الرأس المستوردة، ثم يربط المكتبة المبنية مسبقًا.',
    "The path after `@crossbind/port-gdal/` is relative to the library's include folder: `@crossbind/port-gdal/gdal.h` is GDAL's own `gdal.h`. Only what you import binds; see [what a library header binds](/guide/bindings/#imports).":
        'المسار بعد `@crossbind/port-gdal/` نسبي إلى مجلد التضمين (include) في المكتبة: فالملف `@crossbind/port-gdal/gdal.h` هو `gdal.h` الخاص بمكتبة GDAL نفسها. ولا يُتاح إلا ما يُستورد؛ والتفاصيل في [ما يتيحه ملف رأس المكتبة](/guide/bindings/#imports).',
    'Meta package and platform variants': 'الحزمة الجامعة ومتغيّرات المنصات',
    'Each library is a family. The meta package, `@crossbind/port-gdal`, holds the recipe and the license metadata and gives the name you import headers by; every platform package depends on it. Install and list the platform packages you build for: each build links the one for its target. A React Native app lists two:':
        'كل مكتبة عائلة. تحمل الحزمة الجامعة (meta package)، `@crossbind/port-gdal`، الوصفة وبيانات التعريف الخاصة بالترخيص، وتعطي الاسم الذي تُستورد به ملفات الرأس؛ وتعتمد عليها كل حزمة منصة. وتُثبَّت حزم المنصات التي يُبنى لها وتُدرج: فيربط كل بناء الحزمة الخاصة بهدفه. ويُدرج تطبيق React Native حزمتين:',
    'The recipe, the license metadata and the header name. Installed with every variant.':
        'الوصفة وبيانات التعريف الخاصة بالترخيص واسم ملفات الرأس. تُثبَّت مع كل متغيّر.',
    'wasm32 libraries, `st` and `mt`, for the browser, Node.js and edge.':
        'مكتبات wasm32، بنوعي `st` و `mt`، للمتصفح و Node.js والحافة.',
    'arm64-v8a and x86_64 libraries, for [React Native](/guide/react-native/).':
        'مكتبات arm64-v8a و x86_64، لتطبيقات [React Native](/guide/react-native/).',
    'Device and simulator libraries as an xcframework, for [React Native](/guide/react-native/).':
        'مكتبات الجهاز والمحاكي في xcframework، لتطبيقات [React Native](/guide/react-native/).',
    'arm64 and x64 libraries, for [Node.js addons](/guide/node/#addon), [Electron](/guide/electron/) and [native executables](/guide/executables/#native).':
        'مكتبات arm64 و x64، من أجل [إضافات Node.js](/guide/node/#addon) و [Electron](/guide/electron/) و[الملفات التنفيذية الأصلية](/guide/executables/#native).',
    '`wasm32-wasip3` libraries, for [WASI](/guide/executables/#wasi) commands and components.':
        'مكتبات `wasm32-wasip3`، لأوامر [WASI](/guide/executables/#wasi) ومكوّناته.',
    'Prebuilt Node-API addons: Node.js with nothing to build.':
        'إضافات Node-API مبنية مسبقًا: Node.js دون بناء أي شيء.',
    'The upstream command-line tools, as npm commands that run on wasmtime.':
        'أدوات سطر الأوامر من المشروع الأصلي، كأوامر npm تعمل على wasmtime.',
    Licenses: 'التراخيص',
    "A port's npm `license` field is the wrapped library's license, and each platform package ships its license text as `LICENSE` (GDAL's also those of the libraries it compiles in, in `dist/licenses/`). Packages carry no notices file or SBOM: write them for what your build links with `crossbind licenses --notices --sbom`, which also flags copyleft licenses such as the LGPL of GEOS and libiconv ([CLI](/guide/cli/#licenses)).":
        'حقل `license` في npm للمكتبة المنقولة هو ترخيص المكتبة المغلَّفة، وتضم كل حزمة منصة نص ترخيصها في `LICENSE` (وتضم حزمة GDAL أيضًا تراخيص المكتبات المضمّنة فيها، في `dist/licenses/`). ولا تحمل الحزم ملف إشعارات ولا SBOM: ويُكتبان لما يربطه بناؤك باستخدام `crossbind licenses --notices --sbom`، الذي ينبّه أيضًا إلى تراخيص الحقوق المتروكة (copyleft) مثل ترخيص LGPL لمكتبتي GEOS و libiconv ([CLI](/guide/cli/#licenses)).',
    'Your own library can ship the same way: see [Publishing packages](/guide/publishing/).':
        'ويمكن نشر مكتبتك الخاصة بالطريقة نفسها: والتفاصيل في [نشر الحزم](/guide/publishing/).',
    'The catalog': 'الفهرس',
    "[The catalog](/ports/) lists every library with its upstream version and license. Each library's page has the install commands for every platform and, where it has them, live apps that run in the browser, worked examples and command-line tools.":
        'يسرد [الفهرس](/ports/) كل مكتبة مع إصدار المشروع الأصلي وترخيصه. وتضم صفحة كل مكتبة أوامر التثبيت لكل منصة، وحيث توجد، تطبيقات حية تعمل في المتصفح، وأمثلة مشروحة، وأدوات سطر أوامر.',
    'Nothing to build': 'دون بناء',
    'Two kinds of package need no crossbind build. Every port has a `-standalone-napi` package for Node.js: npm installs the prebuilt addon for your machine, and the package exports every function, class and constant of the public headers ([Node.js](/guide/node/#addon)). For {count} ports, a `-standalone-wasi` package publishes the upstream command-line tools as npm commands (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) that run on wasmtime ([Executables](/guide/executables/#tools)). Both ship an SBOM and a `license` field covering everything linked in.':
        'نوعان من الحزم لا يحتاجان إلى بناء crossbind. فلكل مكتبة منقولة حزمة `-standalone-napi` من أجل Node.js: يثبّت npm الإضافة المبنية مسبقًا الخاصة بجهازك، وتصدّر الحزمة كل دالة وفئة وثابت من ملفات الرأس العامة ([Node.js](/guide/node/#addon)). ولمكتبات منقولة عددها {count}، تنشر حزمة `-standalone-wasi` أدوات سطر الأوامر من المشروع الأصلي كأوامر npm (`gdalinfo-wasi` و `ogr2ogr-wasi` و `sqlite3-wasi`) تعمل على wasmtime ([الملفات التنفيذية](/guide/executables/#tools)). وتحمل الحزمتان SBOM وحقل `license` يغطيان كل ما رُبط فيهما.',
    'Rebuilding from source': 'إعادة البناء من المصدر',
    "To change a port's version, a flag or a patch, add `crossbind.overrides.js` next to your config. crossbind then rebuilds that dependency from source into `.crossbind/deps/` for each platform you build, and links it instead.":
        'لتغيير إصدار مكتبة منقولة أو علامة (flag) أو تصحيح (patch)، يُضاف `crossbind.overrides.js` بجوار الإعدادات. فيعيد crossbind بناء تلك التبعية من المصدر في `.crossbind/deps/` لكل منصة يُبنى لها، ويربطها بدلًا من الأصلية.',
    '`crossbind build --rebuild-deps <names>` rebuilds once without the file. iOS picks overrides up at `pod install`, so run it again after you change them.':
        'يعيد `crossbind build --rebuild-deps <names>` البناء مرة واحدة دون الملف. ويلتقط iOS التجاوزات عند `pod install`، لذا يُعاد تشغيله بعد تغييرها.',
};
