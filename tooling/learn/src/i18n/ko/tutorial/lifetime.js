// The tutorial's "Object lifetime" lesson (tooling/learn/src/tutorial.js) in Korean, keyed by its English.
export default {
    'C++': 'C++',
    'Object lifetime': '객체 수명',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} crossbind 자습서 {number}단계입니다.',
    'When a C++ object made from JavaScript is freed, and how to free it at once.':
        'JavaScript에서 만든 C++ 객체가 언제 해제되는지, 그리고 바로 해제하는 방법.',
    'An object made with `new` lives in C++. The garbage collector frees it once its handle is gone, and `delete()` frees it at once.':
        '`new`로 만든 객체는 C++에 있습니다. 핸들이 사라지면 가비지 컬렉터가 객체를 해제하고, `delete()`는 바로 해제합니다.',
    '`Block` counts itself: the constructor adds one and the destructor takes one away. After `await first.delete()` the count drops at once, and `first` cannot be used again. `second` goes whenever the collector reclaims it.':
        '`Block`은 자기 개수를 셉니다. 생성자가 하나를 더하고 소멸자가 하나를 뺍니다. `await first.delete()` 후에는 개수가 바로 줄어들며, `first`는 다시 쓸 수 없습니다. `second`는 가비지 컬렉터가 회수할 때 사라집니다.',
    'The collector weighs only the small JavaScript handle, not the memory behind it. Call `delete()` on an object that holds a lot of memory or a resource such as a file, and on objects made in a loop.':
        '가비지 컬렉터는 그 뒤의 메모리가 아니라 작은 JavaScript 핸들만 따집니다. 메모리를 많이 차지하거나 파일 같은 리소스를 가진 객체, 그리고 반복문에서 만든 객체에는 `delete()`를 호출하세요.',
    'Try it': '해 보기',
    'Make ten blocks in a loop and print the count, then delete each block inside the loop and print it again.':
        '반복문에서 블록 10개를 만들고 개수를 출력한 다음, 반복문 안에서 각 블록을 삭제하고 다시 출력하세요.',
    'Tutorial: {title}': '자습서: {title}',
};
