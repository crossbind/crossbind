// The page-drops extension's page, its README (extensions/page-drops/README.md), in Spanish, keyed by its English.
export default {
    'page-drops': 'page-drops',
    'The paths of files dropped on a desktop page, which a web page never gets.':
        'Las rutas de los archivos que se sueltan en una página de escritorio, que una página web nunca recibe.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Viene con `@crossbind/extension-app`: no hay nada que instalar ni enumerar.',
    'What it does': 'Qué hace',
    "When its user drops files on a desktop page, the page gets the event `drop`, `{ paths, x, y }`: their absolute paths, which a web page never gets, and where they were dropped. The page's own `drop` event still fires, with its `File`s.":
        'Cuando se sueltan archivos en una página de escritorio, la página recibe el evento `drop`, `{ paths, x, y }`: sus rutas absolutas, que una página web nunca recibe, y dónde se soltaron. El propio evento `drop` de la página se sigue disparando, con sus objetos `File`.',
    Platforms: 'Plataformas',
    'macOS, Linux and Windows.': 'macOS, Linux y Windows.',
    'Replace or leave out': 'Reemplazar u omitir',
    "It holds the role `page-drops`. An extension with `replaces: 'page-drops'` takes it; `without: ['page-drops']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Tiene el rol `page-drops`. Una extensión con `replaces: 'page-drops'` lo asume; `without: ['page-drops']` en `crossbind.config.js` la omite. [La guía](/guide/using-extensions/#replace) muestra cómo, y [la referencia](/reference/extension-api/host/#the-host-s-own-extensions), qué responde un reemplazo.",
    '[The reference](/reference/extension-api/page/#the-page-s-requests) has the hooks a replacement answers.':
        '[La referencia](/reference/extension-api/page/#the-page-s-requests) tiene los hooks que responde un reemplazo.',
};
