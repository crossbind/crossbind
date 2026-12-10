// The page-location extension's page, its README (extensions/page-location/README.md), in French, keyed by its English.
export default {
    'page-location': 'page-location',
    'navigator.geolocation on macOS, which WKWebView leaves out.':
        'navigator.geolocation sur macOS, que WKWebView ne fournit pas.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Elle est fournie avec `@crossbind/extension-app`\u00a0: il n’y a rien à installer ni à déclarer.',
    'What it does': 'Ce qu’elle fait',
    'A macOS page gets `navigator.geolocation`, which WKWebView does not give it, when `app({ permissions })` lists the location. The system asks its user first.':
        'Une page macOS reçoit `navigator.geolocation`, que WKWebView ne lui fournit pas, quand `app({ permissions })` liste la localisation. Le système demande d’abord l’autorisation.',
    Options: 'Options',
    "`app({ permissions: { location } })` turns it on, with the reason the system shows, as `{ location: 'To show where you are' }`.":
        "`app({ permissions: { location } })` l’active, avec la raison qu’affiche le système, comme `{ location: 'To show where you are' }`.",
    Platforms: 'Plateformes',
    'macOS alone.': 'macOS uniquement.',
    'Replace or leave out': 'Remplacer ou omettre',
    "It holds the role `page-location`. An extension with `replaces: 'page-location'` takes it; `without: ['page-location']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions: { location } })` is set stops the build. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Elle tient le rôle `page-location`. Une extension avec `replaces: 'page-location'` le prend\u202f; `without: ['page-location']` dans `crossbind.config.js` l’omet. L’omettre alors que `app({ permissions: { location } })` est défini arrête le build. [Le guide](/guide/using-extensions/#replace) montre comment procéder, et [la référence](/reference/extension-api/host/#the-host-s-own-extensions) ce à quoi répond un remplaçant.",
    '[The reference](/reference/extension-api/page/#the-page-s-requests) has the hooks a replacement answers.':
        '[La référence](/reference/extension-api/page/#the-page-s-requests) décrit les hooks auxquels répond un remplaçant.',
};
