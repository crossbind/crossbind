// The clipboard extension's page, its README (extensions/clipboard/README.md), in Spanish, keyed by its English.
export default {
    clipboard: 'clipboard',
    "The system clipboard's text, read and written from an app's page on macOS, iOS, Android, Windows and Linux. The page has the web's `navigator.clipboard` as well, which reads on its user's gesture alone; this reads and writes at any time the system lets an app.":
        'El texto del portapapeles del sistema, leído y escrito desde la página de una app en macOS, iOS, Android, Windows y Linux. La página también tiene el `navigator.clipboard` de la web, que solo lee con un gesto de su usuario; esta lee y escribe en cualquier momento en que el sistema se lo permite a una app.',
    npm: 'npm',
    Source: 'Código fuente',
    Install: 'Instalación',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, whose host builds its native code in:":
        'Eso la instala con el gestor de paquetes de la app y la enumera en el `crossbind.config.js` de la app, cuyo host incorpora su código nativo al compilar:',
    Use: 'Uso',
    "A page of the role `project`, of an origin an extension serves, writes the clipboard on every platform, and reads it on iOS and Android alone, which tell their user of each read: elsewhere the host refuses it the read, as it refuses a page every function that does not name the page's role (see [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins)).":
        'Una página del rol `project`, de un origen que sirve una extensión, escribe en el portapapeles en todas las plataformas, y solo lo lee en iOS y Android, que avisan a su usuario de cada lectura: en los demás sistemas, el host le niega la lectura, igual que niega a una página toda función que no nombre el rol de la página (consulta [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins)).',
    Platforms: 'Plataformas',
    'iOS asks its user before an app reads what another app copied.':
        'iOS pregunta a su usuario antes de que una app lea lo que copió otra app.',
    'Android lets the app in front alone read the clipboard, and from Android 13 tells its user when one does.':
        'Android solo deja leer el portapapeles a la app que está en primer plano, y desde Android 13 avisa a su usuario cuando lo hace.',
    'Windows waits a moment for another app that holds the clipboard, then rejects.':
        'Windows espera un momento a otra app que tenga el portapapeles, y luego rechaza la llamada.',
};
