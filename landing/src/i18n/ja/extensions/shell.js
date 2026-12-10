// The shell extension's page, its README (extensions/shell/README.md), in Japanese, keyed by its English.
export default {
    shell: 'shell',
    'Opens addresses and files outside the app, shows them in the file manager, moves them to the trash.':
        'アドレスやファイルをアプリの外で開き、ファイルマネージャーで表示し、ゴミ箱に移動します。',
    npm: 'npm',
    Source: 'ソース',
    'It comes with `@crossbind/extension-app`, which has it in every app. An app that sets its options installs it and lists it with them in `crossbind.config.js`:':
        '`@crossbind/extension-app` に含まれており、すべてのアプリに入っています。オプションを設定するアプリは、これをインストールし、そのオプションとともに `crossbind.config.js` に登録します：',
    Use: '使い方',
    Options: 'オプション',
    "`openPath` lists where `shell.openPath` may open files: `data`, `cache`, `logs` and `picked`. Without it, nowhere, since opening a program runs it. `shell.revealInFolder` and `shell.trash` reach the app's own folders and what a dialog picked during this run. The app's native code, calling these by name with `invoke()`, reaches any path. A page of the role `project`, of an origin an extension serves, reaches `shell.openExternal` alone, for an http, https or mailto address as any page.":
        '`openPath` には、`shell.openPath` がファイルを開ける場所（`data`、`cache`、`logs`、`picked`）を挙げます。指定がなければ、どこも開けません。プログラムを開くと、それが実行されてしまうためです。`shell.revealInFolder` と `shell.trash` は、アプリ自身のフォルダーと、この実行中にダイアログで選ばれたものにアクセスできます。`invoke()` で名前を指定してこれらを呼び出すアプリのネイティブコードは、どのパスにもアクセスできます。役割が `project` のページ（拡張機能が配信するオリジンのページ）が使えるのは `shell.openExternal` だけで、ほかのページと同じく http、https、mailto のアドレスに限られます。',
    Platforms: 'プラットフォーム',
    '`shell.openExternal` on macOS, Linux, Windows and iOS; the others on the desktop alone.':
        '`shell.openExternal` は macOS、Linux、Windows、iOS で、そのほかはデスクトップでのみ使えます。',
    'Replace or leave out': '置き換えと除外',
    "It holds the role `shell`. An extension with `replaces: 'shell'` takes it; `without: ['shell']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "この拡張機能は `shell` の役割を担います。`replaces: 'shell'` を持つ拡張機能がこれを置き換え、`crossbind.config.js` の `without: ['shell']` で除外できます。方法は[ガイド](/guide/using-extensions/#replace)に、置き換える拡張機能が応えるべきことは[リファレンス](/reference/extension-api/host/#the-host-s-own-extensions)にあります。",
    '[The reference](/reference/js/app/#the-app-s-functions) has each function.':
        '各関数は[リファレンス](/reference/js/app/#the-app-s-functions)にあります。',
};
