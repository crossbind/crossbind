// The back extension's page, its README (extensions/back/README.md), in Chinese (China), keyed by its English.
export default {
    back: 'back',
    "Android's Back, which a page takes while it shows what Back closes.": 'Android 的返回键，页面在显示可由返回键关闭的内容时接管它。',
    npm: 'npm',
    Source: '来源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它随 `@crossbind/core-app-host` 一起提供：无需安装，也无需列出。',
    Use: '用法',
    "`back.take(listener)` resolves once the app holds Back for the page, with the function that lets go of it. While it is taken, each Back calls `listener` and does nothing else: the page's history stays where it is, and the app stays in front. Of several takers the newest alone hears a Back, and once it lets go, the one before it hears the next. While the keyboard shows, Back is the keyboard's, as it is with none taken: it takes the keyboard down, and no listener hears it; the next Back is the newest taker's. With none, Back is the app's own: back in the page's history first, and out of the app with none, by the system's own back, whose animation of leaving shows.":
        '当应用为页面接管返回键后，`back.take(listener)` 会完成，并给出用于释放返回键的函数。接管期间，每次按返回键都只会调用 `listener`，不做其他任何事：页面的历史记录保持不动，应用也留在前台。有多个接管者时，只有最新的那个会收到返回键；它释放之后，下一次返回键由它之前的那个接管者收到。键盘显示时，返回键归键盘所有，与没有任何接管者时一样：它会收起键盘，任何 listener 都收不到；下一次返回键才归最新的接管者。没有接管者时，返回键归应用自己：先在页面的历史记录中后退，历史记录为空时则通过系统自身的返回操作退出应用，并显示系统的离开动画。',
    "The function that lets go returns nothing and may be called again. A page that goes, by a reload or another page, lets go of all it took. A `listener` that throws leaves Back taken, and its error is the page's, as any uncaught one.":
        '释放函数没有返回值，可以重复调用。页面因重新加载或跳转到其他页面而离开时，会释放它接管的所有返回键。抛出异常的 `listener` 不会让返回键被释放，它的错误和任何未捕获的错误一样，归页面处理。',
    Platforms: '平台',
    "Android, for pages of the role `app`: a page of another role, as a project's in the crossbind app, is refused in the host's words for a role. macOS, iOS, Linux and Windows have no Back: there `back.take` resolves with a function that does nothing, asks the app for nothing, and never calls `listener`.":
        'Android，适用于角色为 `app` 的页面：其他角色的页面（例如 crossbind 应用中某个项目的页面）会被拒绝，宿主会给出关于角色的提示。macOS、iOS、Linux 和 Windows 没有返回键：在这些平台上，`back.take` 会以一个什么也不做的函数完成，不向应用请求任何东西，也永远不会调用 `listener`。',
    'Replace or leave out': '替换或去掉',
    "It holds the role `back`. An extension with `replaces: 'back'` takes it; `app: { without: ['back'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它承担 `back` 角色。带有 `replaces: 'back'` 的扩展会接管这个角色；`crossbind.config.js` 中的 `app: { without: ['back'] }` 会去掉它。[指南](/guide/extensions/#replace)介绍了具体做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 说明了替代扩展需要响应什么。",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has the app's other functions.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) 介绍了应用的其他函数。',
};
