// The guide's "Native functions and events" page (src/guide/pages/native-functions.js) in Vietnamese, keyed by its English.
export default {
    'Native functions and events': 'Hàm và sự kiện native',
    "Call what an app's host does from its page through @crossbind/extension-app/page, add functions with extensions, and send progress and events from C++ back to the page.":
        'Gọi những gì host của ứng dụng làm từ trang của nó qua @crossbind/extension-app/page, thêm hàm bằng extension và gửi tiến trình cùng sự kiện từ C++ ngược về trang.',
    "An app's page calls what its host does for it, as its dialogs, its folders and its shell, through `@crossbind/extension-app/page`, and your C++ through the headers it imports, as a web page does. Native code answers through callbacks and events.":
        'Trang của một ứng dụng gọi những gì host làm cho nó, như hộp thoại, thư mục và shell, qua `@crossbind/extension-app/page`, và gọi code C++ của bạn qua các file header nó import, như một trang web. Code native trả lời qua callback và sự kiện.',
    'Call the host': 'Gọi host',
    "Import the host's functions from `@crossbind/extension-app/page`. Each returns a promise once `initNative()` has run, and rejects on a platform that has not got it. A save dialog that hands its path to your C++, and the app's own folders:":
        'Import các hàm của host từ `@crossbind/extension-app/page`. Mỗi hàm trả về một promise sau khi `initNative()` đã chạy, và bị reject trên nền tảng không có hàm đó. Một hộp thoại lưu trao đường dẫn của nó cho code C++ của bạn, và các thư mục riêng của ứng dụng:',
    "Your C++ reaches the same folders, and quitting, through `<crossbind/app.h>`, which an app's build finds, with `CROSSBIND_APP` defined:":
        'Code C++ của bạn truy cập cùng các thư mục đó, và việc thoát ứng dụng, qua `<crossbind/app.h>`, file mà bản build của ứng dụng tìm thấy, với `CROSSBIND_APP` được định nghĩa:',
    'A message dialog answers the index of the button its user clicks. Put the choice that changes nothing last, where each platform puts Cancel:':
        'Một hộp thoại thông báo trả về chỉ số của nút mà người dùng nhấp. Hãy đặt lựa chọn không thay đổi gì ở cuối, nơi mỗi nền tảng đặt nút Hủy:',
    'Every function, its options and what each platform does: [@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions).':
        'Mọi hàm, tùy chọn của chúng và những gì mỗi nền tảng làm: [@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions).',
    'More functions from extensions': 'Thêm hàm từ extension',
    "An app takes more functions from extensions: `extensions` in `crossbind.config.js` lists them, and the app's host builds their native code in. `crossbind add <package>` installs one and lists it:":
        'Một ứng dụng nhận thêm hàm từ extension: `extensions` trong `crossbind.config.js` khai báo chúng, và host của ứng dụng build code native của chúng vào. `crossbind add <package>` cài một extension và khai báo nó:',
    "[`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md), for one, reads and writes the clipboard's text on every platform. An extension's package calls its functions by name with `invoke` from `@crossbind/extension-app/page`, as `invoke('clipboard.readText')`, and the page imports the package's own functions:":
        "[`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md), chẳng hạn, đọc và ghi văn bản của clipboard trên mọi nền tảng. Package của một extension gọi các hàm của nó theo tên bằng `invoke` từ `@crossbind/extension-app/page`, như `invoke('clipboard.readText')`, và trang import các hàm riêng của package:",
    'Writing one: [Writing an extension](/guide/writing-an-extension/).':
        'Tự viết một extension: [Viết extension](/guide/writing-an-extension/).',
    'Progress through a callback': 'Tiến độ qua callback',
    'Native code reaches the page in two ways, each one way. A function the page passes to the module, as a progress callback, runs in the page when native code calls it:':
        'Code native đến được trang theo hai cách, mỗi cách một chiều. Một hàm mà trang truyền cho module, như một callback tiến độ, chạy trong trang khi code native gọi nó:',
    "Native code goes on at once and gets `undefined` for an answer, so pass a function where native code calls one whose answer it does not use, as an `emscripten::val`, a Rust `JsFunction` or a `void` callback. It calls it on the module's thread; from another thread, emit an event instead. The rules: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        'Code native chạy tiếp ngay và nhận `undefined` làm câu trả lời, nên hãy truyền một hàm ở chỗ code native gọi một hàm mà nó không dùng câu trả lời, như một `emscripten::val`, một `JsFunction` của Rust hoặc một callback `void`. Code native gọi nó trên thread của module; từ một thread khác, hãy phát một sự kiện thay vào đó. Các quy tắc: [Sự kiện và callback](/reference/js/app/#events-and-callbacks).',
    'Events from C++': 'Sự kiện từ C++',
    "An event the app's C++ emits reaches every page's listeners of its name, with the value its JSON text holds. Any thread may emit one:":
        'Một sự kiện mà code C++ của ứng dụng phát ra đến mọi listener cùng tên trên mọi trang, với giá trị mà văn bản JSON của nó chứa. Thread nào cũng có thể phát sự kiện:',
    '`events.on` returns at once the function that stops it.': '`events.on` trả về ngay hàm dùng để dừng lắng nghe.',
    'Events a page must not miss': 'Sự kiện mà trang không được bỏ lỡ',
    'An event that may come before the page listens, as one of a launch, the C++ holds with `holdEvent`. The page listens first, then asks for the ones it missed with `events.held()`:':
        'Một sự kiện có thể đến trước khi trang lắng nghe, như sự kiện của một lần khởi chạy, được code C++ giữ lại bằng `holdEvent`. Trang lắng nghe trước, rồi yêu cầu những sự kiện nó đã bỏ lỡ bằng `events.held()`:',
    "Each held event reaches one page once. How long the host keeps them, and which page each of the host's own events reaches, as `suspend`, `resume`, `active`, `inactive` and `drop`: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        'Mỗi sự kiện được giữ lại chỉ đến một trang một lần. Host giữ chúng bao lâu, và mỗi sự kiện riêng của host đến trang nào, như `suspend`, `resume`, `active`, `inactive` và `drop`: [Sự kiện và callback](/reference/js/app/#events-and-callbacks).',
};
