// The updater extension's page, its README (extensions/updater/README.md), in Japanese, keyed by its English.
export default {
    updater: 'updater',
    "An app's own updates, whole or of its page alone, each checked against its Ed25519 signature.":
        'Ed25519 署名で毎回検証される、アプリ全体またはページだけのアップデート。',
    npm: 'npm',
    Source: 'ソース',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the address of the manifest an update is listed in and the Ed25519 public key that checks it:":
        'これはアプリのパッケージマネージャーでインストールし、アップデートを載せたマニフェストのアドレスと、それを検証する Ed25519 公開鍵とともに、アプリの `crossbind.config.js` に登録します：',
    Use: '使い方',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install` は `updater.check` が見つけたバージョンをダウンロードし、署名を確認できたらインストールして、アプリを終了し、新しいアプリを開きます。',
    'With `pageUrl` beside `publicKey`, an app from a store takes a new page without a new version there. `npx crossbind updater build` makes that update, `npx crossbind updater upload` puts it into the Cloudflare R2 bucket `uploadTo` names, and the page keeps it with `updater.ready()`. [The guide](/guide/updates/#page-updates) has the steps.':
        '`publicKey` の隣に `pageUrl` を指定すると、ストアから入れたアプリは、ストアに新しいバージョンがなくても新しいページを受け取ります。そのアップデートは `npx crossbind updater build` が作り、`npx crossbind updater upload` が `uploadTo` の指す Cloudflare R2 のバケットに置き、ページが `updater.ready()` で残します。手順は[ガイド](/guide/updates/#page-updates)にあります。',
    "`npx crossbind key create updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        '`npx crossbind key create updater` で鍵ペアを作成します。秘密鍵を `CROSSBIND_UPDATER_PRIVATE_KEY` に入れてビルドすると、各プラットフォームのアップデートと署名済みマニフェストがアプリの横に書き出されます。',
    Platforms: 'プラットフォーム',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there, unless the app takes updates of its page.':
        'macOS、Linux、Windows。Linux アプリは `tar-gz` が作るものから、Windows アプリは `nsis` が作るものから自身をアップデートします。iOS や Android のアプリはストアを通して、MSIX パッケージからインストールした Windows アプリは Windows を通してアップデートされ、アプリがページのアップデートを受け取る場合を除き、そこでは `updater.check()` は拒否されます。',
    'The Mac App Store, the Microsoft Store and the Snap Store update their apps themselves: in the builds they get, updater takes updates of the page alone. GitHub Releases reads its url to warn where the app would not update from the newest release.':
        'Mac App Store、Microsoft Store、Snap Store は自らアプリを更新します。これらのストアに渡すビルドでは、アップデーターはページのアップデートだけを受け取ります。GitHub Releases はその url を読み取り、アプリが最新のリリースから更新されない場合に警告します。',
    '[The reference](/reference/app/updates/) has the manifest and where to put it.':
        'マニフェストとその置き場所は[リファレンス](/reference/app/updates/)にあります。',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        'アップデートの検証に使う Ed25519 と SHA-512 のため、Monocypher 4.0.3（BSD-2-Clause または CC0-1.0）を `native/monocypher/` に同梱しています。出所はその README にあります。',
};
