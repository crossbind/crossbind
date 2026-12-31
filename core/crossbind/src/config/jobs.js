import { planFor } from '../publish/plan.js';
import { outputsOf, outputFor } from './outputs.js';
import { isOptional, jobsFor, resolvePlatform } from './targets.js';

export const list = (value) => (Array.isArray(value) ? value : [value]);
function catalog(extensions, byPlatform) {
    const matrix = jobsFor(extensions, byPlatform);
    const names = key => [...new Set(matrix.map(job => job[key]).filter(Boolean))];
    const choices = { output: names('output'), platforms: names('platform'), arch: names('arch'), threading: names('threading'), buildType: names('buildType') };
    function hasChoice({ platform, output }) {
        return matrix.some(job => job.platform === platform && (!output || job.output === output) && job.threading === 'st')
            && matrix.some(job => job.platform === platform && (!output || job.output === output) && job.threading === 'mt');
    }
    return { choices, matrix, hasChoice };
}

function checkNames(choices, key, values) {
    for (const value of values) {
        if (!choices[key].includes(value)) {
            const hint = key === 'output' ? ' Set the folder with outDir in crossbind.config.js.' : '';
            throw new Error(`crossbind: unknown ${key} '${value}'. Choose from ${choices[key].join(', ')}.${hint}`);
        }
    }
}

function selection(from, { choices }) {
    const selected = {};
    for (const key of Object.keys(choices)) {
        if (from[key] === undefined) continue;
        if (key === 'arch' && typeof from.arch === 'function') {
            selected.arch = from.arch;
            continue;
        }
        const values = list(from[key]);
        selected[key] = [...new Set(key === 'platforms' ? values.map(resolvePlatform) : values)];
        checkNames(choices, key, selected[key]);
    }
    if (from.stores) selected.stores = from.stores;
    return selected;
}

function machinesFor(choices, arch, { platform, output, threading, buildType }) {
    if (typeof arch !== 'function') return arch;
    const value = arch({ platform, output, threading, buildType });
    if (value == null) return undefined;
    const values = list(value);
    if (!values.length) throw new Error('crossbind: arch must name at least one machine.');
    checkNames(choices, 'arch', values);
    return values;
}

function madeBy({ output, platforms, buildType = ['release'], threading, arch }, library, { matrix, choices, hasChoice }) {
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
                if (!chosen.has(request)) chosen.set(request, machinesFor(choices, arch, entry));
                const machines = chosen.get(request);
                if (machines ? !machines.includes(job.arch) : name ? job.optIn : isOptional(entry)) continue;
                const key = [job.arch, job.threading, job.buildType].join('/');
                if (seen.has(key)) continue;
                seen.add(key);
                jobs.push(entry);
            }
        }
    }
    return jobs;
}

function acceptance(extensions = [], byPlatform) {
    const other = new Map();
    for (const [platform, list] of byPlatform ?? []) other.set(platform, acceptance(list));
    const stores = new Map(extensions.filter(one => one.publisher?.takes).map(one => [one.name, one]));
    if (!stores.size && !other.size) return () => false;
    const outputs = outputsOf(extensions);
    return (name, job) => {
        if (other.has(job.platform)) return other.get(job.platform)(name, job);
        const store = stores.get(name);
        if (!store) return false;
        const output = outputFor(outputs, job);
        if (!output) return false;
        if (store.publisher.takes.project) return !output.product;
        const group = { config: { extensions }, jobs: [job], output, platform: job.platform, buildType: job.buildType };
        return !planFor(group, store, { isAsking: true }).why;
    };
}

function sentBy(jobs, stores, takes) {
    return jobs.flatMap((job) => stores.filter((store) => takes(store, job)).map((store) => ({ ...job, store })));
}

function checkWork(selected, jobs, where, { hasChoice }) {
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
export function checkProject(config, { library = false, platform, byPlatform, takes = acceptance(config.extensions, byPlatform), available = catalog(config.extensions, byPlatform) } = {}) {
    const project = selection(config, available);
    const { stores, ...build } = project;
    if (project.platforms && (project.output || library)) {
        const jobs = madeBy(build, library, available);
        // Extensions given by platform say what a platform does once its own are read, and not another's.
        const platforms = byPlatform ? build.platforms.filter((name) => name === platform || byPlatform.has(name)) : build.platforms;
        checkWork({ ...build, platforms }, jobs, 'in crossbind.config.js', available);
        if (stores) checkWork({ stores }, sentBy(jobs, stores, takes), 'in crossbind.config.js', available);
    }
    return project;
}

export function selectJobs(config, line = {}, { library = false, upload = false, platform, byPlatform, extensions = config.extensions, takes = acceptance(extensions, byPlatform) } = {}) {
    const available = catalog(extensions, byPlatform);
    const { matrix } = available;
    const project = checkProject(config, { library, platform, byPlatform, takes, available });
    const explicit = selection(line, available);
    const asked = { ...project, ...explicit };
    const missing = [];
    if (!asked.output && !library) {
        const outputs = [...new Set((asked.platforms ?? [matrix.find(job => job.output)?.platform]).map(platform =>
            matrix.find(job => job.platform === platform && job.output)?.output).filter(Boolean))];
        if (!outputs.length) throw new Error('crossbind: no output supports the selected platforms. Check the project extensions.');
        missing.push(`-o ${outputs.join(',')} or output: ['${outputs.join("', '")}']`);
    }
    if (!asked.platforms) {
        const host = resolvePlatform('host');
        const platforms = [...new Set((asked.output ?? [matrix.find(job => job.output)?.output]).map((output) => {
            const choices = matrix.filter((job) => job.output === output);
            return (choices.find((job) => job.platform === host) ?? choices[0]).platform;
        }))];
        missing.push(`-p ${platforms.join(',')} or platforms: ['${platforms.join("', '")}']`);
    }
    if (upload && !asked.stores) missing.push('a store or stores');
    if (missing.length) throw new Error(`crossbind: specify ${missing.join(' and ')} in the command or crossbind.config.js.`);
    const built = madeBy(asked, library, available);
    const jobs = upload ? sentBy(built, asked.stores, takes) : built;
    checkWork(explicit, jobs, 'on the command line', available);
    if (!jobs.length) throw new Error('crossbind: nothing to build with these choices. Check -o, -p and -a.');
    return jobs;
}
