import crossbind from 'crossbind';
import { defineConfig } from 'vite';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import conversation from './src/conversation.js';
import { openingRows } from './src/message-rows.js';

// The benchmark's messages and photos are local inputs, never checked in.
if (!process.env.CHAT_ASSETS) throw new Error('Set CHAT_ASSETS to the benchmark public directory');
export default defineConfig({
    publicDir: process.env.CHAT_ASSETS,
    define: {
        'import.meta.env.CHAT_TABLE': JSON.stringify(process.env.CHAT_TABLE === '1'),
        'import.meta.env.CHAT_INPUT': JSON.stringify(process.env.CHAT_INPUT === '1'),
    },
    plugins: [{
        name: 'chat-opening-rows',
        async buildStart() {
            if (process.env.CHAT_TABLE !== '1' || process.env.CHAT_EARLY !== '1') return;
            const data = await readFile(join(process.env.CHAT_ASSETS, 'messages.json'), 'utf8');
            const rows = openingRows(conversation(JSON.parse(data)));
            this.emitFile({ type: 'asset', fileName: 'opening-rows.json', source: JSON.stringify(rows) });
        },
    }, crossbind()],
});
