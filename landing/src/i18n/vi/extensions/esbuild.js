// The esbuild extension's page, its README (extensions/esbuild/README.md), in Vietnamese, keyed by its English.
export default {
    esbuild: 'esbuild',
    "`crossbind()` in esbuild's plugin list, and Bun's.":
        '`crossbind()` trong danh sách plugin của esbuild, và của Bun.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind có sẵn nó dưới dạng dependency: không cần cài đặt hay khai báo gì.',
    Use: 'Cách dùng',
    "The plugin turns header and `.rs` imports into modules and a `cargo:` import or a dependency's header into its file. After each build it puts `crossbind.js` and `crossbind.wasm` beside the build's output, or where `crossbind.config.js` names, and the page loads them from `publicPath`, or from the root. esbuild's own server sends no headers, so a multithreaded page needs a server that isolates it.":
        'Plugin biến các import file header và file `.rs` thành module, và biến một import `cargo:` hoặc file header của một dependency thành file của nó. Sau mỗi lần build, nó đặt `crossbind.js` và `crossbind.wasm` bên cạnh đầu ra của bản build, hoặc ở nơi `crossbind.config.js` chỉ định, và trang tải chúng từ `publicPath`, hoặc từ thư mục gốc. Server riêng của esbuild không gửi header nào, nên một trang đa luồng cần một máy chủ cô lập nó.',
    Replace: 'Thay thế',
    'An extension named `esbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Một extension tên `esbuild` mà `crossbind.config.js` khai báo, có integration riêng, sẽ thế chỗ nó.',
};
