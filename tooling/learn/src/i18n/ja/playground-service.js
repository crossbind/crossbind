// What the playground service answers with (tooling/cloud-contracts/playground.js) and what its compiler says of a project it
// will not take (tooling/playground/compiler/validate.js), in Japanese, keyed by the English they send. A message that names
// a number stays English.
export default {
    'Send JSON.': 'JSON を送信してください。',
    'The body is not JSON.': '本文が JSON ではありません。',
    'The compiler is restarting; try again in a moment.': 'コンパイラーを再起動しています。しばらくしてからもう一度お試しください。',
    'The compiler is busy; try again in a moment.': 'コンパイラーが混み合っています。しばらくしてからもう一度お試しください。',
    'The compiler failed; try again later.': 'コンパイラーでエラーが発生しました。後でもう一度お試しください。',
    'The playground has run out of compiles for today; it opens again tomorrow.':
        '本日のプレイグラウンドのコンパイル回数が上限に達しました。明日また利用できます。',
    'The playground is paused; the examples on this page still run.': 'プレイグラウンドは一時停止しています。このページのサンプルは引き続き動きます。',
    'Compiles are accepted from the playground page only.': 'コンパイルはプレイグラウンドのページからのみ受け付けます。',
    'This account was deleted; sign in again to make a new one.': 'このアカウントは削除されました。新しく作成するには、もう一度サインインしてください。',
    'This account or network may not compile here.': 'このアカウントまたはネットワークは、ここではコンパイルできません。',
    'This account was signed out everywhere; sign in again.': 'このアカウントはすべての場所でサインアウトされました。もう一度サインインしてください。',
    'The browser check did not pass; reload the page and try again.': 'ブラウザーチェックに合格しませんでした。ページを再読み込みして、もう一度お試しください。',
    'Sign out from the playground page.': 'プレイグラウンドのページからサインアウトしてください。',
    'crossbind cloud answers over https alone.': 'crossbind cloud は https でのみ応答します。',
    'Too many requests from this network; try again in a minute.': 'このネットワークからのリクエストが多すぎます。1 分後にもう一度お試しください。',
    'Not found.': '見つかりません。',
    'Send {"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]}.':
        '{"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]} の形式で送信してください。',
    'Each file must be text.': '各ファイルはテキストである必要があります。',
    'Send "packages" as a list of package ids.': '"packages" はパッケージ ID のリストとして送信してください。',
    'Send {"files": {...}, "packages": [...]} and nothing else.': '{"files": {...}, "packages": [...]} だけを送信してください。',
    'Nothing to bind: add a header or a Rust file under native/, or a package main.js imports.':
        'バインドするものがありません。native/ 以下にヘッダーファイルか Rust ファイルを追加するか、main.js がインポートするパッケージを追加してください。',
};
