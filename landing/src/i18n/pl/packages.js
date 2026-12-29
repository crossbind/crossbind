import { mobile } from './extensions/index.js';

// What crossbind's own packages say of themselves (each package.json's description, as the guide shows it) in Polish,
// keyed by the English. Pages fill them into their own sentences, so a package published in a later release reads in
// Polish from the start; test/i18n.test.mjs holds them to the packages.
export default {
    ...mobile.packages,
    "Native controls, forms and lists for app pages, with React, Vue and Svelte adapters.": "Natywne kontrolki, formularze i listy na stronach aplikacji oraz adaptery dla React, Vue i Svelte.",
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        'Handoff w systemach iOS i macOS, dla aktywności użytkownika, które strona ustawia i kontynuuje.',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        'Przesyła aplikację iOS lub macOS do serwisu App Store Connect, dla usługi TestFlight i weryfikacji App Review.',
    "The system clipboard's text, read and written whenever the system lets an app.":
        'Tekst schowka systemowego, odczytywany i zapisywany zawsze, gdy system pozwala na to aplikacji.',
    'Sends an Android app to the Meta Horizon Store, to testers first and then to everyone.':
        'Wysyła aplikację dla systemu Android do Meta Horizon Store, najpierw dla testerów, a potem dla wszystkich.',
    "Sends a Linux app's snaps to the Snap Store, to testers first and then to everyone.":
        'Wysyła snapy aplikacji dla systemu Linux do Snap Store, najpierw dla testerów, a potem dla wszystkich.',
    "An Android app in a window on Meta Quest headsets.":
        "Aplikacja na Androida w oknie na goglach Meta Quest.",
    "A Linux app's snap, strictly confined, for the Snap Store.":
        'Snap aplikacji dla systemu Linux, ściśle odizolowany, do sklepu Snap Store.',
    "Puts a desktop app's installers and update on a GitHub release.":
        'Umieszcza instalatory i aktualizację aplikacji desktopowej w wydaniu w serwisie GitHub.',
    'Sends an Android bundle to a Google Play track, as a draft or a staged rollout.':
        'Wysyła pakiet aplikacji Android na ścieżkę w sklepie Google Play jako wersję roboczą lub we wdrażaniu etapowym.',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API.":
        'Wysyła pakiety MSIX i informacje o aplikacji Windows do sklepu Microsoft Store przez API zgłoszeń Centrum partnerskiego.',
    "The quick actions of a phone app's icon.": 'Szybkie czynności ikony aplikacji na telefonie.',
    "An app's own updates, whole or of its page alone, each checked against its Ed25519 signature.":
        'Własne aktualizacje aplikacji, całej lub samej jej strony, każda sprawdzana na podstawie podpisu Ed25519.',
};
