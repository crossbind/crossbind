// The snap-store extension's page, its README (extensions/snap-store/README.md), in French, keyed by its English.
export default {
    'snap-store': 'snap-store',
    "Sends a Linux app's snaps to a testing channel of the Snap Store, puts what the testers have out to everyone, and sends the app's page.":
        'Envoie les snaps d’une app Linux sur un canal de test du Snap Store, publie pour tout le monde ce qu’a le groupe de test, et envoie la page de l’app.',
    npm: 'npm',
    Source: 'Code source',
    Install: 'Installation',
    "That installs both with the app's package manager and lists them in the app's `crossbind.config.js`:":
        'Cela installe les deux avec le gestionnaire de paquets de l’app et les liste dans le `crossbind.config.js` de l’app\u00a0:',
    Use: 'Utilisation',
    'An upload builds a snap for each architecture and puts it on a testing channel: `edge` unless `--channel` names `beta` or `candidate`. A release puts the newest snaps the testing channels have on `stable`, with no build, and `--rollout` gives them to a percent of the devices first. The page in `store/snap-store` goes with a release, or alone with `crossbind store snap-store --send`.':
        'Un envoi compile un snap par architecture et le place sur un canal de test\u00a0: `edge`, sauf si `--channel` nomme `beta` ou `candidate`. Une publication place sur `stable`, sans build, les snaps les plus récents des canaux de test, et `--rollout` les donne d’abord à un pourcentage des appareils. La page de `store/snap-store` accompagne une publication, ou part seule avec `crossbind store snap-store --send`.',
    Platforms: 'Plateformes',
    'A Linux app, which [`snap()`](/extensions/snap/) packs.':
        'Une app Linux, que [`snap()`](/extensions/snap/) empaquette.',
    "[The guide](/guide/snap-store/) has what it needs, how it signs in and the page's files.":
        '[Le guide](/guide/snap-store/) décrit ce dont elle a besoin, comment elle se connecte et les fichiers de la page.',
};
