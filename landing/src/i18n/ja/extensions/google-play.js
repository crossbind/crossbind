// The google-play extension's page, its README (extensions/google-play/README.md), in Japanese, keyed by its English.
export default {
    'google-play': 'google-play',
    "Sends an Android bundle to a Google Play testing track, puts what the testers have out on production, at a staged rollout's share, and sends the app's listing alone.":
        'Android のバンドルを Google Play のテストトラックに送り、テスターが使っているものを段階的公開の割合で製品版として公開します。アプリの掲載情報だけを送ることもできます。',
    npm: 'npm',
    Source: 'ソース',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        'これはアプリのパッケージマネージャーでインストールし、アプリの `crossbind.config.js` に登録します：',
    Use: '使い方',
    "An upload builds the Android app with the next versionCode Google Play takes and puts its bundle out to the testers of a testing track: `internal` unless `--track` names another. `crossbind app upload -p android` with no store name uses it. A release puts the newest release the testing tracks have out on production, with no build, and `--rollout` gives it to a percent of the users first. The listing in `store/google-play`, its texts, images and settings, goes with a release, or alone with `crossbind app store google-play --send`; an upload sends the release's notes.":
        'アップロードは、Google Play が受け付ける次の versionCode で Android アプリをビルドし、そのバンドルをテストトラックのテスターに公開します。`--track` で別のトラックを指定しない限り、トラックは `internal` です。ストア名なしの `crossbind app upload -p android` もこの拡張機能を使います。リリースは、ビルドを行わずに、テストトラックにある最新のリリースを製品版として公開し、`--rollout` を付けると、まず一定の割合のユーザーに配信します。`store/google-play` の掲載情報（テキスト、画像、設定）は、リリースと一緒に、または `crossbind app store google-play --send` で単独で送られます。アップロードはリリースノートを送ります。',
    Platforms: 'プラットフォーム',
    'An Android app.': 'Android アプリ。',
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) has what it needs before the build, and how it asks for what is missing.':
        'ビルド前に必要なものと、足りないものをどう尋ねるかは [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) にあります。',
};
