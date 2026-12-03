// The updater extension's page, its README (extensions/updater/README.md), in French, keyed by its English.
export default {
    updater: 'updater',
    "A desktop app's own updates, each checked against its Ed25519 signature.":
        'Les propres mises à jour d’une app de bureau, chacune vérifiée par sa signature Ed25519.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Elle est fournie avec `@crossbind/core-app-host`\u00a0: il n’y a rien à installer ni à déclarer.',
    Use: 'Utilisation',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install` télécharge la version que `updater.check` a trouvée, l’installe une fois sa signature vérifiée, puis quitte l’app et ouvre la nouvelle.',
    Options: 'Options',
    "`app.updater` turns it on: `{ url, publicKey }`, the address of the manifest an update is listed in and the Ed25519 public key that checks it. `npx crossbind app key updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        '`app.updater` l’active\u00a0: `{ url, publicKey }`, l’adresse du manifeste qui liste une mise à jour et la clé publique Ed25519 qui la vérifie. `npx crossbind app key updater` crée la paire de clés\u202f; un build avec la clé privée dans `CROSSBIND_UPDATER_PRIVATE_KEY` produit à côté de l’app la mise à jour de chaque plateforme et son manifeste signé.',
    Platforms: 'Plateformes',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'macOS, Linux et Windows. Une app Linux se met à jour à partir de ce que produit `tar-gz`, et une app Windows à partir de ce que produit `nsis`. Une app iOS ou Android se met à jour par son store, et une app Windows installée depuis son paquet MSIX, par Windows\u00a0: la promesse de `updater.check()` y est rejetée.',
    'Replace or leave out': 'Remplacer ou omettre',
    "It holds the role `updater`. An extension with `replaces: 'updater'` takes it; `app: { without: ['updater'] }` in `crossbind.config.js` leaves it out. Its update goes with it. Leaving it out while `app.updater` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Elle tient le rôle `updater`. Une extension avec `replaces: 'updater'` le prend\u202f; `app: { without: ['updater'] }` dans `crossbind.config.js` l’omet. Sa mise à jour disparaît avec elle. L’omettre alors que `app.updater` est défini arrête le build. [Le guide](/guide/extensions/#replace) montre comment procéder, et [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ce à quoi répond un remplaçant.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) has the manifest and where to put it.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) décrit le manifeste et où le placer.',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        'Elle embarque dans `native/monocypher/` Monocypher 4.0.3 (BSD-2-Clause ou CC0-1.0), dont l’Ed25519 et le SHA-512 vérifient une mise à jour\u202f; sa provenance figure dans son README.',
};
