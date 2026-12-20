import { defineConfig } from 'vite';
import crossbind from 'crossbind';
import { services } from './catalog.js';

// Each page has its own SDK imports and releases its listeners on navigation.
export default defineConfig({
    plugins: [crossbind()],
    build: {
        rolldownOptions: {
            input: ['index.html', ...services.map(({ id }) => 'services/' + id + '/index.html')],
        },
    },
});
