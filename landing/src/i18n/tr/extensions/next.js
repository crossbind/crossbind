// The next extension's page, its README (extensions/next/README.md), in Turkish, keyed by its English.
export default {
    next: 'next',
    '`crossbind(nextConfig)` around a Next.js config, under Turbopack or webpack. Next.js 16 or later.':
        'Turbopack ya da webpack altında, bir Next.js yapılandırmasını saran `crossbind(nextConfig)`. Next.js 16 ya da sonrası.',
    npm: 'npm',
    Source: 'Kaynak',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind onu bağımlılık olarak içerir: kurulacak ya da listelenecek bir şey yoktur.',
    Use: 'Kullanım',
    "The C++ runs in the browser, so a component that calls it is a client component (`'use client'`) and calls `initNative()` in an effect.":
        "C++ kodu tarayıcıda çalışır; bu yüzden onu çağıran bir bileşen bir istemci bileşenidir (client component, `'use client'`) ve `initNative()` çağrısını bir efekt içinde yapar.",
    "The wrapper adds Turbopack's rules and webpack's for headers and `.rs` files, and finds the file of each `cargo:` import and dependency's header. `next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, and `next dev` serves them from crossbind as the page asks, linked again after a change. A multithreaded page gets the headers that isolate it on every route. Turbopack takes the named imports as the config loads, so under it `next dev` finds a new one after a restart.":
        "Sarmalayıcı, başlık dosyaları ve `.rs` dosyaları için Turbopack'in ve webpack'in kurallarını ekler, her `cargo:` içe aktarmasının ve her bağımlılık başlık dosyasının dosyasını bulur. `next build`, `crossbind.js` ve `crossbind.wasm` dosyalarını `/_next/static/crossbind/` altına koyar; `next dev` ise sayfa istedikçe onları crossbind'dan sunar ve bir değişiklikten sonra yeniden bağlar. Çok iş parçacıklı bir sayfa, her yolda onu yalıtan başlıkları alır. Turbopack adlandırılmış içe aktarmaları yapılandırma yüklenirken alır; bu yüzden onun altında `next dev` yenisini ancak yeniden başlatmadan sonra bulur.",
    Replace: 'Değiştirmek',
    'An extension named `next` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '`crossbind.config.js` dosyasının listelediği, kendi entegrasyonu olan `next` adlı bir uzantı onun yerini alır.',
};
