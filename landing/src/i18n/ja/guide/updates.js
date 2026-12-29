// The guide's "Updates" page (src/guide/pages/updates.js) in Japanese, keyed by its English.
export default {
    Updates: 'アップデート',
    'Update a desktop app as a whole, or the page of an app from a store, with updates that only your key signs.':
        'デスクトップアプリ全体を、あるいはストアから入れたアプリのページを、自分の鍵だけが署名するアップデートで更新します。',
    'A desktop app can update itself from the address in `updater({ url })`, with updates signed by a key only you hold. The build writes each update beside the app, and your page decides when to install one. An app from a store updates through its store, but it can [take a new page](/guide/updates/#page-updates) from your server in between.':
        'デスクトップアプリは、`updater({ url })` のアドレスから自身を更新できます。アップデートには、自分だけが持つ鍵で署名します。ビルドが各アップデートをアプリの隣に書き出し、いつインストールするかはページが決めます。ストアから入れたアプリはストアを通して更新されますが、その合間にサーバーから[新しいページを受け取る](/guide/updates/#page-updates)こともできます。',
    'The key': '鍵',
    "`crossbind add @crossbind/extension-updater` installs the updater and lists it, and `crossbind key create updater` makes the key pair. The public key goes in its call, beside the address of the update's manifest:":
        '`crossbind add @crossbind/extension-updater` はアップデーターをインストールして登録し、`crossbind key create updater` は鍵ペアを作成します。公開鍵は、アップデートのマニフェストのアドレスとともにその呼び出しに書きます：',
    'The private key goes in `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built, and nowhere else: whoever has it can sign an update the app installs.':
        '秘密鍵は、アプリをビルドする場所の `CROSSBIND_UPDATER_PRIVATE_KEY` に入れ、それ以外の場所には置きません。それを持つ人は誰でも、アプリがインストールするアップデートに署名できてしまいます。',
    'What the build writes': 'ビルドが書き出すもの',
    "With the private key, `crossbind build` writes each desktop app's update beside the app, signed with Ed25519:":
        '秘密鍵があると、`crossbind build` は各デスクトップアプリのアップデートを、Ed25519 で署名してアプリの隣に書き出します：',
    "`release/<name>-<platform>-<arch>.update.json`, the manifest: `package.json`'s version, the update's file and its signature.":
        'マニフェスト `release/<name>-<platform>-<arch>.update.json`：`package.json` のバージョン、アップデートのファイル、その署名。',
    'The update file: on macOS `release/<name>-darwin-<arch>.app.zip`, the signed and notarized app; on Linux the `.tar.gz` of the `tar-gz` installer; on Windows the setup program of the `nsis` installer. Keep those packagers out of `without`.':
        '更新ファイル：macOS では署名と公証を済ませたアプリの `release/<name>-darwin-<arch>.app.zip`、Linux では `tar-gz` インストーラーの `.tar.gz`、Windows では `nsis` インストーラーのセットアッププログラム。これらのパッケージャーは `without` に入れないでください。',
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
    'Updating the page of a store app': 'ストアのアプリのページを更新する',
    'An app from the App Store, Google Play or another store can take a new page from your server without a new version in the store: its HTML, CSS, JavaScript and the files beside them. Its C++, its extensions and their options stay as the store installed them. Add `pageUrl` to the call before you send the app to the store, as an app without it never asks:':
        'App Store、Google Play などのストアから入れたアプリは、ストアに新しいバージョンを出さなくても、サーバーから新しいページを受け取れます。対象は HTML、CSS、JavaScript と、それらに付随するファイルです。C++、拡張機能、そのオプションは、ストアがインストールしたままです。`pageUrl` のないアプリはアップデートを一度も確認しないので、アプリをストアに送る前に呼び出しに追加してください：',
    'An app that has no desktop version outside the stores needs no `url`. In the page, call `updater.ready()` once the page has drawn and its calls to the C++ answer, then look for an update:':
        'ストアの外にデスクトップ版がないアプリに `url` は不要です。ページでは、描画が終わり C++ への呼び出しが応答したら `updater.ready()` を呼び出し、それからアップデートを探します：',
    '`updater.ready()` keeps an update. If its page does not call it within 10 seconds in front of the user, or in three starts, the app goes back to the page before and does not install that version again.':
        '`updater.ready()` はアップデートを残します。アップデートのページがユーザーの前に表示されて 10 秒以内に、または 3 回の起動のうちにこれを呼び出さなければ、アプリは前のページに戻り、そのバージョンを二度とインストールしません。',
    '`restart: false` shows the new page from the next start of the app. Without it every window shows the new page at once, so save what you need first.':
        '`restart: false` を指定すると、新しいページはアプリの次の起動から表示されます。指定しなければ、すべてのウィンドウがすぐに新しいページを表示するので、必要なものは先に保存してください。',
    'To send an update, raise the version in `package.json`, build the page for each platform with the private key set, and upload what is in `release/updates/` to where `pageUrl` points, the `.page-update` file last:':
        'アップデートを送るには、`package.json` のバージョンを上げ、秘密鍵を設定してプラットフォームごとにページをビルドし、`release/updates/` の中身を `pageUrl` が指す場所にアップロードします。`.page-update` ファイルは最後にします：',
    "Where `pageUrl` shows a bucket of Cloudflare R2, `crossbind updater upload` does the upload. Name the bucket in `updater()` as `uploadTo: 'https://<account>.r2.cloudflarestorage.com/<bucket>'`, and keep its access key with `crossbind config set UPDATER_ACCESS_KEY_ID` and `crossbind config set UPDATER_SECRET_ACCESS_KEY`.":
        "`pageUrl` が Cloudflare R2 のバケットの中身を公開している場合は、`crossbind updater upload` がアップロードを行います。`updater()` にバケットを `uploadTo: 'https://<account>.r2.cloudflarestorage.com/<bucket>'` のように指定し、アクセスキーは `crossbind config set UPDATER_ACCESS_KEY_ID` と `crossbind config set UPDATER_SECRET_ACCESS_KEY` で保存します。",
    'Do the same for each version you send to a store, so that its address answers from the first day. After a change of the C++, an extension or crossbind, the apps that are out do not take the update, and the command says so: send that change through the store.':
        'ストアに送るバージョンごとに同じことをすれば、そのアドレスは初日から応答します。C++、拡張機能、crossbind のいずれかを変更すると、公開済みのアプリはそのアップデートを受け取らず、コマンドがそれを知らせます。その変更はストアを通して送ってください。',
    "Use this for fixes, texts and small changes. Apple's App Review Guideline 2.5.2 does not allow an app to download code that adds or changes its features, so a new feature goes through the store. [Page updates](/reference/app/updates/#page-updates) has the files, the limits and which apps an update fits.":
        '修正、文言、小さな変更に使ってください。Apple の App Review Guideline 2.5.2 は、機能を追加または変更するコードをアプリがダウンロードすることを認めていないので、新しい機能はストアを通して送ります。ファイル、上限、アップデートがどのアプリに合うかは[ページのアップデート](/reference/app/updates/#page-updates)にあります。',
    'What the build checks': 'ビルドが確認すること',
    "`crossbind build` stops before compiling unless `url` is https (or http on localhost) and names a manifest, the public key is a valid one, the `package.json` version is semver, and the private key is the public key's pair.":
        '`crossbind build` は、`url` が https（localhost なら http）でマニフェストを指していること、公開鍵が有効であること、`package.json` のバージョンが semver であること、秘密鍵が公開鍵のペアであることのすべてを満たさない限り、コンパイルの前に止まります。',
    'The [updater](/extensions/updater/) extension does all of this; an app has it only where its config lists it. Full reference: [Updates](/reference/app/updates/).':
        'これはすべて [updater](/extensions/updater/) 拡張機能が行います。アプリに入るのは、その設定がこれを登録している場合だけです。完全なリファレンス：[アップデート](/reference/app/updates/)。',
};
