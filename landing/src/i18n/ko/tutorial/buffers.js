// The tutorial's "Pointers and buffers" lesson (tooling/learn/src/tutorial.js) in Korean, keyed by its English.
export default {
    'C++': 'C++',
    'Pointers and buffers': '포인터와 메모리',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} crossbind 자습서 {number}단계입니다.',
    'Pass raw memory to C++: allocate a buffer, let C++ work on it and read it back.':
        'C++에 원시 메모리를 넘기세요. 버퍼를 할당하고, C++가 그 버퍼에서 작업하게 한 다음, 다시 읽어 옵니다.',
    'A raw pointer crosses as a handle: JavaScript allocates the memory, and C++ reads and writes it in place.':
        '원시 포인터는 핸들로 넘어갑니다. JavaScript가 메모리를 할당하고, C++는 그 자리에서 메모리를 읽고 씁니다.',
    '`allocBuffer(4)` reserves four bytes inside the module and returns a handle to them, and `writeBuffer` copies a `Uint8Array` in. `invert` takes the handle as its `uint8_t *` and changes the bytes where they are; `readBuffer` copies them back out.':
        '`allocBuffer(4)`는 모듈 안에 4바이트를 확보하고 그 핸들을 반환하며, `writeBuffer`가 `Uint8Array`를 그 안에 복사합니다. `invert`는 핸들을 `uint8_t *` 인수로 받아 바이트를 제자리에서 바꾸고, `readBuffer`가 바이트를 다시 복사해 꺼냅니다.',
    "The helpers are imported from the header, beside your own functions. A handle frees its block once the garbage collector reclaims it; memory a library hands out stays the library's to free.":
        '도우미 함수는 내 함수와 함께 헤더 파일에서 가져옵니다. 핸들은 가비지 컬렉터가 회수하면 자기 블록을 해제합니다. 라이브러리가 내준 메모리는 여전히 라이브러리가 해제해야 합니다.',
    'Try it': '해 보기',
    'Invert the block a second time and read it again, then do the same with a block of 8 bytes.':
        '블록을 한 번 더 반전하고 다시 읽은 다음, 8바이트 블록으로 같은 일을 해 보세요.',
    'Tutorial: {title}': '자습서: {title}',
};
