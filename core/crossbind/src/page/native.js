import fs from 'node:fs';
import { packageManagerOf } from '../actions/addExtension.js';
import buildDependencies from '../actions/buildDependencies.js';
import { createBridges } from '../actions/nativeBridges.js';
import { linkGlue } from '../integration/glue.js';
import { webTargets } from '../integration/pageTargets.js';
import findFiles from '../kit/findFiles.js';
import { languageFileEndings, languageHeaders } from '../utils/languages.js';

// A dependency's packages share its name, as a port's of each platform do; one of them serves the web build's target,
// or none does. A cargo dependency builds for the target as the build needs it.
export function unavailable(config, target) {
    if (!target) return [];
    const families = new Map();
    for (const dependency of config.allDependencies ?? []) {
        if (dependency === config || dependency.export?.type !== 'cmake') continue;
        families.set(dependency.general.name, [...(families.get(dependency.general.name) ?? []), dependency]);
    }
    return [...families.values()]
        .filter((family) => !family.some((dependency) => dependency.functions?.isEnabled?.(target) !== false))
        .map(family => family.map(dependency => dependency.package?.name ?? dependency.general.name));
}

const nativeFiles = (config) => {
    const { paths, ext } = config;
    const pattern = `**/*.{${[...ext.source, ...languageFileEndings()].join(',')}}`;
    return [...new Set([...paths.native, ...languageHeaders(config).dirs])].filter((dir) => fs.existsSync(dir)).flatMap((dir) => findFiles(pattern, { cwd: dir }));
};

// The same inputs and native link as the first request to the page's development server.
export function pageNative(config) {
    const targets = webTargets(config);
    const target = targets?.debug;
    return {
        target,
        unavailable: unavailable(config, target),
        extensions: config.extensions,
        manager: packageManagerOf(config.paths.project, process.env.npm_config_user_agent),
        sources: () => nativeFiles(config),
        async build() {
            const { params, release } = targets;
            await buildDependencies(config, { targetParams: { ...params, buildType: [target.buildType] } });
            await linkGlue(config, target, createBridges(release).map(({ bridge }) => bridge));
        },
    };
}
