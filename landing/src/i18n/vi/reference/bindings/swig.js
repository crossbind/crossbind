// The reference's "SWIG directives" page (src/reference/pages/bindings/swig.js) in Vietnamese, keyed by its English.
export default {
    'SWIG directives': 'Directive SWIG',
    'How crossbind generates a SWIG interface for each header, and the caveats of writing one by hand.':
        'Cách crossbind tạo interface SWIG cho mỗi file header, và những lưu ý khi tự viết bằng tay.',
    'crossbind generates a SWIG `.i` interface file for every header. This page says how, and what a hand-written one must keep.':
        'crossbind tạo một file interface SWIG `.i` cho mỗi file header. Trang này nói cách nó làm, và những gì một file viết tay phải giữ lại.',
    'How auto-generation works': 'Cách tạo tự động hoạt động',
    "For each header in cpp's `paths.header` (defaults to `paths.native`, defaults to `src/native`), crossbind generates an `.i` file with:":
        'Với mỗi file header trong `paths.header` của cpp (mặc định là `paths.native`, mặc định là `src/native`), crossbind tạo một file `.i` với:',
    'The header is included as it is, `shared_ptr` support is on, and the module is named after the file. That is right for almost every header.':
        'File header được include nguyên trạng, hỗ trợ `shared_ptr` được bật, và module được đặt tên theo file. Điều đó đúng cho gần như mọi file header.',
    Caveats: 'Lưu ý',
    '**Manual `.i` overrides the auto-gen entirely.** You\'re responsible for `%feature("shared_ptr")` and the rest. Forget them, and `shared_ptr` returns become opaque pointers in JS.':
        '**File `.i` viết tay thay thế hoàn toàn file được tạo tự động.** Bạn chịu trách nhiệm cho `%feature("shared_ptr")` và phần còn lại. Nếu quên chúng, các giá trị trả về `shared_ptr` sẽ thành con trỏ mờ trong JS.',
    '**`%include "myheader.h"` is what tells SWIG about your symbols.** Without it, the `.i` is empty even with the `%{ #include ... %}` block (that one only injects into the generated wrapper, not into SWIG\'s symbol table).':
        '**`%include "myheader.h"` là thứ cho SWIG biết về các symbol của bạn.** Không có nó, file `.i` rỗng kể cả khi có khối `%{ #include ... %}` (khối đó chỉ chèn vào wrapper được tạo, không chèn vào bảng symbol của SWIG).',
    '**The `.i` is part of the build cache.** Edit it alone and the next build makes its bridge again; the header need not change.':
        '**File `.i` là một phần của cache build.** Chỉ cần sửa nó, lần build kế tiếp sẽ tạo lại cầu nối của nó; file header không cần thay đổi.',
};
