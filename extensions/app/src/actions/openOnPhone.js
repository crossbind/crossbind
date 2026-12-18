// A script's way to `crossbind app open`: the project's own crossbind opens the app its last build made on a phone, and
// the script gets the command as its app, whose output, from its first line, is the page's console; the app's id, the
// device and the built app once the app is open; and close(), which ends the app on that device, as the command then
// ends with it.
import { spawn } from 'node:child_process';
import { EventEmitter } from 'node:events';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { PassThrough } from 'node:stream';
import { endOnDevice } from './androidDevice.js';
import { endInSimulator } from './iosSimulator.js';

const POLL_MS = 200;
const ends = { ios: endInSimulator, android: endOnDevice };

function cliOf(root) {
    const manifest = createRequire(path.join(root, 'package.json')).resolve('crossbind/package.json');
    return path.join(path.dirname(manifest), JSON.parse(fs.readFileSync(manifest, 'utf8')).bin.crossbind);
}

// env reaches an iOS app, as simctl hands an app the SIMCTL_CHILD_ variables of the command's environment; an Android app
// takes none.
export default async function openOnPhone(root, platform, { id, clean, file, env = {} } = {}) {
    const cli = cliOf(root);
    const work = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-app-open-'));
    const json = path.join(work, 'opened.json');
    const args = ['app', 'open', '-p', platform, ...(id ? ['--id', id] : []), ...(clean ? ['--clean'] : []), ...(file ? ['--file', file] : []), '--json', json];
    const simctl = Object.fromEntries(Object.entries(env).map(([key, value]) => [`SIMCTL_CHILD_${key}`, value]));
    const run = spawn(process.execPath, [cli, ...args], { cwd: root, env: { ...process.env, ...simctl }, stdio: ['ignore', 'pipe', 'pipe'] });
    // Until the script has the app; then its close() and kill() end it.
    const stop = () => run.kill();
    process.once('exit', stop);
    // Kept unread until the script reads it, so that nothing the command says is lost and the command never waits.
    const child = Object.assign(new EventEmitter(), {
        stdout: new PassThrough(), stderr: new PassThrough(), exitCode: null, signalCode: null, kill: (signal) => run.kill(signal),
    });
    let said = '';
    let isSettled = false;
    for (const name of ['stdout', 'stderr']) {
        run[name].on('data', (chunk) => {
            if (!isSettled) said += chunk;
            child[name].write(chunk);
        });
    }
    return new Promise((resolve, reject) => {
        function settle() {
            if (isSettled || !fs.existsSync(json)) return;
            isSettled = true;
            clearInterval(poll);
            process.off('exit', stop);
            const facts = JSON.parse(fs.readFileSync(json, 'utf8'));
            fs.rmSync(work, { recursive: true, force: true });
            resolve({ child, ...facts, close: () => ends[platform](facts.device, facts.id) });
        }
        const poll = setInterval(settle, POLL_MS);
        run.once('close', (code, signal) => {
            process.off('exit', stop);
            settle();
            if (!isSettled) {
                isSettled = true;
                clearInterval(poll);
                fs.rmSync(work, { recursive: true, force: true });
                reject(new Error(`crossbind app open -p ${platform} ended with ${code ?? signal} before it opened the app:\n${said.trim()}`));
            }
            // After the script took the app, which it does as the promise settles.
            setImmediate(() => {
                Object.assign(child, { exitCode: code, signalCode: signal });
                child.stdout.end();
                child.stderr.end();
                child.emit('exit', code, signal);
            });
        });
    });
}
