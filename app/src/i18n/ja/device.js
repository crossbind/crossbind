// Learn's steps that use the device (app/src/device.js) in Japanese, keyed by its English.
export default {
    'This device': 'このデバイス',
    'A dialog': 'ダイアログ',
    "Your C++ writes the words, and the app shows them in a dialog of the system's.":
        'C++ が言葉を書き、アプリがシステムのダイアログに表示します。',
    "`greeting` in `native.cpp` picks the words for the hour. `learn.call('dialog.message', { message })` asks the app to show them, and waits until the dialog closes.":
        "`native.cpp` の `greeting` が、時刻に合わせて言葉を選びます。`learn.call('dialog.message', { message })` はアプリに表示を依頼し、ダイアログが閉じるまで待ちます。",
    'In your own app the page calls `dialog.message` itself. Here the step asks you first, once a run, and the app shows the message and nothing else you pass.':
        '自分のアプリでは、ページが `dialog.message` を直接呼び出します。ここでは、実行のたびに一度、ステップが先に確認します。アプリが表示するのはメッセージだけで、ほかに渡したものは使いません。',
    'Greet yourself, and add the hour to the greeting.': '自分にあいさつし、あいさつに時刻を加えてみましょう。',
    'The clipboard': 'クリップボード',
    "Your C++ makes a text, and the app puts it on the system's clipboard, where any app can paste it.":
        'C++ がテキストを作り、アプリがシステムのクリップボードに入れます。どのアプリにも貼り付けられます。',
    "`slug` in `native.cpp` turns a title into part of an address. `learn.call('clipboard.writeText', { text })` asks the app to put it on the clipboard: paste it anywhere to see it.":
        "`native.cpp` の `slug` が、タイトルをアドレスの一部に変えます。`learn.call('clipboard.writeText', { text })` は、クリップボードに入れるようアプリに依頼します。どこかに貼り付けて確かめてください。",
    "The step writes the clipboard and never reads it, as what is on it may be anyone's. In your own app the clipboard extension does both.":
        'このステップはクリップボードに書き込むだけで、読み取りません。中身が誰のものか分からないからです。自分のアプリでは、clipboard 拡張機能が両方を行います。',
    'Make the slug of another title, and paste it.': '別のタイトルから slug を作り、貼り付けてみましょう。',
    'The camera': 'カメラ',
    'A picture from the camera reaches your C++ as bytes, with no copy through text.':
        'カメラの画像が、テキストを経由せずにバイトのまま C++ に届きます。',
    '`learn.camera()` takes one picture and gives its `width`, its `height` and its `data`, four bytes a pixel. `writeBuffer` copies the bytes into the module, as in Pointers and buffers, and `countBright` in `native.cpp` walks them.':
        '`learn.camera()` は画像を 1 枚撮り、`width`、`height`、そして 1 ピクセルあたり 4 バイトの `data` を返します。「ポインターとメモリ」と同じように `writeBuffer` がバイトをモジュールにコピーし、`native.cpp` の `countBright` が順に調べます。',
    'In your own app the page reads the camera itself. Here the step asks you first, once a run, and hands your code one picture, 640 by 480 at most.':
        '自分のアプリでは、ページがカメラを直接読み取ります。ここでは、実行のたびに一度、ステップが先に確認し、最大 640 x 480 の画像を 1 枚だけコードに渡します。',
    'Count the pixels brighter than 200.': '200 より明るいピクセルを数えてみましょう。',
    'A form': 'フォーム',
    "The system's own form asks for a year, and your C++ writes it in Roman numerals.":
        'システムのフォームが年をたずね、C++ がそれをローマ数字で書きます。',
    "`learn.call('sheet.present', { title, input })` asks the app for a form with one field, which `input` names. It gives what was typed, or `null` where the form was cancelled.":
        "`learn.call('sheet.present', { title, input })` は、入力欄が 1 つのフォームをアプリに依頼します。欄の名前は `input` で決まります。入力された内容が返り、フォームがキャンセルされると `null` が返ります。",
    '`roman` in `native.cpp` takes the year as a number. One it cannot write throws, and the exception reaches `main.js` as an error.':
        '`native.cpp` の `roman` は、年を数値で受け取ります。書けない数値では例外を投げ、それが `main.js` にエラーとして届きます。',
    'In your own app the page calls `sheet.present` itself, with the fields, switches and buttons it needs, and can check an answer while the form is still open.':
        '自分のアプリでは、ページが必要な入力欄、スイッチ、ボタンを指定して `sheet.present` を直接呼び出し、フォームが開いている間に答えを確認できます。',
    'Ask for the year 4000, and catch the error.': '4000 年を入力し、エラーをキャッチしてみましょう。',
    'A menu': 'メニュー',
    "Your C++ gives the choices, the system's menu shows them, and your C++ answers the one that was picked.":
        'C++ が選択肢を用意し、システムのメニューが表示し、選ばれたものに C++ が答えます。',
    "`planets` returns a `std::vector`, which `toArray` makes an array of. `learn.call('actions.show', { title, items })` asks the app to show it, and gives the item that was picked, or `null`.":
        "`planets` は `std::vector` を返し、`toArray` がそれを配列に変えます。`learn.call('actions.show', { title, items })` はアプリに表示を依頼し、選ばれた項目か `null` を返します。",
    'In your own app the page calls `actions.show` itself, with an id and a title for each choice.':
        '自分のアプリでは、ページが選択肢ごとに ID とタイトルを付けて `actions.show` を直接呼び出します。',
    'Add the moon, whose gravity is 0.166 of the Earth’s.': '重力が地球の 0.166 倍の月を追加してみましょう。',
    'A rhythm you feel': '手に感じるリズム',
    'Your C++ turns a word into Morse code, and a phone taps it into your hand.':
        'C++ が単語をモールス符号に変え、スマートフォンが手のひらに打ちます。',
    "`morse` in `native.cpp` looks each letter up in a table. `learn.call('haptics.impact', { pattern })` plays a light tap for a dot and a heavy one for a dash, and waits until the last.":
        "`native.cpp` の `morse` が、文字を 1 つずつ表から探します。`learn.call('haptics.impact', { pattern })` は、短点を軽く、長点を強く打ち、最後まで待ちます。",
    "In your own app the page calls `haptics.impact('light')` itself, as a list snaps or a level is reached. A phone feels it, and a desktop has none.":
        "自分のアプリでは、リストが所定の位置に収まったときやレベルに達したときに、ページが `haptics.impact('light')` を直接呼び出します。スマートフォンでは手に感じられ、デスクトップにはこの機能がありません。",
    'Play your own name.': '自分の名前を再生してみましょう。',
};
