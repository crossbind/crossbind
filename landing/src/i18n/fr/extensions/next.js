// The next extension's page, its README (extensions/next/README.md), in French, keyed by its English.
export default {
    next: 'next',
    '`crossbind(nextConfig)` around a Next.js config, under Turbopack or webpack. Next.js 16 or later.':
        '`crossbind(nextConfig)` autour d’une configuration Next.js, avec Turbopack ou webpack. Next.js 16 ou version ultérieure.',
    npm: 'npm',
    Source: 'Code source',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind l’a pour dépendance\u00a0: il n’y a rien à installer ni à déclarer.',
    Use: 'Utilisation',
    "The C++ runs in the browser, so a component that calls it is a client component (`'use client'`) and calls `initNative()` in an effect.":
        "Le C++ s’exécute dans le navigateur\u00a0: un composant qui l’appelle est donc un composant client (Client Component, `'use client'`) et appelle `initNative()` dans un effet.",
    "The wrapper adds Turbopack's rules and webpack's for headers and `.rs` files, and finds the file of each `cargo:` import and dependency's header. `next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, and `next dev` serves them from crossbind as the page asks, linked again after a change. A multithreaded page gets the headers that isolate it on every route. Turbopack takes the named imports as the config loads, so under it `next dev` finds a new one after a restart.":
        'La surcouche ajoute les règles de Turbopack et celles de webpack pour les fichiers d’en-tête et les fichiers `.rs`, et trouve le fichier de chaque import `cargo:` et du fichier d’en-tête de chaque dépendance. `next build` place `crossbind.js` et `crossbind.wasm` sous `/_next/static/crossbind/`, et `next dev` les sert depuis crossbind à la demande de la page, liés à nouveau après une modification. Une page multithread reçoit sur chaque route les en-têtes HTTP qui l’isolent. Turbopack prend les imports nommés au chargement de la configuration\u00a0: avec lui, `next dev` ne trouve donc un nouvel import qu’après un redémarrage.',
    Replace: 'Remplacer',
    'An extension named `next` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Une extension nommée `next` que déclare `crossbind.config.js`, dotée de sa propre intégration, prend sa place.',
};
