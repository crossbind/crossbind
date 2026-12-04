// The back extension's page, its README (extensions/back/README.md), in Korean, keyed by its English.
export default {
    back: 'back',
    "Android's Back, which a page takes while it shows what Back closes.":
        'Android의 뒤로 버튼. 페이지는 뒤로 버튼이 닫을 것을 보여 주는 동안 이 버튼을 가져갑니다.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host`에 함께 들어 있으므로 따로 설치하거나 나열할 것이 없습니다.',
    Use: '사용',
    "`back.take(listener)` resolves once the app holds Back for the page, with the function that lets go of it. While it is taken, each Back calls `listener` and does nothing else: the page's history stays where it is, and the app stays in front. Of several takers the newest alone hears a Back, and once it lets go, the one before it hears the next. While the keyboard shows, Back is the keyboard's, as it is with none taken: it takes the keyboard down, and no listener hears it; the next Back is the newest taker's. With none, Back is the app's own: back in the page's history first, and out of the app with none, by the system's own back, whose animation of leaving shows.":
        '`back.take(listener)`는 앱이 페이지를 위해 뒤로 버튼을 잡으면, 이를 놓는 함수와 함께 이행됩니다. 잡혀 있는 동안 뒤로 버튼을 누를 때마다 `listener`를 호출할 뿐 다른 일은 하지 않습니다. 페이지의 방문 기록은 그대로이고, 앱은 앞에 남습니다. 여러 곳에서 잡았다면 가장 최근에 잡은 곳만 뒤로 버튼을 들으며, 그곳이 놓으면 그 전에 잡은 곳이 다음 뒤로 버튼을 듣습니다. 키보드가 보이는 동안 뒤로 버튼은 아무도 잡지 않았을 때처럼 키보드의 것입니다. 키보드를 내리며, 어떤 리스너도 듣지 못합니다. 다음 뒤로 버튼은 가장 최근에 잡은 곳의 것입니다. 아무도 잡지 않았다면 뒤로 버튼은 앱 자체의 것입니다. 먼저 페이지의 방문 기록에서 뒤로 가고, 기록이 없으면 시스템 자체의 뒤로 동작으로 앱을 나가며, 나가는 애니메이션이 보입니다.',
    "The function that lets go returns nothing and may be called again. A page that goes, by a reload or another page, lets go of all it took. A `listener` that throws leaves Back taken, and its error is the page's, as any uncaught one.":
        '놓는 함수는 아무것도 반환하지 않으며 다시 호출해도 됩니다. 새로고침이나 다른 페이지로 떠나는 페이지는 잡은 것을 모두 놓습니다. 예외를 던지는 `listener`는 뒤로 버튼을 잡힌 상태로 두며, 그 오류는 잡히지 않은 다른 오류처럼 페이지의 오류가 됩니다.',
    Platforms: '플랫폼',
    "Android, for pages of the role `app`: a page of another role, as a project's in the crossbind app, is refused in the host's words for a role. macOS, iOS, Linux and Windows have no Back: there `back.take` resolves with a function that does nothing, asks the app for nothing, and never calls `listener`.":
        'Android, `app` 역할의 페이지. crossbind 앱의 프로젝트 페이지처럼 다른 역할의 페이지는 역할에 대한 호스트의 문구로 거부됩니다. macOS, iOS, Linux, Windows에는 뒤로 버튼이 없습니다. 그곳에서 `back.take`는 아무것도 하지 않고, 앱에 아무것도 요청하지 않으며, `listener`를 절대 호출하지 않는 함수와 함께 이행됩니다.',
    'Replace or leave out': '대체하거나 빼기',
    "It holds the role `back`. An extension with `replaces: 'back'` takes it; `app: { without: ['back'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`back` 역할을 맡습니다. `replaces: 'back'` 선언이 있는 확장이 이 역할을 가져가고, `crossbind.config.js`의 `app: { without: ['back'] }` 설정으로 이 확장을 뺄 수 있습니다. 방법은 [가이드](/guide/extensions/#replace)에, 대체 확장이 응답해야 하는 것은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions)에 있습니다.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has the app's other functions.":
        '앱의 다른 함수는 [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions)에 있습니다.',
};
