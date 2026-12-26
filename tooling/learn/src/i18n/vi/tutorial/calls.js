// The tutorial's "The cost of a call" lesson (tooling/learn/src/tutorial.js) in Vietnamese, keyed by its English.
export default {
    Runtime: 'Runtime',
    'The cost of a call': 'Chi phí một lời gọi',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Bài {number} trong hướng dẫn tương tác của crossbind.',
    'What a call into native code costs, measured, and why one call beats many.':
        'Chi phí của một lời gọi vào code native, đo đạc thực tế, và vì sao một lời gọi tốt hơn nhiều lời gọi.',
    'A call into native code costs more than a call inside it. Cross once with the whole job, not once for every item.':
        'Một lời gọi vào code native tốn kém hơn một lời gọi bên trong nó. Hãy đi qua một lần với toàn bộ công việc, không phải một lần cho mỗi phần tử.',
    'Both halves of `main.js` add the numbers from 1 to 50,000. The first calls `add` for each number; the second hands the loop to C++ with one call to `sumTo`. The work is the same, and the gap between the two timings is the cost of 50,000 crossings.':
        'Cả hai nửa của `main.js` cộng các số từ 1 đến 50.000. Nửa đầu gọi `add` cho mỗi số; nửa sau giao vòng lặp cho C++ bằng một lời gọi `sumTo`. Công việc như nhau, và khoảng chênh giữa hai lần đo thời gian là chi phí của 50.000 lần đi qua.',
    'In a Web Worker each crossing is also a message to another thread, so the gap grows many times over. And native code is not faster by nature: for a small job the crossing can cost more than it saves, so measure, as this sample does.':
        'Trong Web Worker, mỗi lần đi qua còn là một thông điệp tới thread khác, nên khoảng chênh tăng lên gấp nhiều lần. Và code native không tự nhiên nhanh hơn: với một việc nhỏ, chi phí đi qua có thể lớn hơn phần tiết kiệm được, nên hãy đo, như ví dụ này làm.',
    'Try it': 'Thử ngay',
    'Halve and double `count`, and watch how each timing follows.':
        'Giảm một nửa rồi nhân đôi `count`, và xem mỗi lần đo thời gian thay đổi theo ra sao.',
    'Your project': 'Dự án của bạn',
    '`{create}` starts a project of your own. From there:': '`{create}` tạo một dự án của riêng bạn. Từ đó:',
    '[Quick start](/guide/quick-start/): crossbind in a new or an existing project.':
        '[Bắt đầu nhanh](/guide/quick-start/): crossbind trong một dự án mới hoặc có sẵn.',
    '[C++ bindings](/guide/cpp/): every type, pointers and buffers, constants and memory.':
        '[Binding C++](/guide/cpp/): mọi kiểu dữ liệu, con trỏ và buffer, hằng số và bộ nhớ.',
    '[Rust](/guide/rust/) and [crates.io](/guide/crates-io/): Rust files and crates.':
        '[Rust](/guide/rust/) và [crates.io](/guide/crates-io/): file Rust và crate.',
    '[Libraries](/extensions/#libraries): ready-made C and C++ libraries, from SQLite to GDAL.':
        '[Thư viện](/extensions/#libraries): các thư viện C và C++ dựng sẵn, từ SQLite đến GDAL.',
    '[Apps](/guide/apps/): the same page and native code as a desktop and phone app.':
        '[Ứng dụng](/guide/apps/): cùng trang và code native đó dưới dạng ứng dụng desktop và điện thoại.',
    '[Runtime API](/reference/js/init-native/), [Configuration](/reference/config/crossbind-config/) and [CLI](/reference/cli/): `initNative()`, `crossbind.config.js` and the command line.':
        '[Runtime API](/reference/js/init-native/), [Cấu hình](/reference/config/crossbind-config/) và [CLI](/reference/cli/): `initNative()`, `crossbind.config.js` và dòng lệnh.',
    '[Playground](/playground/): every sample, free to change, with more packages.':
        '[Playground](/playground/): mọi ví dụ, tự do thay đổi, với nhiều package hơn.',
    'Tutorial: {title}': 'Hướng dẫn tương tác: {title}',
};
