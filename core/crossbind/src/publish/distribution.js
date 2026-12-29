import { hostProject } from '../utils/appProject.js';
import fs from 'node:fs';
import replaceFile from '../utils/replaceFile.js';
import upath from 'upath';
import { isDeepStrictEqual } from 'node:util';
import { outputsOf, outputFor } from '../config/outputs.js';
import { platformFor } from '../config/platforms.js';
import { codeOf } from '../config/packages.js';
import { destination, fingerprint, hash, publish } from '../build/files.js';
import { takenBy } from './packagers.js';
import { services, workAt, keep } from './services.js';
import { stop } from './terminal.js';
import { FACTS, OF_PACKAGE, needsOf, askedOf, isMet, told, planFor, assertApart, numberGiven } from './plan.js';

export function groupsOf(jobs) {
    const groups = new Map();
    const catalogs = new Map();
    for (const job of jobs) {
        const { config, platform, buildType } = job;
        if (!catalogs.has(config)) catalogs.set(config, outputsOf(config.extensions));
        const output = outputFor(catalogs.get(config), job);
        if (!output) continue;
        const key = [platform, output.name, buildType].join('/');
        if (!groups.has(key)) groups.set(key, { platform, output, config, buildType, jobs: [] });
        groups.get(key).jobs.push(job);
    }
    return [...groups.values()];
}

function base(plan, machine) {
    const { config, output, platform, buildType, forms, asked: needs, number } = plan;
    const work = workAt(config, output.name, platform, buildType ?? 'facts');
    return { ...services(config, machine, work), platform, output: output.name, buildType, forms, needs,
        ...(output.extension?.host && { host: hostProject(config) }),
        root: output.extension?.root, given: output.given, number, targets: plan.jobs };
}

async function addNativeHost(context, config) {
    return Object.assign(context.host, (await import('../build/host.js')).nativeHost(config));
}

export function common(products) {
    return Object.fromEntries(Object.entries(products[0]).filter(([key, value]) => products.every(other => isDeepStrictEqual(other[key], value))));
}

function packContext(plan, machine, extension, source = {}) {
    const { config, product, output, platform, jobs } = plan;
    const { spec } = platformFor(config, jobs[0].target);
    const tag = (spec.nameInFiles ?? platform) + (typeof source.arch === 'string' ? '-' + source.arch : '');
    const work = workAt(config, output.name, tag, extension.name);
    const context = services(config, machine, work, jobs[0].target);
    return { ...context, name: context.project.name + '-' + tag, arch: source.arch, form: source.form, file: source.file,
        root: extension.root, product, platform };
}

export async function measure(plan, machine, building = true) {
    const needs = needsOf(plan).filter(need => building || !('is' in need || need.atLeast || need.isOptional));
    plan.asked = askedOf(needs);
    const context = base(plan, machine);
    if (context.host) await addNativeHost(context, plan.config);
    const manifest = plan.config.package ?? {};
    const { author, repository } = manifest;
    const facts = await plan.output.product?.facts(context) ?? {};
    const unknown = Object.keys(facts).find(key => !FACTS.includes(key));
    if (unknown) stop(plan.output.name + ' returned an unknown product field ' + unknown + '.');
    const values = object => Object.fromEntries(Object.entries(object).filter(([, value]) => value != null));
    plan.product = Object.freeze({
        ...values({ ...Object.fromEntries(OF_PACKAGE.map(key => [key, manifest[key]])), name: context.project.name,
            author: typeof author === 'string' ? { name: author.replace(/\s*[<(].*$/, ''), email: author.match(/<(.+)>/)?.[1] } : author,
            repository: repository?.url ?? repository }),
        ...values(facts),
    });
    const unmet = needs.filter(need => !isMet(plan.product[need.fact], need));
    for (const need of unmet.filter(need => need.isOptional)) console.warn(told(plan, need));
    plan.unmet = unmet.filter(need => !need.isOptional);
    const lacks = plan.unmet.map(need => ({ by: need.by, line: told(plan, need) }));
    for (const extension of plan.packagers) {
        if (lacks.some(item => item.by === extension.name)) continue;
        const check = await extension.packager.check?.(packContext(plan, machine, extension));
        for (const line of check?.missing ?? []) lacks.push({ by: extension.name, line });
    }
    return lacks;
}

export async function askFor(plan, machine, need) {
    const ask = plan.output.product?.ask?.[need.fact];
    if (!ask || !machine.terminal) return false;
    const context = base(plan, machine);
    const answer = await ask({ ...context, product: plan.product, need });
    if (!answer || !Object.keys(answer.settings ?? {}).length && !Object.keys(answer.options ?? {}).length) return false;
    const written = await keep(machine, plan.output.extension, answer, context);
    return written || !Object.keys(answer.options ?? {}).length;
}

export async function forBuild(groups, machine, useConfig) {
    const plans = [];
    for (const group of groups) {
        if (!group.output.page && !group.output.product && !group.output.forms) continue;
        useConfig(group.config);
        const without = [];
        for (;;) {
            const plan = planFor(group, null, { without });
            if (plan.why) stop(plan.why);
            plan.number = numberGiven();
            const lacks = await measure(plan, machine);
            if (!lacks.length) {
                plans.push(plan);
                break;
            }
            const failed = plan.packagers.filter(one => lacks.some(item => item.by === one.name));
            if (!failed.length) stop(lacks[0].line);
            // A packager the project lists is its choice, so a fact of the app it needs stops the build; one an extension
            // brought is left out.
            const chosen = plan.unmet.find(need => failed.some(one => one.name === need.by && !one.by));
            if (chosen) throw new Error(told(plan, chosen));
            without.push(...failed);
            for (const { line } of lacks) console.warn(line);
            console.warn('crossbind: skipping ' + failed.map(one => one.name).join(', ') + ' for ' + group.platform + '.');
        }
    }
    assertApart(plans);
    return plans;
}

const workNames = (output, target) => [output.name, target.machine.name, target.buildType, ...(output.build ? [target.threading] : [])];

// Where one machine's build of a product keeps its files, which the output's folder step reads too.
export const productWork = (config, output, target) => upath.join(config.paths.build, 'distribution', ...workNames(output, target));

// Keep the product context and each machine's files until assembly. Upload uses
// these same work files without first publishing them into the project's outDir.
export function assemblyOf(plan, machine) {
    const { output, jobs } = plan;
    const context = { ...base(plan, machine), page: plan.page, product: plan.product, outDir: plan.config.paths.output };
    const targets = jobs.map(job => {
        const work = workAt(plan.config, ...workNames(output, job));
        // Assemble-only hosts can run platform tools (for example a Windows packager).
        // A build starts on the host until the native driver supplies its platform tools.
        const service = services(job.config, machine, work, output.build ? undefined : job.target);
        return { ...context, ...job, ...service, files: [] };
    });
    return { context, targets, machine };
}

export async function assemble(plan, { context, targets }, host) {
    const { output } = plan;
    if (host) Object.assign(await addNativeHost(context, plan.config), host);
    const data = Object.assign({}, ...targets.map(target => target.data));
    const made = await output.assemble?.({ ...context, targets, data, programs: [] }) ?? {};
    const files = targets.flatMap(target => filesOf(target.files, target.work, target.arch));
    return [...files, ...filesOf(made, context.work)];
}

export function filesOf(made, work, arch) {
    const entries = Array.isArray(made) ? made.map(name => [name, name]) : Object.entries(made);
    return entries.map(([file, value]) => ({
        file: upath.isAbsolute(file) ? file : destination(work, file), arch, ...(typeof value === 'string' ? { name: value, loose: true } : value),
    }));
}

export function apart(files, where) {
    const names = new Map();
    for (const item of files) {
        const name = item.name.toLowerCase();
        const previous = names.get(name);
        if (previous && previous.file !== item.file) stop(where + ' cannot take two files named ' + item.name + '. Include the platform and architecture in the name.');
        if (!previous) names.set(name, item);
    }
    return [...names.values()];
}

// Enumerate links without descending into their targets (for instance a framework's Current).
function contents(root) {
    return fs.readdirSync(root, { recursive: true, withFileTypes: true })
        .map(entry => upath.relative(root, upath.join(entry.parentPath, entry.name)));
}

export async function publishProducts(plans) {
    const all = plans.flatMap(plan => plan.files.filter(file => file.name && (plan.output.product || file.form))
        .map(file => ({ ...file, config: plan.config })));
    const distinct = apart(all, 'the output folder');
    // Plain path mappings use the same per-file ownership as ordinary outputs.
    for (const { config, output, platform, buildType, files } of plans) {
        const loose = files.filter(item => item.loose);
        if (!loose.length) continue;
        const work = workAt(config, output.name, platform, buildType, 'published');
        await publish({ work, outDir: config.paths.output }, () => Object.fromEntries(loose.map(({ file, name }) => [file, name])));
    }
    for (const { config, file, name, loose } of distinct) {
        if (loose) continue;
        const to = destination(config.paths.output, name);
        if (file === to) continue;
        fs.mkdirSync(upath.dirname(to), { recursive: true });
        if (!fs.lstatSync(file).isDirectory()) {
            replaceFile(file, to);
            continue;
        }
        // A signed bundle is a unit. Merging trees leaves removed files and breaks framework symlinks.
        const record = workAt(config, 'bundles') + '/' + hash(to) + '.json';
        const entries = contents(file);
        if (fs.existsSync(to)) {
            if (!fs.lstatSync(to).isDirectory()) stop('expected a directory at ' + to);
            const owned = new Set([...entries, ...(fs.existsSync(record) ? JSON.parse(fs.readFileSync(record, 'utf8')) : [])]);
            const extra = contents(to).find(entry => !owned.has(entry));
            if (extra) {
                stop('cannot replace ' + to + ': crossbind has no record of writing ' + extra + ' in it. The record is lost when '
                    + config.paths.build + ' is deleted. Move or delete ' + to + ', then build again.');
            }
        }
        const stage = fs.mkdtempSync(upath.dirname(to) + '/.crossbind-product-');
        const previous = stage + '/previous';
        let installed = false;
        try {
            fs.cpSync(file, stage + '/new', { recursive: true, verbatimSymlinks: true });
            if (fs.existsSync(to)) fs.renameSync(to, previous);
            try { fs.renameSync(stage + '/new', to); }
            catch (error) {
                if (fs.existsSync(previous)) fs.renameSync(previous, to);
                throw error;
            }
            installed = true;
            fs.writeFileSync(record, JSON.stringify(entries));
        } finally {
            if (installed || !fs.existsSync(previous)) fs.rmSync(stage, { recursive: true, force: true });
        }
    }
}

export async function pack(plan, machine, publishing) {
    const { platform, product, packagers, config, jobs } = plan;
    const arches = [...new Set(jobs.map(job => job.arch))];
    const files = plan.files.map(item => ({ ...item, arch: item.arch ?? arches, platform, product }));
    const packed = [];
    for (const extension of packagers) {
        const forms = takenBy(extension, platform);
        for (const arch of new Set(files.map(one => one.arch))) {
            const source = forms.map(form => [...files, ...packed].find(one => one.arch === arch && one.form === form)).find(Boolean);
            if (!source) continue;
            const context = packContext(plan, machine, extension, source);
            const { make, makes, inputs } = extension.packager;
            const sources = [source.file, product.icon, ...await inputs?.(context) ?? []].filter(Boolean);
            const key = [product, context.name, arch, codeOf(extension, config.paths.output), sources.map(file => [file, fingerprint(file, config.paths.output)])];
            const made = await publish({ work: context.work, outDir: publishing ? context.work : config.paths.output,
                inputs: [key, machine.signature(extension)] }, async () => {
                const made = await make(context);
                if (!Array.isArray(made)) stop(extension.name + ' must return an array of files.');
                return Object.fromEntries(made.map(file => upath.resolve(context.work, file)).filter(file => !files.some(one => one.file === file) && !packed.some(one => one.file === file))
                    .map(file => [file, upath.basename(file)]));
            });
            packed.push(...made.map(({ file, to }) => ({ file, name: to, arch, platform, product, form: makes })));
        }
    }
    if (!publishing) return packed;
    const { form, beside } = plan;
    const chosen = form ? [...files, ...packed].filter(item => [form, ...beside].includes(item.form)) : packagers.length ? packed : files.filter(item => item.name);
    if (!chosen.some(item => !form || item.form === form)) stop(plan.output.name + ' made no ' + (form ?? 'file') + ' for ' + plan.store.name + '.');
    return chosen.map(item => {
        if (!form && fs.statSync(item.file).isDirectory()) stop('pack ' + item.file + ' before sending it to ' + plan.store.name + '.');
        return { ...item, name: upath.basename(item.name ?? item.file) };
    });
}
