import fs from 'node:fs';
import upath from 'upath';
import { createRequire } from 'node:module';
import { askHidden, askLine, askYesNo, hasTerminal } from '../utils/ask.js';
import open from '../utils/openUrl.js';
import { callOption, withCallOption } from '../utils/configWriter.js';
import { configFileOf } from '../utils/configFile.js';

export const stop = text => { throw new Error('crossbind: ' + text); };
export function isInside(root, file) {
    const relative = upath.relative(root, file);
    return relative !== '..' && !relative.startsWith('../') && !upath.isAbsolute(relative);
}

export const prompt = typed => hasTerminal() ? {
    ask: (question) => askLine(question),
    askYesNo: (question) => askYesNo(question),
    async askHidden(question) {
        const value = await askHidden(question);
        typed.add(value);
        return value;
    },
    open,
} : null;

// The module the config calls an extension from: the one of its imports that is in the extension's folder.
function moduleOf({ root }, configFile) {
    const resolve = createRequire(configFile);
    const isOfIt = (specifier) => {
        try {
            return isInside(fs.realpathSync(root), fs.realpathSync(resolve.resolve(specifier)));
        } catch {
            return false;
        }
    };
    const imports = [...fs.readFileSync(configFile, 'utf8').matchAll(/^import .* from ['"](.+)['"];?$/gm)].map(([, specifier]) => specifier);
    return root ? imports.find(isOfIt) : undefined;
}
// Writes an extension's options into its own call in the config, after a yes, and says whether the config has them now. Where it has
// not, it says what to write there.
export async function writeOptions(extension, options, terminal, project) {
    const configFile = configFileOf(project);
    const file = upath.basename(configFile);
    const shown = Object.entries(options).map(([key, value]) => callOption(extension.name, [key], value));
    if (!terminal || !await terminal.askYesNo(`Write ${shown.join(' and ')} into ${file}? [Y/n] `)) {
        console.log(`crossbind: write ${shown.join(' and ')} into ${file}.`);
        return false;
    }
    const specifier = moduleOf(extension, configFile);
    const changed = specifier && Object.entries(options).reduce((source, [key, value]) => source && withCallOption(source, specifier, [key], value), fs.readFileSync(configFile, 'utf8'));
    if (!changed) {
        console.warn(`crossbind: ${file} could not be changed safely: write ${shown.join(' and ')} there.`);
        return false;
    }
    fs.writeFileSync(configFile, changed);
    return true;
}
