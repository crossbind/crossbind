// The updater extension's page, its README (extensions/updater/README.md), in Japanese, keyed by its English.
export default {
    updater: 'updater',
    "A desktop app's own updates, each checked against its Ed25519 signature.":
        'Ed25519 署名で毎回検証される、デスクトップアプリ自身のアップデート。',
    npm: 'npm',
    Source: 'ソース',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` に含まれているので、インストールも設定への記載も要りません。',
    Use: '使い方',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install` は `updater.check` が見つけたバージョンをダウンロードし、署名を確認できたらインストールして、アプリを終了し、新しいアプリを開きます。',
    Options: 'オプション',
    "`app.updater` turns it on: `{ url, publicKey }`, the address of the manifest an update is listed in and the Ed25519 public key that checks it. `npx crossbind app key updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        '`app.updater` で有効にします。`{ url, publicKey }` は、アップデートが記載されるマニフェストのアドレスと、それを検証する Ed25519 公開鍵です。`npx crossbind app key updater` で鍵ペアを作ります。`CROSSBIND_UPDATER_PRIVATE_KEY` に秘密鍵を入れてビルドすると、各プラットフォームのアップデートと署名済みのマニフェストがアプリの横に書き出されます。',
    Platforms: 'プラットフォーム',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'macOS、Linux、Windows。Linux アプリは `tar-gz` が作るものから、Windows アプリは `nsis` が作るものから自身をアップデートします。iOS や Android のアプリはストアを通して、MSIX パッケージからインストールした Windows アプリは Windows を通してアップデートされ、そこでは `updater.check()` は拒否されます。',
    'Replace or leave out': '置き換えと除外',
    "It holds the role `updater`. An extension with `replaces: 'updater'` takes it; `app: { without: ['updater'] }` in `crossbind.config.js` leaves it out. Its update goes with it. Leaving it out while `app.updater` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "この拡張機能は `updater` の役割を担います。`replaces: 'updater'` を持つ拡張機能がこれを置き換え、`crossbind.config.js` の `app: { without: ['updater'] }` で除外できます。除外すると、アップデートも作られなくなります。`app.updater` を設定したまま除外すると、ビルドは停止します。方法は[ガイド](/guide/extensions/#replace)に、置き換える拡張機能が応えるべきことは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) にあります。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) has the manifest and where to put it.':
        'マニフェストとその置き場所は [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) にあります。',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        'アップデートの検証に使う Ed25519 と SHA-512 のため、Monocypher 4.0.3（BSD-2-Clause または CC0-1.0）を `native/monocypher/` に同梱しています。出所はその README にあります。',
};
