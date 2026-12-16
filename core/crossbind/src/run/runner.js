import { extensionsBy } from '../utils/crossbindExtensions.js';
import { readSecret } from '../utils/keychain.js';

export const runners = extensionsBy('runner');

export const defaultRunner = [...runners.values()].find(item => item.runner.isDefault).name;
export const runnerName = (config, env = process.env) => env.CROSSBIND_RUNNER || config?.system?.RUNNER || defaultRunner;
export const isLocalRunner = (system, env) => runnerName({ system }, env) === 'local';

export function runnerOfProject(config, env) {
    const name = runnerName(config, env);
    const extension = config.extensions?.find(item => item.name === name) ?? runners.get(name);
    if (typeof extension?.runner !== 'function') throw new Error('crossbind: the runner ' + name + ' is invalid. Check CROSSBIND_RUNNER or list its extension.');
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
    return extension.runner.execution ?? 'EXTENSION';
}
