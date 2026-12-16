import { withRecipeSources } from './recipe.js';
import { archiveOf, ask, programTools } from '../config/library.js';
import fs from 'node:fs';
import { getBuildTargets } from './target.js';
import state from '../state/index.js';
import buildLib from './buildLib.js';
import { copyBundledLicenses } from '../utils/bundledLicenses.js';

export default async function buildExternal(targetParams, options = {}) {
    const { library, paths, general } = state.config;
    const targets = [...new Map(getBuildTargets(targetParams).map(target => [target.path, target])).values()];
    return withRecipeSources(state.config, targets, async (plans) => {
        buildLib(targetParams, { ...options, plans });
        for (const target of targets) {
            const context = archiveOf(state.config, target);
            const tools = programTools(library, context);
            for (const [name, tool] of Object.entries(tools)) {
                if (tool.kind !== 'binary') continue;
                const file = context.dir + '/bin/' + name + (context.platform === 'windows' ? '.exe' : '');
                if (!fs.existsSync(file)) throw new Error(`crossbind: ${general.name} did not build ${file}.`);
            }
            const bundled = ask(library.bundled, context);
            if (bundled) copyBundledLicenses(bundled, plans.get(target.path).source, paths.output);
        }
    });
}
