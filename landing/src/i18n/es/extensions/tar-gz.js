// The tar-gz extension's page, its README (extensions/tar-gz/README.md), in Spanish, keyed by its English.
export default {
    'tar-gz': 'tar-gz',
    'A Linux archive, which a Linux app updates itself from.':
        'Un archivo comprimido de Linux, desde el que se actualiza una app de Linux.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Viene con `@crossbind/extension-app`: no hay nada que instalar ni enumerar.',
    Use: 'Uso',
    'A Linux build writes a `.tar.gz` named after the app beside its folder: the app, which unpacks anywhere its user can write and registers nothing. A Linux app that lists `updater()` updates itself from it.':
        'Una compilación de Linux escribe junto a su carpeta un `.tar.gz` con el nombre de la app: la app, que se descomprime en cualquier lugar donde su usuario pueda escribir y no registra nada. Una app de Linux que incluye `updater()` se actualiza desde él.',
    Platforms: 'Plataformas',
    'Linux, x64 and arm64.': 'Linux, x64 y arm64.',
    'Replace or leave out': 'Reemplazar u omitir',
    "An extension named `tar-gz` with an installer takes its place, and `without: ['tar-gz']` in `crossbind.config.js` leaves it out. [The reference](/reference/extension-api/publishers/#installers) says what one gives.":
        "Una extensión llamada `tar-gz` con un instalador ocupa su lugar, y `without: ['tar-gz']` en `crossbind.config.js` la omite. [La referencia](/reference/extension-api/publishers/#installers) explica qué debe aportar.",
    "[The reference](/reference/app/installers/#installers) has every installer, and `app({ installers })` names those a build runs, as `['dmg']`.":
        "[La referencia](/reference/app/installers/#installers) tiene todos los instaladores, y `app({ installers })` nombra los que ejecuta una compilación, como `['dmg']`.",
};
