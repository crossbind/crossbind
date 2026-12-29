import { mobile } from './extensions/index.js';

// What crossbind's own packages say of themselves (each package.json's description, as the guide shows it) in Brazilian Portuguese,
// keyed by the English. Pages fill them into their own sentences, so a package published in a later release reads in
// Brazilian Portuguese from the start; test/i18n.test.mjs holds them to the packages.
export default {
    ...mobile.packages,
    "Native controls, forms and lists for app pages, with React, Vue and Svelte adapters.": "Controles, formulários e listas nativos para páginas de aplicativos com adaptadores para React, Vue e Svelte.",
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        'O Handoff no iOS e no macOS, para as atividades do usuário que a página define e continua.',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        'Envia um app de iOS ou de macOS ao App Store Connect, para o TestFlight e o App Review.',
    "The system clipboard's text, read and written whenever the system lets an app.":
        'O texto da área de transferência do sistema, lido e escrito sempre que o sistema permite a um app.',
    'Sends an Android app to the Meta Horizon Store, to testers first and then to everyone.':
        'Envia um app Android para a Meta Horizon Store, primeiro para os testadores e depois para todos.',
    "Sends a Linux app's snaps to the Snap Store, to testers first and then to everyone.":
        'Envia os snaps de um app de Linux para a Snap Store, primeiro para os testadores e depois para todos.',
    "An Android app in a window on Meta Quest headsets.":
        "Um app Android em uma janela nos headsets Meta Quest.",
    "A Linux app's snap, strictly confined, for the Snap Store.":
        'O snap de um app de Linux, com confinamento estrito, para a Snap Store.',
    "Puts a desktop app's installers and update on a GitHub release.":
        'Coloca os instaladores e a atualização de um app de desktop em uma release do GitHub.',
    'Sends an Android bundle to a Google Play track, as a draft or a staged rollout.':
        'Envia um bundle de Android a uma faixa do Google Play, como rascunho ou como lançamento gradual.',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API.":
        'Envia os pacotes MSIX e a página da loja de um app de Windows à Microsoft Store pela API de envios do Partner Center.',
    "The quick actions of a phone app's icon.": 'As ações rápidas do ícone de um app de celular.',
    "An app's own updates, whole or of its page alone, each checked against its Ed25519 signature.":
        'As atualizações próprias de um app, inteiro ou só da página dele, cada uma verificada pela assinatura Ed25519 dela.',
};
