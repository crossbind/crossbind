// The guide's "Updates" page (src/guide/pages/updates.js) in Japanese, keyed by its English.
export default {
    Updates: 'アップデート',
    'A desktop app that updates itself: the key pair, the signed update the build writes, and the page code that checks for one and installs it.':
        '自身を更新するデスクトップアプリ：鍵ペア、ビルドが書き出す署名済みのアップデート、アップデートを確認してインストールするページのコード。',
    'A desktop app can update itself from the address in `updater({ url })`, with updates signed by a key only you hold. The build writes each update beside the app, and your page decides when to install one. iOS and Android apps update through their stores, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'デスクトップアプリは、`updater({ url })` のアドレスから自身を更新できます。アップデートには、自分だけが持つ鍵で署名します。ビルドが各アップデートをアプリの隣に書き出し、いつインストールするかはページが決めます。iOS と Android のアプリはストアを通して、MSIX パッケージからインストールした Windows アプリは Windows を通して更新されます。そこでは `updater.check()` は拒否されます。',
    'The key': '鍵',
    "`crossbind add @crossbind/extension-updater` installs the updater and lists it, and `crossbind app key updater` makes the key pair. The public key goes in its call, beside the address of the update's manifest:":
        '`crossbind add @crossbind/extension-updater` はアップデーターをインストールして登録し、`crossbind app key updater` は鍵ペアを作成します。公開鍵は、アップデートのマニフェストのアドレスとともにその呼び出しに書きます：',
    'The private key goes in `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built, and nowhere else: whoever has it can sign an update the app installs.':
        '秘密鍵は、アプリをビルドする場所の `CROSSBIND_UPDATER_PRIVATE_KEY` に入れ、それ以外の場所には置きません。それを持つ人は誰でも、アプリがインストールするアップデートに署名できてしまいます。',
    'What the build writes': 'ビルドが書き出すもの',
    "With the private key, `crossbind app build` writes each desktop app's update beside the app, signed with Ed25519:":
        '秘密鍵があると、`crossbind app build` は各デスクトップアプリのアップデートを、Ed25519 で署名してアプリの隣に書き出します：',
    "`dist/<name>-<platform>-<arch>.update.json`, the manifest: `package.json`'s version, the update's file and its signature.":
        'マニフェスト `dist/<name>-<platform>-<arch>.update.json`：`package.json` のバージョン、アップデートのファイル、その署名。',
    'The update file: on macOS `dist/<name>-darwin-<arch>.app.zip`, the signed and notarized app; on Linux the `.tar.gz` of the `tar-gz` installer; on Windows the setup program of the `nsis` installer. So `app({ installers })` has to keep those two.':
        'アップデートのファイル：macOS では署名と公証を済ませたアプリ `dist/<name>-darwin-<arch>.app.zip`、Linux では `tar-gz` インストーラーの `.tar.gz`、Windows では `nsis` インストーラーのセットアッププログラム。そのため、`app({ installers })` はこの 2 つを残しておく必要があります。',
    'Upload both where `url` points, the file beside the manifest; `{platform}` is `darwin`, `linux` or `win32`, and `{arch}` is `x64` or `arm64`. A GitHub release works as it is: [GitHub Releases](/guide/github-releases/#updates) uploads them and gives the address.':
        '両方を `url` が指す場所に、ファイルをマニフェストの隣にしてアップロードします。`{platform}` は `darwin`、`linux`、`win32` のいずれかで、`{arch}` は `x64` か `arm64` です。GitHub Release はそのまま使えます。[GitHub Releases](/guide/github-releases/#updates) がそれらをアップロードし、アドレスを示します。',
    'Checking from the page': 'ページからの確認',
    'The page checks for an update and installs it when it decides to, such as after its user agrees; the app never asks on its own:':
        'ページは、ユーザーが同意した後などに、自分で決めたタイミングでアップデートを確認してインストールします。アプリが自分から尋ねることはありません：',
    "`updater.check()` resolves to `{ version }` when the manifest's version is newer than the app's (by semver), else `null`.":
        '`updater.check()` は、マニフェストのバージョンがアプリのものより（semver で）新しい場合は `{ version }` に、そうでなければ `null` に解決されます。',
    "`updater.install()` downloads the file and installs it only if the signature covers the app's id, platform, architecture, version and the file's SHA-512. The app then quits and opens the new version, so save what you need first; the promise rejects if installing fails.":
        '`updater.install()` はファイルをダウンロードし、署名がアプリの ID、プラットフォーム、アーキテクチャ、バージョン、ファイルの SHA-512 を対象にしている場合にだけインストールします。その後アプリは終了して新しいバージョンを開くので、必要なものは先に保存してください。インストールに失敗すると Promise は拒否されます。',
    'One check or install runs at a time; another rejects meanwhile. A manifest over 64 KiB or a file over 2 GiB fails.':
        '確認やインストールは一度に 1 つだけ実行され、その間のほかの呼び出しは拒否されます。64 KiB を超えるマニフェストや 2 GiB を超えるファイルは失敗します。',
    'In development, `check()` works but `install()` replaces nothing.':
        '開発中は、`check()` は動きますが、`install()` は何も置き換えません。',
    'The app\'s C++ calls the same by name, with `invoke("updater.check", …)` from `<crossbind/extension.h>`.':
        'アプリの C++ は、`<crossbind/extension.h>` の `invoke("updater.check", …)` で、同じものを名前で呼び出します。',
    'How it installs': 'インストールの仕組み',
    "**macOS:** the bundle in the zip takes the app's place, and opens.": '**macOS：** zip の中のバンドルがアプリと入れ替わり、開きます。',
    "**Linux:** the folder in the archive takes the app's place, and its executable opens.":
        '**Linux：** アーカイブの中のフォルダーがアプリと入れ替わり、その実行可能ファイルが開きます。',
    '**Windows:** the setup program waits up to 30 seconds for the app to quit, installs the update and opens it; if the app does not quit, it opens the old one again.':
        '**Windows：** セットアッププログラムはアプリの終了を最大 30 秒待ち、アップデートをインストールして開きます。アプリが終了しない場合は、古いアプリをもう一度開きます。',
    'On macOS and Linux the swap happens in one step, which local file systems such as APFS and ext4 support; on a network share the update fails and the app stays as it is. An app updates only where its user can change it: a macOS app run from its disk image or download folder updates once moved to Applications, and a Linux app installed from its Debian package updates through the package manager.':
        'macOS と Linux では、入れ替えは 1 回の操作で行われ、APFS や ext4 のようなローカルのファイルシステムはそれに対応しています。ネットワーク共有ではアップデートは失敗し、アプリはそのまま残ります。アプリが更新されるのは、ユーザーが変更できる場所にある場合だけです。ディスクイメージやダウンロードフォルダーから実行した macOS アプリは Applications に移すと更新され、Debian パッケージからインストールした Linux アプリはパッケージマネージャーを通して更新されます。',
    'Who an update comes from': 'アップデートの出どころ',
    'An app signed for its platform accepts updates only from its own signer, so the updater key alone cannot install anything else:':
        'プラットフォーム向けに署名されたアプリは、自身の署名者からのアップデートしか受け付けないので、アップデーターの鍵だけでは別のものをインストールできません：',
    "**macOS:** the bundle in the zip must meet the requirement the app's own signature states; for a Developer ID, that names its identifier and team.":
        '**macOS：** zip の中のバンドルは、アプリ自身の署名が示す要件を満たす必要があります。Developer ID の場合、その要件は識別子とチームを指定します。',
    "**Windows:** the setup program must carry an Authenticode signature Windows trusts, whose certificate has the same common name as the app's. A common name is only a name: any authority Windows trusts may certify it for whoever it finds holds it, and Windows checks no revocation for it.":
        '**Windows：** セットアッププログラムには、Windows が信頼する Authenticode の署名が必要で、その証明書はアプリのものと同じコモンネームを持つ必要があります。コモンネームは名前にすぎません。Windows が信頼するどの認証局も、それを保持していると認めた相手のためにその名前を証明でき、Windows はそれについて失効を確認しません。',
    'A renewed certificate keeps the team and the common name, so its updates install. An app signed ad hoc or not at all, and a Linux app, accept any update the key signed. A Windows app signed with a certificate Windows does not trust, such as a self-signed one, installs no update and says why.':
        '更新した証明書はチームとコモンネームを保つので、そのアップデートはインストールされます。アドホック署名のアプリや署名のないアプリ、Linux のアプリは、鍵が署名したどのアップデートも受け付けます。自己署名のように Windows が信頼しない証明書で署名した Windows アプリは、アップデートをインストールせず、その理由を示します。',
    'What the build checks': 'ビルドが確認すること',
    "`crossbind app build` stops before compiling unless `url` is https (or http on localhost) and names a manifest, the public key is a valid one, the `package.json` version is semver, and the private key is the public key's pair.":
        '`crossbind app build` は、`url` が https（localhost なら http）でマニフェストを指していること、公開鍵が有効であること、`package.json` のバージョンが semver であること、秘密鍵が公開鍵のペアであることのすべてを満たさない限り、コンパイルの前に止まります。',
    'The [updater](/extensions/updater/) extension does all of this; a desktop app has it only where its config lists it. Full reference: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates).':
        'これはすべて [updater](/extensions/updater/) 拡張機能が行います。デスクトップアプリに入るのは、その設定がこれを登録している場合だけです。詳しいリファレンス：[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates)。',
};
