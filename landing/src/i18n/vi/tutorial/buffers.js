// The tutorial's "Pointers and buffers" lesson (tooling/learn/src/tutorial.js) in Vietnamese, keyed by its English.
export default {
    'C++': 'C++',
    'Pointers and buffers': 'Con trỏ và buffer',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Bài {number} trong hướng dẫn tương tác của crossbind.',
    'Pass raw memory to C++: allocate a buffer, let C++ work on it and read it back.':
        'Truyền bộ nhớ thô cho C++: cấp phát một buffer, để C++ xử lý rồi đọc lại.',
    'A raw pointer crosses as a handle: JavaScript allocates the memory, and C++ reads and writes it in place.':
        'Một con trỏ thô đi qua dưới dạng handle: JavaScript cấp phát bộ nhớ, còn C++ đọc và ghi trực tiếp trên đó.',
    '`allocBuffer(4)` reserves four bytes inside the module and returns a handle to them, and `writeBuffer` copies a `Uint8Array` in. `invert` takes the handle as its `uint8_t *` and changes the bytes where they are; `readBuffer` copies them back out.':
        '`allocBuffer(4)` dành bốn byte bên trong module và trả về một handle trỏ tới chúng, và `writeBuffer` sao chép một `Uint8Array` vào. `invert` nhận handle dưới dạng `uint8_t *` và thay đổi các byte ngay tại chỗ; `readBuffer` sao chép chúng ra lại.',
    "The helpers are imported from the header, beside your own functions. A handle frees its block once the garbage collector reclaims it; memory a library hands out stays the library's to free.":
        'Các hàm hỗ trợ được import từ file header, bên cạnh các hàm của bạn. Một handle giải phóng khối nhớ của nó khi garbage collector thu hồi nó; bộ nhớ mà một thư viện cấp ra thì vẫn do thư viện đó giải phóng.',
    'Try it': 'Thử ngay',
    'Invert the block a second time and read it again, then do the same with a block of 8 bytes.':
        'Đảo khối nhớ thêm một lần nữa và đọc lại, rồi làm tương tự với một khối 8 byte.',
    'Tutorial: {title}': 'Hướng dẫn tương tác: {title}',
};
