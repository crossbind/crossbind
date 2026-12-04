import { defineConfig } from 'vite';
import crossbind from 'crossbind';
import config from './crossbind.config.js';

// The page names its project as the config names it on the account's list. The second project keeps a cache of its
// own, where Vite keeps the lock of the one dev server it runs for a cache, so that both projects' previews run at once.
export default defineConfig({
    plugins: [crossbind()],
    define: { __PROJECT_NAME__: JSON.stringify(config.general.name) },
    cacheDir: config.general.name === 'device-check-2' ? 'node_modules/.vite-second' : undefined,
});
