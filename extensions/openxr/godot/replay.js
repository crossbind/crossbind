// A recorded session of Meta XR Simulator, replayed into the game, with a verdict: the simulator itself gives none.
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { setTimeout as wait } from 'node:timers/promises';

const SIMULATOR = /^\[Meta XR Simulator\]\[[\d.]+\]\[([A-Z])\].*?:\d+\] (.*)$/;
const OPENED = /^Opened '/;
const LOST = /^Recorded Actions \((\d+)\) that are unbound/;
const EXITING = 'to XR_SESSION_STATE_EXITING';
const GAME_ERROR = /^(?:[A-Z]+ )?ERROR: /;
// What Godot itself writes of its own memory as an OpenXR game ends itself.
const LEAKED = /^ERROR: .*\b(?:leaked|in use|exist) at exit\b/;
// For a game that ends itself as its session does.
const GRACE = 1000;

export function recordingOf({ project }, replay) {
    const file = path.resolve(project.root, replay);
    if (!fs.statSync(file, { throwIfNoEntry: false })?.isFile()) {
        throw new Error(`crossbind: there is no recording ${file}: open the game with crossbind openxr simulator and press Record session in the simulator, which saves one.`);
    }
    return file;
}

// The simulator's settings for this run alone. Its own file, which the documentation names, would replay in each later run.
export function replaySettings({ work }, recording) {
    const file = path.join(work, 'replay.json');
    fs.writeFileSync(file, JSON.stringify({ session_capture: { exec_state: 'replay', record_path: recording } }));
    return { META_XRSIM_CONFIG_JSON: file };
}

// Shows what the game writes, without the simulator's log, in which it finds how the replay went.
export function follow(session, { log }, recording) {
    const name = path.basename(recording);
    const failures = [];
    const lost = [];
    let losing = 0;
    let hasBegun = false;
    let isOver = false;
    async function closeGame() {
        isOver = true;
        await Promise.race([session.ended, wait(GRACE)]);
        await session.close();
    }
    function read(line) {
        const [, level, text] = SIMULATOR.exec(line) ?? [];
        if (!level) {
            log(line);
            if (GAME_ERROR.test(line) && !LEAKED.test(line)) failures.push('the game logged an error');
        } else if (losing) {
            losing -= 1;
            lost.push(text);
        } else if (level === 'E' && line.includes('/session_capture/')) failures.push(`the simulator could not replay it: ${text}`);
        else if (OPENED.test(text)) hasBegun = true;
        else if (LOST.test(text)) losing = Number(LOST.exec(text)[1]);
        else if (text.endsWith(EXITING) && !isOver) closeGame();
    }
    const shown = [session.child.stdout, session.child.stderr].map((input) => new Promise((resolve) => {
        readline.createInterface({ input }).on('line', read).once('close', resolve);
    }));
    log(`openxr: replaying ${name}.`);
    async function verdict() {
        const [code] = await Promise.all([session.ended, ...shown]);
        if (lost.length) failures.push(`the game no longer has ${lost.join(', ')}. Record it again.`);
        if (code !== 0 && !isOver) failures.push(`the game ended with code ${code}`);
        if (!hasBegun && !failures.length) failures.push('the game ended before the replay began');
        if (failures.length) throw new Error(`crossbind: the replay of ${name} failed: ${[...new Set(failures)].join('; ')}`);
        log(isOver ? `openxr: ${name} replayed to its end, and the game logged no error.` : `openxr: the game ended itself during ${name}, with no error of its own.`);
        return 0;
    }
    return { ended: verdict(), close: () => session.close() };
}
