import { mobile } from './extensions/index.js';

// What crossbind's own packages say of themselves (each package.json's description, as the guide shows it) in Spanish,
// keyed by the English. Pages fill them into their own sentences, so a package published in a later release reads in
// Spanish from the start; test/i18n.test.mjs holds them to the packages.
export default {
    ...mobile.packages,
    "Native controls, forms and lists for app pages, with React, Vue and Svelte adapters.": "Controles, formularios y listas nativos para páginas de aplicaciones con adaptadores para React, Vue y Svelte.",
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        'Handoff en iOS y macOS, para las actividades de usuario que la página define y continúa.',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        'Sube una app de iOS o de macOS a App Store Connect, para TestFlight y App Review.',
    "The system clipboard's text, read and written whenever the system lets an app.":
        'El texto del portapapeles del sistema, leído y escrito siempre que el sistema se lo permita a una app.',
    'Sends an Android app to the Meta Horizon Store, to testers first and then to everyone.':
        'Envía una app de Android a la Meta Horizon Store, primero para quienes la prueban y luego para todo el mundo.',
    "Sends a Linux app's snaps to the Snap Store, to testers first and then to everyone.":
        'Envía los snaps de una app de Linux a la Snap Store, primero para quienes la prueban y luego para todo el mundo.',
    "An Android app in a window on Meta Quest headsets.":
        "Una aplicación Android en una ventana en los visores Meta Quest.",
    "A Linux app's snap, strictly confined, for the Snap Store.":
        'El snap de una app de Linux, con confinamiento estricto, para la Snap Store.',
    "Puts a desktop app's installers and update on a GitHub release.":
        'Pone los instaladores y la actualización de una app de escritorio en una release de GitHub.',
    'Sends an Android bundle to a Google Play track, as a draft or a staged rollout.':
        'Envía un bundle de Android a un segmento de Google Play, como borrador o como lanzamiento por etapas.',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API.":
        'Envía los paquetes MSIX y la ficha de una app de Windows a la Microsoft Store mediante la API de envíos de Partner Center.',
    "The quick actions of a phone app's icon.": 'Las acciones rápidas del icono de una app de teléfono.',
    "An app's own updates, whole or of its page alone, each checked against its Ed25519 signature.":
        'Las actualizaciones propias de una app, entera o solo de su página, cada una comprobada con su firma Ed25519.',
};
