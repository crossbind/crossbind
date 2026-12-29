import { mobile } from './extensions/index.js';

// What crossbind's own packages say of themselves (each package.json's description, as the guide shows it) in Turkish,
// keyed by the English. Pages fill them into their own sentences, so a package published in a later release reads in
// Turkish from the start; test/i18n.test.mjs holds them to the packages.
export default {
    ...mobile.packages,
    "Native controls, forms and lists for app pages, with React, Vue and Svelte adapters.": "Uygulama sayfaları için native denetimler, formlar ve listeler ile React, Vue ve Svelte adaptörleri.",
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        "iOS ve macOS'ta, sayfanın ayarladığı ve sürdürdüğü kullanıcı etkinlikleri için Handoff.",
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        "Bir iOS ya da macOS uygulamasını TestFlight ve App Review için App Store Connect'e yükler.",
    "The system clipboard's text, read and written whenever the system lets an app.":
        'Sistem panosundaki metin; sistem bir uygulamaya izin verdiği her an okunur ve yazılır.',
    'Sends an Android app to the Meta Horizon Store, to testers first and then to everyone.':
        "Bir Android uygulamasını Meta Horizon Store'a, önce test kullanıcılarına, sonra herkese gönderir.",
    "Sends a Linux app's snaps to the Snap Store, to testers first and then to everyone.":
        "Bir Linux uygulamasının snap'lerini Snap Store'a, önce test kullanıcılarına, sonra herkese gönderir.",
    "An Android app in a window on Meta Quest headsets.":
        "Meta Quest gözlüklerinde pencerede açılan bir Android uygulaması.",
    "A Linux app's snap, strictly confined, for the Snap Store.":
        "Bir Linux uygulamasının Snap Store için sıkı yalıtılmış snap'i.",
    "Puts a desktop app's installers and update on a GitHub release.":
        "Bir masaüstü uygulamasının yükleyicilerini ve güncellemesini bir GitHub release'ine koyar.",
    'Sends an Android bundle to a Google Play track, as a draft or a staged rollout.':
        "Bir Android bundle'ını taslak olarak ya da aşamalı kullanıma sunmayla bir Google Play kanalına gönderir.",
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API.":
        "Bir Windows uygulamasının MSIX paketlerini ve mağaza sayfasını Partner Center'ın gönderim API'si üzerinden Microsoft Store'a gönderir.",
    "The quick actions of a phone app's icon.":
        'Bir telefon uygulamasının simgesindeki hızlı işlemler.',
    "An app's own updates, whole or of its page alone, each checked against its Ed25519 signature.":
        'Bir uygulamanın kendi güncellemeleri, bütünüyle ya da yalnızca sayfası için; her biri Ed25519 imzasıyla denetlenir.',
};
