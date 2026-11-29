import { defineConfig } from '@rspack/cli';
import { rspack } from '@rspack/core';
import crossbind from 'crossbind';

export default defineConfig({
    context: import.meta.dirname,
    entry: { main: './src/main.js' },
    plugins: [crossbind(), new rspack.HtmlRspackPlugin({ template: './index.html' })],
});
