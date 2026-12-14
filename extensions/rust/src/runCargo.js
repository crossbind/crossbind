import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { cacheDir } from 'crossbind/kit';
import services from './services.js';
import { copyHostRustNotice, copyToolRustNotice, linkedCrates, writeRustLicenses } from './rustLicenses.js';
import { rustBuildTool, rustTool, rustToolNotices } from './rustTool.js';

// Every cargo invocation crossbind makes goes through here.
//
// Cargo takes flags from three channels: the process environment, $CARGO_HOME/config.toml, and any
// .cargo/config.toml found by walking up from the CURRENT WORKING DIRECTORY. The last one is the
// dangerous leg - a file above the crate can hand rustc a different compiler, extra codegen flags
// or -Z unstable features, and cargo discovers it purely from cwd. So: rustflags are injected
// through the process environment (which wins over both config channels), and the config legs are
// closed by running from a neutral directory with a crossbind-owned CARGO_HOME.
//
// Where it runs follows the runner. A containerized build runs cargo in the image that carries the
// pinned toolchain, so a project needs Docker and Node and no host Rust. The registry cache is
// bind-mounted rather than kept in a named volume, which keeps it shared across projects, visible
// from the host, and addressable - bridge generation reads crate sources out of it.

// Cargo splits this variable on 0x1F, one argv per flag - never a space.
const RUSTFLAGS_SEPARATOR = String.fromCharCode(0x1f);

// The environment is rebuilt from nothing and only these survive, so a variable that can redirect
// the compiler - RUSTC_WRAPPER, CARGO_BUILD_RUSTC, CARGO_TARGET_<TRIPLE>_LINKER, RUSTFLAGS,
// RUSTUP_TOOLCHAIN, RUSTC_BOOTSTRAP - cannot reach cargo from the caller's environment.
const ALLOWED_ENV = [
    /^PATH$/,
    /^HOME$/,
    /^USER$/,
    /^LOGNAME$/,
    /^SHELL$/,
    /^TERM$/,
    /^TMPDIR$/,
    /^TEMP$/,
    /^TMP$/,
    /^LANG$/,
    /^LC_[A-Z_]+$/,
    /^RUSTUP_HOME$/,
    /^SSH_AUTH_SOCK$/, // git dependencies over ssh
    /^CARGO_NET_/,
    /^CARGO_REGISTRIES_/, // offline/vendored builds and private registries
    /^(HTTP|HTTPS|ALL|NO)_PROXY$/i,
    /^SYSTEMROOT$/i,
    /^WINDIR$/i,
    /^USERPROFILE$/i,
    /^PROGRAMDATA$/i, // windows cannot spawn without these
];

// Recent cargo applies config.toml only, but the extensionless name is still read by older
// versions - both are checked so a behaviour change between versions cannot open the gap.
const CONFIG_NAMES = ['config.toml', 'config'];

// Where the image puts CARGO_HOME (base.Dockerfile), and a directory outside any project so
// cargo's upward config search finds nothing.
export const CONTAINER_CARGO_HOME = '/var/cache/crossbind/cargo';
const CONTAINER_CWD = '/tmp/crossbind-cargo';
// What the host reads out of the registry a remote runner keeps: crate sources, for bridge generation, one
// folder per crate version or git revision.
const REMOTE_CARGO_HOME_OUTPUTS = ['registry/src/*/*', 'git/checkouts/*/*'];

// The crate a cargo call names travels whole, with every crate its `path =` dependencies reach (embind-rs,
// the generated bridges); their target folders stay on a remote runner. A `path` naming a file ([lib]
// path) holds no Cargo.toml and is skipped.
function crateFolders(args) {
    const at = args.indexOf('--manifest-path');
    if (at === -1) return [];
    const folders = new Set();
    const visit = (dir) => {
        const manifest = path.join(dir, 'Cargo.toml');
        if (folders.has(dir) || !fs.existsSync(manifest)) return;
        folders.add(dir);
        for (const [, rel] of fs.readFileSync(manifest, 'utf8').matchAll(/\bpath\s*=\s*"([^"]+)"/g)) visit(path.resolve(dir, rel));
    };
    visit(path.dirname(path.resolve(args[at + 1])));
    return [...folders];
}

// Crossbind-owned and machine-wide: $CARGO_HOME/config.toml is one of the discovery legs, so the
// registry cache lives somewhere we can assert is clean instead of in the user's ~/.cargo. It is
// also the directory bind-mounted into the container, which is why it must not sit inside a
// project - `pnpm run clear` would otherwise throw away every downloaded crate.
export function cargoHome() {
    return cacheDir('cargo');
}

// The inverse of the two bind mounts. cargo reports paths as the container sees them, and the
// mounts are the only way in, so mapping their prefixes back is exact rather than a guess. Bridge
// generation reads crate sources straight off the host: without this it looks for a path that
// exists only inside the container, finds no source, and silently emits a bridge binding nothing.
export function toHostPath(containerPath) {
    return services().hostPathOf(containerPath, [{ host: cargoHome(), container: CONTAINER_CARGO_HOME }]);
}

// Outside the project and outside $HOME, so the upward walk never reaches ~/.cargo or a config
// the project tree happens to carry.
export function neutralCwd() {
    return path.join(os.tmpdir(), 'crossbind-cargo');
}

export function assertCleanConfigChain(home, cwd) {
    for (const name of CONFIG_NAMES) {
        const file = path.join(home, name);
        if (fs.existsSync(file)) {
            throw new Error(
                `crossbind: unexpected cargo config at ${file} - crossbind owns this CARGO_HOME and never writes one. Remove it and build again.`,
            );
        }
    }
    for (let dir = cwd; ; dir = path.dirname(dir)) {
        for (const name of CONFIG_NAMES) {
            const file = path.join(dir, '.cargo', name);
            if (fs.existsSync(file)) {
                throw new Error(
                    `crossbind: ${file} would apply to this build - cargo discovers config by walking up from the working directory. crossbind builds from a neutral directory to avoid that; move the file or report this.`,
                );
            }
        }
        if (path.dirname(dir) === dir) return;
    }
}

// Apple targets link with Xcode, which is in no image, so their Rust stays on the host - as does
// every build under RUNNER=LOCAL.
export const cargoRunner = (target) => services().runnerOf(target);

function allowedEnv() {
    const env = {};
    Object.entries(process.env).forEach(([key, value]) => {
        if (ALLOWED_ENV.some((allowed) => allowed.test(key))) env[key] = value;
    });
    return env;
}

function cargoEnv({ home, rustflags, panic, allowUnstable }) {
    const env = { CARGO_HOME: home };
    // Depth defence: -Z fails with E0554 instead of quietly enabling unstable behaviour. The value
    // -1 disables unstable features on EVERY channel, nightly included, so the one caller that
    // still needs -Zbuild-std has to opt out - and only until that path is deleted. Leaving it
    // unset is still safe: the caller's own RUSTC_BOOTSTRAP never survives the allowlist.
    if (!allowUnstable) env.RUSTC_BOOTSTRAP = '-1';
    if (rustflags.length) env.CARGO_ENCODED_RUSTFLAGS = rustflags.join(RUSTFLAGS_SEPARATOR);
    // The environment beats the crate's own [profile.release], so a hand-written crate cannot opt
    // out of the panic strategy the std it links against was built with.
    if (panic) env.CARGO_PROFILE_RELEASE_PANIC = panic;
    return env;
}

// A build's JSON messages (`messages`) are one line for each unit cargo compiled or found fresh.
const MESSAGES_MAX_BUFFER = 256 * 1024 * 1024;

// rustc as a LOCAL cargo run finds it: the toolchain rustup picks from the same neutral folder and environment.
export function rustcOnHost(args) {
    const workdir = neutralCwd();
    fs.mkdirSync(workdir, { recursive: true });
    return spawnSync('rustc', args, { cwd: workdir, env: allowedEnv(), encoding: 'utf8' });
}

// What a cargo build linked, recorded in `file` beside the archive it made, and, where cargo ran on this machine, the
// notice of the Rust it linked; a toolchain image's link copies its own (rustNoticeScript). `toolchain` is the
// `+<toolchain>` the build named, if any.
export function recordRustBuild(target, {
    messages, targetDir, triple, file, toolchain = [],
}) {
    writeRustLicenses(file, linkedCrates(messages ?? '', { targetDir, triple, toHost: toHostPath }));
    const runner = cargoRunner(target);
    const build = services().config?.paths?.build;
    if (runner === 'LOCAL') copyHostRustNotice(build, target.platform, (args) => rustcOnHost([...toolchain, ...args]));
    // A remote runner's link copies the notice of the tool it has (rustNoticeScript); this machine keeps the one its
    // containers' cargo ran with.
    else if (runner !== 'REMOTE' && rustTool(services().imageRoleFor(target))) {
        copyToolRustNotice(build, target.platform, rustToolNotices(services().imageRoleFor(target), services().imageOf(target)));
    }
}

// `capture` takes all cargo says; `messages` takes its stdout alone, which a build's --message-format=json fills, and
// leaves its progress and diagnostics on the terminal.
export default function runCargo(args, {
    cwd, rustflags = [], panic, capture = false, messages = false, maxBuffer, allowUnstable = false, target,
} = {}) {
    const home = cargoHome();
    const workdir = cwd ?? neutralCwd();
    fs.mkdirSync(home, { recursive: true });
    fs.mkdirSync(workdir, { recursive: true });
    // Checked on the host in both modes: the container sees the same directory through the mount.
    assertCleanConfigChain(home, workdir);

    let stdio = 'inherit';
    if (capture) stdio = ['ignore', 'pipe', 'pipe'];
    else if (messages) stdio = ['ignore', 'pipe', 'inherit'];
    const buffer = maxBuffer ?? (messages ? MESSAGES_MAX_BUFFER : undefined);
    const options = { stdio, ...(capture || messages ? { encoding: 'utf8' } : {}), ...(buffer ? { maxBuffer: buffer } : {}) };

    return services().runTool(target, {
        argv: ['cargo', ...args],
        // Only what cargo needs travels in: the image, or the rust tool beside it, carries PATH and the
        // toolchain, and the host's PATH would be meaningless there.
        env: cargoEnv({
            home: CONTAINER_CARGO_HOME, rustflags, panic, allowUnstable,
        }),
        local: { cwd: workdir, env: { ...allowedEnv(), ...cargoEnv({ home, rustflags, panic, allowUnstable }) } },
        cwd: CONTAINER_CWD,
        // A DOCKER_EXEC container without this mount keeps cargo's registry inside it, so bridge generation would read
        // crate sources from a host path never written and bind nothing, silently: runTool stops on a missing mount.
        mounts: [{ host: home, container: CONTAINER_CARGO_HOME, outputs: REMOTE_CARGO_HOME_OUTPUTS }],
        outputs: () => crateFolders(args),
        tools: (role) => [rustBuildTool(role)].filter(Boolean),
        spawn: options,
    });
}
