import fs from 'node:fs';
import path from 'node:path';
import { cratesOf } from '../languages/rust/marks.js';
import services from '../languages/rust/services.js';

// Rust's toolchain as a tool image for each platform image (tooling/docker/rust.Dockerfile): rustc and cargo with that
// platform's std, the web one with the wasm sysroots, all over one toolchain layer, which Docker downloads and keeps
// once. Until the digest table pins them, the platform images carry Rust themselves.
export const RUST_TOOL_ROOT = '/opt/crossbind/tools/rust/rust';
export const RUST_TOOL_BIN = `${RUST_TOOL_ROOT}/toolchain/bin`;
export const RUST_TOOL_SYSROOT = `${RUST_TOOL_ROOT}/sysroot/current`;
// Where the tool keeps its standard library's notice and the texts of the licenses it names.
export const RUST_TOOL_NOTICES = '/toolchain/share/doc/rust';

// An Android app's cargo runs in the android image's tool.
const toolNameOf = (role) => `rust-${role === 'android-app' ? 'android' : role}`;

export const rustTool = (role) => services().toolPin(toolNameOf(role));
export const rustToolImage = (role, image) => services().toolImage(rustTool(role), image);

// Rust's tool as the list of a build's tools (buildTools.js) holds it; `rust` is the name --without takes.
export function rustBuildTool(role) {
    const pin = rustTool(role);
    return pin && {
        name: 'rust', pin, root: RUST_TOOL_ROOT, bins: [RUST_TOOL_BIN], isNeededBy: projectHasRust,
    };
}

export const rustToolRunArgs = (role, image) => services().toolsRunArgs([rustBuildTool(role)], image);

// Rust's notices, out of the tool image a container of `image` mounts, in a folder of this machine.
const notices = new Map();
export function rustToolNotices(role, image) {
    const ref = rustToolImage(role, image);
    if (!notices.has(ref)) notices.set(ref, services().copyToolFolder(ref, RUST_TOOL_NOTICES));
    return notices.get(ref);
}

const hasRustFile = (dir) => fs.existsSync(dir) && fs.readdirSync(dir, { withFileTypes: true }).some((entry) => {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') return false;
    return entry.isDirectory() ? hasRustFile(path.join(dir, entry.name)) : entry.name.endsWith('.rs');
});

// A project with Rust of its own: a cargo package, a cargo dependency or crate import, or a .rs file in its native code.
export function projectHasRust(config) {
    return config.export?.type === 'cargo'
        || Object.keys(cratesOf(config)).length > 0
        || (config.allDependencies ?? []).some((dependency) => dependency.export?.type === 'cargo')
        || (config.paths?.native ?? []).some(hasRustFile);
}
