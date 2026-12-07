// The msix extension's page, its README (extensions/msix/README.md), in Japanese, keyed by its English.
export default {
    msix: 'msix',
    "A Windows app's MSIX package: for the Microsoft Store, which signs, hosts and updates it, or handed out, signed with the app's key.":
        'Windows アプリの MSIX パッケージ。署名、ホスティング、アップデートを行う Microsoft Store 向けにも、アプリの鍵で署名して配布する形にもできます。',
    npm: 'npm',
    Source: 'ソース',
    'It comes with `@crossbind/extension-app`, which has it in every app.':
        '`@crossbind/extension-app` に含まれており、すべてのアプリに入っています。',
    Use: '使い方',
    'For the Store, the app installs it and lists it with the identity Partner Center\'s Product identity page shows once the app\'s name is reserved as an "MSIX or PWA app":':
        'ストア向けには、アプリがこれをインストールし、アプリ名を「MSIX or PWA app」として予約したあとにパートナーセンターの「Product identity」ページに表示される ID とともに登録します：',
    "A Windows build then writes an `.msix` named after the app and its architecture beside the app's folder, unsigned, which Partner Center takes and the Store signs.":
        'すると Windows のビルドは、アプリのフォルダーの横に、アプリ名とアーキテクチャの名前を付けた未署名の `.msix` を書き出します。これをパートナーセンターが受け取り、ストアが署名します。',
    "A package to hand out instead, with `msix` in `app({ installers })` and no identity, takes the app's id as its name and its publisher from the certificate of the app's signing key (`CROSSBIND_WINDOWS_SIGNING_*`), which signs it too. Windows installs it where that certificate is trusted.":
        '代わりに自分で配布するパッケージは、`app({ installers })` に `msix` があり ID がない場合、アプリの ID を名前とし、発行元をアプリの署名鍵（`CROSSBIND_WINDOWS_SIGNING_*`）の証明書から取ります。この鍵がパッケージにも署名します。Windows は、その証明書が信頼されている環境にインストールします。',
    "The version is `package.json`'s, as `1.2.3.0`. A prerelease such as `1.2.3-beta.1` stops the build, as the Store cannot tell it from the release.":
        'バージョンは `package.json` のもので、`1.2.3.0` の形になります。ストアはプレリリースとリリースを区別できないため、`1.2.3-beta.1` のようなプレリリースではビルドが停止します。',
    "The logos come from `app({ icon })`, and the URL schemes and file types from `app({ urlSchemes })` and `app({ fileTypes })`. The app also opens by its executable's name, as an alias.":
        'ロゴは `app({ icon })` から、URL スキームとファイルの種類は `app({ urlSchemes })` と `app({ fileTypes })` から作られます。アプリは、エイリアスとして実行可能ファイルの名前でも開けます。',
    'An app from its package does not update itself: `updater.check()` rejects there, and the Store, or a newer package, updates it.':
        'パッケージからインストールしたアプリは自身をアップデートしません。そこでは `updater.check()` は拒否され、ストアか新しいパッケージがアップデートします。',
    Platforms: 'プラットフォーム',
    'Windows 10 1809 and later, x64 and arm64.': 'Windows 10 1809 以降（x64 と arm64）。',
    'Replace or leave out': '置き換えと除外',
    "An extension named `msix` with an installer takes its place, and `without: ['msix']` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "インストーラーを持つ `msix` という名前の拡張機能がこれを置き換え、`crossbind.config.js` の `without: ['msix']` で除外できます。インストーラーが提供するものは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) にあります。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer.':
        'すべてのインストーラーは [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) にあります。',
};
