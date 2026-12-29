import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import config from '../crossbind.config.mjs';

// Opens the app `pnpm build` made, whose pages say on their console which one shows as another takes its place, as the
// extension asks for it, and as the app's own comes back; then opens the app again, which starts with the other page.
// With CROSSBIND_APP_PLATFORM=ios it opens in the Simulator, and with android on the attached device.
const RUN_TIMEOUT_MS = 30000;
const platform = process.env.CROSSBIND_APP_PLATFORM;
const root = join(import.meta.dirname, '..');
const { name } = config;
const env = { CROSSBIND_APP_CONSOLE: '1' };

function fail(reason, out = '') {
    console.error(`FAIL: ${reason}\n${out}`);
    process.exit(1);
}

async function open() {
    if (platform) {
        const { default: openOnPhone } = await import('@crossbind/extension-app/src/actions/openOnPhone.js');
        return openOnPhone(root, platform, { env });
    }
    const executable = process.platform === 'darwin'
        ? `${root}/release/${name}.app/Contents/MacOS/${name}`
        : `${root}/release/${name}-${process.platform}-${process.arch}/${name}${process.platform === 'win32' ? '.exe' : ''}`;
    if (!existsSync(executable)) fail(`${executable} is missing: run \`pnpm build\` first.`);
    return { child: spawn(executable, [], { env: { ...process.env, ...env }, stdio: ['ignore', 'pipe', 'pipe'] }), close: () => {} };
}

// The app's output until a line of it is the last one asked for, which ends the app.
async function outputUntil(isLast) {
    const { child, close } = await open();
    let out = '';
    let failure;
    try {
        return await new Promise((done, stop) => {
            const timer = setTimeout(() => stop(new Error(`the app's page took over ${RUN_TIMEOUT_MS / 1000} s`)), RUN_TIMEOUT_MS);
            const read = (chunk) => {
                out += chunk;
                if (!out.split(/\r?\n/).slice(0, -1).some(isLast)) return;
                clearTimeout(timer);
                done(out);
            };
            child.stdout.on('data', read);
            child.stderr.on('data', read);
            child.on('exit', (code) => stop(new Error(`the app ended with ${code} before its pages were through`)));
        });
    } catch (error) {
        failure = error.message;
    } finally {
        child.removeAllListeners('exit');
        await close();
        child.kill();
    }
    return fail(failure, out);
}

const linesOf = (out, word) => out.split(/\r?\n/).filter((line) => line.includes(`${word} `)).map((line) => JSON.parse(line.slice(line.indexOf(`${word} `) + word.length)));
const page = (window, step, version, nativePart) => ({
    window, step, html: version, script: version, fetched: version, hash: window === 'side' ? '#/deep' : '', nativePart,
});
const sorted = (shown) => shown.map((one) => JSON.stringify(one)).sort();

// A run that broke off may have left the other page to be shown at this start, which takes it back for the next.
const isLeft = (line) => line.includes('"step":0,"html":"second"');
const opened = await outputUntil((line) => line.includes('OPEN AGAIN') || isLeft(line));
const out = isLeft(opened) ? await outputUntil((line) => line.includes('OPEN AGAIN')) : opened;
const shown = linesOf(out, 'SHOWN');
const nativePart = shown[0]?.nativePart;
if (!/^[0-9a-f]{16}$/.test(nativePart)) fail(`nativePart() is ${JSON.stringify(nativePart)}, not 16 hex digits`, out);
const windows = platform ? ['main'] : ['main', 'side'];
const expected = ['first', 'second', 'first'].flatMap((version, step) => windows.map((window) => page(window, window === 'main' ? step : null, version, nativePart)));
if (JSON.stringify(sorted(shown)) !== JSON.stringify(sorted(expected))) fail(`the pages shown are not ${JSON.stringify(expected, null, 1)}`, out);
const [refused] = linesOf(out, 'REFUSED');
if (!refused?.every((reason) => reason?.includes('usePage() takes the absolute path of a folder with an index.html'))) fail(`usePage() took a folder it must refuse: ${JSON.stringify(refused)}`, out);

const again = await outputUntil((line) => line.includes('SHOWN '));
const [first] = linesOf(again, 'SHOWN');
if (JSON.stringify(first) !== JSON.stringify(page('main', 0, 'second', nativePart))) fail(`the app opened again shows ${JSON.stringify(first)} first, not the second page`, again);
console.log(`ok: ${platform ?? process.platform} app: usePage() put another page in the place of ${windows.length === 1 ? 'the app\'s own' : 'both windows\' own'} and back, and from the start on; native part ${nativePart}`);
process.exit(0);
