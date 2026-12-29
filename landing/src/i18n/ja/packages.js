import { mobile } from './extensions/index.js';

// What crossbind's own packages say of themselves (each package.json's description, as the guide shows it) in Japanese,
// keyed by the English. Pages fill them into their own sentences, so a package published in a later release reads in
// Japanese from the start; test/i18n.test.mjs holds them to the packages.
export default {
    ...mobile.packages,
    "Native controls, forms and lists for app pages, with React, Vue and Svelte adapters.": "アプリページ用のネイティブコントロール、フォーム、リストと React、Vue、Svelte のアダプター。",
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        'ページが設定して引き継ぐユーザーアクティビティのための、iOS と macOS の Handoff。',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        'iOS や macOS のアプリを、TestFlight と App Review のために App Store Connect にアップロードします。',
    "The system clipboard's text, read and written whenever the system lets an app.":
        'システムのクリップボードのテキストを、システムがアプリに許可するときに読み書きします。',
    'Sends an Android app to the Meta Horizon Store, to testers first and then to everyone.':
        'Android アプリを Meta Horizon Store に送り、まずテスターに、その後すべての人に公開します。',
    "Sends a Linux app's snaps to the Snap Store, to testers first and then to everyone.":
        'Linux アプリの snap を Snap Store に送り、まずテスターに、その後すべての人に公開します。',
    "An Android app in a window on Meta Quest headsets.":
        "Meta Quest ヘッドセットのウィンドウで開く Android アプリ。",
    "A Linux app's snap, strictly confined, for the Snap Store.": 'Snap Store 向けの、厳格に隔離された Linux アプリの snap。',
    "Puts a desktop app's installers and update on a GitHub release.":
        'デスクトップアプリのインストーラーとアップデートを GitHub Release に配置します。',
    'Sends an Android bundle to a Google Play track, as a draft or a staged rollout.':
        'Android のバンドルを、下書きまたは段階的公開として Google Play のトラックに送信。',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API.":
        'Windows アプリの MSIX パッケージと掲載情報を、パートナーセンターの申請 API で Microsoft Store に送信。',
    "The quick actions of a phone app's icon.": 'スマートフォンアプリのアイコンのクイックアクション。',
    "An app's own updates, whole or of its page alone, each checked against its Ed25519 signature.":
        'Ed25519 署名で毎回検証される、アプリ全体またはページだけのアップデート。',
};
