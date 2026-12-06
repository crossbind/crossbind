// The github extension's page, its README (extensions/github/README.md), in Chinese (China), keyed by its English.
export default {
    github: 'github',
    "Puts a desktop app's installers and update on a GitHub release.": '把桌面应用的安装程序和更新放到 GitHub Release 上。',
    npm: 'npm',
    Source: '来源',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        '这会用应用的包管理器安装它，并把它列在应用的 `crossbind.config.js` 中：',
    Use: '用法',
    "An upload builds the desktop app and puts its installers, and with `updater()` its update and the update's manifest, on the draft GitHub release of the version `package.json` gives. A release puts the draft out, with no build.":
        '上传会构建桌面应用，并把它的安装程序（设置了 `updater()` 时，还有更新及其清单）放到与 `package.json` 版本对应的 GitHub Release 草稿上。发布则在无需构建的情况下把草稿正式发布出去。',
    Platforms: '平台',
    'macOS, Linux and Windows apps.': 'macOS、Linux 和 Windows 应用。',
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) has the token it takes and the address updater's `url` points at.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) 说明了它需要的令牌，以及更新程序的 `url` 指向的地址。',
};
