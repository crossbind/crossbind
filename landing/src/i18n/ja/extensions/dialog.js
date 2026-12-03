// The dialog extension's page, its README (extensions/dialog/README.md), in Japanese, keyed by its English.
export default {
    dialog: 'dialog',
    'Open and message dialogs everywhere, save dialogs on the desktop.':
        'どこでも使える「開く」ダイアログとメッセージダイアログ、デスクトップでは保存ダイアログも。',
    npm: 'npm',
    Source: 'ソース',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` に含まれているので、インストールも設定への記載も要りません。',
    Use: '使い方',
    "`dialog.open` and `dialog.save` resolve with what the user picked, or `null` when they cancel; `dialog.message` with the index of the button clicked. A file a dialog picked is one the page's `shell` functions may reach during this run. One dialog shows at a time, and another rejects while it does, but one asked while a message dialog whose call was cancelled is still closing waits for it, then shows.":
        '`dialog.open` と `dialog.save` は、ユーザーが選んだもので解決され、キャンセルされたときは `null` で解決されます。`dialog.message` は、クリックされたボタンのインデックスで解決されます。ダイアログで選ばれたファイルには、この実行中、ページの `shell` の関数がアクセスできます。一度に表示されるダイアログは 1 つだけで、表示中に別のダイアログを開こうとすると拒否されます。ただし、呼び出しがキャンセルされたメッセージダイアログが閉じる途中に要求されたダイアログは、それが閉じるのを待ってから表示されます。',
    Platforms: 'プラットフォーム',
    '`dialog.open` and `dialog.message` on macOS, Linux, Windows, iOS and Android; `dialog.save` on macOS, Linux and Windows.':
        '`dialog.open` と `dialog.message` は macOS、Linux、Windows、iOS、Android で、`dialog.save` は macOS、Linux、Windows で使えます。',
    "On a phone, `dialog.open` shows the system's document picker, without a title, and gives copies of the picked files in a temporary folder the system may empty. With `directory: true` an iOS app gets the folder itself, which it reaches while it runs; Android picks files only. Android filters by type where it knows an extension's type, and offers any file otherwise. A phone saves the page's files as downloads: the export sheet on iOS, the save picker on Android.":
        'スマートフォンでは、`dialog.open` はタイトルなしでシステムのドキュメントピッカーを表示し、選ばれたファイルのコピーを、システムが空にすることのある一時フォルダーで渡します。`directory: true` を指定すると、iOS アプリはフォルダーそのものを受け取り、実行中はそこにアクセスできます。Android ではファイルしか選べません。Android は拡張子の種類がわかる場合は種類で絞り込み、わからない場合はどのファイルも選べるようにします。スマートフォンでは、ページのファイルはダウンロードとして保存されます。iOS では書き出しシート、Android では保存ピッカーを使います。',
    'Replace or leave out': '置き換えと除外',
    "It holds the role `dialog`. An extension with `replaces: 'dialog'` takes it; `app: { without: ['dialog'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "この拡張機能は `dialog` の役割を担います。`replaces: 'dialog'` を持つ拡張機能がこれを置き換え、`crossbind.config.js` の `app: { without: ['dialog'] }` で除外できます。方法は[ガイド](/guide/extensions/#replace)に、置き換える拡張機能が応えるべきことは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) にあります。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has every option.':
        'すべてのオプションは [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) にあります。',
};
