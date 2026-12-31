// The guide's "App languages" page (src/guide/pages/app-languages.js) in Brazilian Portuguese, keyed by its English.
export default {
    'App languages': 'Idiomas de um app',
    "Show a crossbind app in its user's language, and let them choose another in the app.":
        'Mostre um app crossbind no idioma de quem o usa e deixe que a pessoa escolha outro no app.',
    "List the languages your page has. The app opens in the one its user's system prefers, and your page can offer the others.":
        'Liste os idiomas da sua página. O app abre no que o sistema do usuário prefere, e a sua página pode oferecer os outros.',
    'List the languages': 'Listar os idiomas',
    "Add `languages` to `app()`, the default first. Give each device's reason in every one of them.":
        'Adicione `languages` a `app()`, com o padrão primeiro. Dê o motivo de cada dispositivo em todos eles.',
    "The system now lists these languages for your app, and shows its own dialogs and a macOS app's menus in the one in use.":
        'Agora o sistema lista esses idiomas para o seu app e mostra os próprios diálogos e os menus de um app para macOS no que está em uso.',
    'Show the page in it': 'Mostrar a página nesse idioma',
    "`language.read()` answers the language to show. Your page's words are your own: load them with any i18n library, or from a file for each language.":
        '`language.read()` responde com o idioma a mostrar. Os textos da página são seus: carregue-os com qualquer biblioteca de i18n ou de um arquivo para cada idioma.',
    "The event `active` comes as the app returns to the front, where its user may have changed the language in the system's settings meanwhile.":
        'O evento `active` chega quando o app volta ao primeiro plano; enquanto isso, o idioma pode ter mudado nos ajustes do sistema.',
    'Let the user choose': 'Deixar o usuário escolher',
    '`language.choose()` keeps a language for this app, and `null` follows the system again. It answers as `read()` does, so the page changes at once.':
        '`language.choose()` guarda um idioma para este app, e `null` volta a seguir o sistema. A resposta é a mesma de `read()`, então a página muda na hora.',
    "On iOS, macOS and Android 13 or later the choice is the system's own setting for the app, so the app and the system's settings always agree. Android 12, Windows and Linux have no such setting, and the app keeps the choice itself.":
        'No iOS, no macOS e no Android 13 ou mais recente, a escolha é o ajuste do próprio sistema para o app, então o app e os ajustes do sistema sempre concordam. O Android 12, o Windows e o Linux não têm esse ajuste, e o próprio app guarda a escolha.',
    "What the system draws, such as a macOS app's menus, takes the new language when the app next starts. See [the functions](/reference/js/app/#language) and [the settings](/reference/app/window/#settings).":
        'O que o sistema desenha, como os menus de um app para macOS, assume o novo idioma na próxima vez que o app abrir. Veja [as funções](/reference/js/app/#language) e [os ajustes](/reference/app/window/#settings).',
    'Right-to-left languages': 'Idiomas da direita para a esquerda',
    'Set `dir="rtl"` on the page for Arabic, Hebrew or Persian, and write your styles with logical properties, such as `margin-inline-start`.':
        'Defina `dir="rtl"` na página para árabe, hebraico ou persa, e escreva seus estilos com propriedades lógicas, como `margin-inline-start`.',
};
