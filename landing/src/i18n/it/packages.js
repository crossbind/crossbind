import { mobile } from './extensions/index.js';

// What crossbind's own packages say of themselves (each package.json's description, as the guide shows it) in Italian,
// keyed by the English. Pages fill them into their own sentences, so a package published in a later release reads in
// Italian from the start; test/i18n.test.mjs holds them to the packages.
export default {
    ...mobile.packages,
    "Native controls, forms and lists for app pages, with React, Vue and Svelte adapters.": "Controlli, moduli ed elenchi nativi per le pagine delle app con adattatori per React, Vue e Svelte.",
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        'Handoff su iOS e macOS, per le attività utente che la pagina imposta e riprende.',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        'Carica un’app iOS o macOS su App Store Connect, per TestFlight e App Review.',
    "The system clipboard's text, read and written whenever the system lets an app.":
        'Il testo degli appunti di sistema, letto e scritto ogni volta che il sistema lo consente a un’app.',
    'Sends an Android app to the Meta Horizon Store, to testers first and then to everyone.':
        'Invia un’app Android al Meta Horizon Store, prima ai tester e poi a tutti.',
    "Sends a Linux app's snaps to the Snap Store, to testers first and then to everyone.":
        'Invia gli snap di un’app Linux allo Snap Store, prima ai tester e poi a tutti.',
    "An Android app in a window on Meta Quest headsets.":
        "Un’app Android in una finestra sui visori Meta Quest.",
    "A Linux app's snap, strictly confined, for the Snap Store.":
        'Lo snap di un’app Linux, con confinamento rigoroso, per lo Snap Store.',
    "Puts a desktop app's installers and update on a GitHub release.":
        'Mette gli installer e l’aggiornamento di un’app desktop in una release GitHub.',
    'Sends an Android bundle to a Google Play track, as a draft or a staged rollout.':
        'Invia un bundle Android a un canale di Google Play, come bozza o con un’implementazione graduale.',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API.":
        'Invia i pacchetti MSIX e la scheda di un’app Windows al Microsoft Store tramite l’API di invio del Centro per i partner.',
    "The quick actions of a phone app's icon.": 'Le azioni rapide dell’icona di un’app per telefono.',
    "An app's own updates, whole or of its page alone, each checked against its Ed25519 signature.":
        'Gli aggiornamenti propri di un’app, intera o della sola pagina, ciascuno verificato con la sua firma Ed25519.',
};
