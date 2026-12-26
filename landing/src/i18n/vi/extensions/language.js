// The language extension's page, its README (extensions/language/README.md), in Vietnamese, keyed by its English.
export default {
    language: 'language',
    "The language of an app whose page has several: it follows its user's system, or the one they choose in the app or in the system's settings.":
        'Ngôn ngữ của một ứng dụng có trang bằng nhiều ngôn ngữ: theo hệ thống của người dùng, hoặc theo ngôn ngữ họ chọn trong ứng dụng hay trong phần cài đặt của hệ thống.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/extension-app`: there is nothing to install, and an app has it once its `crossbind.config.js` lists its languages, the default first:':
        'Extension này đi kèm `@crossbind/extension-app`: không cần cài đặt gì, và ứng dụng có nó ngay khi `crossbind.config.js` liệt kê các ngôn ngữ, ngôn ngữ mặc định đứng đầu:',
    Use: 'Cách dùng',
    '[The guide](/guide/app-languages/) shows it in an app, and [the reference](/reference/js/app/#language) says how the language is chosen and kept.':
        '[Hướng dẫn](/guide/app-languages/) cho thấy nó trong một ứng dụng, và [tài liệu tham khảo](/reference/js/app/#language) nêu cách ngôn ngữ được chọn và lưu giữ.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "It holds the role `language`. An extension with `replaces: 'language'` takes it; `without: ['language']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Extension này giữ vai trò `language`. Một extension có `replaces: 'language'` sẽ nhận vai trò đó; `without: ['language']` trong `crossbind.config.js` bỏ nó đi. [Hướng dẫn](/guide/using-extensions/#replace) chỉ cách làm, và [tài liệu tham khảo](/reference/extension-api/host/#the-host-s-own-extensions) nêu những gì một extension thay thế phải đáp ứng.",
};
