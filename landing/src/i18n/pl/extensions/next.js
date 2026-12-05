// The next extension's page, its README (extensions/next/README.md), in Polish, keyed by its English.
export default {
    next: 'next',
    '`crossbind(nextConfig)` around a Next.js config, under Turbopack or webpack. Next.js 16 or later.':
        '`crossbind(nextConfig)` wokół konfiguracji Next.js, z narzędziem Turbopack lub webpack. Next.js 16 lub nowszy.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind ma je jako zależność: nie trzeba niczego instalować ani dodawać do listy.',
    Use: 'Użycie',
    "The C++ runs in the browser, so a component that calls it is a client component (`'use client'`) and calls `initNative()` in an effect.":
        "Kod C++ działa w przeglądarce, więc komponent, który go wywołuje, jest komponentem klienckim (`'use client'`) i wywołuje `initNative()` w efekcie.",
    "The wrapper adds Turbopack's rules and webpack's for headers and `.rs` files, and finds the file of each `cargo:` import and dependency's header. `next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, and `next dev` serves them from crossbind as the page asks, linked again after a change. A multithreaded page gets the headers that isolate it on every route. Turbopack takes the named imports as the config loads, so under it `next dev` finds a new one after a restart.":
        'Opakowanie dodaje reguły narzędzia Turbopack oraz reguły narzędzia webpack dla plików nagłówkowych i plików `.rs`, a także znajduje plik każdego importu `cargo:` i pliku nagłówkowego zależności. `next build` umieszcza `crossbind.js` i `crossbind.wasm` w `/_next/static/crossbind/`, a `next dev` udostępnia je z crossbind, gdy strona o nie prosi, i linkuje je ponownie po zmianie. Strona wielowątkowa dostaje nagłówki, które ją izolują, na każdej trasie. Turbopack odczytuje nazwane importy podczas ładowania konfiguracji, więc z tym narzędziem `next dev` znajduje nowy import dopiero po ponownym uruchomieniu.',
    Replace: 'Zastąpienie',
    'An extension named `next` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Rozszerzenie o nazwie `next` z własną integracją, wymienione w `crossbind.config.js`, zajmuje jego miejsce.',
};
