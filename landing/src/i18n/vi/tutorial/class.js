// The tutorial's "A class" lesson (tooling/learn/src/tutorial.js) in Vietnamese, keyed by its English.
export default {
    Start: 'Bắt đầu',
    'A class': 'Một class',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Bài {number} trong hướng dẫn tương tác của crossbind.',
    'Declare a class in a C++ header and use it as a JavaScript class.':
        'Khai báo một class trong file header C++ và dùng nó như một class JavaScript.',
    'A C++ class arrives as a JavaScript class: `new` runs its constructor and its public methods are methods.':
        'Một class C++ đến dưới dạng class JavaScript: `new` chạy constructor của nó và các phương thức public của nó là phương thức.',
    "`native.h` declares `Counter` under a function like the last lesson's. `await new Counter(41)` runs the C++ constructor; `increment` and `value` are its public methods, and `current`, being private, stays inside C++.":
        '`native.h` khai báo `Counter` bên dưới một hàm giống như của bài trước. `await new Counter(41)` chạy constructor C++; `increment` và `value` là các phương thức public của nó, còn `current`, vì là private, vẫn ở bên trong C++.',
    'The object lives in C++ and JavaScript holds a handle to it. The garbage collector frees it once the handle is gone; [Object lifetime](/tutorial/lifetime/) shows how to free it sooner.':
        'Object nằm trong C++ và JavaScript giữ một handle trỏ tới nó. Garbage collector giải phóng nó khi handle không còn; [Vòng đời object](/tutorial/lifetime/) chỉ cách giải phóng nó sớm hơn.',
    'Try it': 'Thử ngay',
    'Start a second counter at 100, increment it twice and print both values.':
        'Tạo bộ đếm thứ hai bắt đầu từ 100, tăng nó hai lần và in cả hai giá trị.',
    'Tutorial: {title}': 'Hướng dẫn tương tác: {title}',
};
