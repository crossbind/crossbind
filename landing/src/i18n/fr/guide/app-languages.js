// The guide's "App languages" page (src/guide/pages/app-languages.js) in French, keyed by its English.
export default {
    'App languages': 'Langues d’une app',
    "Show a crossbind app in its user's language, and let them choose another in the app.":
        'Affichez une app crossbind dans la langue de la personne qui l’utilise, et laissez-la en choisir une autre dans l’app.',
    "List the languages your page has. The app opens in the one its user's system prefers, and your page can offer the others.":
        'Listez les langues de votre page. L’app s’ouvre dans celle que préfère le système, et votre page peut proposer les autres.',
    'List the languages': 'Lister les langues',
    "Add `languages` to `app()`, the default first. Give each device's reason in every one of them.":
        'Ajoutez `languages` à `app()`, la langue par défaut en premier. Donnez la raison de chaque périphérique dans chacune d’elles.',
    "The system now lists these languages for your app, and shows its own dialogs and a macOS app's menus in the one in use.":
        'Le système liste désormais ces langues pour votre app, et affiche ses propres boîtes de dialogue et les menus d’une app macOS dans celle qui est utilisée.',
    'Show the page in it': 'Afficher la page dans cette langue',
    "`language.read()` answers the language to show. Your page's words are your own: load them with any i18n library, or from a file for each language.":
        '`language.read()` renvoie la langue à afficher. Les textes de la page sont les vôtres\u00a0: chargez-les avec n’importe quelle bibliothèque i18n, ou depuis un fichier par langue.',
    "The event `active` comes as the app returns to the front, where its user may have changed the language in the system's settings meanwhile.":
        'L’événement `active` arrive quand l’app revient au premier plan, alors que la langue a pu changer entre-temps dans les réglages du système.',
    'Let the user choose': 'Laisser choisir la langue',
    '`language.choose()` keeps a language for this app, and `null` follows the system again. It answers as `read()` does, so the page changes at once.':
        '`language.choose()` garde une langue pour cette app, et `null` suit de nouveau le système. La réponse est la même que celle de `read()`, la page change donc aussitôt.',
    "On iOS, macOS and Android 13 or later the choice is the system's own setting for the app, so the app and the system's settings always agree. Android 12, Windows and Linux have no such setting, and the app keeps the choice itself.":
        'Sur iOS, macOS et Android 13 ou ultérieur, le choix est le réglage propre au système pour l’app, si bien que l’app et les réglages du système concordent toujours. Android 12, Windows et Linux n’ont pas de réglage de ce genre, et l’app garde elle-même le choix.',
    "What the system draws, such as a macOS app's menus, takes the new language when the app next starts. See [the functions](/reference/js/app/#language) and [the settings](/reference/app/window/#settings).":
        'Ce que dessine le système, comme les menus d’une app macOS, prend la nouvelle langue au prochain démarrage de l’app. Consultez [les fonctions](/reference/js/app/#language) et [les réglages](/reference/app/window/#settings).',
    'Right-to-left languages': 'Langues de droite à gauche',
    'Set `dir="rtl"` on the page for Arabic, Hebrew or Persian, and write your styles with logical properties, such as `margin-inline-start`.':
        'Mettez `dir="rtl"` sur la page pour l’arabe, l’hébreu ou le persan, et écrivez vos styles avec des propriétés logiques, comme `margin-inline-start`.',
};
