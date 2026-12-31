import { stop } from './terminal.js';
import { byPlatform, takenBy, inWords, packagersFor } from './packagers.js';

const MAX_NUMBER = 2100000000;
const NEED = ['why', 'is', 'atLeast', 'isOptional'];
const TERMS = ['form', 'beside', 'needs', 'numbered', 'arch'];
export const PACKAGER = ['from', 'makes', 'needs', 'inputs', 'check', 'make', 'bundled'];
export const PUBLISHER = ['store', 'takes', 'options', 'check', 'upload', 'release', 'canStage', 'send', 'state', 'guide'];
// What a store or a packager may ask of what it gets. A word means the same to whoever says it and whoever reads it.
export const FACTS = ['id', 'name', 'version', 'number', 'team', 'icon', 'category', 'encryption', 'languages', 'urlSchemes', 'fileTypes', 'depends', 'executable', 'update', 'isSandboxed', 'isSigned', 'minimumSystem', 'targetSystem', 'privacy', 'nativePart', 'outputs',
    'description', 'license', 'author', 'homepage', 'repository'];
export const OF_PACKAGE = ['version', 'description', 'license', 'author', 'homepage', 'repository'];

// What is no app is what package.json says of it and no more, so a packager that needs to know more is not for it.
const isFor = ({ product }) => ({ needs = {} }) => Boolean(product) || Object.entries(needs).every(([fact, { isOptional }]) => isOptional || [...OF_PACKAGE, 'name'].includes(fact));
export const titleOf = ({ name, publisher }) => publisher?.store ?? name;
const isThere = (fact) => fact !== undefined && fact !== null;
const isLower = (one, other) => `${one}`.localeCompare(`${other}`, undefined, { numeric: true }) < 0;
const onlyOf = (by, what, given, known) => {
    const unknown = Object.keys(given).find((key) => !known.includes(key));
    if (unknown) stop(`${by}'s ${what} has ${unknown}, which is none of ${known.join(', ')}.`);
};
function checkedNeeds(by, needs = {}) {
    onlyOf(by, 'needs', needs, FACTS);
    Object.entries(needs).forEach(([fact, need]) => {
        onlyOf(by, `need of ${fact}`, need, NEED);
        if (!need.why) stop(`${by} needs ${fact} and says nowhere why.`);
    });
    return needs;
}

function checkNumbered(by, platform, { form, beside = [], numbered }) {
    if (numbered === undefined) return;
    if (platform === 'any' || typeof form !== 'string' || !numbered || !Object.hasOwn(numbered, form)) {
        stop(by + ' must name a platform and its main form for numbered packages.');
    }
    const names = new Set(['package.json']);
    for (const [key, entry] of Object.entries(numbered)) {
        const name = entry?.name;
        if ((key !== form && !beside.includes(key)) || typeof name !== 'string' || !/^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(name)
            || name.endsWith('.') || names.has(name.toLowerCase()) || (entry.directory !== undefined && typeof entry.directory !== 'boolean')) {
            stop(by + ' has an invalid numbered package entry for ' + key + '.');
        }
        names.add(name.toLowerCase());
    }
}

const lacking = (by, what, given, needed) => {
    const missing = needed.filter((key) => given[key] === undefined);
    if (missing.length) stop(`${by}'s ${what} has no ${inWords(missing, 'and no')}.`);
};
export function checkExtensions(extensions) {
    for (const extension of extensions) {
        const { name, packager, publisher } = extension;
        if (packager) {
            onlyOf(name, 'packager', packager, PACKAGER);
            lacking(name, 'packager', packager, ['from', 'makes', 'make']);
            checkedNeeds(name, packager.needs);
        }
        if (publisher) {
            onlyOf(name, 'publisher', publisher, PUBLISHER);
            lacking(name, 'publisher', publisher, ['takes', 'upload']);
            Object.entries(publisher.takes).forEach(([platform, terms], at, { length }) => {
                if (['any', 'project'].includes(platform) && length > 1) stop(`${name} takes ${platform === 'any' ? "any platform's files" : 'the project'} and says more beside it: in takes, ${platform} stands alone.`);
                onlyOf(name, `takes.${platform}`, terms, platform === 'project' ? ['needs'] : TERMS);
                checkNumbered(name, platform, terms);
                checkedNeeds(name, terms.needs);
            });
        }
    }
}


const startOf = (gives, packagers, platform) => [...new Set(packagers.flatMap((one) => takenBy(one, platform)).filter((form) => gives.includes(form)))];

// A store that takes any platform's files, or the project, is one place, and one that names platforms is one for each. Whatever goes to
// a place goes in one call, of however many outputs.
export const isOnePlace = ({ publisher: { takes } }) => Boolean(takes.any || takes.project);
export const placesOf = (plans) => Object.values(Object.groupBy(plans, ({ store, platform }) => (isOnePlace(store) ? store.name : `${store.name} ${platform}`)));
// The form every platform's file has there, or each platform's own, where only those go there.
const formsIn = ({ form }) => (form && typeof form === 'object' ? form : null);


export function planFor(group, store, { isAsking = false, without = [] } = {}) {
    const { output, platform, config, jobs } = group;
    const takes = store?.publisher.takes;
    const own = takes?.any && formsIn(takes.any);
    const terms = !store ? {} : own ? own[platform] && { ...takes.any, form: own[platform] } : takes[platform] ?? takes.any;
    if (!terms) return { why: titleOf(store) + ' does not take files for ' + platform };
    const { form, beside = [], needs = {}, arch } = terms;
    const gives = byPlatform(output.forms, platform);
    const found = packagersFor(config.extensions, gives, platform, {
        form: form && { form, by: titleOf(store) }, of: output.name, isFor: isFor(output), isAsking, without,
    });
    if (found.why) return { ...found, lacks: true };
    const packagers = group.buildType === 'debug' ? [] : found.packagers;
    if (store && !form && output.product && !packagers.length) {
        return { why: titleOf(store) + ' needs a packager for ' + output.name + ' on ' + platform, lacks: true };
    }
    const asIs = form ? [form, ...beside].filter(one => gives.includes(one)) : [];
    const forms = [...new Set([...startOf(gives, packagers, platform), ...asIs])];
    const chosen = jobs.filter(job => (!arch || arch.includes(job.arch)) && output.runsOn({ ...job, forms, given: output.given }));
    if (!chosen.length) return { why: output.name + ' cannot make ' + forms.join(', ') + ' for the selected machines' };
    return { ...group, jobs: chosen, store, form, beside, packagers, forms, terms: needs };
}

export function planStores(groups, stores, { command, names, configNames = [], explicit = {}, rollout }) {
    const selected = names ?? configNames;
    if (!selected.length) stop('name a store or set stores in crossbind.config.js.');
    const plans = [];
    const missed = [];
    for (const name of new Set(selected)) {
        const store = stores.find(item => item.name === name) ?? stop('no publisher named ' + name + '.');
        const { publisher } = store;
        if (!['upload', 'guide'].includes(command) && !publisher[command]) {
            if (names) stop(name + ' has no ' + command + ' step.');
            continue;
        }
        const whole = publisher.takes.project;
        const reasons = [];
        const here = [];
        if (whole) {
            const own = groups.filter(group => !group.output.product);
            if (own.length) here.push({ store, output: { name: 'project' }, config: own[0].config, groups: own, jobs: own.flatMap(group => group.jobs),
                platform: null, packagers: [], forms: [], terms: whole.needs ?? {} });
        } else for (const group of groups) {
            const plan = planFor(group, store);
            if (plan.why) {
                reasons.push(plan.why);
                if (plan.lacks) missed.push({ group, why: plan.why });
            } else here.push(plan);
        }
        if (!here.length && names) stop(name + ' has nothing to take. ' + reasons.join('. '));
        plans.push(...here);
    }
    if (!plans.length) stop('nothing goes to the selected stores.');
    for (const key of ['platform', 'output', 'arch']) {
        for (const word of explicit[key] ?? []) {
            if (!plans.some(plan => plan.jobs.some(job => job[key] === word))) stop(word + ' goes to none of the selected stores.');
        }
    }
    for (const { group, why } of missed) {
        if (plans.some(plan => plan.jobs.some(job => group.jobs.includes(job)))) continue;
        if (stores.some(other => configNames.includes(other.name) && (other.publisher.takes.project
            ? !group.output.product : !planFor(group, other, { isAsking: true }).why))) continue;
        console.warn('crossbind: ' + group.output.name + ' goes to no store for ' + group.platform + '. ' + why);
    }
    for (const plan of plans) {
        if (rollout !== undefined && !plan.store.publisher.canStage) stop(plan.store.name + ' cannot stage a rollout.');
        if (command !== 'upload') plan.packagers = [];
    }
    assertApart(plans);
    return placesOf(plans);
}

export function assertApart(plans) {
    for (const plan of plans) {
        const { output, platform, packagers, store, form } = plan;
        const rival = form && plans.find((one) => one.output.name !== output.name && one.platform === platform && one.store === store && one.buildType === plan.buildType);
        if (rival) stop(`${titleOf(store)} takes the ${form} of one output for ${platform}, and ${output.name} and ${rival.output.name} each make it: name one of them with -o.`);
        const other = plans.find((one) => one.output.name !== output.name && one.platform === platform && one.store === store && one.buildType === plan.buildType && one.packagers.some((each) => packagers.includes(each)));
        if (!other) continue;
        const one = packagers.find((each) => other.packagers.includes(each));
        stop(`${one.name} would pack ${output.name} and ${other.output.name} for ${platform} under one name, ${other.config.general.name}-…: name one of them with -o, or leave ${one.name} out with without, in crossbind.config.js.`);
    }
}


export const needsOf = ({ store, packagers, terms = {} }) => [
    ...Object.entries(terms).map(([fact, need]) => ({ fact, by: titleOf(store), ...need })),
    ...packagers.flatMap((one) => Object.entries(one.packager.needs ?? {}).map(([fact, need]) => ({ fact, by: one.name, ...need }))),
];
// The needs a build can meet, each as the value it is to have.
export function askedOf(needs) {
    const told = needs.filter((need) => 'is' in need || need.atLeast);
    return Object.fromEntries(Object.entries(Object.groupBy(told, ({ fact }) => fact)).map(([fact, all]) => {
        const exact = all.filter((need) => 'is' in need);
        const other = exact.find(({ is }) => is !== exact[0].is);
        if (other) stop(`${exact[0].by} and ${other.by} go together and cannot: one needs ${fact} to be ${exact[0].is}, the other ${other.is}.`);
        return [fact, exact.length ? exact[0].is : all.map(({ atLeast }) => atLeast).reduce((one, next) => (isLower(one, next) ? next : one))];
    }));
}
export const isMet = (fact, need) => ('is' in need ? (fact ?? false) === need.is : isThere(fact) && !(need.atLeast && isLower(fact, need.atLeast)));

const setInOf = ({ output, platform }, fact) => {
    const own = typeof output.product?.setIn === 'function' ? output.product.setIn({ platform }) : output.product?.setIn;
    return own?.[fact] ?? (OF_PACKAGE.includes(fact) ? `${fact} in package.json` : null);
};
export function told(plan, { fact, why }) {
    const has = plan.product[fact];
    const where = setInOf(plan, fact);
    if (isThere(has) && has !== false) return `crossbind: ${why}, and ${plan.output.name} has ${fact} ${JSON.stringify(has)}${where ? `: set ${where}` : ''}.`;
    return `crossbind: ${why}: set ${where ?? `its ${fact}`}.`;
}


export function numberGiven() {
    const given = process.env.CROSSBIND_BUILD_NUMBER;
    return given ? checkedNumber(Number(given), 'CROSSBIND_BUILD_NUMBER') : null;
}
export function checkedNumber(number, by) {
    if (number !== null && !(Number.isInteger(number) && number >= 1 && number <= MAX_NUMBER)) stop(`${by} gives ${JSON.stringify(number)}, which is no build number: a whole number from 1 to ${MAX_NUMBER}.`);
    return number;
}

export function versionsOf(place) {
    const versions = Object.entries(Object.groupBy(place, ({ product }) => product.version));
    if (versions.length < 2) return [];
    const isOfOne = new Set(place.map(({ output }) => output.name)).size === 1;
    const told = versions.map(([version, plans]) => `${version} for ${inWords([...new Set(plans.map(({ output, platform }) => (isOfOne ? platform : output.name)))], 'and')}`);
    return [`crossbind: ${titleOf(place[0].store)} takes all that goes there as one version, and here it is ${inWords(told, 'and')}: give them one, or name what goes with ${isOfOne ? '-p' : '-o'}.`];
}
