import app from '@crossbind/extension-app';

export default {
    name: 'crossbind-e2e-app-bare',
    output: 'app',
    platforms: ['host'],
    outDir: 'release',
    extensions: [app()],
    // Every one of crossbind's own, whichever a later host brings: a plain app must not lean on what one links.
    without: ['back', 'dialog', 'files', 'instance', 'links', 'menu', 'page-dialogs', 'page-downloads', 'page-drops', 'page-feel', 'page-files',
        'page-location', 'page-navigation', 'page-permissions', 'power', 'shell', 'dmg', 'deb', 'tar-gz', 'nsis', 'zip'],
};
