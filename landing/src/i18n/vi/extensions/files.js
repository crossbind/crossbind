// The files extension's page, its README (extensions/files/README.md), in Vietnamese, keyed by its English.
export default {
    files: 'files',
    'The files the system opens the app with.': 'Các file mà hệ thống mở ứng dụng cùng.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Extension này đi kèm `@crossbind/extension-app`: không cần cài đặt hay khai báo gì.',
    Use: 'Cách dùng',
    Options: 'Tùy chọn',
    "`app({ fileTypes })` lists the types of files the app opens, as `[{ name: 'GeoJSON', extensions: ['geojson'] }]`. The page gets those no extension's type takes. The app has this extension only where a type is listed.":
        "`app({ fileTypes })` liệt kê các loại file mà ứng dụng mở, như `[{ name: 'GeoJSON', extensions: ['geojson'] }]`. Trang nhận những file không thuộc loại của extension nào. Ứng dụng chỉ có extension này khi có loại được liệt kê.",
    Platforms: 'Nền tảng',
    'macOS, Linux, Windows, iOS and Android.': 'macOS, Linux, Windows, iOS và Android.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "It holds the role `files`. An extension with `replaces: 'files'` takes it; `without: ['files']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ fileTypes })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Extension này giữ vai trò `files`. Một extension có `replaces: 'files'` sẽ nhận vai trò đó; `without: ['files']` trong `crossbind.config.js` bỏ nó đi. Bỏ nó đi trong khi `app({ fileTypes })` được đặt sẽ làm bản build dừng lại. [Hướng dẫn](/guide/extensions/#replace) chỉ cách làm, và [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) nêu những gì một extension thay thế phải đáp ứng.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#files) has each platform's rules.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#files) có các quy tắc của từng nền tảng.',
};
