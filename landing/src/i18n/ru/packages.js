import { mobile } from './extensions/index.js';

// What crossbind's own packages say of themselves (each package.json's description, as the guide shows it) in Russian,
// keyed by the English. Pages fill them into their own sentences, so a package published in a later release reads in
// Russian from the start; test/i18n.test.mjs holds them to the packages.
export default {
    ...mobile.packages,
    "Native controls, forms and lists for app pages, with React, Vue and Svelte adapters.": "Нативные элементы управления, формы и списки для страниц приложения с адаптерами для React, Vue и Svelte.",
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        'Handoff на iOS и macOS для пользовательских активностей, которые страница задаёт и продолжает.',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        'Загружает приложение для iOS или macOS в App Store Connect для TestFlight и App Review.',
    "The system clipboard's text, read and written whenever the system lets an app.":
        'Текст системного буфера обмена: чтение и запись, когда система разрешает это приложению.',
    'Sends an Android app to the Meta Horizon Store, to testers first and then to everyone.':
        'Отправляет приложение для Android в Meta Horizon Store, сначала тестировщикам, затем всем.',
    "Sends a Linux app's snaps to the Snap Store, to testers first and then to everyone.":
        'Отправляет snap-пакеты приложения для Linux в Snap Store, сначала тестировщикам, затем всем.',
    "An Android app in a window on Meta Quest headsets.":
        "Приложение Android в окне на шлемах Meta Quest.",
    "A Linux app's snap, strictly confined, for the Snap Store.":
        'Snap приложения для Linux со строгой изоляцией, для Snap Store.',
    "Puts a desktop app's installers and update on a GitHub release.":
        'Выкладывает установщики и обновление десктопного приложения в релиз на GitHub.',
    'Sends an Android bundle to a Google Play track, as a draft or a staged rollout.':
        'Отправляет Android-бандл в трек Google Play как черновик или поэтапное развёртывание.',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API.":
        'Отправляет MSIX-пакеты и страницу приложения для Windows в Microsoft Store через API отправки Partner Center.',
    "The quick actions of a phone app's icon.": 'Быстрые действия значка приложения на телефоне.',
    "An app's own updates, whole or of its page alone, each checked against its Ed25519 signature.":
        'Собственные обновления приложения, целиком или только его страницы, каждое из которых проверяется по подписи Ed25519.',
};
