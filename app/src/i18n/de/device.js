// Learn's steps that use the device (app/src/device.js) in German, keyed by its English.
export default {
    'This device': 'Dieses Gerät',
    'A dialog': 'Ein Dialog',
    "Your C++ writes the words, and the app shows them in a dialog of the system's.":
        'Dein C++ schreibt die Worte, und die App zeigt sie in einem Dialog des Systems.',
    "`greeting` in `native.cpp` picks the words for the hour. `learn.call('dialog.message', { message })` asks the app to show them, and waits until the dialog closes.":
        "`greeting` in `native.cpp` wählt die Worte passend zur Uhrzeit. `learn.call('dialog.message', { message })` bittet die App, sie anzuzeigen, und wartet, bis der Dialog geschlossen ist.",
    'In your own app the page calls `dialog.message` itself. Here the step asks you first, once a run, and the app shows the message and nothing else you pass.':
        'In deiner eigenen App ruft die Seite `dialog.message` selbst auf. Hier fragt der Schritt dich zuerst, einmal pro Durchlauf, und die App zeigt nur die Nachricht und nichts anderes, was du übergibst.',
    'Greet yourself, and add the hour to the greeting.':
        'Begrüße dich selbst und füge der Begrüßung die Uhrzeit hinzu.',
    'The clipboard': 'Die Zwischenablage',
    "Your C++ makes a text, and the app puts it on the system's clipboard, where any app can paste it.":
        'Dein C++ erzeugt einen Text, und die App legt ihn in die Zwischenablage des Systems, aus der ihn jede App einfügen kann.',
    "`slug` in `native.cpp` turns a title into part of an address. `learn.call('clipboard.writeText', { text })` asks the app to put it on the clipboard: paste it anywhere to see it.":
        "`slug` in `native.cpp` macht aus einem Titel den Teil einer Adresse. `learn.call('clipboard.writeText', { text })` bittet die App, ihn in die Zwischenablage zu legen: Füge ihn irgendwo ein, um ihn zu sehen.",
    "The step writes the clipboard and never reads it, as what is on it may be anyone's. In your own app the clipboard extension does both.":
        'Der Schritt schreibt in die Zwischenablage und liest sie nie, denn ihr Inhalt kann von irgendwem stammen. In deiner eigenen App kann die Erweiterung clipboard beides.',
    'Make the slug of another title, and paste it.': 'Mach aus einem anderen Titel einen Slug und füge ihn ein.',
    'The camera': 'Die Kamera',
    'A picture from the camera reaches your C++ as bytes, with no copy through text.':
        'Ein Bild der Kamera erreicht dein C++ als Bytes, ohne Umweg über Text.',
    '`learn.camera()` takes one picture and gives its `width`, its `height` and its `data`, four bytes a pixel. `writeBuffer` copies the bytes into the module, as in Pointers and buffers, and `countBright` in `native.cpp` walks them.':
        '`learn.camera()` nimmt ein Bild auf und liefert `width`, `height` und `data`, vier Bytes pro Pixel. `writeBuffer` kopiert die Bytes in das Modul, wie in Zeiger und Speicher, und `countBright` in `native.cpp` geht sie durch.',
    'In your own app the page reads the camera itself. Here the step asks you first, once a run, and hands your code one picture, 640 by 480 at most.':
        'In deiner eigenen App liest die Seite die Kamera selbst. Hier fragt der Schritt dich zuerst, einmal pro Durchlauf, und gibt deinem Code ein Bild, höchstens 640 x 480.',
    'Count the pixels brighter than 200.': 'Zähle die Pixel, die heller als 200 sind.',
    'A form': 'Ein Formular',
    "The system's own form asks for a year, and your C++ writes it in Roman numerals.":
        'Das Formular des Systems fragt nach einem Jahr, und dein C++ schreibt es in römischen Zahlen.',
    "`learn.call('sheet.present', { title, input })` asks the app for a form with one field, which `input` names. It gives what was typed, or `null` where the form was cancelled.":
        "`learn.call('sheet.present', { title, input })` bittet die App um ein Formular mit einem Feld, das `input` benennt. Zurück kommt, was eingegeben wurde, oder `null`, wenn das Formular abgebrochen wurde.",
    '`roman` in `native.cpp` takes the year as a number. One it cannot write throws, and the exception reaches `main.js` as an error.':
        '`roman` in `native.cpp` nimmt das Jahr als Zahl. Eine Zahl, die es nicht schreiben kann, löst eine Ausnahme aus, und die erreicht `main.js` als Fehler.',
    'In your own app the page calls `sheet.present` itself, with the fields, switches and buttons it needs, and can check an answer while the form is still open.':
        'In deiner eigenen App ruft die Seite `sheet.present` selbst auf, mit den Feldern, Schaltern und Schaltflächen, die sie braucht, und kann eine Antwort prüfen, solange das Formular noch offen ist.',
    'Ask for the year 4000, and catch the error.': 'Frage nach dem Jahr 4000 und fange den Fehler ab.',
    'A menu': 'Ein Menü',
    "Your C++ gives the choices, the system's menu shows them, and your C++ answers the one that was picked.":
        'Dein C++ liefert die Auswahl, das Menü des Systems zeigt sie, und dein C++ antwortet auf den gewählten Eintrag.',
    "`planets` returns a `std::vector`, which `toArray` makes an array of. `learn.call('actions.show', { title, items })` asks the app to show it, and gives the item that was picked, or `null`.":
        "`planets` gibt einen `std::vector` zurück, aus dem `toArray` ein Array macht. `learn.call('actions.show', { title, items })` bittet die App, es anzuzeigen, und liefert den gewählten Eintrag oder `null`.",
    'In your own app the page calls `actions.show` itself, with an id and a title for each choice.':
        'In deiner eigenen App ruft die Seite `actions.show` selbst auf, mit einer ID und einem Titel für jeden Eintrag.',
    'Add the moon, whose gravity is 0.166 of the Earth’s.':
        'Füge den Mond hinzu, dessen Schwerkraft das 0,166-Fache der irdischen beträgt.',
    'A rhythm you feel': 'Ein Rhythmus zum Fühlen',
    'Your C++ turns a word into Morse code, and a phone taps it into your hand.':
        'Dein C++ macht aus einem Wort Morsezeichen, und ein Smartphone klopft sie dir in die Hand.',
    "`morse` in `native.cpp` looks each letter up in a table. `learn.call('haptics.impact', { pattern })` plays a light tap for a dot and a heavy one for a dash, and waits until the last.":
        "`morse` in `native.cpp` schlägt jeden Buchstaben in einer Tabelle nach. `learn.call('haptics.impact', { pattern })` spielt für einen Punkt ein leichtes und für einen Strich ein starkes Klopfen und wartet bis zum letzten.",
    "In your own app the page calls `haptics.impact('light')` itself, as a list snaps or a level is reached. A phone feels it, and a desktop has none.":
        "In deiner eigenen App ruft die Seite `haptics.impact('light')` selbst auf, wenn eine Liste einrastet oder ein Level erreicht ist. Auf einem Smartphone ist es zu spüren, auf dem Desktop gibt es das nicht.",
    'Play your own name.': 'Spiele deinen eigenen Namen.',
};
