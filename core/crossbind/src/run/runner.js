import { createHash } from 'node:crypto';
import { homedir } from 'node:os';
import path from 'node:path';
import docker from '@crossbind/extension-docker';
import dockerExec from '@crossbind/extension-docker-exec';
import remote from '@crossbind/extension-remote';
import cloud from '@crossbind/extension-cloud';
import { cloudCredentials, cloudUrl } from '../utils/cloudAccount.js';
import { readSecret } from '../utils/keychain.js';

export const runners = new Map([docker, dockerExec, remote, cloud].map(factory => {
    const extension = factory();
    return [extension.name, extension];
}));

export const remoteService = { service: 'crossbind remote' };
// A change of address or a change of order cannot give a token to another machine.
export const remoteKey = urls => path.join(homedir(), '.crossbind', 'remote-' + createHash('sha256').update(urls).digest('hex'));
export const runnerName = (config, env = process.env) => {
    const name = env.CROSSBIND_RUNNER || config?.system?.RUNNER || 'docker';
    return { LOCAL: 'local', DOCKER_RUN: 'docker', DOCKER_EXEC: 'docker-exec', REMOTE: 'remote' }[name] ?? name;
};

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
        const value = env[variable] ?? (!spec.isSecret ? system?.[key] ?? spec.default : undefined);
        if (value != null) settings[key] = value;
    }
    if (extension === runners.get('cloud')) {
        settings.CLOUD_URL = cloudUrl(system, env);
        settings.CLOUD_TOKEN ||= cloudCredentials(settings.CLOUD_URL)?.token;
    }
    if (extension === runners.get('remote') && settings.REMOTE_URL && !settings.REMOTE_TOKEN) {
        settings.REMOTE_TOKEN = readSecret(remoteKey(settings.REMOTE_URL), remoteService);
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

// The old runner choices stay available to projects still on the old config until their migration.
export function usesRunner(config) {
    const name = process.env.CROSSBIND_RUNNER || config?.system?.RUNNER;
    return Boolean(config?.channels || (name && name === name.toLowerCase()));
}

export function execution(config, spec) {
    if (runnerName(config) === 'local') return 'LOCAL';
    const extension = runnerOfProject(config);
    if (spec?.host) return 'LOCAL';
    if (extension === runners.get('docker')) return 'DOCKER_RUN';
    if (extension === runners.get('docker-exec')) return 'DOCKER_EXEC';
    if (extension === runners.get('remote') || extension === runners.get('cloud')) return 'REMOTE';
    return 'EXTENSION';
}
