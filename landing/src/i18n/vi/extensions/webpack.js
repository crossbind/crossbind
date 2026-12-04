// The webpack extension's page, its README (extensions/webpack/README.md), in Vietnamese, keyed by its English.
export default {
    webpack: 'webpack',
    "`crossbind()` in webpack's plugin list, and Rspack's, with the loader and the dev server's part it needs.":
        '`crossbind()` trong danh sách plugin của webpack, và của Rspack, cùng loader và phần dev server mà nó cần.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind có sẵn nó dưới dạng dependency: không cần cài đặt hay khai báo gì.',
    Use: 'Cách dùng',
    "The plugin adds the rule for headers and `.rs` files, and gives the dev server the headers that isolate the page and the middleware that links and serves the glue the boot code asks for, under the public path. A production build puts `crossbind.js` and `crossbind.wasm` beside webpack's output, or where `crossbind.config.js` names.":
        'Plugin thêm rule cho file header và file `.rs`, và trao cho dev server các header cô lập trang cùng middleware link và phục vụ phần code kết nối mà code khởi động yêu cầu, dưới public path. Một bản build production đặt `crossbind.js` và `crossbind.wasm` bên cạnh đầu ra của webpack, hoặc ở nơi `crossbind.config.js` chỉ định.',
    Replace: 'Thay thế',
    'An extension named `webpack` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Một extension tên `webpack` mà `crossbind.config.js` khai báo, có integration riêng, sẽ thế chỗ nó.',
};
