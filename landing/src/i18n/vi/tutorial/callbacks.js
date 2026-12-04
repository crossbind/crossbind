// The tutorial's "Callbacks" lesson (tooling/learn/src/tutorial.js) in Vietnamese, keyed by its English.
export default {
    'C++': 'C++',
    Callbacks: 'Callback',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Bài {number} trong hướng dẫn tương tác của crossbind.',
    'Pass a JavaScript function to C++ and let C++ call it.': 'Truyền một hàm JavaScript cho C++ và để C++ gọi nó.',
    'C++ can call a JavaScript function you pass it: a function pointer parameter takes one.':
        'C++ có thể gọi một hàm JavaScript mà bạn truyền vào: tham số kiểu con trỏ hàm nhận được nó.',
    '`countdown` takes a `Visitor`, a pointer to a function, and calls it once for each number; `applyTwice` uses the value its callback returns. A function passed to C++ holds a slot in the module until `releaseCallback` frees it.':
        '`countdown` nhận một `Visitor`, một con trỏ tới hàm, và gọi nó một lần cho mỗi số; `applyTwice` dùng giá trị mà callback của nó trả về. Một hàm được truyền cho C++ giữ một slot trong module cho đến khi `releaseCallback` giải phóng nó.',
    'A JavaScript function cannot cross into a Web Worker. An app that passes callbacks keeps the module on the page thread, which is what `useWorker: false` asks for; the playground runs there in any case.':
        'Một hàm JavaScript không đi vào Web Worker được. Ứng dụng truyền callback phải giữ module trên thread của trang, chính là điều `useWorker: false` yêu cầu; dù sao Playground cũng chạy ở đó.',
    'Try it': 'Thử ngay',
    'Pass `applyTwice` a function that squares its value, and count down from 5.':
        'Truyền cho `applyTwice` một hàm bình phương giá trị của nó, và đếm ngược từ 5.',
    'Tutorial: {title}': 'Hướng dẫn tương tác: {title}',
};
