// The clipboard extension's page, its README (extensions/clipboard/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    clipboard: 'clipboard',
    "The system clipboard's text, read and written from an app's page on macOS, iOS, Android, Windows and Linux. The page has the web's `navigator.clipboard` as well, which reads on its user's gesture alone; this reads and writes at any time the system lets an app.":
        'O texto da área de transferência do sistema, lido e escrito a partir da página de um app no macOS, no iOS, no Android, no Windows e no Linux. A página também tem o `navigator.clipboard` da web, que só lê com um gesto de quem a usa; esta extensão lê e escreve a qualquer momento em que o sistema permite a um app.',
    npm: 'npm',
    Source: 'Código-fonte',
    Install: 'Instalação',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, whose host builds its native code in:":
        'Isso a instala com o gerenciador de pacotes do app e a lista no `crossbind.config.js` do app, cujo host compila o código nativo dela junto:',
    Use: 'Uso',
    "A page of the role `project`, of an origin an extension serves, writes the clipboard on every platform, and reads it on iOS and Android alone, which tell their user of each read: elsewhere the host refuses it the read, as it refuses a page every function that does not name the page's role (see [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins)).":
        'Uma página do papel `project`, de uma origem que uma extensão serve, escreve na área de transferência em todas as plataformas e só lê dela no iOS e no Android, que avisam quem usa o app a cada leitura: nas outras plataformas, o host recusa a leitura, como recusa a uma página toda função que não indica o papel da página (veja [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins)).',
    Platforms: 'Plataformas',
    'iOS asks its user before an app reads what another app copied.':
        'O iOS pergunta a quem usa o app antes de ele ler o que outro app copiou.',
    'Android lets the app in front alone read the clipboard, and from Android 13 tells its user when one does.':
        'O Android só deixa o app em primeiro plano ler a área de transferência e, a partir do Android 13, avisa quem usa o app quando isso acontece.',
    'Windows waits a moment for another app that holds the clipboard, then rejects.':
        'O Windows espera um momento por outro app que esteja segurando a área de transferência e depois rejeita.',
};
