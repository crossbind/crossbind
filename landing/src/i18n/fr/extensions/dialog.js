// The dialog extension's page, its README (extensions/dialog/README.md), in French, keyed by its English.
export default {
    dialog: 'dialog',
    'Open and message dialogs everywhere, save dialogs on the desktop.':
        'Boîtes de dialogue d’ouverture et de message partout, d’enregistrement sur les plateformes de bureau.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Elle est fournie avec `@crossbind/extension-app`\u00a0: il n’y a rien à installer ni à déclarer.',
    Use: 'Utilisation',
    "`dialog.open` and `dialog.save` resolve with what the user picked, or `null` when they cancel; `dialog.message` with the index of the button clicked. A file a dialog picked is one the page's `shell` functions may reach during this run. One dialog shows at a time, and another rejects while it does, but one asked while a message dialog whose call was cancelled is still closing waits for it, then shows.":
        '`dialog.open` et `dialog.save` se résolvent avec ce qui a été choisi, ou avec `null` en cas d’annulation\u202f; `dialog.message`, avec l’indice du bouton cliqué. Un fichier choisi dans une boîte de dialogue est accessible aux fonctions `shell` de la page pendant cette exécution. Une seule boîte de dialogue s’affiche à la fois, et une autre est rejetée pendant ce temps, mais une boîte demandée pendant qu’une boîte de message dont l’appel a été annulé est encore en train de se fermer attend qu’elle se ferme, puis s’affiche.',
    Platforms: 'Plateformes',
    '`dialog.open` and `dialog.message` on macOS, Linux, Windows, iOS and Android; `dialog.save` on macOS, Linux and Windows.':
        '`dialog.open` et `dialog.message` sur macOS, Linux, Windows, iOS et Android\u202f; `dialog.save` sur macOS, Linux et Windows.',
    "On a phone, `dialog.open` shows the system's document picker, without a title, and gives copies of the picked files in a temporary folder the system may empty. With `directory: true` an iOS app gets the folder itself, which it reaches while it runs; Android picks files only. Android filters by type where it knows an extension's type, and offers any file otherwise. A phone saves the page's files as downloads: the export sheet on iOS, the save picker on Android.":
        'Sur un téléphone, `dialog.open` affiche le sélecteur de documents du système, sans titre, et donne des copies des fichiers choisis dans un dossier temporaire que le système peut vider. Avec `directory: true`, une app iOS obtient le dossier lui-même, auquel elle accède tant qu’elle s’exécute\u202f; Android ne choisit que des fichiers. Android filtre par type quand il connaît le type d’une extension de fichier, et propose sinon n’importe quel fichier. Un téléphone enregistre les fichiers de la page comme des téléchargements\u00a0: la feuille d’exportation sur iOS, le sélecteur d’emplacement sur Android.',
    'Replace or leave out': 'Remplacer ou omettre',
    "It holds the role `dialog`. An extension with `replaces: 'dialog'` takes it; `without: ['dialog']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Elle tient le rôle `dialog`. Une extension avec `replaces: 'dialog'` le prend\u202f; `without: ['dialog']` dans `crossbind.config.js` l’omet. [Le guide](/guide/using-extensions/#replace) montre comment procéder, et [la référence](/reference/extension-api/host/#the-host-s-own-extensions) ce à quoi répond un remplaçant.",
    '[The reference](/reference/js/app/#the-app-s-functions) has every option.':
        '[La référence](/reference/js/app/#the-app-s-functions) décrit toutes les options.',
};
