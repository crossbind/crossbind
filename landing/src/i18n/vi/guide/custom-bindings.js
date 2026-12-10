// The guide's "Custom bindings" page (src/guide/pages/custom-bindings.js) in Vietnamese, keyed by its English.
export default {
    'Custom bindings': 'Binding tùy chỉnh',
    'Write a SWIG interface by hand where the generated one is not enough: type mappings, a template registered by hand, a method a class lacks.':
        'Tự viết interface SWIG khi interface được tạo tự động là chưa đủ: ánh xạ kiểu, một template đăng ký bằng tay, một phương thức mà class còn thiếu.',
    'crossbind generates a SWIG `.i` interface for every header it binds. Write one by hand only when the generated one is not enough; for anything else a [C++ wrapper](/guide/cpp/#wrapper) is easier to reason about, and does not drift when SWIG changes.':
        'crossbind tạo một interface SWIG `.i` cho mỗi file header mà nó đưa sang JavaScript. Chỉ tự viết khi interface được tạo là chưa đủ; với mọi trường hợp khác, một [wrapper C++](/guide/cpp/#wrapper) dễ hiểu hơn, và không bị lệch khi SWIG thay đổi.',
    'When to write one': 'Khi nào nên tự viết',
    'Write your own `.i` for one of these:': 'Tự viết `.i` cho một trong những trường hợp sau:',
    '**Type mappings** with `%typemap`, as turning an unusual upstream type into one JavaScript takes.':
        '**Ánh xạ kiểu** bằng `%typemap`, như chuyển một kiểu lạ của thư viện gốc thành kiểu mà JavaScript nhận.',
    '**Some names only:** a header has 100 and you want 10, while a generated `.i` binds them all.':
        '**Chỉ một số tên:** một file header có 100 tên và bạn muốn 10, trong khi một `.i` được tạo tự động đưa tất cả sang JavaScript.',
    '**Renaming** with `%rename`, for a C++ name that is a reserved word in JavaScript, or a more idiomatic one.':
        '**Đổi tên** bằng `%rename`, cho một tên C++ là từ khóa dành riêng trong JavaScript, hoặc để có một tên tự nhiên hơn.',
    "**Leaving members out** with `%ignore`: a declaration the library never defines, or a member you do not want bound, in a header you cannot change. For whole names, cpp's `ignoredDeclarations` does the same without a `.i` file ([cpp()](/reference/extension-options/cpp/)).":
        '**Bỏ qua thành viên** bằng `%ignore`: một khai báo mà thư viện không bao giờ định nghĩa, hoặc một thành viên bạn không muốn đưa sang JavaScript, trong một file header bạn không thể sửa. Với cả một tên, `ignoredDeclarations` của cpp làm điều tương tự mà không cần file `.i` ([cpp()](/reference/extension-options/cpp/)).',
    '**Directors**, for polymorphism across the two languages (rare).':
        '**Director**, cho tính đa hình giữa hai ngôn ngữ (hiếm gặp).',
    '**A type the generator leaves out**, as a template instance or a container outside the [type table](/guide/cpp/#types), registered by hand ([below](#register)).':
        '**Một kiểu mà trình tạo bỏ qua**, như một instance của template hoặc một container nằm ngoài [bảng kiểu](/guide/cpp/#types), được đăng ký bằng tay ([bên dưới](#register)).',
    "**A method or a constructor the class lacks**, with `%extend`, written in the `.i` and called from JavaScript as the class's own ([below](#extend)).":
        '**Một phương thức hoặc constructor mà class còn thiếu**, bằng `%extend`, viết trong `.i` và được gọi từ JavaScript như của chính class ([bên dưới](#extend)).',
    'Where crossbind finds it': 'crossbind tìm nó ở đâu',
    'crossbind uses a hand-written `.i` instead of generating one when it finds it in one of two places, in this order.':
        'crossbind dùng một `.i` viết tay thay vì tự tạo khi nó tìm thấy file đó ở một trong hai nơi, theo thứ tự này.',
    'Beside the header': 'Bên cạnh file header',
    'When `src/native/foo.h` has `src/native/foo.i` beside it, crossbind uses that file:':
        'Khi `src/native/foo.h` có `src/native/foo.i` bên cạnh, crossbind dùng file đó:',
    'In another folder': 'Trong một thư mục khác',
    'Point cpp at the folder that holds the `.i` files, in `crossbind.config.js`:':
        'Trỏ cpp đến thư mục chứa các file `.i`, trong `crossbind.config.js`:',
    "cpp reads `paths.module`, which defaults to `paths.native`, for `.i` files, and `ext.module` names the endings it takes, `['i']` by default.":
        "cpp đọc `paths.module`, mặc định là `paths.native`, để tìm file `.i`, và `ext.module` nêu các đuôi file nó nhận, mặc định là `['i']`.",
    'A minimal interface': 'Một interface tối giản',
    'Name the module after the file in upper case, as generated files do, and save the file beside the header it includes.':
        'Đặt tên module theo tên file viết hoa, như các file được tạo tự động, và lưu file bên cạnh file header mà nó include.',
    'Register a type by hand': 'Đăng ký kiểu bằng tay',
    'A `.i` file can carry embind registrations of its own, for a type the generator leaves out: a template instantiation, or a container outside the type table. This one stands beside `box.h`, whose `Box<T>` is a template, as `src/native/boxes.i`:':
        'Một file `.i` có thể chứa các đăng ký embind của riêng nó, cho một kiểu mà trình tạo bỏ qua: một template instantiation, hoặc một container nằm ngoài bảng kiểu. File này nằm bên cạnh `box.h`, có `Box<T>` là một template, dưới tên `src/native/boxes.i`:',
    'Import it from JavaScript, beside the header:': 'Import nó từ JavaScript, cùng với file header:',
    "The module then has the classes `BoxInt` and `MapStringDouble`, and a function of `box.h` that takes or returns a `Box<int>` can be called. A template instance also binds through SWIG's own `%template`, in the `.i` beside its header after the `%include`: `%template(BoxInt) Box<int>;` binds the class `BoxInt`, and `%template(largerInt) larger<int>;` the function `largerInt`.":
        'Khi đó module có các class `BoxInt` và `MapStringDouble`, và một hàm của `box.h` nhận hoặc trả về `Box<int>` có thể được gọi. Một instance của template cũng dùng được trong JavaScript qua `%template` của chính SWIG, trong `.i` bên cạnh file header của nó, sau `%include`: `%template(BoxInt) Box<int>;` đưa class `BoxInt` sang JavaScript, và `%template(largerInt) larger<int>;` đưa hàm `largerInt`.',
    'Add a method to a class': 'Thêm phương thức vào class',
    "`%extend` gives a class methods its header does not have. A method's body is C++ and reaches the object as `$self`. This one stands beside `reading.h` as `src/native/reading.i`. `Reading::as<T>()` is a member template, which the generator leaves out, and the added methods call it with a type:":
        '`%extend` thêm cho một class các phương thức mà file header của nó không có. Thân phương thức là C++ và truy cập object qua `$self`. File này nằm bên cạnh `reading.h` dưới tên `src/native/reading.i`. `Reading::as<T>()` là một member template, mà trình tạo bỏ qua, và các phương thức được thêm gọi nó với một kiểu:',
    'An added method takes strings, numbers and objects as a method of the class does, may be `static`, and may overload a method the class has itself under another argument count.':
        'Một phương thức được thêm nhận chuỗi, số và object như một phương thức của class, có thể là `static`, và có thể overload một phương thức mà chính class có với một số lượng tham số khác.',
    'A constructor is added the same way, as a function that returns the new object: with `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` in the block, `new m.Reading(21, 6).value()` is `21.6`. Its argument count must be one that no constructor of the class has. When the class has a constructor of the same argument count, the build leaves the added one out with a line; give the class a static method that returns the object instead, as `fromFahrenheit` does.':
        'Constructor được thêm theo cùng cách, như một hàm trả về object mới: với `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` trong khối, `new m.Reading(21, 6).value()` là `21.6`. Số lượng tham số của nó phải khác với mọi constructor của class. Khi class có một constructor cùng số lượng tham số, bản build bỏ constructor được thêm và báo một dòng; thay vào đó, hãy cho class một phương thức static trả về object, như `fromFahrenheit`.',
    'When a .i file is not enough': 'Khi file .i là chưa đủ',
    'Wrap the code in C++: a plain class over it, with types that bind, binds as any other ([Wrapping what does not fit](/guide/cpp/#wrapper)). How the generator writes an interface, and what it cannot do: [SWIG directives](/reference/bindings/swig/).':
        'Bọc code trong C++: một class đơn giản bên ngoài nó, với các kiểu dùng được trong JavaScript, sẽ dùng được như mọi class khác ([Bọc những gì không phù hợp](/guide/cpp/#wrapper)). Trình tạo viết interface thế nào, và những gì nó không làm được: [Directive SWIG](/reference/bindings/swig/).',
};
