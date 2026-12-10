// The tutorial's "Pointers and buffers" lesson (tooling/learn/src/tutorial.js) in Japanese, keyed by its English.
export default {
    'C++': 'C++',
    'Pointers and buffers': 'ポインターとメモリ',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind チュートリアルのレッスン {number} です。',
    'Pass raw memory to C++: allocate a buffer, let C++ work on it and read it back.':
        '生のメモリを C++ に渡します。バッファーを確保し、C++ に処理させて、読み戻します。',
    'A raw pointer crosses as a handle: JavaScript allocates the memory, and C++ reads and writes it in place.':
        '生のポインターはハンドルとして渡ります。JavaScript がメモリを確保し、C++ はその場で読み書きします。',
    '`allocBuffer(4)` reserves four bytes inside the module and returns a handle to them, and `writeBuffer` copies a `Uint8Array` in. `invert` takes the handle as its `uint8_t *` and changes the bytes where they are; `readBuffer` copies them back out.':
        '`allocBuffer(4)` はモジュール内に 4 バイトを確保してそのハンドルを返し、`writeBuffer` が `Uint8Array` をそこにコピーします。`invert` はハンドルを `uint8_t *` として受け取り、その場でバイトを変更します。`readBuffer` はそれらを外にコピーし戻します。',
    "The helpers are imported from the header, beside your own functions. A handle frees its block once the garbage collector reclaims it; memory a library hands out stays the library's to free.":
        'これらのヘルパーは、自分の関数と並んでヘッダーファイルからインポートします。ハンドルは、ガベージコレクターに回収されるとそのブロックを解放します。ライブラリが渡すメモリの解放は、ライブラリの役目のままです。',
    'Try it': '試してみる',
    'Invert the block a second time and read it again, then do the same with a block of 8 bytes.':
        'ブロックをもう一度反転して読み直し、次に 8 バイトのブロックで同じことをしてみましょう。',
    'Tutorial: {title}': 'チュートリアル：{title}',
};
