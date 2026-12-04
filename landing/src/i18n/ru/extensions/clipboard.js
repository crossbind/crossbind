// The clipboard extension's page, its README (extensions/clipboard/README.md), in Russian, keyed by its English.
export default {
    clipboard: 'clipboard',
    "The system clipboard's text, read and written from an app's page on macOS, iOS, Android, Windows and Linux. The page has the web's `navigator.clipboard` as well, which reads on its user's gesture alone; this reads and writes at any time the system lets an app.":
        'Текст системного буфера обмена, который страница приложения читает и записывает на macOS, iOS, Android, Windows и Linux. У страницы есть и веб-интерфейс `navigator.clipboard`, но он читает только по жесту пользователя; это расширение читает и записывает в любой момент, когда система это приложению разрешает.',
    npm: 'npm',
    Source: 'Исходный код',
    Install: 'Установка',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, whose host builds its native code in:":
        'Эта команда устанавливает его менеджером пакетов приложения и перечисляет в `crossbind.config.js` приложения, хост которого встраивает его нативный код:',
    Use: 'Использование',
    "A page of the role `project`, of an origin an extension serves, writes the clipboard on every platform, and reads it on iOS and Android alone, which tell their user of each read: elsewhere the host refuses it the read, as it refuses a page every function that does not name the page's role (see [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins)).":
        'Страница с ролью `project` из источника, который обслуживает расширение, записывает в буфер обмена на всех платформах, а читает его только на iOS и Android, которые сообщают пользователю о каждом чтении: на остальных хост отказывает ей в чтении, как отказывает странице в любой функции, которая не называет её роль (см. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins)).',
    Platforms: 'Платформы',
    'iOS asks its user before an app reads what another app copied.':
        'iOS спрашивает пользователя, прежде чем приложение прочитает то, что скопировало другое приложение.',
    'Android lets the app in front alone read the clipboard, and from Android 13 tells its user when one does.':
        'Android разрешает читать буфер обмена только приложению на переднем плане, а начиная с Android 13 сообщает пользователю, когда оно это делает.',
    'Windows waits a moment for another app that holds the clipboard, then rejects.':
        'Windows немного ждёт, пока другое приложение отпустит буфер обмена, а затем отклоняет вызов.',
};
