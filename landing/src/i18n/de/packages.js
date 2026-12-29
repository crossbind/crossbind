import { mobile } from './extensions/index.js';

// What crossbind's own packages say of themselves (each package.json's description, as the guide shows it) in German,
// keyed by the English. Pages fill them into their own sentences, so a package published in a later release reads in
// German from the start; test/i18n.test.mjs holds them to the packages.
export default {
    ...mobile.packages,
    "Native controls, forms and lists for app pages, with React, Vue and Svelte adapters.": "Native Steuerelemente, Formulare und Listen für App-Seiten mit Adaptern für React, Vue und Svelte.",
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        'Handoff unter iOS und macOS, für die Benutzeraktivitäten, die die Seite setzt und fortsetzt.',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        'Lädt eine iOS- oder macOS-App zu App Store Connect hoch, für TestFlight und App Review.',
    "The system clipboard's text, read and written whenever the system lets an app.":
        'Der Text der Systemzwischenablage, gelesen und geschrieben, wann immer das System es einer App erlaubt.',
    'Sends an Android app to the Meta Horizon Store, to testers first and then to everyone.':
        'Sendet eine Android-App an den Meta Horizon Store, zuerst für die Testgruppe und dann für alle.',
    "Sends a Linux app's snaps to the Snap Store, to testers first and then to everyone.":
        'Sendet die Snaps einer Linux-App an den Snap Store, zuerst für die Testgruppe und dann für alle.',
    "An Android app in a window on Meta Quest headsets.":
        "Eine Android-App in einem Fenster auf Meta-Quest-Headsets.",
    "A Linux app's snap, strictly confined, for the Snap Store.":
        'Das Snap einer Linux-App, strikt abgeschottet, für den Snap Store.',
    "Puts a desktop app's installers and update on a GitHub release.":
        'Legt die Installer und das Update einer Desktop-App in einem GitHub-Release ab.',
    'Sends an Android bundle to a Google Play track, as a draft or a staged rollout.':
        'Sendet ein Android-Bundle an einen Track von Google Play, als Entwurf oder gestaffeltes Roll-out.',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API.":
        'Sendet die MSIX-Pakete und den Store-Eintrag einer Windows-App über die Einreichungs-API von Partner Center an den Microsoft Store.',
    "The quick actions of a phone app's icon.": 'Die Schnellaktionen des Symbols einer Smartphone-App.',
    "An app's own updates, whole or of its page alone, each checked against its Ed25519 signature.":
        'Die eigenen Updates einer App, ganz oder nur ihrer Seite, jedes gegen seine Ed25519-Signatur geprüft.',
};
