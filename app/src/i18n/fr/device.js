// Learn's steps that use the device (app/src/device.js) in French, keyed by its English.
export default {
    'This device': 'Cet appareil',
    'A dialog': 'Une boîte de dialogue',
    "Your C++ writes the words, and the app shows them in a dialog of the system's.":
        'Votre C++ écrit les mots et l’app les affiche dans une boîte de dialogue du système.',
    "`greeting` in `native.cpp` picks the words for the hour. `learn.call('dialog.message', { message })` asks the app to show them, and waits until the dialog closes.":
        "`greeting`, dans `native.cpp`, choisit les mots selon l’heure. `learn.call('dialog.message', { message })` demande à l’app de les afficher et attend que la boîte de dialogue se ferme.",
    'In your own app the page calls `dialog.message` itself. Here the step asks you first, once a run, and the app shows the message and nothing else you pass.':
        'Dans votre propre app, c’est la page qui appelle `dialog.message`. Ici, l’étape vous demande d’abord votre accord, une fois par exécution, et l’app affiche le message et rien d’autre de ce que vous passez.',
    'Greet yourself, and add the hour to the greeting.': 'Saluez-vous vous-même et ajoutez l’heure à la salutation.',
    'The clipboard': 'Le presse-papiers',
    "Your C++ makes a text, and the app puts it on the system's clipboard, where any app can paste it.":
        'Votre C++ crée un texte et l’app le place dans le presse-papiers du système, où toute app peut le coller.',
    "`slug` in `native.cpp` turns a title into part of an address. `learn.call('clipboard.writeText', { text })` asks the app to put it on the clipboard: paste it anywhere to see it.":
        "`slug`, dans `native.cpp`, transforme un titre en partie d’adresse. `learn.call('clipboard.writeText', { text })` demande à l’app de le placer dans le presse-papiers\u00a0: collez-le où vous voulez pour le voir.",
    "The step writes the clipboard and never reads it, as what is on it may be anyone's. In your own app the clipboard extension does both.":
        'L’étape écrit dans le presse-papiers et ne le lit jamais, car son contenu peut appartenir à n’importe qui. Dans votre propre app, l’extension clipboard fait les deux.',
    'Make the slug of another title, and paste it.': 'Créez le slug d’un autre titre et collez-le.',
    'The camera': 'L’appareil photo',
    'A picture from the camera reaches your C++ as bytes, with no copy through text.':
        'Une image de l’appareil photo parvient à votre C++ sous forme d’octets, sans passer par du texte.',
    '`learn.camera()` takes one picture and gives its `width`, its `height` and its `data`, four bytes a pixel. `writeBuffer` copies the bytes into the module, as in Pointers and buffers, and `countBright` in `native.cpp` walks them.':
        '`learn.camera()` prend une image et donne `width`, `height` et `data`, quatre octets par pixel. `writeBuffer` copie les octets dans le module, comme dans Pointeurs et mémoire, et `countBright`, dans `native.cpp`, les parcourt.',
    'In your own app the page reads the camera itself. Here the step asks you first, once a run, and hands your code one picture, 640 by 480 at most.':
        'Dans votre propre app, la page lit elle-même l’appareil photo. Ici, l’étape vous demande d’abord votre accord, une fois par exécution, et donne à votre code une seule image, de 640 sur 480 au maximum.',
    'Count the pixels brighter than 200.': 'Comptez les pixels plus clairs que 200.',
    'A form': 'Un formulaire',
    "The system's own form asks for a year, and your C++ writes it in Roman numerals.":
        'Le formulaire du système demande une année et votre C++ l’écrit en chiffres romains.',
    "`learn.call('sheet.present', { title, input })` asks the app for a form with one field, which `input` names. It gives what was typed, or `null` where the form was cancelled.":
        "`learn.call('sheet.present', { title, input })` demande à l’app un formulaire à un champ, que `input` nomme. Il renvoie ce qui a été saisi, ou `null` si le formulaire a été annulé.",
    '`roman` in `native.cpp` takes the year as a number. One it cannot write throws, and the exception reaches `main.js` as an error.':
        '`roman`, dans `native.cpp`, reçoit l’année sous forme de nombre. Celui qu’il ne peut pas écrire lève une exception, qui parvient à `main.js` sous forme d’erreur.',
    'In your own app the page calls `sheet.present` itself, with the fields, switches and buttons it needs, and can check an answer while the form is still open.':
        'Dans votre propre app, c’est la page qui appelle `sheet.present`, avec les champs, les interrupteurs et les boutons dont elle a besoin, et elle peut vérifier une réponse tant que le formulaire est ouvert.',
    'Ask for the year 4000, and catch the error.': 'Demandez l’année 4000 et interceptez l’erreur.',
    'A menu': 'Un menu',
    "Your C++ gives the choices, the system's menu shows them, and your C++ answers the one that was picked.":
        'Votre C++ fournit les choix, le menu du système les affiche et votre C++ répond à celui qui a été choisi.',
    "`planets` returns a `std::vector`, which `toArray` makes an array of. `learn.call('actions.show', { title, items })` asks the app to show it, and gives the item that was picked, or `null`.":
        "`planets` renvoie un `std::vector`, dont `toArray` fait un tableau. `learn.call('actions.show', { title, items })` demande à l’app de l’afficher et donne l’élément choisi, ou `null`.",
    'In your own app the page calls `actions.show` itself, with an id and a title for each choice.':
        'Dans votre propre app, c’est la page qui appelle `actions.show`, avec un identifiant et un titre pour chaque choix.',
    'Add the moon, whose gravity is 0.166 of the Earth’s.':
        'Ajoutez la Lune, dont la gravité vaut 0,166 fois celle de la Terre.',
    'A rhythm you feel': 'Un rythme à sentir',
    'Your C++ turns a word into Morse code, and a phone taps it into your hand.':
        'Votre C++ transforme un mot en code morse et un téléphone le tape dans votre main.',
    "`morse` in `native.cpp` looks each letter up in a table. `learn.call('haptics.impact', { pattern })` plays a light tap for a dot and a heavy one for a dash, and waits until the last.":
        "`morse`, dans `native.cpp`, cherche chaque lettre dans une table. `learn.call('haptics.impact', { pattern })` joue une tape légère pour un point et une forte pour un trait, et attend la dernière.",
    "In your own app the page calls `haptics.impact('light')` itself, as a list snaps or a level is reached. A phone feels it, and a desktop has none.":
        "Dans votre propre app, c’est la page qui appelle `haptics.impact('light')`, quand une liste s’enclenche ou qu’un niveau est atteint. On le sent sur un téléphone\u202f; un ordinateur n’en a pas.",
    'Play your own name.': 'Jouez votre propre nom.',
};
