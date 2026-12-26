// Learn's steps that use the device (app/src/device.js) in Vietnamese, keyed by its English.
export default {
    'This device': 'Thiết bị này',
    'A dialog': 'Hộp thoại',
    "Your C++ writes the words, and the app shows them in a dialog of the system's.":
        'C++ của bạn viết lời, và ứng dụng hiện lời đó trong hộp thoại của chính hệ thống.',
    "`greeting` in `native.cpp` picks the words for the hour. `learn.call('dialog.message', { message })` asks the app to show them, and waits until the dialog closes.":
        "`greeting` trong `native.cpp` chọn lời theo giờ trong ngày. `learn.call('dialog.message', { message })` yêu cầu ứng dụng hiện lời đó và chờ đến khi hộp thoại đóng lại.",
    'In your own app the page calls `dialog.message` itself. Here the step asks you first, once a run, and the app shows the message and nothing else you pass.':
        'Trong ứng dụng của riêng bạn, trang gọi thẳng `dialog.message`. Ở đây, bước này hỏi bạn trước, mỗi lần chạy một lần, và ứng dụng chỉ hiện thông báo chứ không hiện gì khác mà bạn truyền vào.',
    'Greet yourself, and add the hour to the greeting.': 'Hãy chào chính bạn và thêm giờ vào lời chào.',
    'The clipboard': 'Bảng nhớ tạm',
    "Your C++ makes a text, and the app puts it on the system's clipboard, where any app can paste it.":
        'C++ của bạn tạo một đoạn văn bản, và ứng dụng đặt nó vào bảng nhớ tạm của hệ thống, nơi mọi ứng dụng đều có thể dán.',
    "`slug` in `native.cpp` turns a title into part of an address. `learn.call('clipboard.writeText', { text })` asks the app to put it on the clipboard: paste it anywhere to see it.":
        "`slug` trong `native.cpp` biến một tiêu đề thành một phần của địa chỉ. `learn.call('clipboard.writeText', { text })` yêu cầu ứng dụng đặt nó vào bảng nhớ tạm: hãy dán ở đâu đó để xem.",
    "The step writes the clipboard and never reads it, as what is on it may be anyone's. In your own app the clipboard extension does both.":
        'Bước này ghi vào bảng nhớ tạm và không bao giờ đọc, vì nội dung trong đó có thể là của bất kỳ ai. Trong ứng dụng của riêng bạn, extension clipboard làm được cả hai.',
    'Make the slug of another title, and paste it.': 'Hãy tạo slug từ một tiêu đề khác rồi dán nó.',
    'The camera': 'Máy ảnh',
    'A picture from the camera reaches your C++ as bytes, with no copy through text.':
        'Một hình từ máy ảnh đến C++ của bạn dưới dạng byte, không phải sao chép qua văn bản.',
    '`learn.camera()` takes one picture and gives its `width`, its `height` and its `data`, four bytes a pixel. `writeBuffer` copies the bytes into the module, as in Pointers and buffers, and `countBright` in `native.cpp` walks them.':
        '`learn.camera()` chụp một hình và cho `width`, `height` cùng `data` của hình, bốn byte mỗi điểm ảnh. `writeBuffer` sao chép các byte vào mô-đun, như trong bài Con trỏ và buffer, còn `countBright` trong `native.cpp` duyệt qua chúng.',
    'In your own app the page reads the camera itself. Here the step asks you first, once a run, and hands your code one picture, 640 by 480 at most.':
        'Trong ứng dụng của riêng bạn, trang tự đọc máy ảnh. Ở đây, bước này hỏi bạn trước, mỗi lần chạy một lần, và đưa cho mã của bạn một hình, tối đa 640 x 480.',
    'Count the pixels brighter than 200.': 'Hãy đếm các điểm ảnh sáng hơn 200.',
    'A form': 'Biểu mẫu',
    "The system's own form asks for a year, and your C++ writes it in Roman numerals.":
        'Biểu mẫu của chính hệ thống hỏi một năm, và C++ của bạn viết năm đó bằng chữ số La Mã.',
    "`learn.call('sheet.present', { title, input })` asks the app for a form with one field, which `input` names. It gives what was typed, or `null` where the form was cancelled.":
        "`learn.call('sheet.present', { title, input })` yêu cầu ứng dụng hiện một biểu mẫu có một ô, được đặt tên bằng `input`. Kết quả là nội dung đã nhập, hoặc `null` nếu biểu mẫu bị hủy.",
    '`roman` in `native.cpp` takes the year as a number. One it cannot write throws, and the exception reaches `main.js` as an error.':
        '`roman` trong `native.cpp` nhận năm dưới dạng số. Số nào không viết được thì hàm ném một ngoại lệ, và ngoại lệ đó đến `main.js` dưới dạng lỗi.',
    'In your own app the page calls `sheet.present` itself, with the fields, switches and buttons it needs, and can check an answer while the form is still open.':
        'Trong ứng dụng của riêng bạn, trang gọi thẳng `sheet.present`, với các ô, công tắc và nút mà trang cần, và có thể kiểm tra câu trả lời khi biểu mẫu còn đang mở.',
    'Ask for the year 4000, and catch the error.': 'Hãy yêu cầu năm 4000 và bắt lỗi.',
    'A menu': 'Menu',
    "Your C++ gives the choices, the system's menu shows them, and your C++ answers the one that was picked.":
        'C++ của bạn đưa ra các lựa chọn, menu của hệ thống hiện chúng, và C++ của bạn trả lời cho mục được chọn.',
    "`planets` returns a `std::vector`, which `toArray` makes an array of. `learn.call('actions.show', { title, items })` asks the app to show it, and gives the item that was picked, or `null`.":
        "`planets` trả về một `std::vector`, được `toArray` biến thành mảng. `learn.call('actions.show', { title, items })` yêu cầu ứng dụng hiện mảng đó và cho mục được chọn, hoặc `null`.",
    'In your own app the page calls `actions.show` itself, with an id and a title for each choice.':
        'Trong ứng dụng của riêng bạn, trang gọi thẳng `actions.show`, với một id và một tiêu đề cho mỗi lựa chọn.',
    'Add the moon, whose gravity is 0.166 of the Earth’s.':
        'Hãy thêm Mặt Trăng, nơi trọng lực bằng 0,166 lần Trái Đất.',
    'A rhythm you feel': 'Nhịp cảm nhận được',
    'Your C++ turns a word into Morse code, and a phone taps it into your hand.':
        'C++ của bạn biến một từ thành mã Morse, và điện thoại gõ nó vào tay bạn.',
    "`morse` in `native.cpp` looks each letter up in a table. `learn.call('haptics.impact', { pattern })` plays a light tap for a dot and a heavy one for a dash, and waits until the last.":
        "`morse` trong `native.cpp` tra từng chữ cái trong một bảng. `learn.call('haptics.impact', { pattern })` gõ nhẹ cho dấu chấm, gõ mạnh cho dấu gạch và chờ đến nhịp cuối cùng.",
    "In your own app the page calls `haptics.impact('light')` itself, as a list snaps or a level is reached. A phone feels it, and a desktop has none.":
        "Trong ứng dụng của riêng bạn, trang gọi thẳng `haptics.impact('light')`, khi một danh sách khớp vào vị trí hoặc khi đạt một cấp độ. Điện thoại cho cảm nhận được, còn máy tính thì không có.",
    'Play your own name.': 'Hãy phát tên của chính bạn.',
};
