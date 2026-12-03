// The tutorial's "Object lifetime" lesson (tooling/learn/src/tutorial.js) in Japanese, keyed by its English.
export default {
    'C++': 'C++',
    'Object lifetime': 'オブジェクトのライフタイム',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind チュートリアルのレッスン {number} です。',
    'When a C++ object made from JavaScript is freed, and how to free it at once.':
        'JavaScript から作った C++ のオブジェクトがいつ解放されるか、そしてすぐに解放する方法。',
    'An object made with `new` lives in C++. The garbage collector frees it once its handle is gone, and `delete()` frees it at once.':
        '`new` で作ったオブジェクトは C++ の中にあります。ハンドルがなくなるとガベージコレクターが解放し、`delete()` を呼ぶとすぐに解放されます。',
    '`Block` counts itself: the constructor adds one and the destructor takes one away. After `await first.delete()` the count drops at once, and `first` cannot be used again. `second` goes whenever the collector reclaims it.':
        '`Block` は自分の数を数えます。コンストラクターが 1 を足し、デストラクターが 1 を引きます。`await first.delete()` の後、数はすぐに減り、`first` は二度と使えません。`second` は、ガベージコレクターが回収したときに消えます。',
    'The collector weighs only the small JavaScript handle, not the memory behind it. Call `delete()` on an object that holds a lot of memory or a resource such as a file, and on objects made in a loop.':
        'ガベージコレクターが考慮するのは小さな JavaScript のハンドルだけで、その裏にあるメモリは考慮しません。大量のメモリやファイルなどのリソースを持つオブジェクトと、ループの中で作るオブジェクトには、`delete()` を呼び出してください。',
    'Try it': '試してみる',
    'Make ten blocks in a loop and print the count, then delete each block inside the loop and print it again.':
        'ループで 10 個のブロックを作って数を出力し、次にループの中で各ブロックを削除して、もう一度出力してみましょう。',
    'Tutorial: {title}': 'チュートリアル：{title}',
};
