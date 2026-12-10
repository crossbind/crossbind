// The tutorial's "The cost of a call" lesson (tooling/learn/src/tutorial.js) in Japanese, keyed by its English.
export default {
    Runtime: 'ランタイム',
    'The cost of a call': '呼び出しのコスト',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind チュートリアルのレッスン {number} です。',
    'What a call into native code costs, measured, and why one call beats many.':
        'ネイティブコードの呼び出しにかかるコストを測り、1 回の呼び出しが多数の呼び出しに勝る理由を確かめます。',
    'A call into native code costs more than a call inside it. Cross once with the whole job, not once for every item.':
        'ネイティブコードへの呼び出しは、ネイティブコード内の呼び出しよりコストがかかります。項目ごとに境界を越えるのではなく、仕事全体を持って 1 回だけ越えましょう。',
    'Both halves of `main.js` add the numbers from 1 to 50,000. The first calls `add` for each number; the second hands the loop to C++ with one call to `sumTo`. The work is the same, and the gap between the two timings is the cost of 50,000 crossings.':
        '`main.js` の前半と後半は、どちらも 1 から 50,000 までの数を足します。前半は数ごとに `add` を呼び出し、後半は `sumTo` の 1 回の呼び出しでループを C++ に任せます。仕事は同じで、2 つの計測時間の差が、50,000 回境界を越えるコストです。',
    'In a Web Worker each crossing is also a message to another thread, so the gap grows many times over. And native code is not faster by nature: for a small job the crossing can cost more than it saves, so measure, as this sample does.':
        'Web Worker では、境界を越えるたびに別のスレッドへのメッセージも発生するため、差は何倍にも広がります。また、ネイティブコードが本質的に速いわけではありません。小さな仕事では、境界を越えるコストが節約分を上回ることがあります。このサンプルのように、必ず計測してください。',
    'Try it': '試してみる',
    'Halve and double `count`, and watch how each timing follows.': '`count` を半分や 2 倍にして、それぞれの計測時間がどう変わるかを見てみましょう。',
    'Your project': '自分のプロジェクト',
    '`{create}` starts a project of your own. From there:': '`{create}` で自分のプロジェクトを始められます。その先は次のとおりです：',
    '[Quick start](/guide/quick-start/): crossbind in a new or an existing project.':
        '[クイックスタート](/guide/quick-start/)：新規または既存のプロジェクトで crossbind を使う。',
    '[C++ bindings](/guide/cpp/): every type, pointers and buffers, constants and memory.':
        '[C++ バインディング](/guide/cpp/)：すべての型、ポインターとバッファー、定数とメモリ。',
    '[Rust](/guide/rust/) and [crates.io](/guide/crates-io/): Rust files and crates.':
        '[Rust](/guide/rust/) と [crates.io](/guide/crates-io/)：Rust ファイルとクレート。',
    '[Libraries](/extensions/#libraries): ready-made C and C++ libraries, from SQLite to GDAL.':
        '[ライブラリ](/extensions/#libraries)：SQLite から GDAL まで、既製の C と C++ のライブラリ。',
    '[Apps](/guide/apps/): the same page and native code as a desktop and phone app.':
        '[アプリ](/guide/apps/)：同じページとネイティブコードを、デスクトップとスマートフォンのアプリとして。',
    '[Runtime API](/reference/js/init-native/), [Configuration](/reference/config/crossbind-config/) and [CLI](/reference/cli/): `initNative()`, `crossbind.config.js` and the command line.':
        '[Runtime API](/reference/js/init-native/)、[設定](/reference/config/crossbind-config/)、[CLI](/reference/cli/)：`initNative()`、`crossbind.config.js`、コマンドライン。',
    '[Playground](/playground/): every sample, free to change, with more packages.':
        '[プレイグラウンド](/playground/)：すべてのサンプルを自由に変更でき、使えるパッケージも増えます。',
    'Tutorial: {title}': 'チュートリアル：{title}',
};
