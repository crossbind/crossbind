// The guide's "Installers and signing" page (src/guide/pages/installers.js) in Japanese, keyed by its English.
export default {
    'Installers and signing': 'インストーラーと署名',
    'The disk image, Debian package, setup program and archives a desktop app build writes, and the keys that sign a macOS or Windows app.':
        'デスクトップアプリのビルドが書き出すディスクイメージ、Debian パッケージ、セットアッププログラム、アーカイブと、macOS や Windows のアプリに署名する鍵。',
    "`crossbind build` writes a desktop app's installers beside it: a disk image on macOS, a Debian package, a tar.gz and, on request, a snap on Linux, and a setup program, a zip and, on request, an MSIX package on Windows. Keys in the environment sign macOS and Windows apps; without them the app still builds, and the build warns what its users will see.":
        '`crossbind build` は、デスクトップアプリのインストーラーをアプリの隣に書き出します：macOS ではディスクイメージ、Linux では Debian パッケージ、tar.gz、そして要求があれば snap、Windows ではセットアッププログラム、zip、そして要求があれば MSIX パッケージ。環境変数の鍵が macOS と Windows のアプリに署名します。鍵がなくてもアプリはビルドされ、ビルドはユーザーに何が表示されるかを警告します。',
    'What each platform gets': '各プラットフォームで得られるもの',
    '`release/<name>.dmg`: a disk image with the app beside a link to Applications, for its user to drag it there.':
        '`release/<name>.dmg`：Applications へのリンクの隣にアプリを置いたディスクイメージ。ユーザーはアプリをそこへドラッグします。',
    '`release/<name>-linux-<arch>.deb`: a Debian package that puts the app in `/usr/lib/<package>`, its command in `/usr/bin`, and its entry and icon in the menu.':
        '`release/<name>-linux-<arch>.deb`：アプリを `/usr/lib/<package>` に、そのコマンドを `/usr/bin` に、エントリとアイコンをメニューに置く Debian パッケージ。',
    "`release/<name>-linux-<arch>.tar.gz`: the app's folder, which unpacks anywhere its user can write.":
        '`release/<name>-linux-<arch>.tar.gz`：アプリのフォルダー。ユーザーが書き込める場所ならどこにでも展開できます。',
    '`release/<name>-linux-<arch>.snap`: a snap for the Snap Store, made only where `extensions` lists [`snap()`](/extensions/snap/).':
        '`release/<name>-linux-<arch>.snap`：Snap Store 向けの snap です。`extensions` に [`snap()`](/extensions/snap/) を挙げた場合にだけ作られます。',
    '`release/<name>-win32-<arch>-setup.exe`: a setup program that installs the app for the current user, without administrator rights, in `%LOCALAPPDATA%\\Programs\\<app name>`.':
        '`release/<name>-win32-<arch>-setup.exe`：管理者権限なしで、現在のユーザー向けに `%LOCALAPPDATA%\\Programs\\<app name>` にアプリをインストールするセットアッププログラム。',
    "`release/<name>-win32-<arch>.zip`: the app's folder, signed.": '`release/<name>-win32-<arch>.zip`：署名済みのアプリのフォルダー。',
    "`release/<name>-win32-<arch>.msix`: an MSIX package, made only on request. With `msix({ name, publisher, publisherDisplayName })` it carries the identity the [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store) gives the app and stays unsigned, as the Store signs it; with `msix()` in `extensions` it is for handing out, signed with the app's key.":
        '`release/<name>-win32-<arch>.msix`：要求した場合にのみ作られる MSIX パッケージ。`msix({ name, publisher, publisherDisplayName })` では、[Microsoft Store](/guide/winget-microsoft-store/#microsoft-store) がアプリに与える ID を持ち、ストアが署名するので未署名のままです。`extensions` に `msix()` を入れた場合は配布用で、アプリの鍵で署名されます。',
    "**The Debian package** depends on WebKitGTK 4.1 (2.40 or later), GTK 3 and the packages its extensions name in `linux.depends`; `apt install ./<name>-linux-<arch>.deb` installs them with it. Its name is `name` in lower case, with hyphens for underscores, and its maintainer and description come from `package.json`'s `author` and `description`. It is not signed: apt checks repositories, not packages.":
        '**Debian パッケージ**は、WebKitGTK 4.1（2.40 以降）、GTK 3、拡張機能が `linux.depends` で指定するパッケージに依存します。`apt install ./<name>-linux-<arch>.deb` はそれらも一緒にインストールします。名前は `name` を小文字にし、アンダースコアをハイフンにしたもので、メンテナーと説明は `package.json` の `author` と `description` から取ります。署名はされません。apt が確認するのはリポジトリで、パッケージではないからです。',
    "**The setup program** adds the app to the Start menu and to the apps list in Settings, whose Uninstall removes the app and keeps its data. Where the WebView2 Runtime is missing, it downloads Microsoft's installer and runs it after checking Microsoft's signature. While the app runs, an update or an uninstall asks to close it first. `/S` installs without a window.":
        '**セットアッププログラム**は、アプリをスタートメニューと「Settings」のアプリの一覧に追加します。そこの「Uninstall」はアプリを削除し、データは残します。WebView2 Runtime がない場合は、Microsoft のインストーラーをダウンロードし、Microsoft の署名を確認してから実行します。アプリの実行中にアップデートやアンインストールを行うと、先にアプリを閉じるよう求めます。`/S` はウィンドウを表示せずにインストールします。',
    "**The tar.gz and the zip** register neither the app's link schemes nor a menu entry.":
        '**tar.gz と zip** は、アプリのリンクのスキームもメニューのエントリも登録しません。',
    "The package, the shortcut and the folder take the app's name, so `crossbind build` stops before compiling on a `name` that makes no Debian name, or on an app name with any of `< > : / | ? *` or a space or dot at its end.":
        'パッケージ、ショートカット、フォルダーはアプリの名前を使うので、`crossbind build` は、Debian の名前にならない `name` や、`< > : / | ? *` のいずれかを含むか末尾が空白やドットのアプリ名では、コンパイルの前に止まります。',
    'Choosing installers': 'インストーラーの選択',
    'A build runs every installer of its platform, with `without` listing any to skip.':
        'ビルドはそのプラットフォームのインストーラーをすべて実行し、`without` に挙げたものはスキップします。',
    "That ships only a disk image and a Debian package. With the updater listed, keep `tar-gz` for Linux and `nsis` for Windows: they carry the app's [updates](/guide/updates/). Each installer is an [extension](/guide/using-extensions/), so one of your own can add a format such as AppImage.":
        'これで配布されるのはディスクイメージと Debian パッケージだけです。アップデーターを登録している場合は、Linux 向けに `tar-gz`、Windows 向けに `nsis` を残してください：これらがアプリの[アップデート](/guide/updates/)を運びます。インストーラーはそれぞれ[拡張機能](/guide/using-extensions/)なので、自作の拡張機能で AppImage などの形式を追加できます。',
    "The setup program and the MSIX package need the app's id, which `app({ id })` sets, as above; a new app from the template has one. Without it, the build leaves the setup program out and says so, and stops where `extensions` lists `msix()`.":
        'セットアッププログラムと MSIX パッケージには、上の例のように `app({ id })` で設定するアプリの ID が必要です。テンプレートから作った新しいアプリには ID があります。ID がないと、ビルドはセットアッププログラムを作らずにその旨を表示し、`extensions` に `msix()` がある場合は停止します。',
    'Signing a macOS app': 'macOS アプリへの署名',
    'Without a key, the build signs a macOS app ad hoc, and it opens only on the Mac that built it. With a Developer ID identity, the build signs the app with it, in the hardened runtime. With an App Store Connect API key as well, Apple notarizes the app and the build staples the ticket before making the disk image, so the app opens on any Mac, offline too. The disk image itself stays unsigned.':
        '鍵がない場合、ビルドは macOS アプリにアドホック署名をし、アプリはそれをビルドした Mac でしか開けません。Developer ID の署名 ID があれば、ビルドは hardened runtime でそれを使ってアプリに署名します。さらに App Store Connect の API キーがあれば、Apple がアプリを公証し、ビルドはディスクイメージを作る前にチケットをステープルするので、アプリはオフラインでも、どの Mac でも開けます。ディスクイメージ自体は未署名のままです。',
    'A code signing identity in the keychain, by name or hash, such as `Developer ID Application: <name> (<team>)`.':
        'キーチェーンにある、名前かハッシュで指定するコード署名 ID。`Developer ID Application: <name> (<team>)` など。',
    "The API key's `.p8` file, which App Store Connect gives once, or its text, as a CI secret holds it.":
        'App Store Connect が一度だけ提供する API キーの `.p8` ファイル、または CI のシークレットに保存するようなその本文。',
    "The key's ID. Not needed while the file keeps the name App Store Connect gives it, `AuthKey_<key id>.p8`.":
        'キーの ID。ファイルが App Store Connect の付けた名前 `AuthKey_<key id>.p8` のままなら不要です。',
    "The issuer ID of the key's team.": 'キーのチームの発行者 ID。',
    "On your own Mac, `crossbind config set APPLE_API_KEY <its .p8 file>` and `crossbind config set APPLE_API_ISSUER <its issuer ID>` keep the key in `~/.crossbind/config.json`, which takes the file's path and never the key's own text; a variable the environment sets wins over each.":
        '自分の Mac では、`crossbind config set APPLE_API_KEY <its .p8 file>` と `crossbind config set APPLE_API_ISSUER <its issuer ID>` で `~/.crossbind/config.json` にキーを保存できます。そこにはファイルのパスだけを保存し、キーの本文は保存しません。環境で設定した変数は、それぞれより優先されます。',
    'The API key alone signs nothing, since it also serves [App Store](/guide/app-store/) uploads: without an identity the app is signed ad hoc. The build stops before compiling when the keychain lacks the identity, or when two of its identities share the name, as after a renewal.':
        'API キーは [App Store](/guide/app-store/) へのアップロードにも使うので、それだけでは何も署名しません。署名 ID がなければ、アプリはアドホック署名になります。キーチェーンに署名 ID がないとき、または更新後のように 2 つの署名 ID が同じ名前を持つときは、ビルドはコンパイルの前に止まります。',
    "Notarizing takes a few minutes; the build gives up after two hours, and a rejection stops it with Apple's log. A signed app that is not notarized opens on another Mac only after its user allows it in System Settings.":
        '公証には数分かかります。ビルドは 2 時間で諦め、却下された場合は Apple のログとともに止まります。署名済みでも公証されていないアプリは、ユーザーが「System Settings」で許可した後でなければ、別の Mac では開けません。',
    'Signing a Windows app': 'Windows アプリへの署名',
    'Without a key, a Windows app and its setup program stay unsigned, so SmartScreen warns about them after a download. With a key in the environment, the build signs the app, the setup program and its uninstaller with Authenticode and a timestamp, using jsign.':
        '鍵がない場合、Windows アプリとそのセットアッププログラムは未署名のままなので、ダウンロード後に SmartScreen が警告します。環境変数に鍵があれば、ビルドは jsign を使い、アプリ、セットアッププログラム、そのアンインストーラーに、タイムスタンプ付きの Authenticode で署名します。',
    'The key can be any that jsign takes: a cloud key service (Azure Artifact Signing, formerly Trusted Signing; Azure Key Vault; AWS or Google Cloud KMS; SSL.com eSigner) or a PKCS#12 file. Key files reach the container read-only, and passwords never appear on a command line:':
        '鍵は jsign が受け付けるものなら何でも使えます：クラウドの鍵サービス（Azure Artifact Signing（旧 Trusted Signing）、Azure Key Vault、AWS や Google Cloud の KMS、SSL.com eSigner）や PKCS#12 ファイル。鍵ファイルは読み取り専用でコンテナーに渡され、パスワードがコマンドラインに現れることはありません：',
    "jsign's store type, such as `TRUSTEDSIGNING`, `AZUREKEYVAULT`, `AWS`, `GOOGLECLOUD`, `ESIGNER` or `PKCS12`.":
        'jsign のストアの種類。`TRUSTEDSIGNING`、`AZUREKEYVAULT`、`AWS`、`GOOGLECLOUD`、`ESIGNER`、`PKCS12` など。',
    "The key store: the service's endpoint or name, or the PKCS#12 file.": '鍵のストア：サービスのエンドポイントや名前、または PKCS#12 ファイル。',
    "The key's name in it.": 'その中での鍵の名前。',
    "Its password, or the service's access token.": 'そのパスワード、またはサービスのアクセストークン。',
    "The key's password, where it is not the store's.": '鍵のパスワード（ストアのものと異なる場合）。',
    'The certificate chain, as a `.p7b` file, for a cloud key that comes without one.':
        '証明書チェーン（`.p7b` ファイル）。チェーンが付いていないクラウドの鍵向け。',
    'The timestamp server.': 'タイムスタンプサーバー。',
    'With Azure Artifact Signing, for example:': 'たとえば Azure Artifact Signing の場合：',
    'A hardware token cannot sign: the container does not reach it. SmartScreen trusts a certificate as its downloads build a reputation, so the first downloads of a new certificate may still warn.':
        'ハードウェアトークンでは署名できません。コンテナーから届かないからです。SmartScreen は、ダウンロードによって評判が築かれるにつれて証明書を信頼するので、新しい証明書では最初のうちのダウンロードでまだ警告が出ることがあります。',
    'Full reference: [Installers and signing](/reference/app/installers/).':
        '完全なリファレンス：[インストーラーと署名](/reference/app/installers/)。',
};
