// The updater extension's page, its README (extensions/updater/README.md), in French, keyed by its English.
export default {
    updater: 'updater',
    "An app's own updates, whole or of its page alone, each checked against its Ed25519 signature.":
        'Les propres mises à jour d’une app, entière ou de sa seule page, chacune vérifiée par sa signature Ed25519.',
    npm: 'npm',
    Source: 'Code source',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the address of the manifest an update is listed in and the Ed25519 public key that checks it:":
        'Cela l’installe avec le gestionnaire de paquets de l’app et la liste dans le `crossbind.config.js` de l’app, avec l’adresse du manifeste qui liste une mise à jour et la clé publique Ed25519 qui la vérifie\u00a0:',
    Use: 'Utilisation',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install` télécharge la version que `updater.check` a trouvée, l’installe une fois sa signature vérifiée, puis quitte l’app et ouvre la nouvelle.',
    'With `pageUrl` beside `publicKey`, an app from a store takes a new page without a new version there. `npx crossbind updater build` makes that update, `npx crossbind updater upload` puts it into the Cloudflare R2 bucket `uploadTo` names, and the page keeps it with `updater.ready()`. [The guide](/guide/updates/#page-updates) has the steps.':
        'Avec `pageUrl` à côté de `publicKey`, une app venue d’un store prend une nouvelle page sans nouvelle version dans ce store. `npx crossbind updater build` crée cette mise à jour, `npx crossbind updater upload` l’envoie dans le bucket Cloudflare R2 qu’indique `uploadTo`, et la page la conserve avec `updater.ready()`. [Le guide](/guide/updates/#page-updates) donne les étapes.',
    "`npx crossbind key create updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        '`npx crossbind key create updater` crée la paire de clés\u202f; un build avec la clé privée dans `CROSSBIND_UPDATER_PRIVATE_KEY` produit à côté de l’app la mise à jour de chaque plateforme et son manifeste signé.',
    Platforms: 'Plateformes',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there, unless the app takes updates of its page.':
        'macOS, Linux et Windows. Une app Linux se met à jour à partir de ce que produit `tar-gz`, et une app Windows à partir de ce que produit `nsis`. Une app iOS ou Android se met à jour par son store, et une app Windows installée depuis son paquet MSIX, par Windows\u00a0: la promesse de `updater.check()` y est rejetée, sauf si l’app prend les mises à jour de sa page.',
    'The Mac App Store, the Microsoft Store and the Snap Store update their apps themselves: in the builds they get, updater takes updates of the page alone. GitHub Releases reads its url to warn where the app would not update from the newest release.':
        'Le Mac App Store, le Microsoft Store et le Snap Store mettent eux-mêmes leurs apps à jour\u00a0: dans les builds qu’ils reçoivent, l’updater ne prend que les mises à jour de la page. GitHub Releases lit son url pour avertir là où l’app ne se mettrait pas à jour depuis la release la plus récente.',
    '[The reference](/reference/app/updates/) has the manifest and where to put it.':
        '[La référence](/reference/app/updates/) décrit le manifeste et où le placer.',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        'Elle embarque dans `native/monocypher/` Monocypher 4.0.3 (BSD-2-Clause ou CC0-1.0), dont l’Ed25519 et le SHA-512 vérifient une mise à jour\u202f; sa provenance figure dans son README.',
};
