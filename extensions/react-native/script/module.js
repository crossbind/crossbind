import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { moduleFile } from '../src/modules.js';

const manifest = createRequire(import.meta.url).resolve('crossbind/package.json');
const cli = path.resolve(path.dirname(manifest), JSON.parse(fs.readFileSync(manifest, 'utf8')).bin.crossbind);

export const androidArch = abi => ({ 'arm64-v8a': 'arm64', x86_64: 'x64', 'armeabi-v7a': 'arm' })[abi];

// Use the same command and output contract as the project's own builds, including its outDir.
export default function buildModule(platform, arch, configuration) {
    if (!arch) throw new Error(`crossbind: unsupported ${platform} architecture.`);
    const buildType = configuration.toLowerCase() === 'release' ? 'release' : 'debug';
    execFileSync(process.execPath, [cli, 'build', '-o', 'react-native-module',
        '-p', platform, '-a', arch, '-b', buildType], { stdio: 'inherit' });
    const name = moduleFile({ platform, arch, buildType });
    return JSON.parse(fs.readFileSync(path.join('.crossbind', name + '.json'), 'utf8'));
}
