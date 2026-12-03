// The back extension's page, its README (extensions/back/README.md), in Japanese, keyed by its English.
export default {
    back: 'back',
    "Android's Back, which a page takes while it shows what Back closes.":
        '戻るボタンで閉じるものを表示している間、ページが確保する Android の戻るボタン。',
    npm: 'npm',
    Source: 'ソース',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` に含まれているので、インストールも設定への記載も要りません。',
    Use: '使い方',
    "`back.take(listener)` resolves once the app holds Back for the page, with the function that lets go of it. While it is taken, each Back calls `listener` and does nothing else: the page's history stays where it is, and the app stays in front. Of several takers the newest alone hears a Back, and once it lets go, the one before it hears the next. While the keyboard shows, Back is the keyboard's, as it is with none taken: it takes the keyboard down, and no listener hears it; the next Back is the newest taker's. With none, Back is the app's own: back in the page's history first, and out of the app with none, by the system's own back, whose animation of leaving shows.":
        '`back.take(listener)` は、アプリがページのために戻るボタンを確保すると、それを手放す関数で解決されます。確保している間、戻るボタンが押されるたびに `listener` が呼ばれ、ほかには何も起きません。ページの履歴はそのままで、アプリも前面にとどまります。確保しているものが複数あるときは、戻るボタンを受け取るのは最も新しいものだけで、それが手放すと、その前のものが次の戻るボタンを受け取ります。キーボードの表示中は、確保がない場合と同じく、戻るボタンはキーボードのものです。キーボードが閉じるだけで、どの listener も呼ばれず、その次の戻るボタンが最も新しい確保に届きます。確保がなければ、戻るボタンはアプリ自身のものです。まずページの履歴を戻り、履歴がなければ、システム自身の戻る操作でアプリを離れ、その退出アニメーションが表示されます。',
    "The function that lets go returns nothing and may be called again. A page that goes, by a reload or another page, lets go of all it took. A `listener` that throws leaves Back taken, and its error is the page's, as any uncaught one.":
        '手放す関数は何も返さず、何度呼んでもかまいません。再読み込みや別のページへの移動でページが去ると、確保したものはすべて手放されます。例外を投げる `listener` があっても戻るボタンは確保されたままで、そのエラーは、ほかの捕捉されないエラーと同じくページのものになります。',
    Platforms: 'プラットフォーム',
    "Android, for pages of the role `app`: a page of another role, as a project's in the crossbind app, is refused in the host's words for a role. macOS, iOS, Linux and Windows have no Back: there `back.take` resolves with a function that does nothing, asks the app for nothing, and never calls `listener`.":
        'Android で、役割が `app` のページが対象です。crossbind アプリの中のプロジェクトのページなど、ほかの役割のページは、役割についてのホストの文言で拒否されます。macOS、iOS、Linux、Windows には戻るボタンがありません。そこでは `back.take` は、何もせず、アプリに何も求めず、`listener` を決して呼ばない関数で解決されます。',
    'Replace or leave out': '置き換えと除外',
    "It holds the role `back`. An extension with `replaces: 'back'` takes it; `app: { without: ['back'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "この拡張機能は `back` の役割を担います。`replaces: 'back'` を持つ拡張機能がこれを置き換え、`crossbind.config.js` の `app: { without: ['back'] }` で除外できます。方法は[ガイド](/guide/extensions/#replace)に、置き換える拡張機能が応えるべきことは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) にあります。",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has the app's other functions.":
        'アプリのほかの関数は [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) にあります。',
};
