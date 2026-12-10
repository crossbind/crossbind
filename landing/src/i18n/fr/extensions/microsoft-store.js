// The microsoft-store extension's page, its README (extensions/microsoft-store/README.md), in French, keyed by its English.
export default {
    'microsoft-store': 'microsoft-store',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API, and submits them for certification.":
        'Envoie les paquets MSIX et la fiche d’une app Windows au Microsoft Store via l’API de soumission de l’Espace partenaires, et les soumet à la certification.',
    npm: 'npm',
    Source: 'Code source',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        'Cela l’installe avec le gestionnaire de paquets de l’app et la liste dans le `crossbind.config.js` de l’app\u00a0:',
    Use: 'Utilisation',
    '`crossbind app store` lists what only Partner Center does: reserving the app\'s name as an "MSIX or PWA app", whose identity goes in `msix({ name, publisher, publisherDisplayName })`; the Entra ID application its API takes, whose tenant the account\'s owner associates first; and what the app\'s first submission still wants there, its age ratings first. An upload builds the MSIX packages, x64 and arm64, and leaves them with the listing in `store/microsoft-store` in a submission of the app, not submitted yet; the app\'s first goes up the same way and is finished in Partner Center. A release puts the listing into that submission again and commits it for certification, with no build, and `--rollout` gives the packages to a share of the app\'s users first. `crossbind app store microsoft-store --send` sends the listing alone, with no build, in a submission of the packages Partner Center has, and stops at one an upload left, naming the release.':
        '`crossbind app store` liste ce que seul l’Espace partenaires (Partner Center) permet de faire\u00a0: réserver le nom de l’app comme «\u00a0MSIX or PWA app\u00a0», dont l’identité va dans `msix({ name, publisher, publisherDisplayName })`\u202f; l’application Entra ID que requiert son API, dont la personne propriétaire du compte associe d’abord le locataire\u202f; et ce que la première soumission de l’app y demande encore, à commencer par ses classifications par âge. Un envoi compile les paquets MSIX, x64 et arm64, et les laisse, avec la fiche de `store/microsoft-store`, dans une soumission de l’app pas encore validée\u202f; la première soumission de l’app part de la même façon et se termine dans l’Espace partenaires. Une publication remet la fiche dans cette soumission et la valide pour la certification, sans compiler, et `--rollout` donne d’abord les paquets à une partie des personnes qui utilisent l’app. `crossbind app store microsoft-store --send` envoie seulement la fiche, sans compiler, dans une soumission avec les paquets dont dispose l’Espace partenaires, et s’arrête devant une soumission laissée par un envoi, en indiquant la publication à lancer.',
    Platforms: 'Plateformes',
    'A Windows app.': 'Une app Windows.',
    "[The guide](/guide/winget-microsoft-store/#microsoft-store) has what it needs, the listing's files and how an upload asks for what is missing.":
        '[Le guide](/guide/winget-microsoft-store/#microsoft-store) décrit ce dont elle a besoin, les fichiers de la fiche et comment un envoi demande ce qui manque.',
};
