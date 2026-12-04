// The rsbuild extension's page, its README (extensions/rsbuild/README.md), in Vietnamese, keyed by its English.
export default {
    rsbuild: 'rsbuild',
    "`crossbind()` in Rsbuild's plugin list.": '`crossbind()` trong danh sách plugin của Rsbuild.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind có sẵn nó dưới dạng dependency: không cần cài đặt hay khai báo gì.',
    Use: 'Cách dùng',
    "Rsbuild builds with Rspack, on which crossbind's webpack extension builds the page: it adds the rule for headers and `.rs` files and puts `crossbind.js` and `crossbind.wasm` beside the production build. Rsbuild's dev and preview servers send the headers that isolate the page, and the dev server gets the middleware that links and serves the glue the boot code asks for, and reloads the page after a native source changes.":
        'Rsbuild build bằng Rspack, nền tảng mà extension webpack của crossbind dùng để build trang: nó thêm rule cho file header và file `.rs` và đặt `crossbind.js` và `crossbind.wasm` bên cạnh bản build production. Dev server và máy chủ xem trước của Rsbuild gửi các header cô lập trang, và dev server nhận middleware link và phục vụ phần code kết nối mà code khởi động yêu cầu, rồi tải lại trang sau khi một file nguồn native thay đổi.',
    Replace: 'Thay thế',
    'An extension named `rsbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Một extension tên `rsbuild` mà `crossbind.config.js` khai báo, có integration riêng, sẽ thế chỗ nó.',
};
