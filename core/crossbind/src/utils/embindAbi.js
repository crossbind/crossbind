import upath from 'upath';

// The flat C ABI through which a language's producer registers its bindings (assets/cpp-runtime/abi): crossbind's own,
// as a runtime ships its ABI, so its version is crossbind's. A version adds functions and changes none; a language names
// the one it was written for, which this crossbind speaks when it is no newer than its own.
export const EMBIND_ABI_VERSION = 1;
export const EMBIND_ABI_DIR = upath.join(import.meta.dirname, '..', 'assets', 'cpp-runtime', 'abi');

// The adapter of a module's host, which a link compiles once whichever of its languages speak the ABI: emscripten's
// embind in wasm, embind-jsi in a Node-API addon or an app.
export const embindAbiAdapter = (kind) => upath.join(EMBIND_ABI_DIR, 'adapters', `${kind === 'wasm' ? 'web' : 'jsi'}.cpp`);

export function assertSpoken(abi, where) {
    if (abi === undefined) return;
    if (!Number.isInteger(abi) || abi < 1) {
        throw new Error(`crossbind: ${where}'s language names abi, the version of crossbind's flat binding ABI it speaks, as 1 is.`);
    }
    if (abi > EMBIND_ABI_VERSION) {
        throw new Error(`crossbind: ${where}'s language speaks crossbind's flat binding ABI ${abi}; this crossbind speaks up to ${EMBIND_ABI_VERSION}: update crossbind.`);
    }
}
