import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pullImage } from './pull.js';

export const MIN_ENGINE = 28;

// What a build pins of a tool, as a runner names its own: its index digest, or the local image.
const toolRef = (pin) => pin.local ?? `${pin.image}@${pin.index}`;

// What a build reads of a platform image once: its architecture, which the tool's has to be, and its PATH, which the
// tool's bins go before.
const facts = new Map();
export function imageFacts(image) {
    if (!facts.has(image)) {
        const out = execFileSync('docker', ['image', 'inspect', '--format', '{{.Architecture}}|{{json .Config.Env}}', image], { encoding: 'utf8' });
        const [arch, env] = out.trim().split(/\|(.*)/s);
        const entry = JSON.parse(env).find((variable) => variable.startsWith('PATH='));
        facts.set(image, { arch, path: entry ? entry.slice('PATH='.length) : '/usr/local/bin:/usr/bin:/bin' });
    }
    return facts.get(image);
}

let isEngineChecked = false;
function assertEngine() {
    if (isEngineChecked) return;
    const version = execFileSync('docker', ['version', '--format', '{{.Server.Version}}'], { encoding: 'utf8' }).trim();
    if (!(Number.parseInt(version, 10) >= MIN_ENGINE)) {
        throw new Error(`crossbind: a build mounts its tool images, which takes Docker Engine ${MIN_ENGINE} or later, and this Docker is ${version}: update Docker.`);
    }
    isEngineChecked = true;
}

// The image a container of `image` mounts: the tool's build for that image's architecture, pulled once.
const refs = new Map();
export function toolImage(pin, image) {
    const { arch } = imageFacts(image);
    const key = `${toolRef(pin)} ${arch}`;
    if (!refs.has(key)) {
        assertEngine();
        if (pin.local) {
            refs.set(key, pin.local);
        } else {
            const leaf = pin.platforms[`linux/${arch}`];
            if (!leaf) throw new Error(`crossbind: the digest table pins no ${pin.name} tool for linux/${arch}.`);
            const ref = `${pin.image}@${leaf}`;
            pullImage(ref);
            refs.set(key, ref);
        }
    }
    return refs.get(key);
}

// docker run's arguments for tools ({ pin, root, bins }) in a container of `image`: each image read-only at its root,
// all their bins before the image's PATH.
export function toolsRunArgs(tools, image) {
    if (tools.length === 0) return [];
    return [
        ...tools.flatMap((tool) => ['--mount', `type=image,source=${toolImage(tool.pin, image)},target=${tool.root}`]),
        '-e', `PATH=${[...tools.flatMap((tool) => tool.bins), imageFacts(image).path].join(':')}`,
    ];
}

// A folder of a tool image's files, copied into a folder of this machine that goes when the process ends.
export function copyToolFolder(ref, folder) {
    const dest = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-tool-'));
    process.once('exit', () => fs.rmSync(dest, { recursive: true, force: true }));
    const container = execFileSync('docker', ['create', ref, '/none'], { encoding: 'utf8' }).trim();
    try {
        execFileSync('docker', ['cp', `${container}:${folder}/.`, dest], { stdio: 'ignore' });
    } finally {
        spawnSync('docker', ['rm', container], { stdio: 'ignore' });
    }
    return dest;
}
