// The snap-store extension's page, its README (extensions/snap-store/README.md), in Japanese, keyed by its English.
export default {
    'snap-store': 'snap-store',
    "Sends a Linux app's snaps to a testing channel of the Snap Store, puts what the testers have out to everyone, and sends the app's page.":
        'Linux アプリの snap を Snap Store のテスト用チャンネルに送り、テスターの手元にあるものをすべての人に公開し、アプリのページを送ります。',
    npm: 'npm',
    Source: 'ソース',
    Install: 'インストール',
    "That installs both with the app's package manager and lists them in the app's `crossbind.config.js`:":
        'これは両方をアプリのパッケージマネージャーでインストールし、アプリの `crossbind.config.js` に登録します：',
    Use: '使い方',
    'An upload builds a snap for each architecture and puts it on a testing channel: `edge` unless `--channel` names `beta` or `candidate`. A release puts the newest snaps the testing channels have on `stable`, with no build, and `--rollout` gives them to a percent of the devices first. The page in `store/snap-store` goes with a release, or alone with `crossbind store snap-store --send`.':
        'アップロードは、アーキテクチャごとに snap をビルドし、テスト用チャンネルに置きます。`--channel` で `beta` か `candidate` を指定しない限り、チャンネルは `edge` です。リリースは、テスト用チャンネルにある最新の snap を、ビルドを行わずに `stable` に置き、`--rollout` を付けると、まず一定の割合のデバイスに配信します。`store/snap-store` のページは、リリースと一緒に、または `crossbind store snap-store --send` で単独で送られます。',
    Platforms: 'プラットフォーム',
    'A Linux app, which [`snap()`](/extensions/snap/) packs.': '[`snap()`](/extensions/snap/) がパッケージ化する Linux アプリ。',
    "[The guide](/guide/snap-store/) has what it needs, how it signs in and the page's files.":
        '必要なもの、サインインの方法、ページのファイルは[ガイド](/guide/snap-store/)にあります。',
};
