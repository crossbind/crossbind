// The activities extension's page, its README (extensions/activities/README.md), in Vietnamese, keyed by its English.
export default {
    activities: 'activities',
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        'Handoff trên iOS và macOS, cho các user activity mà trang đặt và tiếp tục.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Extension này đi kèm `@crossbind/core-app-host`: không cần cài đặt hay khai báo gì.',
    Use: 'Cách dùng',
    Options: 'Tùy chọn',
    "`app.activityTypes` lists the types of user activities the app sets and continues, as `['com.example.notes.edit']`. The app has this extension only where a type is listed.":
        "`app.activityTypes` liệt kê các loại user activity mà ứng dụng đặt và tiếp tục, như `['com.example.notes.edit']`. Ứng dụng chỉ có extension này khi có loại được liệt kê.",
    Platforms: 'Nền tảng',
    'iOS and macOS. Elsewhere `app.setUserActivity` rejects.':
        'iOS và macOS. Ở nơi khác, `app.setUserActivity` sẽ reject.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "It holds the role `activities`. An extension with `replaces: 'activities'` takes it; `app: { without: ['activities'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.activityTypes` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Extension này giữ vai trò `activities`. Một extension có `replaces: 'activities'` sẽ nhận vai trò đó; `app: { without: ['activities'] }` trong `crossbind.config.js` bỏ nó đi. Bỏ nó đi trong khi `app.activityTypes` được đặt sẽ làm bản build dừng lại. [Hướng dẫn](/guide/extensions/#replace) chỉ cách làm, và [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) nêu những gì một extension thay thế phải đáp ứng.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) has the rules of a type.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) có các quy tắc của một loại.',
};
