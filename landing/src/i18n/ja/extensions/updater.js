// The updater extension's page, its README (extensions/updater/README.md), in Japanese, keyed by its English.
export default {
    updater: 'updater',
    "A desktop app's own updates, each checked against its Ed25519 signature.":
        'Ed25519 署名で毎回検証される、デスクトップアプリ自身のアップデート。',
    npm: 'npm',
    Source: 'ソース',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the address of the manifest an update is listed in and the Ed25519 public key that checks it:":
        'これはアプリのパッケージマネージャーでインストールし、アップデートを載せたマニフェストのアドレスと、それを検証する Ed25519 公開鍵とともに、アプリの `crossbind.config.js` に登録します：',
    Use: '使い方',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install` は `updater.check` が見つけたバージョンをダウンロードし、署名を確認できたらインストールして、アプリを終了し、新しいアプリを開きます。',
    "`npx crossbind app key updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        '`npx crossbind app key updater` で鍵ペアを作成します。秘密鍵を `CROSSBIND_UPDATER_PRIVATE_KEY` に入れてビルドすると、各プラットフォームのアップデートと署名済みマニフェストがアプリの横に書き出されます。',
    Platforms: 'プラットフォーム',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'macOS、Linux、Windows。Linux アプリは `tar-gz` が作るものから、Windows アプリは `nsis` が作るものから自身をアップデートします。iOS や Android のアプリはストアを通して、MSIX パッケージからインストールした Windows アプリは Windows を通してアップデートされ、そこでは `updater.check()` は拒否されます。',
    "A store whose build takes no update of the app's own, as the Microsoft Store and the Mac App Store, leaves updater out of the build it publishes. GitHub Releases reads its url to warn where the app would not update from the newest release.":
        'Microsoft Store や Mac App Store のように、ビルドがアプリ独自のアップデートを受け付けないストアは、公開するビルドからアップデーターを除外します。GitHub Releases はその url を読み取り、アプリが最新のリリースから更新されない場合に警告します。',
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) has the manifest and where to put it.':
        'マニフェストとその置き場所は [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) にあります。',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        'アップデートの検証に使う Ed25519 と SHA-512 のため、Monocypher 4.0.3（BSD-2-Clause または CC0-1.0）を `native/monocypher/` に同梱しています。出所はその README にあります。',
};
