// The page-feel extension's page, its README (extensions/page-feel/README.md), in French, keyed by its English.
export default {
    'page-feel': 'page-feel',
    "A page that behaves as an app's own view, not as a web page.":
        'Une page qui se comporte comme une vue propre à l’app, pas comme une page web.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Elle est fournie avec `@crossbind/core-app-host`\u00a0: il n’y a rien à installer ni à déclarer.',
    'What it does': 'Ce qu’elle fait',
    'The page': 'La page',
    Phones: 'Téléphones',
    Desktop: 'Bureau',
    'Zoom, by a pinch, a double tap or focusing a small input':
        'Zoom par pincement, double appui ou focus sur un petit champ',
    Off: 'Désactivé',
    'Off on Windows, where Ctrl and the wheel zoom the page':
        'Désactivé sur Windows, où Ctrl et la molette gèrent le zoom',
    'The window moving past its edges': 'Fenêtre qui défile au-delà de ses bords',
    'Only where the page scrolls': 'Seulement là où la page défile',
    'Selecting text, and the I-beam over it': 'Sélection de texte, et curseur en I au survol',
    'Only in what its user edits': 'Seulement dans le contenu modifiable',
    'The menu of a long press or a right click': 'Menu d’un appui long ou d’un clic droit',
    'Only on what its user edits': 'Seulement sur le contenu modifiable',
    'Dragging an image or a link out': 'Glisser une image ou un lien hors de la page',
    'The grey flash of a tap': 'Surbrillance grise d’un appui',
    'A tapped element staying `:hover`': 'Élément qui reste en `:hover` après un appui',
    'Its `:hover` styles show as pressed, while the finger is down': 'Ses styles `:hover` s’affichent pendant l’appui',
    "Windows' status bar, autofill, swipe navigation and browser keys":
        'Barre d’état, saisie automatique, navigation par balayage et raccourcis du navigateur, sur Windows',
    'Off in a build for its users': 'Désactivé dans un build de production',
    "A build for development keeps the right-click menu, for Inspect Element, and on Windows the browser's keys.":
        'Un build de développement garde le menu du clic droit, pour «\u00a0Inspect Element\u00a0», et, sur Windows, les raccourcis du navigateur.',
    "Every style it adds loses to any rule of the app's, so the app can undo it where it wants:":
        'Chaque style qu’elle ajoute cède le pas à toute règle de l’app, qui peut donc l’annuler là où elle le veut\u00a0:',
    'An app that names `maximum-scale` or `user-scalable` in its own viewport keeps its zoom.':
        'Une app qui indique `maximum-scale` ou `user-scalable` dans son propre viewport garde son zoom.',
    Platforms: 'Plateformes',
    'macOS, iOS, Android, Linux and Windows.': 'macOS, iOS, Android, Linux et Windows.',
    'Replace or leave out': 'Remplacer ou omettre',
    "It holds the role `page-feel`. An extension with `replaces: 'page-feel'` takes it; `app: { without: ['page-feel'] }` in `crossbind.config.js` leaves it out, and the page behaves as in a browser.":
        "Elle tient le rôle `page-feel`. Une extension avec `replaces: 'page-feel'` le prend\u202f; `app: { without: ['page-feel'] }` dans `crossbind.config.js` l’omet, et la page se comporte alors comme dans un navigateur.",
};
