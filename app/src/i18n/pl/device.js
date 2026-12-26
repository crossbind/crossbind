// Learn's steps that use the device (app/src/device.js) in Polish, keyed by its English.
export default {
    'This device': 'To urządzenie',
    'A dialog': 'Okno dialogowe',
    "Your C++ writes the words, and the app shows them in a dialog of the system's.":
        'Twój C++ pisze słowa, a aplikacja pokazuje je w systemowym oknie dialogowym.',
    "`greeting` in `native.cpp` picks the words for the hour. `learn.call('dialog.message', { message })` asks the app to show them, and waits until the dialog closes.":
        "`greeting` w `native.cpp` dobiera słowa do pory dnia. `learn.call('dialog.message', { message })` prosi aplikację o ich pokazanie i czeka, aż okno zostanie zamknięte.",
    'In your own app the page calls `dialog.message` itself. Here the step asks you first, once a run, and the app shows the message and nothing else you pass.':
        'W twojej własnej aplikacji to strona wywołuje `dialog.message`. Tutaj krok najpierw pyta ciebie, raz na uruchomienie, a aplikacja pokazuje samą wiadomość i nic więcej z tego, co przekażesz.',
    'Greet yourself, and add the hour to the greeting.': 'Przywitaj się ze sobą i dodaj do powitania godzinę.',
    'The clipboard': 'Schowek',
    "Your C++ makes a text, and the app puts it on the system's clipboard, where any app can paste it.":
        'Twój C++ tworzy tekst, a aplikacja umieszcza go w schowku systemu, skąd może go wkleić każda aplikacja.',
    "`slug` in `native.cpp` turns a title into part of an address. `learn.call('clipboard.writeText', { text })` asks the app to put it on the clipboard: paste it anywhere to see it.":
        "`slug` w `native.cpp` zamienia tytuł w część adresu. `learn.call('clipboard.writeText', { text })` prosi aplikację o umieszczenie go w schowku: wklej go gdziekolwiek, aby go zobaczyć.",
    "The step writes the clipboard and never reads it, as what is on it may be anyone's. In your own app the clipboard extension does both.":
        'Krok zapisuje w schowku i nigdy go nie odczytuje, bo jego zawartość może należeć do kogokolwiek. W twojej własnej aplikacji rozszerzenie clipboard robi jedno i drugie.',
    'Make the slug of another title, and paste it.': 'Utwórz slug innego tytułu i wklej go.',
    'The camera': 'Aparat',
    'A picture from the camera reaches your C++ as bytes, with no copy through text.':
        'Obraz z aparatu trafia do twojego C++ jako bajty, bez kopiowania przez tekst.',
    '`learn.camera()` takes one picture and gives its `width`, its `height` and its `data`, four bytes a pixel. `writeBuffer` copies the bytes into the module, as in Pointers and buffers, and `countBright` in `native.cpp` walks them.':
        '`learn.camera()` robi jedno zdjęcie i podaje jego `width`, `height` i `data`, cztery bajty na piksel. `writeBuffer` kopiuje bajty do modułu, jak w lekcji Wskaźniki i bufory, a `countBright` w `native.cpp` przechodzi przez nie po kolei.',
    'In your own app the page reads the camera itself. Here the step asks you first, once a run, and hands your code one picture, 640 by 480 at most.':
        'W twojej własnej aplikacji strona sama odczytuje aparat. Tutaj krok najpierw pyta ciebie, raz na uruchomienie, i przekazuje twojemu kodowi jeden obraz, najwyżej 640 na 480.',
    'Count the pixels brighter than 200.': 'Policz piksele jaśniejsze niż 200.',
    'A form': 'Formularz',
    "The system's own form asks for a year, and your C++ writes it in Roman numerals.":
        'Formularz systemu pyta o rok, a twój C++ zapisuje go cyframi rzymskimi.',
    "`learn.call('sheet.present', { title, input })` asks the app for a form with one field, which `input` names. It gives what was typed, or `null` where the form was cancelled.":
        "`learn.call('sheet.present', { title, input })` prosi aplikację o formularz z jednym polem, które nazywa `input`. Zwraca to, co wpisano, albo `null`, jeśli formularz anulowano.",
    '`roman` in `native.cpp` takes the year as a number. One it cannot write throws, and the exception reaches `main.js` as an error.':
        '`roman` w `native.cpp` przyjmuje rok jako liczbę. Dla liczby, której nie umie zapisać, zgłasza wyjątek, który dociera do `main.js` jako błąd.',
    'In your own app the page calls `sheet.present` itself, with the fields, switches and buttons it needs, and can check an answer while the form is still open.':
        'W twojej własnej aplikacji to strona wywołuje `sheet.present`, z polami, przełącznikami i przyciskami, których potrzebuje, i może sprawdzić odpowiedź, gdy formularz jest jeszcze otwarty.',
    'Ask for the year 4000, and catch the error.': 'Poproś o rok 4000 i przechwyć błąd.',
    'A menu': 'Menu',
    "Your C++ gives the choices, the system's menu shows them, and your C++ answers the one that was picked.":
        'Twój C++ podaje opcje, menu systemu je pokazuje, a twój C++ odpowiada na wybraną.',
    "`planets` returns a `std::vector`, which `toArray` makes an array of. `learn.call('actions.show', { title, items })` asks the app to show it, and gives the item that was picked, or `null`.":
        "`planets` zwraca `std::vector`, z którego `toArray` tworzy tablicę. `learn.call('actions.show', { title, items })` prosi aplikację o jej pokazanie i podaje wybrany element albo `null`.",
    'In your own app the page calls `actions.show` itself, with an id and a title for each choice.':
        'W twojej własnej aplikacji to strona wywołuje `actions.show`, z identyfikatorem i tytułem dla każdej opcji.',
    'Add the moon, whose gravity is 0.166 of the Earth’s.': 'Dodaj Księżyc, którego grawitacja to 0,166 ziemskiej.',
    'A rhythm you feel': 'Wyczuwalny rytm',
    'Your C++ turns a word into Morse code, and a phone taps it into your hand.':
        'Twój C++ zamienia słowo na alfabet Morse’a, a telefon wystukuje je w twojej dłoni.',
    "`morse` in `native.cpp` looks each letter up in a table. `learn.call('haptics.impact', { pattern })` plays a light tap for a dot and a heavy one for a dash, and waits until the last.":
        "`morse` w `native.cpp` szuka każdej litery w tabeli. `learn.call('haptics.impact', { pattern })` odtwarza lekkie stuknięcie dla kropki i mocne dla kreski i czeka do ostatniego.",
    "In your own app the page calls `haptics.impact('light')` itself, as a list snaps or a level is reached. A phone feels it, and a desktop has none.":
        "W twojej własnej aplikacji to strona wywołuje `haptics.impact('light')`, gdy lista zatrzaskuje się na miejscu albo osiągnięto poziom. W telefonie to czuć, a komputer tego nie ma.",
    'Play your own name.': 'Odtwórz własne imię.',
};
