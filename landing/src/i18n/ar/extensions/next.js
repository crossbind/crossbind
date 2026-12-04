// The next extension's page, its README (extensions/next/README.md), in Arabic, keyed by its English.
export default {
    next: 'next',
    '`crossbind(nextConfig)` around a Next.js config, under Turbopack or webpack. Next.js 16 or later.':
        '`crossbind(nextConfig)` حول إعدادات Next.js، مع Turbopack أو webpack. يتطلب Next.js 16 أو أحدث.',
    npm: 'npm',
    Source: 'المصدر',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'هو من تبعيات crossbind: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    Use: 'الاستخدام',
    "The C++ runs in the browser, so a component that calls it is a client component (`'use client'`) and calls `initNative()` in an effect.":
        "يعمل كود C++\u200e في المتصفح، لذا فالمكوّن الذي يستدعيه مكوّن عميل (client component، أي `'use client'`) ويستدعي `initNative()` داخل تأثير (effect).",
    "The wrapper adds Turbopack's rules and webpack's for headers and `.rs` files, and finds the file of each `cargo:` import and dependency's header. `next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, and `next dev` serves them from crossbind as the page asks, linked again after a change. A multithreaded page gets the headers that isolate it on every route. Turbopack takes the named imports as the config loads, so under it `next dev` finds a new one after a restart.":
        'يضيف الغلاف قواعد Turbopack وقواعد webpack لملفات الرأس وملفات `.rs`، ويجد ملف كل استيراد `cargo:` وكل ملف رأس من التبعيات. ويضع `next build` الملفين `crossbind.js` و `crossbind.wasm` في `/_next/static/crossbind/`، ويخدمهما `next dev` من crossbind كلما طلبتهما الصفحة، بعد ربطهما من جديد عند أي تغيير. وتحصل الصفحة متعددة سلاسل التنفيذ على الترويسات التي تعزلها في كل مسار. ويأخذ Turbopack عمليات الاستيراد المسمّاة عند تحميل الإعدادات، لذا لا يجد `next dev` معه أي استيراد جديد إلا بعد إعادة التشغيل.',
    Replace: 'الاستبدال',
    'An extension named `next` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'ويحل محله ملحق اسمه `next` يدرجه `crossbind.config.js`، وله تكامل خاص به.',
};
