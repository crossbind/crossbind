import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { pullImage } from './pullDockerImage.js';

// A tool image holds one tool's files and nothing else, pinned beside the platform images. A build mounts it read-only
// into a step's container, at a root under /opt/crossbind/tools (`docker run --mount type=image`): Docker pulls it by
// its digest, as it pulls the platform images, and keeps it once, however many containers mount it.

const table = createRequire(import.meta.url)('../assets/toolchain-digests.json');
// The Engine that added `--mount type=image`.
export const MIN_ENGINE = 28;

const warned = new Set();
function warnOnce(message) {
    if (warned.has(message)) return;
    warned.add(message);
    console.warn(message);
}

// The tool the digest table pins under `name`, or the image of this machine's Docker CROSSBIND_TOOL_<NAME> names
// instead, as CROSSBIND_IMAGE_<ROLE> names a platform image; null where neither does. A registry mirror serves the same
// digest, as it does the platform images.
export function toolPin(name, digests = table) {
    const oldKey = `CROSSBIND_TOOL_${name.toUpperCase().replaceAll('-', '_')}`;
    const key = process.env[oldKey.replace('_TOOL_', '_IMAGE_')] ? oldKey.replace('_TOOL_', '_IMAGE_') : oldKey;
    const local = process.env[key];
    if (local) {
        warnOnce(`crossbind: mutable override - ${key} names ${local}, an image of this machine's Docker; the reproducibility guarantee is disabled.`);
        return { name, local };
    }
    const entry = digests.images?.[name];
    if (!entry?.index) return null;
    const mirror = process.env.CROSSBIND_REGISTRY_MIRROR?.replace(/\/+$/, '');
    return {
        name, image: `${mirror || digests.registry}/${name}`, index: entry.index, platforms: entry.platforms ?? {}, builtFor: digests.builtFor,
    };
}

const numbers = (version) => (String(version).match(/\d+/g) ?? []).map(Number);
function isOlder(version, than) {
    const [a, b] = [numbers(version), numbers(than)];
    const at = Array.from({ length: Math.max(a.length, b.length) }).findIndex((_, i) => (a[i] ?? 0) !== (b[i] ?? 0));
    return at !== -1 && (a[at] ?? 0) < (b[at] ?? 0);
}

// A tool image is built against the toolchains of the platform images it runs beside (Rust's wasm std against an
// emscripten): its table's builtFor names them, and crossbind's table the ones its images hold, both written from the
// run that published them. A build stops where they differ, naming which side to update.
function assertBuiltFor(pin) {
    const ours = table.toolchains;
    if (pin.local || !ours) return;
    const runs = `the extension that runs ${pin.name}`;
    if (!pin.builtFor) throw new Error(`crossbind: the ${pin.name} tool image names no toolchains it was built for: update ${runs}.`);
    Object.entries(pin.builtFor).forEach(([toolchain, version]) => {
        const held = ours[toolchain];
        const image = `crossbind: the ${pin.name} tool image was built for ${toolchain} ${version}`;
        if (held === undefined) throw new Error(`${image}, which crossbind's platform images do not name: update crossbind.`);
        if (held !== version) {
            throw new Error(`${image}, and crossbind's platform images hold ${held}: update ${isOlder(version, held) ? runs : 'crossbind'}.`);
        }
    });
}

// What a build pins of a tool, as a runner names its own: its index digest, or the local image.
export const toolRef = (pin) => pin.local ?? `${pin.image}@${pin.index}`;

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
    assertBuiltFor(pin);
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
