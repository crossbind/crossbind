// The clipboard extension's page, its README (extensions/clipboard/README.md), in Japanese, keyed by its English.
export default {
    clipboard: 'clipboard',
    "The system clipboard's text, read and written from an app's page on macOS, iOS, Android, Windows and Linux. The page has the web's `navigator.clipboard` as well, which reads on its user's gesture alone; this reads and writes at any time the system lets an app.":
        'macOS、iOS、Android、Windows、Linux で、アプリのページからシステムのクリップボードのテキストを読み書きします。ページでは Web の `navigator.clipboard` も使えますが、そちらはユーザーの操作があったときにしか読めません。この拡張機能は、システムがアプリに許可するときならいつでも読み書きできます。',
    npm: 'npm',
    Source: 'ソース',
    Install: 'インストール',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, whose host builds its native code in:":
        'これで、アプリのパッケージマネージャーでインストールされ、アプリの `crossbind.config.js` に記載されます。ホストはそのネイティブコードを組み込んでビルドします：',
    Use: '使い方',
    "A page of the role `project`, of an origin an extension serves, writes the clipboard on every platform, and reads it on iOS and Android alone, which tell their user of each read: elsewhere the host refuses it the read, as it refuses a page every function that does not name the page's role (see [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins)).":
        '役割が `project` のページ（拡張機能が提供するオリジンのページ）は、すべてのプラットフォームでクリップボードに書き込めますが、読み取れるのは iOS と Android だけです。この 2 つは読み取りのたびにユーザーに知らせます。ほかのプラットフォームでは、ページの役割を挙げていない関数をすべて拒否するのと同じく、ホストは読み取りを拒否します（[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins) を参照）。',
    Platforms: 'プラットフォーム',
    'iOS asks its user before an app reads what another app copied.': 'iOS は、ほかのアプリがコピーしたものをアプリが読む前に、ユーザーに確認します。',
    'Android lets the app in front alone read the clipboard, and from Android 13 tells its user when one does.':
        'Android では、クリップボードを読めるのは前面にあるアプリだけで、Android 13 以降は読み取りのたびにユーザーに知らせます。',
    'Windows waits a moment for another app that holds the clipboard, then rejects.':
        'Windows では、クリップボードをほかのアプリが保持していると少し待ち、その後拒否されます。',
};
