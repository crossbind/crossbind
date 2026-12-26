// What the playground service answers with (tooling/cloud-contracts/playground.js) and what its compiler says of a project it
// will not take (tooling/playground/compiler/validate.js), in Russian, keyed by the English they send. A message that names
// a number stays English.
export default {
    'Send JSON.': 'Отправьте JSON.',
    'The body is not JSON.': 'Тело запроса\u00a0— не JSON.',
    'The compiler is restarting; try again in a moment.':
        'Компилятор перезапускается; попробуйте ещё раз через минуту.',
    'The compiler is busy; try again in a moment.': 'Компилятор занят; попробуйте ещё раз через минуту.',
    'The compiler failed; try again later.': 'Компилятор дал сбой; попробуйте позже.',
    'The playground has run out of compiles for today; it opens again tomorrow.':
        'На сегодня у песочницы закончились компиляции; она снова откроется завтра.',
    'The playground is paused; the examples on this page still run.':
        'Песочница приостановлена; примеры на этой странице по-прежнему работают.',
    'Compiles are accepted from the playground page only.': 'Компиляции принимаются только со страницы песочницы.',
    'This account was deleted; sign in again to make a new one.':
        'Этот аккаунт был удалён; войдите снова, чтобы создать новый.',
    'This account or network may not compile here.': 'Этому аккаунту или сети здесь компилировать нельзя.',
    'This account was signed out everywhere; sign in again.': 'В этом аккаунте выполнен выход везде; войдите снова.',
    'The browser check did not pass; reload the page and try again.':
        'Проверка браузера не пройдена; перезагрузите страницу и попробуйте снова.',
    'Sign out from the playground page.': 'Выйдите на странице песочницы.',
    'crossbind cloud answers over https alone.': 'crossbind cloud отвечает только по https.',
    'Too many requests from this network; try again in a minute.':
        'Слишком много запросов из этой сети; попробуйте ещё раз через минуту.',
    'Not found.': 'Не найдено.',
    'Send {"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]}.':
        'Отправьте {"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]}.',
    'Each file must be text.': 'Каждый файл должен быть текстом.',
    'Send "packages" as a list of package ids.': 'Отправьте "packages" списком идентификаторов пакетов.',
    'Send {"files": {...}, "packages": [...]} and nothing else.':
        'Отправьте {"files": {...}, "packages": [...]} и ничего больше.',
    'Nothing to bind: add a header or a Rust file under native/, or a package main.js imports.':
        'Нечего сделать доступным в JavaScript: добавьте заголовочный файл или файл Rust в native/ либо пакет, который импортирует main.js.',
};
