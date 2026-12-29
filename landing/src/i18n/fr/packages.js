import { mobile } from './extensions/index.js';

// What crossbind's own packages say of themselves (each package.json's description, as the guide shows it) in French,
// keyed by the English. Pages fill them into their own sentences, so a package published in a later release reads in
// French from the start; test/i18n.test.mjs holds them to the packages.
export default {
    ...mobile.packages,
    "Native controls, forms and lists for app pages, with React, Vue and Svelte adapters.": "Contrôles, formulaires et listes natifs pour les pages des applications avec des adaptateurs React, Vue et Svelte.",
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        'Handoff sur iOS et macOS, pour les activités utilisateur que la page définit et reprend.',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        'Envoie une app iOS ou macOS vers App Store Connect, pour TestFlight et App Review.',
    "The system clipboard's text, read and written whenever the system lets an app.":
        'Le texte du presse-papiers du système, lu et écrit chaque fois que le système le permet à une app.',
    'Sends an Android app to the Meta Horizon Store, to testers first and then to everyone.':
        'Envoie une app Android sur le Meta Horizon Store, d’abord au groupe de test, puis à tout le monde.',
    "Sends a Linux app's snaps to the Snap Store, to testers first and then to everyone.":
        'Envoie les snaps d’une app Linux sur le Snap Store, d’abord au groupe de test, puis à tout le monde.',
    "An Android app in a window on Meta Quest headsets.":
        "Une application Android dans une fenêtre sur les casques Meta Quest.",
    "A Linux app's snap, strictly confined, for the Snap Store.":
        'Le snap d’une app Linux, à confinement strict, pour le Snap Store.',
    "Puts a desktop app's installers and update on a GitHub release.":
        'Place les installateurs et la mise à jour d’une app de bureau sur une release GitHub.',
    'Sends an Android bundle to a Google Play track, as a draft or a staged rollout.':
        'Envoie un bundle Android sur un canal Google Play, en brouillon ou en déploiement progressif.',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API.":
        'Envoie les paquets MSIX et la fiche d’une app Windows au Microsoft Store via l’API de soumission de l’Espace partenaires.',
    "The quick actions of a phone app's icon.": 'Les actions rapides de l’icône d’une app mobile.',
    "An app's own updates, whole or of its page alone, each checked against its Ed25519 signature.":
        'Les propres mises à jour d’une app, entière ou de sa seule page, chacune vérifiée par sa signature Ed25519.',
};
