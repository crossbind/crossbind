import { systemConfigPath } from '../utils/systemConfig.js';
import { extensionsBy } from '../utils/crossbindExtensions.js';
import { readSecret } from '../utils/keychain.js';

export const runners = extensionsBy('runner');

export const defaultRunner = [...runners.values()].find(item => item.runner.isDefault).name;
// Earlier config set saved the default runner even when changing a different setting.
// Only the bundled runners can identify an unambiguous name from that file.
const previousNames = new Map([['LOCAL', 'local']]);
for (const { runner, name } of runners.values()) {
    if (runner.previousName) previousNames.set(runner.previousName, name);
}
export const storedRunner = value => previousNames.get(value) ?? value;
export const runnerName = (config, env = process.env) => env.CROSSBIND_RUNNER || storedRunner(config?.system?.RUNNER) || defaultRunner;
export const isLocalRunner = (system, env) => runnerName({ system }, env) === 'local';

export function runnerOfProject(config, env = process.env) {
    const name = runnerName(config, env);
    const extension = config.extensions?.find(item => item.name === name) ?? runners.get(name);
    if (typeof extension?.runner !== 'function') {
        const source = env.CROSSBIND_RUNNER ? 'CROSSBIND_RUNNER' : systemConfigPath();
        const available = new Map(runners);
        for (const item of config.extensions ?? []) available.set(item.name, item);
        const names = [...available.values()].filter(item => typeof item.runner === 'function').map(item => item.name);
        throw new Error('crossbind: the runner ' + name + ' is invalid. Set ' + (env.CROSSBIND_RUNNER ? source : 'RUNNER in ' + source)
            + ' to one of ' + [...names, 'local'].sort().join(', ') + ' or list its extension.');
    }
    return extension;
}

export function readSettings(extension, system, env) {
    const settings = {};
    for (const [key, spec] of Object.entries(extension.settings ?? {})) {
        const variable = 'CROSSBIND_' + key;
        const value = env[variable] || (!spec.isSecret ? system?.[key] ?? spec.default : undefined);
        if (value != null) settings[key] = value;
    }
    for (const [name, locate] of Object.entries(extension.runner?.accounts ?? {})) {
        if (settings[name]) continue;
        const account = locate(key => settings[key]);
        if (account) settings[name] = readSecret(...account);
    }
    return settings;
}

export function runnerCommand(config, step, environment = process.env) {
    const extension = runnerOfProject(config, environment);
    const settings = readSettings(extension, config.system, environment);
    const env = Object.fromEntries(Object.entries(environment).filter(([key]) => !/^CROSSBIND_/i.test(key)));
    for (const [key, value] of Object.entries(settings)) if (value != null) env['CROSSBIND_' + key] = String(value);
    // A runner can serialize the entire step for its child. Keep settings off that command line.
    const input = Object.defineProperty({ ...step }, 'settings', { value: settings });
    if (step.cache && !extension.runner.supportsSccache) {
        throw new Error('crossbind: unset CROSSBIND_SCCACHE for RUNNER=' + extension.name + '.');
    }
    const command = extension.runner(input);
    if (!Array.isArray(command) || !command[0] || command.some(word => typeof word !== 'string')) {
        throw new Error('crossbind: ' + extension.name + ' must return a command as an array of strings.');
    }
    return { command, env };
}

export function execution(config, spec) {
    if (runnerName(config) === 'local') return 'LOCAL';
    const extension = runnerOfProject(config);
    if (spec?.host) return 'LOCAL';
    return extension.runner;
}
