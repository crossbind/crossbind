import { withRecipeSources } from './recipe.js';
import { archiveOf, ask, programTools } from '../config/library.js';
import fs from 'node:fs';
import { getBuildTargets } from './target.js';
import buildLib, { isArchiveFresh } from './buildLib.js';
import { copyBundledLicenses, hasBundledLicenses } from '../utils/bundledLicenses.js';

export default async function buildExternal(config, targetParams, options = {}) {
    const { library, paths, general } = config;
    const targets = [...new Map(getBuildTargets(config, targetParams).map(target => [target.path, target])).values()];
    const bundledFor = target => ask(library.bundled, archiveOf(config, target));
    const needsSource = (target, plan) => !isArchiveFresh(config, target, plan) || !hasBundledLicenses(bundledFor(target), paths.output);
    return withRecipeSources(config, targets, async (plans) => {
        buildLib(config, targetParams, { ...options, plans });
        for (const target of targets) {
            const context = archiveOf(config, target);
            const tools = programTools(library, context);
            for (const [name, tool] of Object.entries(tools)) {
                if (tool.kind !== 'binary') continue;
                const file = context.dir + '/bin/' + name + (context.machine.executableSuffix ?? '');
                if (!fs.existsSync(file)) throw new Error(`crossbind: ${general.name} did not build ${file}.`);
            }
            const bundled = bundledFor(target);
            const { source } = plans.get(target.path);
            if (bundled && fs.existsSync(source)) copyBundledLicenses(bundled, source, paths.output);
        }
    }, needsSource);
}
