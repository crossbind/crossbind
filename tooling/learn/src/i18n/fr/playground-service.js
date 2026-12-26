// What the playground service answers with (tooling/cloud-contracts/playground.js) and what its compiler says of a project it
// will not take (tooling/playground/compiler/validate.js), in French, keyed by the English they send. A message that names
// a number stays English.
export default {
    'Send JSON.': 'Envoyez du JSON.',
    'The body is not JSON.': 'Le corps de la requête n’est pas du JSON.',
    'The compiler is restarting; try again in a moment.': 'Le compilateur redémarre\u202f; réessayez dans un instant.',
    'The compiler is busy; try again in a moment.': 'Le compilateur est occupé\u202f; réessayez dans un instant.',
    'The compiler failed; try again later.': 'Le compilateur a échoué\u202f; réessayez plus tard.',
    'The playground has run out of compiles for today; it opens again tomorrow.':
        'Le Playground a épuisé ses compilations pour aujourd’hui\u202f; il rouvre demain.',
    'The playground is paused; the examples on this page still run.':
        'Le Playground est en pause\u202f; les exemples de cette page fonctionnent toujours.',
    'Compiles are accepted from the playground page only.':
        'Les compilations ne sont acceptées que depuis la page du Playground.',
    'This account was deleted; sign in again to make a new one.':
        'Ce compte a été supprimé\u202f; reconnectez-vous pour en créer un nouveau.',
    'This account or network may not compile here.': 'Ce compte ou ce réseau n’est pas autorisé à compiler ici.',
    'This account was signed out everywhere; sign in again.':
        'Ce compte a été déconnecté partout\u202f; reconnectez-vous.',
    'The browser check did not pass; reload the page and try again.':
        'La vérification du navigateur a échoué\u202f; rechargez la page et réessayez.',
    'Sign out from the playground page.': 'Déconnectez-vous depuis la page du Playground.',
    'crossbind cloud answers over https alone.': 'crossbind cloud ne répond qu’en https.',
    'Too many requests from this network; try again in a minute.':
        'Trop de requêtes depuis ce réseau\u202f; réessayez dans une minute.',
    'Not found.': 'Introuvable.',
    'Send {"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]}.':
        'Envoyez {"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]}.',
    'Each file must be text.': 'Chaque fichier doit être du texte.',
    'Send "packages" as a list of package ids.': 'Envoyez "packages" sous forme de liste d’identifiants de paquets.',
    'Send {"files": {...}, "packages": [...]} and nothing else.':
        'Envoyez {"files": {...}, "packages": [...]} et rien d’autre.',
    'Nothing to bind: add a header or a Rust file under native/, or a package main.js imports.':
        'Rien à exposer à JavaScript\u00a0: ajoutez un fichier d’en-tête ou un fichier Rust sous native/, ou un paquet que main.js importe.',
};
