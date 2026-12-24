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
const SHOWN = /^(\d+) shown (\d+)$/m;

const sleep = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });
const isRunning = (pid) => spawnSync('ps', ['-p', String(pid)]).status === 0;

export async function buildFootprint(folder) {
    const tool = path.join(folder, 'footprint');
    fs.mkdirSync(folder, { recursive: true });
    await run('cc', ['-O2', '-o', tool, path.join(import.meta.dirname, 'footprint.c')]);
    return tool;
}

async function shownIn(log) {
    const deadline = Date.now() + TIMEOUT_MS;
    while (Date.now() < deadline) {
        const [, pid, at] = (fs.existsSync(log) ? fs.readFileSync(log, 'utf8') : '').match(SHOWN) ?? [];
        if (pid) return { pid: Number(pid), at: Number(at) };
        await sleep(POLL_MS);
    }
    const errors = fs.existsSync(`${log}.err`) ? fs.readFileSync(`${log}.err`, 'utf8').slice(-3000) : '';
    throw new Error(`${log}: the page showed nothing in ${TIMEOUT_MS} ms\n${errors}`);
}

export async function openApp(app, { log, footprint }) {
    requireScreen();
    for (const file of [log, `${log}.err`]) fs.rmSync(file, { force: true });
    await run('open', ['-n', '--stdout', log, '--stderr', `${log}.err`, app]);
    const { pid, at } = await shownIn(log);
    try {
        await sleep(SETTLE_MS);
        const [startedAt, memory] = output(footprint, [String(pid)]).split(' ').map(Number);
        return { startup: at - startedAt, memory };
    } finally {
        process.kill(pid);
        while (isRunning(pid)) await sleep(POLL_MS);
    }
}
