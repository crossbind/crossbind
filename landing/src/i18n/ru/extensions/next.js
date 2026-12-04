// The next extension's page, its README (extensions/next/README.md), in Russian, keyed by its English.
export default {
    next: 'next',
    '`crossbind(nextConfig)` around a Next.js config, under Turbopack or webpack. Next.js 16 or later.':
        '`crossbind(nextConfig)` вокруг конфигурации Next.js, с Turbopack или webpack. Next.js 16 или новее.',
    npm: 'npm',
    Source: 'Исходный код',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'Оно входит в зависимости crossbind: устанавливать и перечислять ничего не нужно.',
    Use: 'Использование',
    "The C++ runs in the browser, so a component that calls it is a client component (`'use client'`) and calls `initNative()` in an effect.":
        "C++ выполняется в браузере, поэтому компонент, который его вызывает,\u00a0— клиентский (`'use client'`) и вызывает `initNative()` в эффекте.",
    "The wrapper adds Turbopack's rules and webpack's for headers and `.rs` files, and finds the file of each `cargo:` import and dependency's header. `next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, and `next dev` serves them from crossbind as the page asks, linked again after a change. A multithreaded page gets the headers that isolate it on every route. Turbopack takes the named imports as the config loads, so under it `next dev` finds a new one after a restart.":
        'Обёртка добавляет правила Turbopack и webpack для заголовочных файлов и файлов `.rs` и находит файл каждого импорта `cargo:` и заголовочного файла зависимости. `next build` кладёт `crossbind.js` и `crossbind.wasm` в `/_next/static/crossbind/`, а `next dev` отдаёт их из crossbind по запросу страницы, линкуя заново после изменения. Многопоточная страница получает заголовки изоляции на каждом маршруте. Turbopack берёт именованные импорты при загрузке конфигурации, поэтому с ним `next dev` находит новый импорт после перезапуска.',
    Replace: 'Замена',
    'An extension named `next` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Его место занимает расширение с именем `next`, которое перечислено в `crossbind.config.js` и имеет собственную интеграцию.',
};
