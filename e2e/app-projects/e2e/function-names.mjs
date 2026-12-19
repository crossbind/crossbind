import { readFileSync, readdirSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

const SOURCE = /\.(c|cc|cpp|h|hpp|m|mm)$/;
const NAMED = /"([a-z][a-z0-9-]*\.[a-z][A-Za-z0-9]*)"/g;
const REGISTERED = /(?:\.|->)function\(\s*([^,]+?)\s*,/g;
const BUFFER_JOB = /(?<!\bvoid )\bregisterBufferJob\s*\(\s*[^,]+,\s*([^,]+?)\s*,/g;

// A package's own packages stay unopened. Their links may lead back to the folder itself.
const filesBelow = (folder, under = '') => readdirSync(join(folder, under))
    .filter((name) => name !== 'node_modules')
    .flatMap((name) => {
        const file = join(under, name);
        return statSync(join(folder, file), { throwIfNoEntry: false })?.isDirectory() ? filesBelow(folder, file) : [file];
    });

// Both preview sweeps include names written in tables as well as direct registrations.
// Only the host's registerBufferJob helper builds names from suffixes. Read those from
// its implementation, then expand them for each literal job name registered by the app.
export function registeredFunctions(root, config) {
    const host = dirname(createRequire(join(root, 'package.json')).resolve('@crossbind/extension-app/package.json'));
    const fromHost = createRequire(join(host, 'package.json'));
    const own = Object.keys(JSON.parse(readFileSync(join(host, 'package.json'), 'utf8')).dependencies ?? {})
        .filter((name) => name.startsWith('@crossbind/extension-'))
        .map((name) => dirname(fromHost.resolve(name)));
    const names = new Set();
    const jobs = new Set();
    const suffixes = new Set();
    for (const folder of [join(host, 'cpp'), ...own, ...config.extensions.map((extension) => extension.root)]) {
        for (const file of filesBelow(folder)) {
            if (!SOURCE.test(file)) continue;
            const path = join(folder, file);
            const text = readFileSync(path, 'utf8');
            for (const [, name] of text.matchAll(NAMED)) names.add(name);
            for (const [, argument] of text.matchAll(REGISTERED)) {
                if (/^("[^"]*"|[A-Za-z_]\w*)$/.test(argument)) continue;
                const suffix = /^name\s*\+\s*"(\.[a-z][A-Za-z0-9]*)"$/.exec(argument);
                if (!suffix || path !== join(host, 'cpp', 'src', 'jobs.cpp')) {
                    throw new Error(`${path} registers a function named ${argument}, which the run does not read`);
                }
                suffixes.add(suffix[1]);
            }
            for (const [, argument] of text.matchAll(BUFFER_JOB)) {
                const literal = /^"([^"]+)"$/.exec(argument);
                if (!literal) throw new Error(`${path} registers a buffer job named ${argument}, which the run does not read`);
                jobs.add(literal[1]);
            }
        }
    }
    if (jobs.size && !suffixes.size) throw new Error('No buffer job registrations found in the host');
    for (const job of jobs) for (const suffix of suffixes) names.add(job + suffix);
    return [...names].sort();
}
