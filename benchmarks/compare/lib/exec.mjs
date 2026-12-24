import { execFile, execFileSync } from 'node:child_process';
import { promisify } from 'node:util';

const execute = promisify(execFile);

// Runs a command to its end. Returns the milliseconds it took and what it printed; a failure throws with the end of that.
export async function run(command, args, { cwd, env } = {}) {
    const started = performance.now();
    const running = execute(command, args, { cwd, env: { ...process.env, ...env }, maxBuffer: 64 << 20 });
    running.child.stdin.end();
    try {
        const { stdout } = await running;
        return { ms: Math.round(performance.now() - started), stdout };
    } catch (error) {
        const printed = `${error.stdout ?? ''}${error.stderr ?? ''}`.slice(-4000);
        throw new Error(`${command} ${args.join(' ')} failed in ${cwd}:\n${printed || error.message}`, { cause: error });
    }
}

export const output = (command, args) => execFileSync(command, args, { encoding: 'utf8' }).trim();

// Repeats measurements in turns, so that a slow minute of the machine meets every tool. Returns each tool's runs.
export async function inTurns(names, rounds, measure) {
    const runs = Object.fromEntries(names.map((name) => [name, []]));
    for (let round = 0; round < rounds; round++) {
        for (const name of names) runs[name].push(await measure(name, round));
    }
    return runs;
}
