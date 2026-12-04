// The vite extension's page, its README (extensions/vite/README.md), in Arabic, keyed by its English.
export default {
    vite: 'vite',
    "`crossbind()` in Vite's plugin list: a web build's page, an app's page and a preview's.":
        '`crossbind()` في قائمة المكوّنات الإضافية في Vite: لصفحة بناء الويب، وصفحة التطبيق، وصفحة المعاينة.',
    npm: 'npm',
    Source: 'المصدر',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'هو من تبعيات crossbind: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    Use: 'الاستخدام',
    "A page imports a header as a module, as `import { initNative, Native } from './native/native.h'` does. `vite` serves the glue the page's boot code asks for, linked again after the native code changes, and `vite build` puts `crossbind.js` and `crossbind.wasm` beside the page.":
        "تستورد الصفحة ملف رأس كوحدة، كما يفعل `import { initNative, Native } from './native/native.h'`. ويخدم `vite` الكود اللاصق الذي يطلبه كود الإقلاع في الصفحة، بعد ربطه من جديد عند تغيّر الكود الأصلي، ويضع `vite build` الملفين `crossbind.js` و `crossbind.wasm` بجوار الصفحة.",
    Builds: 'عمليات البناء',
    'A web build: wasm for a browser, multithreaded where `crossbind.config.js` asks for it, which the dev server and `vite preview` serve with the headers that isolate the page.':
        'بناء الويب: wasm للمتصفح، متعدد سلاسل التنفيذ حيث يطلب `crossbind.config.js` ذلك، ويخدمه خادم التطوير و `vite preview` مع الترويسات التي تعزل الصفحة.',
    "An app's build, as `crossbind app build` and `crossbind app dev` run Vite: the app's host, and the session that opens the app and opens it again after a native change.":
        'بناء التطبيق، حين يشغّل `crossbind app build` و `crossbind app dev` أداة Vite: مضيف التطبيق، والجلسة التي تفتح التطبيق وتعيد فتحه بعد أي تغيير أصلي.',
    'A preview, which `crossbind app preview` runs.': 'المعاينة، التي يشغّلها `crossbind app preview`.',
    Replace: 'الاستبدال',
    'An extension named `vite` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'ويحل محله ملحق اسمه `vite` يدرجه `crossbind.config.js`، وله تكامل خاص به.',
};
