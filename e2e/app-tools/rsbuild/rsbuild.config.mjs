import { defineConfig } from '@rsbuild/core';
import crossbind from 'crossbind';

export default defineConfig({
    plugins: [crossbind()],
    source: {
        entry: { index: './src/main.js' },
    },
    html: {
        title: 'crossbind app, Rsbuild',
    },
});
