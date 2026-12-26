// Learn's steps that use the device (app/src/device.js) in Russian, keyed by its English.
export default {
    'This device': 'Это устройство',
    'A dialog': 'Диалоговое окно',
    "Your C++ writes the words, and the app shows them in a dialog of the system's.":
        'Ваш C++ сочиняет текст, а приложение показывает его в системном диалоговом окне.',
    "`greeting` in `native.cpp` picks the words for the hour. `learn.call('dialog.message', { message })` asks the app to show them, and waits until the dialog closes.":
        "`greeting` в `native.cpp` выбирает слова по времени суток. `learn.call('dialog.message', { message })` просит приложение показать их и ждёт, пока окно закроют.",
    'In your own app the page calls `dialog.message` itself. Here the step asks you first, once a run, and the app shows the message and nothing else you pass.':
        'В вашем собственном приложении `dialog.message` вызывает сама страница. Здесь шаг сначала спрашивает вас, один раз за запуск, и приложение показывает только сообщение и ничего другого из переданного.',
    'Greet yourself, and add the hour to the greeting.': 'Поприветствуйте себя и добавьте в приветствие час.',
    'The clipboard': 'Буфер обмена',
    "Your C++ makes a text, and the app puts it on the system's clipboard, where any app can paste it.":
        'Ваш C++ создаёт текст, а приложение помещает его в системный буфер обмена, откуда его может вставить любое приложение.',
    "`slug` in `native.cpp` turns a title into part of an address. `learn.call('clipboard.writeText', { text })` asks the app to put it on the clipboard: paste it anywhere to see it.":
        "`slug` в `native.cpp` превращает заголовок в часть адреса. `learn.call('clipboard.writeText', { text })` просит приложение поместить его в буфер обмена: вставьте его куда угодно, чтобы увидеть.",
    "The step writes the clipboard and never reads it, as what is on it may be anyone's. In your own app the clipboard extension does both.":
        'Шаг записывает в буфер обмена и никогда его не читает: его содержимое может принадлежать кому угодно. В вашем собственном приложении расширение clipboard умеет и то и другое.',
    'Make the slug of another title, and paste it.': 'Сделайте slug из другого заголовка и вставьте его.',
    'The camera': 'Камера',
    'A picture from the camera reaches your C++ as bytes, with no copy through text.':
        'Изображение с камеры попадает в ваш C++ в виде байтов, без копирования через текст.',
    '`learn.camera()` takes one picture and gives its `width`, its `height` and its `data`, four bytes a pixel. `writeBuffer` copies the bytes into the module, as in Pointers and buffers, and `countBright` in `native.cpp` walks them.':
        '`learn.camera()` делает один снимок и даёт его `width`, `height` и `data`, по четыре байта на пиксель. `writeBuffer` копирует байты в модуль, как в уроке «Указатели и буферы», а `countBright` в `native.cpp` проходит по ним.',
    'In your own app the page reads the camera itself. Here the step asks you first, once a run, and hands your code one picture, 640 by 480 at most.':
        'В вашем собственном приложении страница сама читает камеру. Здесь шаг сначала спрашивает вас, один раз за запуск, и передаёт вашему коду одно изображение, не больше 640 на 480.',
    'Count the pixels brighter than 200.': 'Посчитайте пиксели ярче 200.',
    'A form': 'Форма',
    "The system's own form asks for a year, and your C++ writes it in Roman numerals.":
        'Системная форма спрашивает год, а ваш C++ записывает его римскими цифрами.',
    "`learn.call('sheet.present', { title, input })` asks the app for a form with one field, which `input` names. It gives what was typed, or `null` where the form was cancelled.":
        "`learn.call('sheet.present', { title, input })` просит приложение показать форму с одним полем, имя которому даёт `input`. Возвращается введённый текст или `null`, если форму отменили.",
    '`roman` in `native.cpp` takes the year as a number. One it cannot write throws, and the exception reaches `main.js` as an error.':
        '`roman` в `native.cpp` принимает год как число. Если записать его нельзя, функция выбрасывает исключение, и оно доходит до `main.js` как ошибка.',
    'In your own app the page calls `sheet.present` itself, with the fields, switches and buttons it needs, and can check an answer while the form is still open.':
        'В вашем собственном приложении `sheet.present` вызывает сама страница, с нужными ей полями, переключателями и кнопками, и может проверить ответ, пока форма ещё открыта.',
    'Ask for the year 4000, and catch the error.': 'Запросите год 4000 и перехватите ошибку.',
    'A menu': 'Меню',
    "Your C++ gives the choices, the system's menu shows them, and your C++ answers the one that was picked.":
        'Ваш C++ даёт варианты, системное меню их показывает, а ваш C++ отвечает на выбранный.',
    "`planets` returns a `std::vector`, which `toArray` makes an array of. `learn.call('actions.show', { title, items })` asks the app to show it, and gives the item that was picked, or `null`.":
        "`planets` возвращает `std::vector`, который `toArray` превращает в массив. `learn.call('actions.show', { title, items })` просит приложение показать его и даёт выбранный пункт или `null`.",
    'In your own app the page calls `actions.show` itself, with an id and a title for each choice.':
        'В вашем собственном приложении `actions.show` вызывает сама страница, с идентификатором и заголовком для каждого варианта.',
    'Add the moon, whose gravity is 0.166 of the Earth’s.':
        'Добавьте Луну, гравитация которой составляет 0,166 земной.',
    'A rhythm you feel': 'Ощутимый ритм',
    'Your C++ turns a word into Morse code, and a phone taps it into your hand.':
        'Ваш C++ превращает слово в азбуку Морзе, а телефон отстукивает его вам в ладонь.',
    "`morse` in `native.cpp` looks each letter up in a table. `learn.call('haptics.impact', { pattern })` plays a light tap for a dot and a heavy one for a dash, and waits until the last.":
        "`morse` в `native.cpp` ищет каждую букву в таблице. `learn.call('haptics.impact', { pattern })` воспроизводит лёгкий удар для точки и сильный для тире и ждёт последнего.",
    "In your own app the page calls `haptics.impact('light')` itself, as a list snaps or a level is reached. A phone feels it, and a desktop has none.":
        "В вашем собственном приложении `haptics.impact('light')` вызывает сама страница, когда список встаёт на место или пройден уровень. На телефоне это чувствуется, на компьютере такого нет.",
    'Play your own name.': 'Воспроизведите своё имя.',
};
