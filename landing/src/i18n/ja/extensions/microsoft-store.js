// The microsoft-store extension's page, its README (extensions/microsoft-store/README.md), in Japanese, keyed by its English.
export default {
    'microsoft-store': 'microsoft-store',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API, and submits them for certification.":
        'Windows アプリの MSIX パッケージと掲載情報を、パートナーセンターの申請 API で Microsoft Store に送り、認定に提出します。',
    npm: 'npm',
    Source: 'ソース',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` に含まれているので、インストールも設定への記載も要りません。',
    Use: '使い方',
    '`crossbind app store` lists what only Partner Center does: reserving the app\'s name as an "MSIX or PWA app", whose identity goes in `app.windows.msix`; the Entra ID application its API takes, whose tenant the account\'s owner associates first; and what the app\'s first submission still wants there, its age ratings first. An upload builds the MSIX packages, x64 and arm64, and leaves them with the listing in `store/microsoft-store` in a submission of the app, not submitted yet; the app\'s first goes up the same way and is finished in Partner Center. A release puts the listing into that submission again and commits it for certification, with no build, and `--rollout` gives the packages to a share of the app\'s users first. `crossbind app store microsoft-store --send` sends the listing alone, with no build, in a submission of the packages Partner Center has, and stops at one an upload left, naming the release.':
        '`crossbind app store` は、パートナーセンターでしかできないことを一覧表示します。アプリ名を「MSIX or PWA app」として予約すること（その ID は `app.windows.msix` に入れます）、API が使う Entra ID アプリケーション（そのテナントは、先にアカウントの所有者が関連付けます）、そしてアプリの最初の申請でまだそこで必要なもの（まずは年齢区分）です。アップロードは x64 と arm64 の MSIX パッケージをビルドし、`store/microsoft-store` の掲載情報とともに、未提出のアプリの申請に置きます。アプリの最初の申請も同じ方法でアップロードし、パートナーセンターで仕上げます。リリースは、ビルドを行わずに、掲載情報をもう一度その申請に入れて認定に提出し、`--rollout` を付けると、まずアプリのユーザーの一部にパッケージを配信します。`crossbind app store microsoft-store --send` は、ビルドを行わずに、パートナーセンターにあるパッケージの申請で掲載情報だけを送り、アップロードが残した申請がある場合は、リリースを案内して止まります。',
    Platforms: 'プラットフォーム',
    'A Windows app.': 'Windows アプリ。',
    'Replace or leave out': '置き換えと除外',
    "An extension named `microsoft-store` with a publisher takes its place, and `app: { without: ['microsoft-store'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "パブリッシャーを持つ `microsoft-store` という名前の拡張機能がこれを置き換え、`crossbind.config.js` の `app: { without: ['microsoft-store'] }` で除外できます。パブリッシャーが提供するものは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) にあります。",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) has what it needs, the listing's files and how an upload asks for what is missing.":
        '必要なもの、掲載情報のファイル、足りないものをアップロードがどう尋ねるかは [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) にあります。',
};
