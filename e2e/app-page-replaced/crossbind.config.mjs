import app from '@crossbind/extension-app';
import pages from './extensions/pages/crossbind.extension.js';

export default {
    name: 'crossbind-e2e-app-page-replaced',
    output: 'app',
    platforms: ['host'],
    outDir: 'release',
    without: ['dmg', 'deb', 'tar-gz', 'nsis', 'zip'],
    extensions: [app({ id: 'dev.crossbind.e2e.pagereplaced' }), pages()],
};
