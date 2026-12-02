// The next extension's page, its README (extensions/next/README.md), in Spanish, keyed by its English.
export default {
    next: 'next',
    '`crossbind(nextConfig)` around a Next.js config, under Turbopack or webpack. Next.js 16 or later.':
        '`crossbind(nextConfig)` alrededor de una configuración de Next.js, con Turbopack o webpack. Next.js 16 o posterior.',
    npm: 'npm',
    Source: 'Código fuente',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind la tiene como dependencia: no hay nada que instalar ni enumerar.',
    Use: 'Uso',
    "The C++ runs in the browser, so a component that calls it is a client component (`'use client'`) and calls `initNative()` in an effect.":
        "El C++ se ejecuta en el navegador, así que un componente que lo llama es un componente de cliente (`'use client'`) y llama a `initNative()` en un efecto.",
    "The wrapper adds Turbopack's rules and webpack's for headers and `.rs` files, and finds the file of each `cargo:` import and dependency's header. `next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, and `next dev` serves them from crossbind as the page asks, linked again after a change. A multithreaded page gets the headers that isolate it on every route. Turbopack takes the named imports as the config loads, so under it `next dev` finds a new one after a restart.":
        'El wrapper añade las reglas de Turbopack y las de webpack para los archivos de encabezado y los archivos `.rs`, y encuentra el archivo de cada importación `cargo:` y del archivo de encabezado de cada dependencia. `next build` pone `crossbind.js` y `crossbind.wasm` en `/_next/static/crossbind/`, y `next dev` los sirve desde crossbind cuando la página los pide, enlazados de nuevo tras un cambio. Una página multihilo recibe en todas las rutas los encabezados que la aíslan. Turbopack toma las importaciones con nombre al cargar la configuración, así que con él `next dev` encuentra una nueva tras reiniciar.',
    Replace: 'Reemplazar',
    'An extension named `next` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Una extensión llamada `next` que enumera `crossbind.config.js`, con una integración propia, ocupa su lugar.',
};
