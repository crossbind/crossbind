// The tutorial's "Object lifetime" lesson (tooling/learn/src/tutorial.js) in Vietnamese, keyed by its English.
export default {
    'C++': 'C++',
    'Object lifetime': 'Vòng đời object',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Bài {number} trong hướng dẫn tương tác của crossbind.',
    'When a C++ object made from JavaScript is freed, and how to free it at once.':
        'Khi nào một object C++ tạo từ JavaScript được giải phóng, và cách giải phóng nó ngay lập tức.',
    'An object made with `new` lives in C++. The garbage collector frees it once its handle is gone, and `delete()` frees it at once.':
        'Một object tạo bằng `new` nằm trong C++. Garbage collector giải phóng nó khi handle của nó không còn, còn `delete()` giải phóng nó ngay lập tức.',
    '`Block` counts itself: the constructor adds one and the destructor takes one away. After `await first.delete()` the count drops at once, and `first` cannot be used again. `second` goes whenever the collector reclaims it.':
        '`Block` tự đếm chính nó: constructor cộng một và destructor trừ một. Sau `await first.delete()`, số đếm giảm ngay lập tức, và không dùng lại `first` được nữa. `second` bị giải phóng bất cứ khi nào garbage collector thu hồi nó.',
    'The collector weighs only the small JavaScript handle, not the memory behind it. Call `delete()` on an object that holds a lot of memory or a resource such as a file, and on objects made in a loop.':
        'Garbage collector chỉ tính kích thước của handle JavaScript nhỏ bé, không tính bộ nhớ phía sau nó. Hãy gọi `delete()` cho object giữ nhiều bộ nhớ hoặc một tài nguyên như file, và cho các object được tạo trong vòng lặp.',
    'Try it': 'Thử ngay',
    'Make ten blocks in a loop and print the count, then delete each block inside the loop and print it again.':
        'Tạo mười block trong một vòng lặp và in số đếm, rồi xóa từng block bên trong vòng lặp và in lại.',
    'Tutorial: {title}': 'Hướng dẫn tương tác: {title}',
};
