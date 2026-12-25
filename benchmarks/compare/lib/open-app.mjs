import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { output, run } from './exec.mjs';
import { requireScreen } from './machine.mjs';

// Opens a macOS app as its user does, through the system, and reads when its page shows and the memory the app takes.
const POLL_MS = 20;
const TIMEOUT_MS = 60_000;
// The app's memory is read once the work of its start is done.
const SETTLE_MS = 4000;
const SHOWN = /^shown (\d{13})$/;

const sleep = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });
const isRunning = (pid) => spawnSync('ps', ['-p', String(pid)]).status === 0;

export async function buildFootprint(folder) {
    const tool = path.join(folder, 'footprint');
    fs.mkdirSync(folder, { recursive: true });
    await run('cc', ['-O2', '-o', tool, path.join(import.meta.dirname, 'footprint.c')]);
    return tool;
}

const textOf = (file) => (fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '');

async function shownIn(file, log) {
    const deadline = Date.now() + TIMEOUT_MS;
    while (Date.now() < deadline) {
        const [, at] = textOf(file).match(SHOWN) ?? [];
        if (at) return Number(at);
        await sleep(POLL_MS);
    }
    throw new Error(`${log}: the page showed nothing in ${TIMEOUT_MS} ms\n${textOf(log).slice(-3000)}`);
}

export async function openApp(app, { log, footprint, env = {} }) {
    requireScreen();
    const file = `${log}.shown`;
    for (const old of [log, file]) fs.rmSync(old, { force: true });
    const variables = Object.entries({ ...env, SHOWN_FILE: file }).flatMap(([name, value]) => ['--env', `${name}=${value}`]);
    await run('open', ['-n', ...variables, '--stdout', log, '--stderr', log, app]);
    const at = await shownIn(file, log);
    await sleep(SETTLE_MS);
    const [startedAt, memory, ...pids] = output(footprint, [app]).split(' ').map(Number);
    for (const pid of pids.filter(isRunning)) process.kill(pid);
    while (pids.some(isRunning)) await sleep(POLL_MS);
    return { startup: at - startedAt, memory };
}
