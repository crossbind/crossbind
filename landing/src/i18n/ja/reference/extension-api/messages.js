// The reference's "Messages, cancels and bytes" page (src/reference/pages/extension-api/messages.js) in Japanese, keyed by its English.
export default {
    'Messages, cancels and bytes': 'メッセージ、キャンセル、バイト列',
    'How a call reaches native code and returns: messages, cancels and bytes.':
        '呼び出しがネイティブコードに届いて戻る仕組み：メッセージ、キャンセル、バイト列。',
    "How a call from the page reaches an extension's native code and returns, how it is cancelled, and how bytes travel.":
        'ページからの呼び出しが拡張機能のネイティブコードに届いて戻る仕組み、キャンセルの方法、そしてバイト列の受け渡し。',
    "A function sends the page messages before its answer with `call.send()`, from any thread: the page's `onMessage` gets them in the order they were sent, all of them before `invoke()` resolves, so progress, a stream of values or a subscription goes to the call that asked for it alone. The page cancels a call through the `signal` it passed: `invoke()` rejects with the signal's reason, and the call's `onCancel` runs on the module's thread, as it does for each call of a page another replaces, as a reload does. A call answers nothing once it is cancelled.":
        '関数は、応答の前に `call.send()` で任意のスレッドからページにメッセージを送ります：ページの `onMessage` は、送られた順に、すべてを `invoke()` が解決される前に受け取るので、進捗、値のストリーム、購読は、それを求めた呼び出しにだけ届きます。ページは渡した `signal` を通じて呼び出しをキャンセルします：`invoke()` はシグナルの理由で拒否され、呼び出しの `onCancel` がモジュールのスレッドで実行されます。再読み込みのように、別のページに置き換えられたページの各呼び出しでも同様です。キャンセルされた呼び出しは何も応答しません。',
    "Options, messages and results carry bytes beside JSON: a typed array, a `DataView` or an `ArrayBuffer` of the page's is a `Value::Bytes` in native code, anywhere in the options, and native code's bytes are a `Uint8Array` on the page. The page's bytes from 16 KiB up, and a result that is bytes from 4 KiB up, travel apart from the message's text, as the module's do; those in a message or in a result's object go in its text, in base64, so a large file is better served by a route.":
        'オプション、メッセージ、結果は JSON に加えてバイト列を運びます：ページの型付き配列、`DataView`、`ArrayBuffer` は、オプションのどこにあってもネイティブコードでは `Value::Bytes` になり、ネイティブコードのバイト列はページでは `Uint8Array` になります。16 KiB 以上のページのバイト列と、4 KiB 以上のバイト列である結果は、モジュールのものと同じく、メッセージのテキストとは別に送られます。メッセージや結果のオブジェクトの中のバイト列は base64 でテキストに含まれるので、大きなファイルはルートで配信するほうが適しています。',
};
