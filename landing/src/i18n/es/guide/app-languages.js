// The guide's "App languages" page (src/guide/pages/app-languages.js) in Spanish, keyed by its English.
export default {
    'App languages': 'Idiomas de una app',
    "Show a crossbind app in its user's language, and let them choose another in the app.":
        'Muestra una app de crossbind en el idioma de su usuario y permite elegir otro en la app.',
    "List the languages your page has. The app opens in the one its user's system prefers, and your page can offer the others.":
        'Enumera los idiomas que tiene tu página. La app se abre en el que prefiere el sistema de su usuario, y tu página puede ofrecer los demás.',
    'List the languages': 'Enumerar los idiomas',
    "Add `languages` to `app()`, the default first. Give each device's reason in every one of them.":
        'Añade `languages` a `app()`, con el predeterminado primero. Da el motivo de cada dispositivo en todos ellos.',
    "The system now lists these languages for your app, and shows its own dialogs and a macOS app's menus in the one in use.":
        'El sistema muestra ahora estos idiomas para tu app, y sus propios diálogos y los menús de una app de macOS aparecen en el que está en uso.',
    'Show the page in it': 'Mostrar la página en ese idioma',
    "`language.read()` answers the language to show. Your page's words are your own: load them with any i18n library, or from a file for each language.":
        '`language.read()` responde con el idioma que hay que mostrar. Los textos de la página son tuyos: cárgalos con cualquier biblioteca de i18n o desde un archivo por idioma.',
    "The event `active` comes as the app returns to the front, where its user may have changed the language in the system's settings meanwhile.":
        'El evento `active` llega cuando la app vuelve al primer plano; entretanto, su usuario puede haber cambiado el idioma en los ajustes del sistema.',
    'Let the user choose': 'Permitir que el usuario elija',
    '`language.choose()` keeps a language for this app, and `null` follows the system again. It answers as `read()` does, so the page changes at once.':
        '`language.choose()` guarda un idioma para esta app, y `null` vuelve a seguir al sistema. Responde igual que `read()`, así que la página cambia al instante.',
    "On iOS, macOS and Android 13 or later the choice is the system's own setting for the app, so the app and the system's settings always agree. Android 12, Windows and Linux have no such setting, and the app keeps the choice itself.":
        'En iOS, macOS y Android 13 o posterior, la elección es el ajuste propio del sistema para la app, así que la app y los ajustes del sistema siempre coinciden. Android 12, Windows y Linux no tienen ese ajuste, y la app guarda la elección por su cuenta.',
    "What the system draws, such as a macOS app's menus, takes the new language when the app next starts. See [the functions](/reference/js/app/#language) and [the settings](/reference/app/window/#settings).":
        'Lo que dibuja el sistema, como los menús de una app de macOS, toma el nuevo idioma la próxima vez que se abre la app. Consulta [las funciones](/reference/js/app/#language) y [los ajustes](/reference/app/window/#settings).',
    'Right-to-left languages': 'Idiomas de derecha a izquierda',
    'Set `dir="rtl"` on the page for Arabic, Hebrew or Persian, and write your styles with logical properties, such as `margin-inline-start`.':
        'Pon `dir="rtl"` en la página para el árabe, el hebreo o el persa, y escribe tus estilos con propiedades lógicas, como `margin-inline-start`.',
};
