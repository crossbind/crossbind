// The Zstandard library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Vietnamese,
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    Zstandard: 'Zstandard',
    'Compress and decompress a buffer': 'Nén và giải nén một buffer',
    'The two calls most zstd code makes: ZSTD_compress, and ZSTD_decompress with the original size read back from the frame.':
        'Hai lời gọi mà phần lớn code zstd dùng: ZSTD_compress, và ZSTD_decompress với kích thước gốc đọc lại từ frame.',
    'The same two calls on `zstd.h` as zstd ships it. What the C++ did for you is now yours: size and allocate each buffer (`allocBuffer` memory is released with its handle), copy bytes in and out as one character per byte, and check every return with `ZSTD_isError`. `ZSTD_getFrameContentSize` returns an `unsigned long long`, so it arrives as a BigInt.':
        'Cùng hai lời gọi trên `zstd.h` như zstd phát hành. Những gì C++ làm thay bạn giờ là việc của bạn: định kích thước và cấp phát từng buffer (bộ nhớ `allocBuffer` được giải phóng cùng handle của nó), sao chép byte vào và ra theo kiểu mỗi byte một ký tự, và kiểm tra mọi giá trị trả về bằng `ZSTD_isError`. `ZSTD_getFrameContentSize` trả về một `unsigned long long`, nên nó đến dưới dạng BigInt.',
    'Stream a file through zstd': 'Stream một file qua zstd',
    'For data you should not hold in one buffer: ZSTD_compressStream2 and ZSTD_decompressStream work file to file in 128 KB steps.':
        'Dành cho dữ liệu không nên giữ trong một buffer: ZSTD_compressStream2 và ZSTD_decompressStream làm việc từ file sang file theo từng bước 128 KB.',
    'The same two loops on `ZSTD_compressStream2` and `ZSTD_decompressStream`. `ZSTD_inBuffer` and `ZSTD_outBuffer` cross with their fields: `src` and `dst` take `allocBuffer` handles, kept while zstd uses them, and zstd moves `pos` as it reads and writes. `fread` and `fwrite` are not in `zstd.h`, so the log stays a JavaScript string: each step copies the next 128 KB slice into the input buffer and reads `pos` bytes back out of the output buffer.':
        'Cùng hai vòng lặp trên `ZSTD_compressStream2` và `ZSTD_decompressStream`. `ZSTD_inBuffer` và `ZSTD_outBuffer` đi qua cùng các trường của chúng: `src` và `dst` nhận các handle `allocBuffer`, được giữ trong khi zstd dùng chúng, và zstd dịch `pos` khi đọc và ghi. `fread` và `fwrite` không có trong `zstd.h`, nên log vẫn là một chuỗi JavaScript: mỗi bước sao chép lát cắt 128 KB tiếp theo vào buffer đầu vào và đọc `pos` byte ra khỏi buffer đầu ra.',
    'Choose a level, a checksum and a window': 'Chọn mức nén, checksum và cửa sổ',
    'A context set up with ZSTD_CCtx_setParameter decides what every frame it writes looks like; ZSTD_getFrameHeader reads the choices back.':
        'Một context được thiết lập bằng ZSTD_CCtx_setParameter quyết định mọi frame nó ghi trông thế nào; ZSTD_getFrameHeader đọc lại các lựa chọn đó.',
    'Setting parameters and compressing work the same way; enum values cross one member at a time (`await ZSTD_cParameter.ZSTD_c_windowLog`). Reading the choices back does not: `ZSTD_getFrameHeader` is behind `ZSTD_STATIC_LINKING_ONLY`, so JavaScript gets the content size but not the window or the checksum flag.':
        'Đặt tham số và nén hoạt động theo cùng cách; giá trị enum đi qua từng thành viên một (`await ZSTD_cParameter.ZSTD_c_windowLog`). Đọc lại các lựa chọn thì không: `ZSTD_getFrameHeader` nằm sau `ZSTD_STATIC_LINKING_ONLY`, nên JavaScript lấy được kích thước nội dung nhưng không lấy được cửa sổ hay flag checksum.',
    'Compress small messages with a dictionary': 'Nén thông điệp nhỏ bằng từ điển',
    'Train once with ZDICT_trainFromBuffer, digest it once with ZSTD_createCDict and ZSTD_createDDict, then compress every message against it.':
        'Huấn luyện một lần bằng ZDICT_trainFromBuffer, xử lý trước một lần bằng ZSTD_createCDict và ZSTD_createDDict, rồi nén mọi thông điệp dựa trên từ điển đó.',
    '`ZDICT_trainFromBuffer` takes the sample sizes as a `size_t` array, written here as little-endian 32-bit numbers because `size_t` is 4 bytes in wasm32 (8 on a 64-bit phone). Contexts and dictionaries are freed by hand.':
        '`ZDICT_trainFromBuffer` nhận kích thước các mẫu dưới dạng mảng `size_t`, ở đây được ghi thành các số 32 bit little-endian vì `size_t` có 4 byte trong wasm32 (8 byte trên điện thoại 64 bit). Context và từ điển được giải phóng bằng tay.',
    'A zstd command-line tool': 'Công cụ dòng lệnh zstd',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one streams files through zstd in 128 KB steps.':
        'WASI không có binding JavaScript: chương trình là một hàm main() link với thư viện, được build thành một file .wasm và chạy bằng wasmtime. Chương trình này stream file qua zstd theo từng bước 128 KB.',
};
