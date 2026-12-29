import app from '@crossbind/extension-app';
import updater from '@crossbind/extension-updater';
import { PORT, publicKey } from './e2e/key.mjs';

// Android sends plain http nowhere unless an extension asks for it.
const plainHttp = { name: 'plain-http', contract: 14, root: import.meta.dirname, gives: { 'app:part': { android: { cleartext: true } } } };

export default {
    name: 'crossbind-e2e-app-page-updates',
    output: 'app',
    platforms: ['host'],
    outDir: 'release',
    without: ['dmg', 'deb', 'tar-gz', 'nsis', 'zip'],
    extensions: [
        app({ id: 'dev.crossbind.e2e.pageupdates' }),
        updater({ pageUrl: `http://localhost:${PORT}/updates/{platform}-{native}.page-update`, publicKey }),
        plainHttp,
    ],
};
