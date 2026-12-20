// Offline preparation of the shared Android tool. No per-app worker or publisher credentials.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { assemble, prepareShell } from './android/bundle.js';
import { starter } from '../shared/starters.js';

const shell = prepareShell(fs.readFileSync(process.argv[2]));
assemble(shell, { appId: 'dev.example.test', number: 1, version: '1.0.1', name: 'Test', files: starter });
const result = await build({
    entryPoints: [fileURLToPath(new URL('android/client.js', import.meta.url))],
    bundle: true, platform: 'browser', minify: true, write: false, legalComments: 'inline',
    define: { ANDROID_SHELL: JSON.stringify(Buffer.from(shell).toString('base64')) },
});
const script = result.outputFiles[0].contents;
const kit = createHash('sha256').update(script).digest('hex');
fs.mkdirSync('.build/android', { recursive: true });
fs.writeFileSync('.build/android/' + kit + '.js', script);
console.log(kit);
