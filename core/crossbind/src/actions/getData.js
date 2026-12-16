import upath from 'upath';
import { projectOf } from '../state/loadConfig.js';
import fs from 'node:fs';
import state from '../state/index.js';
import { getFilteredTargetSpec, getBuildTargets } from './target.js';

const listField = field => ['passEnv', 'compileFlags', 'linkFlags'].includes(field);

function getRecursiveData(obj, config, dependency, field, target) {
    // An app may list a port's wasm, Android and iOS packages together. One with no prebuilt for the target
    // drops out of the link, and its data stays out with it.
    const skipsTarget = ['data', 'passEnv'].includes(field) && dependency !== config && dependency.functions?.isEnabled && !dependency.functions.isEnabled(target);
    const entryArray = skipsTarget ? [] : getFilteredTargetSpec(dependency?.targetSpecs, target).map(s => s[field]);
    if (listField(field)) obj.push(...entryArray.filter(Boolean).flat());
    const entries = listField(field) ? {} : Object.assign({}, ...entryArray);
    Object.entries(entries).forEach(([dKey, value]) => {
        if (field === 'data') {
            let key;
            if (dependency === config && !config.library && projectOf(config)) {
                key = upath.resolve(config.paths.project, dKey);
            } else if (fs.existsSync(`${dependency.paths.output}/prebuilt/${target.path}`)) {
                key = `${dependency.paths.output}/prebuilt/${target.path}/${dKey}`;
            } else {
                const releaseTarget = getBuildTargets({
                    platform: [target.platform], arch: [target.arch], runtime: [target.runtime],
                    output: [target.output], buildType: ['release']
                })?.[0];
                if (releaseTarget) {
                    key = `${dependency.paths.output}/prebuilt/${releaseTarget.path}/${dKey}`;
                } else {
                    throw new Error('Data not found');
                }
            }
            obj[key] = value;
        } else {
            if (typeof value === 'object' && Array.isArray(value)) {
                obj[dKey] = [...(obj[dKey] || []), ...value];
            } else if (typeof value === 'object') {
                obj[dKey] = { ...(obj[dKey] || {}), ...value };
            } else if (!Object.hasOwn(obj, dKey)) {
                // The app comes before its dependencies and a package before its own, so the nearest value stays.
                obj[dKey] = value;
            }
        }
    });

    dependency.dependencies.forEach((dep) => {
        getRecursiveData(obj, config, dep, field, target);
    });
}

export default function getData(field, target) {
    const output = listField(field) ? [] : {};
    getRecursiveData(output, state.config, state.config, field, target);

    return output;
}
