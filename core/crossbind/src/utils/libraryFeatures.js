import { current, defaultsOf } from '../config/extension.js';
import logger from './logger.js';
import { declarationOf } from './packageSourceImport.js';
import {
    checkedFeatureDefinitions, inWords, resolveGraph, walkGraph,
} from './extensionGraph.js';

// A library's features (decision 13): optional parts, each bringing what it needs and the params it builds with. Asked
// as its prebuilt is built, they change nothing; otherwise the library builds from source in the project.

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const switchesOf = (features) => (Array.isArray(features) ? Object.fromEntries(features.map((name) => [name, true])) : features);

// What the graph asks of a library, in the order asked: a feature one asks on is on, said where another turns it off.
function askedOf(name, nodes) {
    const asked = new Map();
    nodes.filter(({ descriptor }) => descriptor.name === name && descriptor.options?.features).forEach(({ descriptor, via }) => {
        Object.entries(switchesOf(descriptor.options.features)).forEach(([feature, isOn]) => {
            const { on = [], off = [] } = asked.get(feature) ?? {};
            asked.set(feature, isOn ? { on: [...on, via], off } : { on, off: [...off, via] });
        });
    });
    const notices = [...asked].filter(([, { on, off }]) => on.length > 0 && off.length > 0)
        .map(([feature, { on }]) => `crossbind: ${name}: ${feature} stays on: ${inWords([...new Set(on)])} asks for it.`);
    return { asked: [...asked].map(([feature, { on }]) => ({ feature, isOn: on.length > 0 })), notices };
}

// The features crossbind.config.js defines for a library in its overrides, which win over the library's own.
function rootDefinitions(overrides, name) {
    const defined = isObject(overrides) && isObject(overrides[name]) ? overrides[name].features : undefined;
    if (defined === undefined) return {};
    checkedFeatureDefinitions(defined, `crossbind.config.js's overrides.${name}.features`, { hasDefaults: false });
    return defined;
}

// Each feature asked otherwise than the library's prebuilt is built, with its definition.
function changesOf(library, nodes, overrides) {
    const { default: defaults = [], ...own } = library.features ?? {};
    const rooted = rootDefinitions(overrides, library.name);
    const definitions = { ...own, ...rooted };
    const { asked, notices } = askedOf(library.name, nodes);
    const changes = asked.flatMap(({ feature, isOn }) => {
        const def = definitions[feature];
        if (!def) {
            const has = Object.keys(definitions).length > 0 ? `it has ${inWords(Object.keys(definitions))}` : 'it defines none';
            throw new Error(`crossbind: ${library.name} has no feature ${feature}: ${has}. Define it in crossbind.config.js as overrides.${library.name}.features.${feature}.`);
        }
        if (defaults.includes(feature) === isOn) return [];
        if (!isOn && !def.getOffBuildParams) {
            const owner = Object.hasOwn(rooted, feature) ? 'crossbind.config.js' : library.name;
            throw new Error(`crossbind: ${library.name}: ${feature} off: ${owner}'s ${feature} gives no getOffBuildParams, the params that build ${library.name} without it.`);
        }
        return [{ feature, isOn, def }];
    });
    const rootNotices = asked.filter(({ feature }) => Object.hasOwn(rooted, feature)).map(({ feature }) => (Object.hasOwn(own, feature)
        ? `crossbind: ${library.name}: ${feature} as crossbind.config.js defines it, over ${library.name}'s own: once ${library.name}'s does what you need, overrides.${library.name}.features.${feature} can go.`
        : `crossbind: ${library.name}: ${feature} is crossbind.config.js's own feature, not ${library.name}'s.`));
    return { changes, notices: [...notices, ...rootNotices] };
}

// What the features a library turns on bring, as nodes of the graph from the library's own folder.
function broughtNodes(library, changes, nodes, projectDir) {
    const fromDir = nodes.find(({ descriptor }) => descriptor === library)?.pkg?.dir ?? projectDir;
    return changes.filter(({ isOn, def }) => isOn && def.extensions).flatMap(({ feature, def }) => {
        const brought = def.extensions();
        if (!Array.isArray(brought)) throw new Error(`crossbind: ${library.name}'s ${feature} extensions returns no list of extensions.`);
        return brought.map((descriptor) => ({
            descriptor, isRoot: false, via: `${library.name}'s ${feature}`, where: undefined, trail: [library.name], fromDir,
        }));
    });
}

const changedLibraries = (resolved, nodes, overrides) => resolved.filter((descriptor) => descriptor.library && !current(descriptor))
    .map((library) => ({ library, ...changesOf(library, nodes, overrides) }));

// One library comes from one source: a package a feature declares to a source that the graph links as a library stops.
function assertOneSource(brought, resolved) {
    const libraries = new Set(resolved.filter(({ library }) => library).map(({ name }) => name));
    brought.forEach(({ descriptor, via }) => {
        const twice = Object.keys(descriptor.packages ?? {}).find((name) => libraries.has(name));
        if (twice === undefined) return;
        throw new Error(`crossbind: ${via} brings ${twice} from ${declarationOf(descriptor.name)}, and the graph links the library ${twice}: one library comes from one source. Leave out one of them.`);
    });
}

// The graph with what its libraries' features bring, walked again until no feature brings more.
export async function featuredGraph(listed, projectDir, overrides, { platform, without } = {}) {
    const switches = new Map();
    const seen = new Set();
    let extra = [];
    for (;;) {
        const omitted = new Set();
        const nodes = await walkGraph(listed, projectDir, extra, { platform, switches, without, omitted, overrides });
        const resolved = resolveGraph(nodes);
        // A later path can ask for a different feature. Revisit the children
        // with the combined request before taking any declarations from them.
        let revisit = false;
        for (const library of resolved.filter(d => d.library && current(d))) {
            const defaults = defaultsOf(library, platform);
            const { asked } = askedOf(library.name, nodes);
            const values = { ...defaults };
            for (const { feature, isOn } of asked) {
                if (!Object.hasOwn(defaults, feature)) throw new Error(`crossbind: ${library.name} has no feature ${feature}.`);
                values[feature] = isOn;
            }
            if (JSON.stringify(switches.get(library.name) ?? defaults) !== JSON.stringify(values)) revisit = true;
            switches.set(library.name, values);
        }
        if (revisit) {
            const key = JSON.stringify([...switches]);
            if (seen.has(key)) throw new Error('crossbind: the extensions keep changing one another’s features.');
            seen.add(key);
            continue;
        }
        const changed = changedLibraries(resolved, nodes, overrides);
        const brought = changed.flatMap(({ library, changes }) => broughtNodes(library, changes, nodes, projectDir));
        if (brought.length === extra.length) {
            assertOneSource(brought, resolved);
            changed.flatMap(({ notices }) => notices).forEach((line) => logger.info(line));
            return { nodes, resolved, omitted, switches, changed: changed.filter(({ changes }) => changes.length > 0) };
        }
        extra = brought;
    }
}

// Each changed library's build from source, as an override of its recipe: its own params, then each feature's. What
// the features bring is in it, so that another version of one builds it again.
export function featureBuilds(changed, nodes, declared) {
    return Object.fromEntries(changed.map(({ library, changes }) => {
        const params = changes.map(({ isOn, def }) => (isOn ? def.getBuildParams : def.getOffBuildParams)).filter(Boolean);
        const sources = [...new Set(nodes.filter(({ via, descriptor }) => descriptor.packages && changes.some(({ feature }) => via === `${library.name}'s ${feature}`))
            .map(({ descriptor }) => descriptor.name))];
        logger.info(`crossbind: ${library.name}: ${inWords(changes.map(({ feature, isOn }) => `${feature} ${isOn ? 'on' : 'off'}`))}, which its prebuilt is not built with: it is built from source in this project.`);
        return [library.name, {
            features: Object.fromEntries(changes.map(({ feature, isOn }) => [feature, isOn])),
            declared: Object.fromEntries(sources.map((name) => [name, declared[name]])),
            featureParams: params,
            getBuildParams: (base, target, depPaths, ...rest) => [...base(target, depPaths, ...rest), ...params.flatMap((param) => param(target, depPaths))],
        }];
    }));
}
