import { matrix, resolvePlatform } from './targets.js';

export const list = (value) => (Array.isArray(value) ? value : [value]);
const names = (key) => [...new Set(matrix.map((job) => job[key]))];
const choices = { output: names('output'), platforms: names('platform'), arch: names('arch'), threading: names('threading'), buildType: names('buildType') };
const hasChoice = (job) => job.platform === 'wasm' && job.output !== 'edge';

function checkNames(key, values) {
    for (const value of values) {
        if (!choices[key].includes(value)) {
            const hint = key === 'output' ? ' Set the folder with outDir in crossbind.config.js.' : '';
            throw new Error(`crossbind: unknown ${key} '${value}'. Choose from ${choices[key].join(', ')}.${hint}`);
        }
    }
}

function selection(from) {
    const selected = {};
    for (const key of Object.keys(choices)) {
        if (from[key] === undefined) continue;
        if (key === 'arch' && typeof from.arch === 'function') {
            selected.arch = from.arch;
            continue;
        }
        const values = list(from[key]);
        selected[key] = [...new Set(key === 'platforms' ? values.map(resolvePlatform) : values)];
        checkNames(key, selected[key]);
    }
    if (from.stores) selected.stores = from.stores;
    return selected;
}

function machinesFor(arch, { platform, output, threading, buildType }) {
    if (typeof arch !== 'function') return arch;
    const value = arch({ platform, output, threading, buildType });
    if (value == null) return undefined;
    const values = list(value);
    if (!values.length) throw new Error('crossbind: arch must name at least one machine.');
    checkNames('arch', values);
    return values;
}

function madeBy({ output, platforms, buildType = ['release'], threading, arch }, library) {
    const jobs = [];
    for (const name of [...(output ?? []), ...(library ? [undefined] : [])]) {
        for (const platform of platforms) {
            const seen = new Set();
            const chosen = new Map();
            for (const job of matrix) {
                if (platform !== job.platform || (name && job.output !== name) || !buildType.includes(job.buildType)) continue;
                const entry = name ? job : { ...job, output: undefined };
                if (hasChoice(entry) && !(threading ?? (name ? ['st'] : choices.threading)).includes(job.threading)) continue;
                const request = [entry.threading, entry.buildType].join('/');
                if (!chosen.has(request)) chosen.set(request, machinesFor(arch, entry));
                const machines = chosen.get(request);
                if (machines ? !machines.includes(job.arch) : job.arch === 'wasm64') continue;
                const key = [job.arch, job.threading, job.buildType].join('/');
                if (seen.has(key)) continue;
                seen.add(key);
                jobs.push(entry);
            }
        }
    }
    return jobs;
}

// Publishers supply this predicate once their channels replace today's stores.
function accepts(store, { platform, output }) {
    const app = ['app', 'react-native'].includes(output);
    switch (store) {
    case 'app-store': return app && ['ios', 'macos'].includes(platform);
    case 'google-play': return app && platform === 'android';
    case 'microsoft-store': return output === 'app' && platform === 'windows';
    case 'github': return ['app', 'executable'].includes(output) && ['linux', 'macos', 'windows'].includes(platform);
    default: return true;
    }
}

function sentBy(jobs, stores, takes) {
    return jobs.flatMap((job) => stores.filter((store) => takes(store, job)).map((store) => ({ ...job, store })));
}

function checkWork(selected, jobs, where) {
    for (const [name, field] of Object.entries({ output: 'output', platforms: 'platform', arch: 'arch', stores: 'store' })) {
        if (!Array.isArray(selected[name])) continue;
        for (const value of selected[name]) {
            if (!jobs.some((job) => job[field] === value)) {
                throw new Error(`crossbind: '${value}' ${where} has nothing to do. Check output (-o), platforms (-p), arch (-a) and stores.`);
            }
        }
    }
    if (selected.threading && !jobs.some(hasChoice)) {
        throw new Error(`crossbind: threading ${where} has no choice here. Leave out threading or -t.`);
    }
}

// A choice in the project needs a use somewhere in it. Only explicit choices
// on the command line also need a use in this particular invocation.
export function checkProject(config, { library = false, takes = accepts } = {}) {
    const project = selection(config);
    const { stores, ...build } = project;
    if (project.platforms && (project.output || library)) {
        const jobs = madeBy(build, library);
        checkWork(build, jobs, 'in crossbind.config.js');
        if (stores) checkWork({ stores }, sentBy(jobs, stores, takes), 'in crossbind.config.js');
    }
    return project;
}

export function selectJobs(config, line = {}, { library = false, upload = false, takes = accepts } = {}) {
    const project = checkProject(config, { library, takes });
    const explicit = selection(line);
    const asked = { ...project, ...explicit };
    const missing = [];
    if (!asked.output && !library) {
        const outputs = [...new Set((asked.platforms ?? ['wasm']).map((platform) => (
            platform === 'wasm' ? 'node' : matrix.find((job) => job.platform === platform).output
        )))];
        missing.push(`-o ${outputs.join(',')} or output: ['${outputs.join("', '")}']`);
    }
    if (!asked.platforms) {
        const host = resolvePlatform('host');
        const platforms = [...new Set((asked.output ?? ['node']).map((output) => {
            const choices = matrix.filter((job) => job.output === output);
            return (choices.find((job) => job.platform === host) ?? choices[0]).platform;
        }))];
        missing.push(`-p ${platforms.join(',')} or platforms: ['${platforms.join("', '")}']`);
    }
    if (upload && !asked.stores) missing.push("a store or stores: ['github']");
    if (missing.length) throw new Error(`crossbind: specify ${missing.join(' and ')} in the command or crossbind.config.js.`);
    const built = madeBy(asked, library);
    const jobs = upload ? sentBy(built, asked.stores, takes) : built;
    checkWork(explicit, jobs, 'on the command line');
    if (!jobs.length) throw new Error('crossbind: nothing to build with these choices. Check -o, -p and -a.');
    return jobs;
}
