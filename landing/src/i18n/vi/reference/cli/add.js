// The reference's "crossbind add" page (src/reference/pages/cli/add.js) in Vietnamese, keyed by its English.
export default {
    'crossbind add': 'crossbind add',
    add: 'add',
    'Installs an extension and lists it in crossbind.config.js.':
        'Cài một extension và khai báo nó trong crossbind.config.js.',
    "`crossbind add` installs an extension's package and lists it in `crossbind.config.js`.":
        '`crossbind add` cài package của một extension và khai báo nó trong `crossbind.config.js`.',
    "Installs an extension package (a name, `name@version` or a path) with your project's package manager and adds it to `extensions` in `crossbind.config.js`. A library comes with its packages for the platforms the project builds, or those `-p` names. Running it again for the same package changes nothing. On Windows, the name or path cannot hold spaces, quotes or other characters the shell reads.":
        'Cài một package extension (tên, `name@version` hoặc đường dẫn) bằng trình quản lý package của dự án và thêm nó vào `extensions` trong `crossbind.config.js`. Một thư viện đi kèm các package của nó cho những nền tảng mà dự án build, hoặc những nền tảng mà `-p` nêu. Chạy lại cho cùng package không thay đổi gì. Trên Windows, tên hoặc đường dẫn không được chứa dấu cách, dấu nháy hay ký tự khác mà shell đọc.',
    "The platforms to install a library's packages for, as `-p wasm,macos`.":
        'Các nền tảng cần cài package của một thư viện, như `-p wasm,macos`.',
    'the platforms in `crossbind.config.js`. If you omit `platforms`, pass `-p` to `crossbind add`.':
        'các nền tảng trong `crossbind.config.js`. Nếu bạn bỏ `platforms`, hãy truyền `-p` cho `crossbind add`.',
};
