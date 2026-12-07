// The instance extension's page, its README (extensions/instance/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    instance: 'instance',
    'Keeps a desktop app to one instance, handing later launches to the one running.':
        '讓桌面應用程式只執行一個實例，並把之後的啟動交給正在執行的那一個。',
    npm: 'npm',
    Source: '來源',
    'It comes with `@crossbind/extension-app`, which has it in every app. An app that sets its options installs it and lists it with them in `crossbind.config.js`:':
        '它隨 `@crossbind/extension-app` 提供，每個應用程式中都有它。設定其選項的應用程式會安裝它，並把它連同這些選項一起列在 `crossbind.config.js` 中：',
    Use: '用法',
    "A later launch brings the running app's window to the front and hands it its arguments.":
        '之後的啟動會把正在執行之應用程式的視窗帶到最前面，並把啟動引數交給它。',
    Options: '選項',
    '`single: true` keeps the app to one instance. On Windows and Linux an app with URL schemes or file types has it without asking, as a link or a file starts the app again there; `single: false` turns that off.':
        '`single: true` 會讓應用程式只執行一個實例。在 Windows 和 Linux 上，有 URL scheme 或檔案類型的應用程式不需要設定就會這樣做，因為在這些平台上，連結或檔案會再次啟動應用程式；設為 `single: false` 則可關閉。',
    Platforms: '平台',
    'macOS, Linux and Windows. A phone keeps every app to one instance itself.':
        'macOS、Linux 和 Windows。手機本身就會讓每個應用程式只執行一個實例。',
    'Replace or leave out': '取代或移除',
    "It holds the role `instance`. An extension with `replaces: 'instance'` takes it; `without: ['instance']` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它擔任 `instance` 角色。帶有 `replaces: 'instance'` 的擴充功能會接手這個角色；`crossbind.config.js` 中的 `without: ['instance']` 則會移除它。[指南](/guide/extensions/#replace)說明了做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 則說明了替代者需要回應什麼。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) has how a launch is handed over.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) 說明了啟動是如何移交的。',
};
