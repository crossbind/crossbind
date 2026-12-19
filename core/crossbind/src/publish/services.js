import fs from 'node:fs';
import upath from 'upath';
import { spawnSync } from 'node:child_process';
import { parameters } from '../run/step.js';
import { getDockerImage } from '../utils/pullDockerImage.js';
import { imageFor } from '../config/platforms.js';
import { destination } from '../build/files.js';
import { stop, writeOptions } from './terminal.js';

export function workAt(config, ...names) {
    const dir = destination(config.paths.build, ['distribution', ...names].join('/'));
    fs.mkdirSync(dir, { recursive: true });
    return dir;
}

export function services(config, machine, work, target) {
    const { paths, general, package: manifest } = config;
    const project = { name: general.name, root: paths.project, workspace: paths.base, version: manifest?.version, packageName: manifest?.name };
    function run(argv, options = {}) {
        if (!Array.isArray(argv) || !argv[0] || !argv.every(arg => typeof arg === 'string')) stop('run needs a program and its arguments.');
        const { in: cwd = work, env = {}, secrets = {}, isRead } = options;
        const image = options.image === undefined ? target && imageFor(config, target) : options.image;
        const spec = { encoding: 'utf8', stdio: isRead ? ['ignore', 'pipe', 'pipe'] : 'inherit' };
        const [file, args, exec] = image ? parameters(config, target, {
            ...options, cwd, argv, env, secrets: Object.keys(secrets),
            image: image.includes('/') ? image : getDockerImage(image, options.architecture),
        }, spec) : [argv[0], argv.slice(1), { ...spec, cwd, env: { ...process.env, ...env } }];
        const result = spawnSync(file, args, { ...exec, env: { ...exec.env, ...secrets } });
        if (result.error || result.status !== 0) stop(upath.basename(file) + ' failed (' + (result.error?.code ?? result.signal ?? result.status) + ').');
        return result.stdout;
    }
    return { project, work, run, log: console.log, warn: console.warn, settings: machine.settings, terminal: machine.terminal };
}

export async function keep(machine, extension, { settings = {}, options = {} }, { project, work }) {
    const missed = await machine.saveSettings(settings, { madeIn: work });
    if (missed.length) console.warn('crossbind: no keychain, using ' + missed.join(', ') + ' for this run alone.');
    if (!Object.keys(options).length) return false;
    return writeOptions(extension, options, machine.terminal, project.root);
}
