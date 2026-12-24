import fs from 'node:fs';
import path from 'node:path';
import { run } from './exec.mjs';
import { ownHome } from './project.mjs';

// A GNU `ar` that comes first on the PATH, such as Homebrew's, writes archives Apple's linker cannot read, so cargo's
// build scripts take Apple's.
export const cargoEnv = (work) => ({ ...ownHome(work), AR: '/usr/bin/ar' });
export const cargo = (work, folder, args) => run('cargo', args, { cwd: path.join(work, folder), env: cargoEnv(work) });

// `cargo ndk`, with which uniffi-bindgen-react-native builds for Android, in a folder of the study's own, and the NDK the
// app itself builds with.
const CARGO_NDK = 'cargo-ndk@4.1.2';
export async function cargoNdkEnv(work, root) {
    if (!fs.existsSync(path.join(root, 'bin/cargo-ndk'))) {
        fs.mkdirSync(path.join(root, 'home'), { recursive: true });
        await run('cargo', ['install', '--quiet', '--locked', '--root', root, CARGO_NDK], { cwd: root, env: cargoEnv(root) });
    }
    const [, version] = fs.readFileSync(path.join(work, 'android/build.gradle'), 'utf8').match(/ndkVersion = "([^"]+)"/);
    return { ...cargoEnv(work), ANDROID_NDK_HOME: path.join(process.env.ANDROID_HOME, 'ndk', version), PATH: `${path.join(root, 'bin')}:${process.env.PATH}` };
}

export function crateVersions(work, folder, names) {
    const lock = fs.readFileSync(path.join(work, folder, 'Cargo.lock'), 'utf8');
    return Object.fromEntries(names.map((name) => [name, lock.match(new RegExp(`name = "${name}"\\nversion = "([^"]+)"`))[1]]));
}
