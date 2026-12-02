// The back extension's page, its README (extensions/back/README.md), in Spanish, keyed by its English.
export default {
    back: 'back',
    "Android's Back, which a page takes while it shows what Back closes.":
        'El botón Atrás de Android, que una página toma mientras muestra lo que Atrás cierra.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Viene con `@crossbind/core-app-host`: no hay nada que instalar ni enumerar.',
    Use: 'Uso',
    "`back.take(listener)` resolves once the app holds Back for the page, with the function that lets go of it. While it is taken, each Back calls `listener` and does nothing else: the page's history stays where it is, and the app stays in front. Of several takers the newest alone hears a Back, and once it lets go, the one before it hears the next. While the keyboard shows, Back is the keyboard's, as it is with none taken: it takes the keyboard down, and no listener hears it; the next Back is the newest taker's. With none, Back is the app's own: back in the page's history first, and out of the app with none, by the system's own back, whose animation of leaving shows.":
        '`back.take(listener)` se resuelve, una vez que la app retiene Atrás para la página, con la función que lo suelta. Mientras está tomado, cada Atrás llama a `listener` y no hace nada más: el historial de la página se queda donde está, y la app sigue en primer plano. Si varios lo toman, solo el más reciente oye un Atrás, y cuando lo suelta, el anterior oye el siguiente. Mientras se muestra el teclado, Atrás es del teclado, igual que cuando nadie lo ha tomado: oculta el teclado, y ningún listener lo oye; el siguiente Atrás es del que lo tomó más recientemente. Si nadie lo ha tomado, Atrás es de la propia app: primero retrocede en el historial de la página, y si no hay historial, sale de la app mediante el retroceso del propio sistema, cuya animación de salida se ve.',
    "The function that lets go returns nothing and may be called again. A page that goes, by a reload or another page, lets go of all it took. A `listener` that throws leaves Back taken, and its error is the page's, as any uncaught one.":
        'La función que lo suelta no devuelve nada y se puede volver a llamar. Una página que se va, por una recarga u otra página, suelta todo lo que tomó. Un `listener` que lanza una excepción deja Atrás tomado, y su error es de la página, como cualquier error no capturado.',
    Platforms: 'Plataformas',
    "Android, for pages of the role `app`: a page of another role, as a project's in the crossbind app, is refused in the host's words for a role. macOS, iOS, Linux and Windows have no Back: there `back.take` resolves with a function that does nothing, asks the app for nothing, and never calls `listener`.":
        'Android, para páginas del rol `app`: una página de otro rol, como la de un proyecto en la app de crossbind, se rechaza con las palabras del host para un rol. macOS, iOS, Linux y Windows no tienen Atrás: allí `back.take` se resuelve con una función que no hace nada, no pide nada a la app y nunca llama a `listener`.',
    'Replace or leave out': 'Reemplazar u omitir',
    "It holds the role `back`. An extension with `replaces: 'back'` takes it; `app: { without: ['back'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Tiene el rol `back`. Una extensión con `replaces: 'back'` lo asume; `app: { without: ['back'] }` en `crossbind.config.js` la omite. [La guía](/guide/extensions/#replace) muestra cómo, y [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), qué responde un reemplazo.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has the app's other functions.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) tiene las demás funciones de la app.',
};
