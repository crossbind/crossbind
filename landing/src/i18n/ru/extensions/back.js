// The back extension's page, its README (extensions/back/README.md), in Russian, keyed by its English.
export default {
    back: 'back',
    "Android's Back, which a page takes while it shows what Back closes.":
        'Кнопка «Назад» в Android, которую страница забирает, пока показывает то, что «Назад» закрывает.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Оно поставляется с `@crossbind/core-app-host`: устанавливать и перечислять ничего не нужно.',
    Use: 'Использование',
    "`back.take(listener)` resolves once the app holds Back for the page, with the function that lets go of it. While it is taken, each Back calls `listener` and does nothing else: the page's history stays where it is, and the app stays in front. Of several takers the newest alone hears a Back, and once it lets go, the one before it hears the next. While the keyboard shows, Back is the keyboard's, as it is with none taken: it takes the keyboard down, and no listener hears it; the next Back is the newest taker's. With none, Back is the app's own: back in the page's history first, and out of the app with none, by the system's own back, whose animation of leaving shows.":
        '`back.take(listener)` завершается, когда приложение удерживает «Назад» для страницы, и возвращает функцию, которая её отпускает. Пока кнопка забрана, каждое нажатие «Назад» вызывает `listener` и больше ничего не делает: история страницы остаётся на месте, а приложение\u00a0— на переднем плане. Из нескольких забравших нажатие слышит только самый новый, а когда он отпустит кнопку, следующее нажатие услышит предыдущий. Пока показана клавиатура, «Назад» принадлежит клавиатуре, как и когда никто кнопку не забрал: она убирает клавиатуру, и ни один listener этого не слышит; следующее нажатие достаётся самому новому забравшему. Если забравших нет, «Назад» принадлежит самому приложению: сначала шаг назад в истории страницы, а если истории нет\u00a0— выход из приложения собственным системным «Назад» с его анимацией ухода.',
    "The function that lets go returns nothing and may be called again. A page that goes, by a reload or another page, lets go of all it took. A `listener` that throws leaves Back taken, and its error is the page's, as any uncaught one.":
        'Функция, которая отпускает кнопку, ничего не возвращает, и её можно вызывать повторно. Страница, которая уходит\u00a0— при перезагрузке или переходе на другую страницу,\u00a0— отпускает всё, что забрала. `listener`, выбросивший ошибку, оставляет «Назад» забранной, а его ошибка становится ошибкой страницы, как любая неперехваченная.',
    Platforms: 'Платформы',
    "Android, for pages of the role `app`: a page of another role, as a project's in the crossbind app, is refused in the host's words for a role. macOS, iOS, Linux and Windows have no Back: there `back.take` resolves with a function that does nothing, asks the app for nothing, and never calls `listener`.":
        'Android, для страниц с ролью `app`: странице другой роли, например странице проекта в приложении crossbind, хост отказывает своим сообщением о роли. На macOS, iOS, Linux и Windows кнопки «Назад» нет: там `back.take` завершается функцией, которая ничего не делает, ничего не просит у приложения и никогда не вызывает `listener`.',
    'Replace or leave out': 'Заменить или исключить',
    "It holds the role `back`. An extension with `replaces: 'back'` takes it; `app: { without: ['back'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Оно выполняет роль `back`. Расширение с `replaces: 'back'` забирает её; `app: { without: ['back'] }` в `crossbind.config.js` исключает его. Как это сделать, показывает [руководство](/guide/extensions/#replace), а что отвечает замена\u00a0— [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions).",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has the app's other functions.":
        'Остальные функции приложения описаны в [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions).',
};
