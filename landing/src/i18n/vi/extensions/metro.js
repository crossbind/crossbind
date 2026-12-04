// The metro extension's page, its README (extensions/metro/README.md), in Vietnamese, keyed by its English.
export default {
    metro: 'metro',
    "`crossbind(config)` around Metro's config, for React Native and Expo apps and Expo's web.":
        '`crossbind(config)` bao quanh cấu hình của Metro, cho ứng dụng React Native và Expo và bản web của Expo.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind có sẵn nó dưới dạng dependency: không cần cài đặt hay khai báo gì.',
    Use: 'Cách dùng',
    '`crossbind(config)` gives Metro a Promise of the config, which Metro and Expo wait for, so it wraps the others: a wrapper that adds to the config, as one for styles does, goes inside it.':
        '`crossbind(config)` trao cho Metro một Promise của cấu hình, mà Metro và Expo chờ, nên nó bao bên ngoài các wrapper khác: một wrapper bổ sung vào cấu hình, như wrapper cho style, nằm bên trong nó.',
    "Expo's web": 'Bản web của Expo',
    "`expo start --web` and `expo export --platform web` run as they are. In an app with `react-native-web`, the config stages the web build's dependencies before Metro starts, the dev server serves the glue the page asks for, and an export puts `crossbind.js` and `crossbind.wasm` beside the page.":
        '`expo start --web` và `expo export --platform web` chạy nguyên như vậy. Trong một ứng dụng có `react-native-web`, cấu hình chuẩn bị sẵn các dependency của bản build web trước khi Metro khởi động, dev server phục vụ phần code kết nối mà trang yêu cầu, và một lần export đặt `crossbind.js` và `crossbind.wasm` bên cạnh trang.',
    Replace: 'Thay thế',
    'An extension named `metro` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Một extension tên `metro` mà `crossbind.config.js` khai báo, có integration riêng, sẽ thế chỗ nó.',
};
