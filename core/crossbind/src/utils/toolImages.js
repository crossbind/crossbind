import { createRequire } from 'node:module';

const table = createRequire(import.meta.url)('../assets/toolchain-digests.json');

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
    const pin = {
        name, image: `${mirror || digests.registry}/${name}`, index: entry.index, platforms: entry.platforms ?? {}, builtFor: digests.builtFor,
    };
    assertBuiltFor(pin);
    return pin;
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
