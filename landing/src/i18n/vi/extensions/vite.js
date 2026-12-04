// The vite extension's page, its README (extensions/vite/README.md), in Vietnamese, keyed by its English.
export default {
    vite: 'vite',
    "`crossbind()` in Vite's plugin list: a web build's page, an app's page and a preview's.":
        '`crossbind()` trong danh sách plugin của Vite: trang của bản build web, trang của ứng dụng và trang của bản xem trước.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind có sẵn nó dưới dạng dependency: không cần cài đặt hay khai báo gì.',
    Use: 'Cách dùng',
    "A page imports a header as a module, as `import { initNative, Native } from './native/native.h'` does. `vite` serves the glue the page's boot code asks for, linked again after the native code changes, and `vite build` puts `crossbind.js` and `crossbind.wasm` beside the page.":
        "Một trang import file header như một module, như `import { initNative, Native } from './native/native.h'`. `vite` phục vụ phần code kết nối mà code khởi động của trang yêu cầu, link lại sau khi code native thay đổi, và `vite build` đặt `crossbind.js` và `crossbind.wasm` bên cạnh trang.",
    Builds: 'Các loại build',
    'A web build: wasm for a browser, multithreaded where `crossbind.config.js` asks for it, which the dev server and `vite preview` serve with the headers that isolate the page.':
        'Bản build web: wasm cho trình duyệt, đa luồng khi `crossbind.config.js` yêu cầu, được dev server và `vite preview` phục vụ cùng các header cô lập trang.',
    "An app's build, as `crossbind app build` and `crossbind app dev` run Vite: the app's host, and the session that opens the app and opens it again after a native change.":
        'Bản build ứng dụng, khi `crossbind app build` và `crossbind app dev` chạy Vite: host của ứng dụng, và phiên làm việc mở ứng dụng và mở lại nó sau một thay đổi native.',
    'A preview, which `crossbind app preview` runs.': 'Bản xem trước, mà `crossbind app preview` chạy.',
    Replace: 'Thay thế',
    'An extension named `vite` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Một extension tên `vite` mà `crossbind.config.js` khai báo, có integration riêng, sẽ thế chỗ nó.',
};
