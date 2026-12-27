// The guide's "Threads and workers" page (src/guide/pages/threads.js) in French, keyed by its English.
export default {
    'Threads and workers': 'Threads et workers',
    'st versus mt, useWorker, and the COOP/COEP headers production needs.':
        'st ou mt, useWorker, et les en-têtes COOP/COEP qu’exige la production.',
    "Two independent switches: `threading: 'st' | 'mt'` is a build-time choice of threads inside the wasm module, and `useWorker` a runtime choice of the JavaScript thread the module runs on. Use either, both or neither.":
        "Deux réglages indépendants\u00a0: `threading: 'st' | 'mt'` choisit, à la compilation, les threads à l’intérieur du module wasm, et `useWorker` choisit, à l’exécution, le thread JavaScript sur lequel s’exécute le module. Utilisez l’un ou l’autre, les deux ou aucun.",
    'The two axes': 'Les deux axes',
    "threading: 'st'": 'threading: ’st’',
    "threading: 'mt'": 'threading: ’mt’',
    '`useWorker: true`, the browser default': '`useWorker: true`, par défaut dans le navigateur',
    'wasm in one Web Worker, main thread stays free': 'wasm dans un Web Worker, le thread principal reste libre',
    'wasm in a worker, pthreads started from there: needs COOP/COEP; OPFS on by default':
        'wasm dans un worker, pthreads lancés depuis celui-ci\u00a0: exige COOP/COEP\u202f; OPFS activé par défaut',
    'wasm on the main thread, synchronous calls': 'wasm sur le thread principal, appels synchrones',
    'pthreads through `SharedArrayBuffer` on the main thread: needs COOP/COEP':
        'pthreads via `SharedArrayBuffer` sur le thread principal\u00a0: exige COOP/COEP',
    'You want': 'Vous voulez',
    Pick: 'Choisissez',
    'The quickest path to C++ in the browser': 'Le plus court chemin vers le C++ dans le navigateur',
    '`st`, the defaults': '`st`, les valeurs par défaut',
    'Synchronous calls from the page': 'Des appels synchrones depuis la page',
    'Persistent storage in the browser (OPFS)': 'Un stockage persistant dans le navigateur (OPFS)',
    '`mt`, or `st` with [`-sJSPI`](/reference/bindings/cpp/#jspi), in the default worker':
        '`mt`, ou `st` avec [`-sJSPI`](/reference/bindings/cpp/#jspi), dans le worker par défaut',
    'CPU-bound parallelism (image, geo, crypto)': 'Du parallélisme pour le calcul intensif (image, géo, crypto)',
    'Cloudflare Workers, Deno Deploy, Vercel Edge': 'Cloudflare Workers, Deno Deploy, Vercel Edge',
    '`st` only, with no worker': '`st` uniquement, sans worker',
    'React Native': 'React Native',
    'always `mt`; no host configuration needed': 'toujours `mt`\u202f; aucune configuration côté serveur',
    'Turning on multithreading': 'Activer le multithreading',
    'If any dependency is `mt`, your project becomes `mt` too: a multithreaded library cannot be used single-threaded.':
        'Si une seule dépendance est `mt`, votre projet devient `mt` lui aussi\u00a0: une bibliothèque multithread ne peut pas être utilisée en monothread.',
    'The COOP/COEP requirement': 'L’exigence COOP/COEP',
    'Multithreaded wasm needs `SharedArrayBuffer`, which browsers gate behind cross-origin isolation. Your host has to send two response headers:':
        'Le wasm multithread a besoin de `SharedArrayBuffer`, que les navigateurs réservent aux pages en isolation cross-origin. Votre serveur doit envoyer deux en-têtes de réponse\u00a0:',
    'Without them `SharedArrayBuffer` is undefined and init fails quietly. Check it from the console on the deployed page:':
        'Sans eux, `SharedArrayBuffer` n’est pas défini et l’initialisation échoue en silence. Vérifiez-le depuis la console de la page déployée\u00a0:',
    Host: 'Serveur',
    'Where the headers go': 'Où placer les en-têtes',
    'Vite dev server and preview': 'Serveur de développement et de prévisualisation Vite',
    'sent by `crossbind()`': 'envoyés par `crossbind()`',
    'Webpack and Rspack dev servers': 'Serveurs de développement Webpack et Rspack',
    'Rsbuild dev server and preview': 'Serveur de développement et de prévisualisation Rsbuild',
    '`next dev` and `next start`': '`next dev` et `next start`',
    'sent by `crossbind(nextConfig)`': 'envoyés par `crossbind(nextConfig)`',
    Vercel: 'Vercel',
    'the `headers` array in `vercel.json`': 'le tableau `headers` de `vercel.json`',
    'Netlify, Cloudflare Pages': 'Netlify, Cloudflare Pages',
    'a `_headers` file': 'un fichier `_headers`',
    nginx: 'nginx',
    '`add_header Cross-Origin-Opener-Policy same-origin;` and the COEP twin':
        '`add_header Cross-Origin-Opener-Policy same-origin;` et son équivalent COEP',
    'Express or your own server': 'Express ou votre propre serveur',
    'middleware that sets both on every response': 'un middleware qui définit les deux en-têtes sur chaque réponse',
    '`serve`, for a static page': '`serve`, pour une page statique',
    'a `serve.json` in the folder it starts in': 'un `serve.json` dans le dossier où il démarre',
    'Amazon CloudFront': 'Amazon CloudFront',
    'a response headers policy': 'une stratégie d’en-têtes de réponse',
    'GitHub Pages': 'GitHub Pages',
    'none: it sends no headers of yours, so an `mt` build cannot run there':
        'aucun\u00a0: il n’envoie aucun de vos en-têtes, un build `mt` ne peut donc pas y fonctionner',
    'require-corp blocks third-party assets': 'require-corp bloque les ressources tierces',
    'Cross-origin images, fonts and scripts stop loading unless they send `Cross-Origin-Resource-Policy: cross-origin`. Load them with a `crossorigin` attribute from a server that answers CORS, switch to `Cross-Origin-Embedder-Policy: credentialless`, or proxy them through your own origin.':
        'Les images, polices et scripts cross-origin cessent de se charger, sauf s’ils envoient `Cross-Origin-Resource-Policy: cross-origin`. Chargez-les avec un attribut `crossorigin` depuis un serveur qui répond aux requêtes CORS, passez à `Cross-Origin-Embedder-Policy: credentialless`, ou faites transiter ces ressources par votre propre origine via un proxy.',
    'The headers reach the whole page, and `Cross-Origin-Opener-Policy: same-origin` also cuts the link between it and a popup of another origin it opens, which a popup sign-in uses.':
        'Les en-têtes s’appliquent à toute la page, et `Cross-Origin-Opener-Policy: same-origin` coupe aussi le lien entre elle et une fenêtre popup d’une autre origine qu’elle ouvre, lien qu’utilise une connexion par popup.',
    'What changes with useWorker': 'Ce que change useWorker',
    'The module runs in its own Web Worker, and the page talks to it through proxies: the same API, but every call returns a promise. It is on by default in every browser; pass `useWorker: false` to keep the module on the page thread. [Worker mode](/reference/js/init-native/#worker) lists everything that changes.':
        'Le module s’exécute dans son propre Web Worker, et la page communique avec lui par l’intermédiaire de proxys\u00a0: la même API, mais chaque appel renvoie une promesse. Ce mode est activé par défaut dans tous les navigateurs\u202f; passez `useWorker: false` pour garder le module sur le thread de la page. [Mode worker](/reference/js/init-native/#worker) liste tout ce qui change.',
    'Where it does not apply': 'Là où cela ne s’applique pas',
    '**Edge runtimes** (Cloudflare Workers, Deno Deploy, Vercel Edge) have no Worker constructor and no `SharedArrayBuffer`: `st` only, with `m.FS` in memory.':
        '**Les environnements edge** (Cloudflare Workers, Deno Deploy, Vercel Edge) n’ont ni constructeur Worker ni `SharedArrayBuffer`\u00a0: `st` uniquement, avec `m.FS` en mémoire.',
    "**React Native** builds are always `mt`, with the device's own threads: no headers are needed, and `useWorker` does not apply. An Expo app's web build is a browser build: `mt` there needs the headers.":
        'Sur **React Native**, les builds sont toujours `mt`, avec les threads de l’appareil\u00a0: aucun en-tête n’est nécessaire, et `useWorker` ne s’applique pas. Le build web d’une app Expo est un build navigateur\u00a0: `mt` y a besoin des en-têtes.',
    '**Node.js** runs `mt` without any host configuration.':
        '**Node.js** exécute les builds `mt` sans aucune configuration côté serveur.',
    Pitfalls: 'Pièges',
    '**Works in dev, fails in production.** An `mt` build needs the headers the dev server sends and your host may not. Check `crossOriginIsolated`.':
        '**Fonctionne en développement, échoue en production.** Un build `mt` a besoin des en-têtes que le serveur de développement envoie, et que votre serveur n’envoie peut-être pas. Vérifiez `crossOriginIsolated`.',
    '**Mixed builds.** Mixing `mt` and `st` builds in one bundle fails with a streaming-compile error. Rebuild from clean after switching.':
        '**Builds mélangés.** Mélanger des builds `mt` et `st` dans un même bundle échoue avec une erreur de compilation en streaming (streaming compile). Après un changement, repartez d’un build propre.',
    '**A multithreaded start that hangs with no error.** Suspect a blocked storage backend first: an OPFS that is there need not work, as in the WebKit that Playwright bundles. The runtime tries it before mounting and falls back to `/memfs/` with a logged error.':
        '**Un démarrage multithread qui se bloque sans erreur.** Soupçonnez d’abord un backend de stockage bloqué\u00a0: un OPFS présent ne fonctionne pas forcément, comme dans le WebKit qu’embarque Playwright. L’environnement d’exécution l’essaie avant le montage et se rabat sur `/memfs/` en consignant une erreur.',
};
