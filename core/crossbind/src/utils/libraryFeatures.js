import { defaultsOf } from '../config/extension.js';
import logger from './logger.js';
import { declarationOf } from './packageSourceImport.js';
import { ONE_SOURCE } from '../config/linkSources.js';
import {
    inWords, resolveGraph, walkGraph,
} from './extensionGraph.js';

// A library's features (decision 13): optional parts, each bringing what it needs and the params it builds with. Asked
// as its prebuilt is built, they change nothing; otherwise the library builds from source in the project.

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

// Check the project's packages and the ones brought by dependencies and features against every linked library.
function assertOneSource(brought, resolved) {
    const libraries = new Set(resolved.filter(({ library }) => library).map(({ name }) => name));
    brought.forEach(({ descriptor, via }) => {
        const twice = Object.keys(descriptor.packages ?? {}).find((name) => libraries.has(name));
        if (twice === undefined) return;
        const { trail } = brought.find(node => node.descriptor.name === twice);
        const route = [...trail, twice].join(' → ');
        throw new Error(`crossbind: ${via} brings ${twice} from ${declarationOf(descriptor.name)}, and the graph links ${route}: ${ONE_SOURCE}`);
    });
}

// The graph with what its libraries' features bring, walked again until no feature brings more.
export async function featuredGraph(listed, projectDir, overrides, { platform, without } = {}) {
    const switches = new Map();
    const seen = new Set();
    for (;;) {
        const omitted = new Map();
        const nodes = await walkGraph(listed, projectDir, { platform, switches, without, omitted, overrides });
        const resolved = resolveGraph(nodes);
        // A later path can ask for a different feature. Revisit the children
        // with the combined request before taking any declarations from them.
        const notices = [];
        let revisit = false;
        for (const library of resolved.filter(d => d.library)) {
            const defaults = defaultsOf(library, platform);
            const { asked, notices: conflicts } = askedOf(library.name, nodes);
            notices.push(...conflicts);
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
        assertOneSource(nodes, resolved);
        notices.forEach(line => logger.info(line));
        return { nodes, resolved, omitted, switches };
    }
}
