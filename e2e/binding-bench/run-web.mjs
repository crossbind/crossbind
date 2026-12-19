import { chromium, webkit, firefox } from '@playwright/test';
import { preview } from 'vite';

const engine = process.argv[2] || 'chromium';
const layout = process.argv.includes('--layout');
if (layout && !process.argv.includes('--spans')) throw Error('Use --layout with --spans');
const heap = process.argv.includes('--heap');
if (heap && (engine !== 'chromium' || !process.argv.includes('--spans')))
    throw Error('Use --heap with chromium --spans');
const browser = await ({ chromium, webkit, firefox })[engine].launch();
try {
    const server = await preview({
        configFile: false, root: import.meta.dirname, logLevel: 'silent',
        build: { outDir: 'dist/web' }, preview: { host: '127.0.0.1', port: 0 },
    });
    try {
        const lifetime = process.argv.includes('--lifetime');
        const callbacks = process.argv.includes('--callbacks');
        const targets = callbacks ? ['?callbacks', '?worker&callbacks'] : lifetime ? ['?worker&lifetime'] : ['', '?worker'];
        for (const suffix of targets) {
            const page = await browser.newPage();
            page.on('pageerror', error => console.error(error.message.slice(0, 500)));
            const sweep = process.argv.includes('--sweep') ? (suffix ? '&sweep' : '?sweep') : '';
            const output = process.argv.includes('--output');
            const fields = process.argv.includes('--fields');
            const spans = process.argv.includes('--spans');
            const turn = process.argv.includes('--turn');
            const profile = turn ? (suffix ? '&turn' : '?turn') : spans ? (suffix ? '&spans' : '?spans') : fields ? (suffix ? '&fields' : '?fields') : output ? (suffix ? '&output' : '?output') : sweep;
            const readHeap = heap ? await (await import('./src/web-heap.mjs')).pageHeap(page, suffix.includes('worker')) : null;
            await page.goto(server.resolvedUrls.local[0] + suffix + profile + (layout ? '&layout' : ''));
            const result = JSON.parse(await page.locator('#report[data-done]').textContent({ timeout: 60000 }));
            if (result.error) throw Error(result.error + '\n' + result.stack);
            if (layout && (result.visibility?.length !== 1 || result.visibility[0] !== 'visible' ||
                !result.observer?.rounds.length || !result.observer.rounds.every(r => r.frame?.next >= r.end)))
                throw Error('Incomplete layout report');
            if (turn && result.turn?.at(-1) !== (suffix ? 'reply' : 'wrapped')) throw Error('Unexpected turn');
            if (spans && result.spans?.single.count !== 128) throw Error('Missing single calls');
            if (callbacks && suffix.includes('worker') && !result.callbacks?.restarted) throw Error('Worker restart failed');
            if (callbacks && !suffix.includes('worker') && (result.callbacks?.mode !== 'sync' || result.callbacks.ns.one.samples.length !== 25)) {
                throw Error('Incomplete WebAssembly callbacks');
            }
            if (lifetime && result.lifetime?.final !== 0) throw Error('Incomplete Worker lifetime report');
            if (fields && (result.fields?.mode !== (suffix ? 'promise' : 'sync')
                || result.fields.ns.snapshot.samples.length !== (suffix ? 30 : 24))) throw Error('Incomplete fields');
            if (output && (result.output?.mode !== (suffix ? 'promise' : 'sync') || result.output.sizes.length !== 5)) {
                throw Error('Unexpected output reader mode');
            }
            if (readHeap) Object.assign(result, await readHeap());
            console.log(JSON.stringify({ engine, version: browser.version(), ...result }));
            await page.close();
        }
    } finally { await server.close(); }
} finally { await browser.close(); }
