// npm, pnpm and a package's bins are .cmd shims on Windows, which Node runs only through cmd.exe. cross-spawn writes that
// command line with each argument quoted, where Node's shell option joins them as they are (DEP0190). Elsewhere it hands
// the command over as it is, so it loads on Windows alone. A script CI runs before it installs any package imports none
// of this: cross-spawn is missing there on Windows (scripts/ci/test/workflow-scripts.test.mjs).

import { execFile, execFileSync, spawn, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const crossSpawn = process.platform === 'win32' ? createRequire(import.meta.url)('cross-spawn') : null;

export const spawnCommand = crossSpawn ?? spawn;
export const spawnCommandSync = crossSpawn?.sync ?? spawnSync;

// The command, arguments and options to hand execFile for this command.
export function parseCommand(command, args, options) {
    return crossSpawn ? crossSpawn._parse(command, args, options) : { command, args, options };
}

// execFile's promise, with its stdout, stderr and the error it rejects with.
export function execCommand(command, args, options) {
    const parsed = parseCommand(command, args, options);
    return execFileAsync(parsed.command, parsed.args, parsed.options);
}

// execFileSync, with its output and the error it throws.
export function execCommandSync(command, args, options) {
    const parsed = parseCommand(command, args, options);
    return execFileSync(parsed.command, parsed.args, parsed.options);
}
