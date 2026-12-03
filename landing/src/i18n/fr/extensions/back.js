// The back extension's page, its README (extensions/back/README.md), in French, keyed by its English.
export default {
    back: 'back',
    "Android's Back, which a page takes while it shows what Back closes.":
        'Le bouton Retour d’Android, qu’une page prend en charge tant qu’elle affiche ce que Retour ferme.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Elle est fournie avec `@crossbind/core-app-host`\u00a0: il n’y a rien à installer ni à déclarer.',
    Use: 'Utilisation',
    "`back.take(listener)` resolves once the app holds Back for the page, with the function that lets go of it. While it is taken, each Back calls `listener` and does nothing else: the page's history stays where it is, and the app stays in front. Of several takers the newest alone hears a Back, and once it lets go, the one before it hears the next. While the keyboard shows, Back is the keyboard's, as it is with none taken: it takes the keyboard down, and no listener hears it; the next Back is the newest taker's. With none, Back is the app's own: back in the page's history first, and out of the app with none, by the system's own back, whose animation of leaving shows.":
        '`back.take(listener)` se résout, une fois que l’app détient Retour pour la page, avec la fonction qui le libère. Tant que Retour est pris en charge, chaque appui sur Retour appelle `listener` et ne fait rien d’autre\u00a0: l’historique de la page reste où il est, et l’app reste au premier plan. Si plusieurs appels le prennent en charge, seul le plus récent reçoit un appui sur Retour, et, une fois qu’il le libère, le précédent reçoit le suivant. Tant que le clavier est affiché, Retour revient au clavier, comme lorsque personne ne l’a pris en charge\u00a0: il masque le clavier, et aucun écouteur ne le reçoit\u202f; l’appui suivant revient à la prise en charge la plus récente. Sans prise en charge, Retour reste celui de l’app\u00a0: d’abord en arrière dans l’historique de la page, puis, faute d’historique, hors de l’app, par le retour propre au système, dont l’animation de sortie s’affiche.',
    "The function that lets go returns nothing and may be called again. A page that goes, by a reload or another page, lets go of all it took. A `listener` that throws leaves Back taken, and its error is the page's, as any uncaught one.":
        'La fonction qui libère Retour ne renvoie rien et peut être rappelée. Une page qui s’en va, par un rechargement ou une autre page, libère tout ce qu’elle a pris en charge. Un `listener` qui lève une exception laisse Retour pris en charge, et son erreur revient à la page, comme toute erreur non interceptée.',
    Platforms: 'Plateformes',
    "Android, for pages of the role `app`: a page of another role, as a project's in the crossbind app, is refused in the host's words for a role. macOS, iOS, Linux and Windows have no Back: there `back.take` resolves with a function that does nothing, asks the app for nothing, and never calls `listener`.":
        'Android, pour les pages de rôle `app`\u00a0: une page d’un autre rôle, comme celle d’un projet dans l’app crossbind, est refusée avec le message que l’hôte donne pour un rôle. macOS, iOS, Linux et Windows n’ont pas de bouton Retour\u00a0: là, `back.take` se résout avec une fonction qui ne fait rien, ne demande rien à l’app et n’appelle jamais `listener`.',
    'Replace or leave out': 'Remplacer ou omettre',
    "It holds the role `back`. An extension with `replaces: 'back'` takes it; `app: { without: ['back'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Elle tient le rôle `back`. Une extension avec `replaces: 'back'` le prend\u202f; `app: { without: ['back'] }` dans `crossbind.config.js` l’omet. [Le guide](/guide/extensions/#replace) montre comment procéder, et [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ce à quoi répond un remplaçant.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has the app's other functions.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) décrit les autres fonctions de l’app.',
};
