// The instance extension's page, its README (extensions/instance/README.md), in Spanish, keyed by its English.
export default {
    instance: 'instance',
    'Keeps a desktop app to one instance, handing later launches to the one running.':
        'Mantiene una app de escritorio en una sola instancia y pasa las aperturas posteriores a la que ya se está ejecutando.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/extension-app`, which has it in every app. An app that sets its options installs it and lists it with them in `crossbind.config.js`:':
        'Viene con `@crossbind/extension-app`, que la incluye en cada app. Una app que establece sus opciones la instala y la incluye con ellas en `crossbind.config.js`:',
    Use: 'Uso',
    "A later launch brings the running app's window to the front and hands it its arguments.":
        'Una apertura posterior trae al frente la ventana de la app en ejecución y le pasa sus argumentos.',
    Options: 'Opciones',
    '`single: true` keeps the app to one instance. On Windows and Linux an app with URL schemes or file types has it without asking, as a link or a file starts the app again there; `single: false` turns that off.':
        '`single: true` mantiene la app en una sola instancia. En Windows y Linux, una app con esquemas de URL o tipos de archivo la tiene sin pedirla, ya que allí un enlace o un archivo vuelve a iniciar la app; `single: false` la desactiva.',
    Platforms: 'Plataformas',
    'macOS, Linux and Windows. A phone keeps every app to one instance itself.':
        'macOS, Linux y Windows. Un teléfono ya mantiene cada app en una sola instancia por sí mismo.',
    'Replace or leave out': 'Reemplazar u omitir',
    "It holds the role `instance`. An extension with `replaces: 'instance'` takes it; `without: ['instance']` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Tiene el rol `instance`. Una extensión con `replaces: 'instance'` lo asume; `without: ['instance']` en `crossbind.config.js` la omite. [La guía](/guide/extensions/#replace) muestra cómo, y [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), qué responde un reemplazo.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) has how a launch is handed over.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) explica cómo se pasa una apertura.',
};
