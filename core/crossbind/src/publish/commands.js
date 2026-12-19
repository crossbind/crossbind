import { assertPage } from '../page/build.js';
import { Option } from 'commander';
import { splitNames, prepare } from '../config/commands.js';
import { resolvePlatform } from '../config/targets.js';
import { crossbindExtensions } from '../utils/crossbindExtensions.js';
import { info } from '../utils/logger.js';
import { machine } from './settings.js';
import { configure, manageKey } from './keys.js';
import { keep, services, workAt } from './services.js';
import { savePackage, openPackage, withPackageCopy } from './staged.js';
import { stop } from './terminal.js';
import { groupsOf, common, forBuild, measure, askFor, pack, apart, publishProducts } from './distribution.js';
import { planStores, checkExtensions, titleOf, told, versionsOf, isOnePlace, numberGiven, checkedNumber } from './plan.js';

export const available = configs => [...new Map([...crossbindExtensions(), ...configs.flatMap(config => config.extensions)]
    .map(item => [item.name, item])).values()];

export function addConfig(program, extensions) {
    program.command('config [action] [name] [value]').allowUnknownOption().description('show machine settings, set one or delete it')
        .action((action, name, value) => configure(machine(extensions), action, name, value));
}

export function percentage(value) {
    if (!/^\d+(\.\d{1,2})?%?$/.test(value) || !(parseFloat(value) > 0 && parseFloat(value) <= 100)) stop('--rollout takes a percentage above 0 through 100 with up to two decimals.');
    return parseFloat(value);
}

function storeContext(place, command, machine) {
    const [{ config, store, platform, options, rollout, session, expectedBuild, statusBuild, staged }] = place;
    const platformName = isOnePlace(store) ? null : platform;
    const work = workAt(config, 'stores', store.name, platformName ?? 'all');
    return { ...services(config, machine, work), command, ...(platformName ? { platform } : {}), options, root: store.root,
        product: common(place.map(plan => plan.product)), rollout, session, expectedBuild, statusBuild, packageNumber: staged?.number };
}

const GUIDE = ['uploads', 'sends', 'releases', 'problems', 'where', 'steps'];
async function shownStore(place, machine) {
    const [{ store, platform }] = place;
    const context = (name) => ({ ...storeContext(place, name, machine), terminal: null });
    const { guide, state, check } = store.publisher;
    console.log(`${titleOf(store)} · ${place[0].config.general.name}${isOnePlace(store) ? '' : ` for ${platform}`}`);
    if (guide) {
        const told = await guide(context('guide'));
        if (Object.keys(told).some(field => !GUIDE.includes(field))) stop(store.name + ' returned an unknown guide field.');
        const part = (title, lines = [], mark = '✓') => lines.length && console.log([`\n${title}`, ...lines.map((line) => `  ${mark} ${line.replace(/^crossbind: /, '')}`)].join('\n'));
        part(`crossbind upload ${store.name} sends:`, told.uploads);
        part(`crossbind release ${store.name} puts out:`, told.releases);
        part(`crossbind store ${store.name} --send sends:`, told.sends);
        part(`To fix first, as ${titleOf(store)} would refuse it:`, told.problems, '✗');
        part(`By hand in ${told.where}, once for the app:`, (told.steps ?? []).flatMap(({ text, url, details = [] }) => [text, ...details.map((detail) => `  - ${detail}`), ...(url ? [`  ${url}`] : [])]), '·');
    }
    if (!state) return;
    const now = async () => {
        const lacks = [...place.flatMap((plan) => plan.unmet.filter(({ isOptional }) => !isOptional).map((need) => told(plan, need))), ...versionsOf(place)];
        const { session, missing = [] } = await check?.(context('state')) ?? {};
        if (lacks.length || missing.length) return [...new Set([...lacks, ...missing])];
        return state({ ...context('state'), session });
    };
    const lines = await now().catch((error) => [error.message]);
    console.log([`\n${titleOf(store)} has now:`, ...lines.map((line) => `  ${line.replace(/^crossbind: /, '')}`)].join('\n'));
}

function resume(command, places, line, options) {
    const [first] = places;
    const { store } = first[0];
    const jobs = places.flat().flatMap(plan => plan.jobs);
    const argv = ['crossbind', command === 'send' ? 'store' : command, store.name];
    if (command === 'send') argv.push('--send');
    for (const [key, flag] of Object.entries({ output: '-o', platform: '-p', arch: '-a', threading: '-t' })) {
        if (line[key] || (key === 'platform' && !isOnePlace(store))) {
            argv.push(flag, [...new Set(jobs.map(job => job[key]))].join(','));
        }
    }
    if (line.rollout !== undefined) argv.push('--rollout', String(line.rollout));
    for (const [name, value] of Object.entries(options)) if (value !== undefined && value !== false) argv.push('--' + name, ...value === true ? [] : [value]);
    if (line.words?.length && places.flat().some(place => place.output?.page)) argv.push('--', ...line.words);
    return argv.map(word => /^[\w@%+=:,./-]+$/.test(word) ? word : "'" + word.replaceAll("'", "'\\''") + "'").join(' ');
}

export async function inTurn(command, places, line, options, send) {
    for (const [index, place] of places.entries()) {
        try { await send(place); }
        catch (error) {
            if (places.length === 1) throw error;
            const remaining = Object.values(Object.groupBy(places.slice(index), ([one]) => one.store.name));
            throw new Error(error.message + '\ncrossbind: to continue, run\n' + remaining.map(group => resume(command, group, line, options)).join('\n'), { cause: error });
        }
    }
}

export async function buildProject(jobs, build, system = machine(available(jobs.map(job => job.config)))) {
    const plans = await forBuild(groupsOf(jobs), system, build.use);
    assertPage(build.words, plans);
    await build.compile(jobs, plans, system);
    await publishProducts(plans);
    const products = plans.flatMap(plan => plan.files.filter(file => file.name && file.form));
    for (const plan of plans) {
        build.use(plan.config);
        products.push(...await pack(plan, system, false));
    }
    apart(products, 'the output folder');
}

async function filesAt(place, system, build) {
    const jobs = place.flatMap(plan => plan.jobs);
    if (place[0].store.publisher.takes.project) {
        await buildProject(jobs, build, system);
        return {};
    }
    await build.compile(jobs, place, system);
    const files = [];
    for (const plan of place) {
        build.use(plan.config);
        files.push(...await pack(plan, system, true));
    }
    return { files: apart(files, titleOf(place[0].store)) };
}

async function check(place, command, system, build, line, options, work) {
    const [{ store }] = place;
    const known = store.publisher.options ?? {};
    for (const key of Object.keys(options)) if (!Object.hasOwn(known, key)) stop(store.name + ' takes no --' + key + '.');
    const missing = [];
    for (const plan of place) {
        build.use(plan.config);
        plan.options = Object.fromEntries(Object.entries(known).map(([name, spec]) => [name, options[name] ?? spec.default]));
        plan.rollout = line.rollout === 100 ? null : line.rollout ?? null;
        if (line.stagePackage) plan.number = numberGiven();
        plan.expectedBuild = line.expectedBuild;
        plan.statusBuild = line.statusBuild;
        const lacks = await measure(plan, system, command === 'upload' && !line.fromPackage);
        if (command === 'guide') continue;
        if (command !== 'state' && !line.fromPackage) {
            for (const need of plan.unmet) if (await askFor(plan, system, need)) return true;
        }
        missing.push(...lacks.map(item => item.line));
    }
    if (command === 'guide') return false;
    missing.push(...versionsOf(place));
    if (missing.length) throw new Error([...new Set(missing)].join('\n'));
    if (line.stagePackage) return false;
    if (line.fromPackage) place[0].staged = await openPackage(line.fromPackage, place[0], work);
    const context = storeContext(place, command, system);
    if (command === 'state') context.terminal = null;
    const result = await store.publisher.check?.(context) ?? {};
    if (Object.keys(result.settings ?? {}).length || Object.keys(result.options ?? {}).length) {
        if (command === 'state') stop('configure the store before checking a numbered release.');
        const written = await keep(system, store, result, context);
        if (!written && Object.keys(result.options ?? {}).length) stop('set the requested options before continuing.');
        return true;
    }
    if (result.missing?.length) throw new Error(result.missing.join('\n'));
    const number = place[0].staged?.number ?? numberGiven() ?? checkedNumber(result.number ?? null, store.name);
    for (const plan of place) Object.assign(plan, { number, session: result.session });
    return false;
}

export function stagePackage(config, line, build, rebuildDeps) {
    if (!numberGiven()) stop('--stage-package requires CROSSBIND_BUILD_NUMBER.');
    return publishTo(config, 'upload', undefined, line, build, { rebuildDeps });
}

function buildNumber(value) {
    if (!/^[1-9]\d*$/.test(value)) stop('expected a positive build number.');
    return checkedNumber(Number(value), 'the command');
}

async function publishTo(config, command, names, line, build, { work, rebuildDeps } = {}) {
    const { platform, output, arch, threading, rollout, send, stagePackage, fromPackage, expectedBuild, statusBuild, ...options } = line;
    if (send && statusBuild) stop('--status-build cannot be combined with --send.');
    if (stagePackage === '' || fromPackage === '') stop('give a package directory.');
    const numbered = stagePackage || fromPackage || expectedBuild || statusBuild;
    if (numbered && (platform?.length !== 1 || !['android', 'ios'].includes(platform[0]) || (!stagePackage && names?.length !== 1))) {
        stop('choose one mobile store and platform with -p android or -p ios.');
    }
    if (send) command = 'send';
    if (statusBuild) command = 'state';
    const explicit = { platform: platform?.map(resolvePlatform), output, arch, threading };
    let system;
    let places;
    for (let round = 0; ; round++) {
        if (round === 20) stop('the store keeps asking for settings.');
        if (round) config = await build.reload(config);
        const jobs = await prepare(config, { ...explicit, buildType: ['release'], rebuildDeps }, { building: Boolean(stagePackage) });
        const extensions = available(jobs.map(job => job.config));
        checkExtensions(extensions);
        system ??= machine(extensions);
        const stores = extensions.filter(item => item.publisher?.takes);
        if (stagePackage) {
            names = stores.filter(store => store.publisher.takes[platform[0]]?.numbered).map(store => store.name);
            if (names.length !== 1) stop('--stage-package requires one numbered publisher for ' + platform[0] + '.');
        }
        places = planStores(groupsOf(jobs), stores, {
            command, names, configNames: build.project(config).config.stores, explicit, rollout: rollout === 100 ? undefined : rollout,
        });
        if (numbered && (places.length !== 1 || places[0].length !== 1 || !places[0][0].store.publisher.takes[platform[0]]?.numbered)) {
            stop('choose one publisher that supports numbered packages for ' + platform[0] + '.');
        }
        let changed = false;
        for (const place of places) {
            if (await check(place, command, system, build, line, options, work)) { changed = true; break; }
        }
        if (!changed) break;
    }
    if (command === 'guide') {
        for (const place of places) await shownStore(place, system);
        return;
    }
    if (statusBuild) {
        const [place] = places;
        const lines = await place[0].store.publisher.state(storeContext(place, command, system));
        if (!Array.isArray(lines) || lines.length !== 1 || typeof lines[0] !== 'string' || !/^[a-zA-Z_]{2,64}$/.test(lines[0])) {
            stop('no unique store release for build ' + statusBuild + '.');
        }
        info('crossbind store state ' + lines[0]);
        return;
    }
    if (command === 'upload' && !fromPackage) assertPage(build.words, places.flat());
    if (stagePackage) {
        const [place] = places;
        const { files } = await filesAt(place, system, build);
        await savePackage(stagePackage, place[0], files);
        info('crossbind: staged build ' + place[0].number + ' in ' + stagePackage);
        return;
    }
    if (command === 'upload') for (const place of places) {
        const { product } = storeContext(place, command, system);
        const [{ store }] = place;
        const targets = [...new Set(place.map(plan => plan.platform).filter(Boolean))];
        console.log('crossbind: ' + product.name + ' ' + product.version + ' goes to ' + titleOf(store) + (targets.length ? ' for ' + targets.join(', ') : '') + '.');
        if (!store.publisher.release) console.warn('crossbind: ' + titleOf(store) + ' publishes immediately.');
    }
    await inTurn(command, places, { ...line, words: build.words }, options, async place => {
        const [{ store, number }] = place;
        if (command !== 'upload') return store.publisher[command](storeContext(place, command, system));
        for (let tries = 1; ; tries++) {
            const files = place[0].staged ?? await filesAt(place, system, build);
            const answer = await store.publisher.upload({ ...storeContext(place, command, system), number, ...files });
            if (!answer?.needs) {
                if (fromPackage) {
                    if (!answer?.published) stop('the store did not confirm the staged upload.');
                    info('crossbind staged upload ' + JSON.stringify(answer.published));
                }
                return;
            }
            if (fromPackage) stop('the staged package needs changes. Fix ' + Object.keys(answer.needs).join(', ') + ' and stage a new build.');
            const plan = place.find(one => one.output.product) ?? place[0];
            for (const [fact, why] of Object.entries(answer.needs)) {
                const need = { fact, ...why };
                if (tries >= 3 || !await askFor(plan, system, need)) throw new Error(told(plan, need));
            }
            const fresh = await build.reload(plan.config, plan.platform);
            const jobs = plan.jobs.map(job => ({ ...job, config: fresh }));
            Object.assign(plan, groupsOf(jobs)[0]);
            await measure(plan, system);
        }
    });
}

export default function addPublishing(program, config, build) {
    const extensions = available([config]);
    addConfig(program, extensions);
    program.command('key [action] [name] [file]').description('list, create, import or export a key')
        .action((action, name, file) => manageKey(config, extensions, machine(extensions), action, name, file));
    for (const command of ['upload', 'release', 'store']) {
        const cli = program.command(command + ' [stores]').option('-p, --platform <platform>', 'choose platforms', splitNames)
            .option('-o, --output <output>', 'choose outputs', splitNames).option('-a, --arch <arch>', 'choose machines', splitNames)
            .option('-t, --threading <threading>', 'choose threading', splitNames);
        if (command === 'release') cli.option('--rollout <percent>', 'staged rollout', percentage)
            .option('--expected-build <number>', 'require the latest tested build to match (Google Play listing sent separately)', buildNumber);
        if (command === 'store') cli.option('--send', 'send store listing')
            .option('--status-build <number>', 'check one store release by build number', buildNumber);
        if (command === 'upload') {
            cli.option('--from-package <directory>', 'upload a staged release without rebuilding');
            const known = new Set(['from-package', 'stage-package', 'expected-build', 'status-build']);
            for (const { publisher } of extensions) for (const [name, field] of Object.entries(publisher?.options ?? {})) {
                if (known.has(name)) continue;
                known.add(name);
                cli.addOption(new Option('--' + name + (field.isFlag ? '' : ' <value>'), field.help));
            }
        }
        cli.action((stores, line) => {
            const run = work => publishTo(config, command === 'store' ? 'guide' : command, stores && splitNames(stores), line, build, { work });
            return line.fromPackage ? withPackageCopy(run) : run();
        });
    }
}
