// The guide's "Files" page (src/guide/pages/files.js) in Vietnamese, keyed by its English.
export default {
    'Where files live per runtime (OPFS, memory, the host disk) and how to open the files a user picks.':
        'File nằm ở đâu theo từng runtime (OPFS, bộ nhớ, ổ đĩa của host) và cách mở các file mà người dùng chọn.',
    "C++ wants paths. What a path means depends on where the module runs: the real disk in Node.js, an origin-private store or memory in the browser, and the isolate's memory on the edge.":
        'C++ cần đường dẫn. Ý nghĩa của một đường dẫn phụ thuộc vào nơi module chạy: ổ đĩa thật trong Node.js, kho riêng của origin hoặc bộ nhớ trong trình duyệt, và bộ nhớ của isolate trên edge.',
    'The two browser roots': 'Hai thư mục gốc trên trình duyệt',
    'The Origin Private File System: files survive a reload. It needs `fs.opfs` on (the default in `mt` builds), the module in a worker, and a browser that supports it. An `st` build also needs [`-sJSPI`](/reference/bindings/cpp/#jspi).':
        'Origin Private File System: file vẫn còn sau khi tải lại trang. Nó cần bật `fs.opfs` (mặc định trong bản build `mt`), module chạy trong worker và một trình duyệt hỗ trợ nó. Bản build `st` còn cần [`-sJSPI`](/reference/bindings/cpp/#jspi).',
    "Memory: files last for the tab's session. Always there.":
        'Bộ nhớ: file tồn tại trong suốt phiên của tab. Luôn có sẵn.',
    '`<app>` is `name` from `crossbind.config.js`. Browsers give OPFS its synchronous file access only in workers, so:':
        '`<app>` là `name` từ `crossbind.config.js`. Trình duyệt chỉ cho OPFS truy cập file đồng bộ trong worker, nên:',
    'OPFS requires useWorker: true': 'OPFS yêu cầu useWorker: true',
    'Mounting `/opfs/...` on the page thread throws. Where the browser has no OPFS, blocks it, or lacks the JSPI an `st` build needs, the path falls back to `/memfs/` and the reason is logged: writes keep working but no longer persist.':
        'Mount `/opfs/...` trên thread của trang sẽ throw lỗi. Ở nơi trình duyệt không có OPFS, chặn nó, hoặc thiếu JSPI mà bản build `st` cần, đường dẫn chuyển về `/memfs/` và lý do được ghi log: việc ghi vẫn hoạt động nhưng không còn được lưu bền vững.',
    'Module helpers': 'Các hàm hỗ trợ của module',
    'The virtual filesystem: `mkdirTree`, `writeFile`, `readFile` and the rest.':
        'Hệ thống file ảo: `mkdirTree`, `writeFile`, `readFile` và các hàm khác.',
    'Returns `/opfs` or `/memfs`, for the current configuration.':
        'Trả về `/opfs` hoặc `/memfs`, theo cấu hình hiện tại.',
    'Checks a path, falling back when OPFS is unavailable.':
        'Kiểm tra một đường dẫn, chuyển về phương án dự phòng khi không có OPFS.',
    'Creates `<start>/<app>/automounted/<random>` and returns it.':
        'Tạo `<start>/<app>/automounted/<random>` và trả về nó.',
    'Streams `File[]` into the filesystem and returns their paths.':
        'Stream `File[]` vào hệ thống file và trả về đường dẫn của chúng.',
    "A file's contents as a `Uint8Array`.": 'Nội dung của một file dưới dạng `Uint8Array`.',
    'A recursive listing as `[{ path, size }]`.': 'Danh sách đệ quy dưới dạng `[{ path, size }]`.',
    'm.FS exists only after init': 'm.FS chỉ tồn tại sau khi khởi tạo',
    'Use it after `initNative()` resolves, or in `onRuntimeInitialized`.':
        'Hãy dùng nó sau khi `initNative()` resolve, hoặc trong `onRuntimeInitialized`.',
    'Files the user picked': 'Các file người dùng đã chọn',
    'A `File` from an `<input type=file>` has no path your C++ can open. `autoMountFiles` streams it in and returns paths that work, with no size limit beyond storage.':
        'Một `File` từ `<input type=file>` không có đường dẫn nào mà code C++ của bạn mở được. `autoMountFiles` stream nó vào và trả về các đường dẫn dùng được, không giới hạn kích thước ngoài dung lượng lưu trữ.',
    "Pass a second argument to mount into a known folder instead of a random one: `await m.autoMountFiles(files, '/opfs/myapp/uploads')`.":
        "Truyền đối số thứ hai để mount vào một thư mục đã biết thay vì một thư mục ngẫu nhiên: `await m.autoMountFiles(files, '/opfs/myapp/uploads')`.",
    'Getting results back to JavaScript': 'Đưa kết quả về JavaScript',
    'C++ writes to a path; JavaScript reads the bytes back:': 'C++ ghi vào một đường dẫn; JavaScript đọc lại các byte:',
    'Per-runtime cheat sheet': 'Tóm tắt theo từng runtime',
    "`/opfs` throws; `/memfs` lasts for the tab's session.":
        '`/opfs` throw lỗi; `/memfs` tồn tại trong suốt phiên của tab.',
    "`/opfs` persists in `mt` builds and in `st` ones with `-sJSPI`, or falls back to `/memfs`; `/memfs` lasts for the tab's session.":
        '`/opfs` lưu bền vững trong bản build `mt` và trong bản build `st` có `-sJSPI`, hoặc chuyển về `/memfs`; `/memfs` tồn tại trong suốt phiên của tab.',
    '`m.FS` reads and writes the real disk; `/memfs` is a folder in memory. `fsync` on a file of the disk returns once the system has the data, without forcing it to disk.':
        '`m.FS` đọc và ghi ổ đĩa thật; `/memfs` là một thư mục trong bộ nhớ. `fsync` trên một file của ổ đĩa trả về khi hệ thống đã nhận dữ liệu, không ép ghi xuống đĩa.',
    '`m.FS` lives in memory and is gone with the isolate; there is no `/opfs`.':
        '`m.FS` nằm trong bộ nhớ và mất đi cùng isolate; không có `/opfs`.',
    "C++ opens real files in the app's sandbox; there is no `m.FS`.":
        'C++ mở file thật trong sandbox của ứng dụng; không có `m.FS`.',
    Pitfalls: 'Những lỗi thường gặp',
    '**No worker, no OPFS.** Mounting `/opfs` on the page thread throws: keep the worker on (the browser default), or write under `/memfs/`.':
        '**Không có worker thì không có OPFS.** Mount `/opfs` trên thread của trang sẽ throw lỗi: hãy giữ worker bật (mặc định trên trình duyệt), hoặc ghi dưới `/memfs/`.',
    '**OPFS off.** An `/opfs/...` path throws too while OPFS is off, the default in `st` builds or with `fs: { opfs: false }`: `OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.`':
        '**OPFS bị tắt.** Một đường dẫn `/opfs/...` cũng throw khi OPFS bị tắt, mặc định trong bản build `st` hoặc với `fs: { opfs: false }`: `OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.`',
    '**A path outside the app folder.** Writes to `/memfs/foo` work but sit outside `/memfs/<app>/`, which is cleaned up on terminate.':
        '**Đường dẫn nằm ngoài thư mục ứng dụng.** Ghi vào `/memfs/foo` vẫn hoạt động nhưng nằm ngoài `/memfs/<app>/`, thư mục được dọn dẹp khi kết thúc.',
    '**Expecting OPFS to cross origins.** It does not: files written by one origin are invisible to another.':
        '**Mong OPFS dùng được giữa các origin.** Không được: file do một origin ghi thì vô hình với origin khác.',
    Files: 'File',
};
