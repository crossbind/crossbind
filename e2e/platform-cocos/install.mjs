import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { install as installPlugin } from '@crossbind/extension-cocos';

const mac = 'native/engine/mac';
export const creator = '3.8.7';
export const name = 'CrossbindProbe';
export const files = {
    'assets/CrossbindProbe.ts': 'platform-cocos/CrossbindProbe.ts',
    [mac + '/PreCrossbindProbe.cmake']: 'platform-cocos/PreCrossbindProbe.cmake',
    [mac + '/crossbind/callbacks.h']: 'platform-cocos/callbacks.h',
    [mac + '/crossbind/plugin.cpp']: 'platform-cocos/plugin.cpp',
    [mac + '/crossbind/host/probe.h']: 'platform-abi/host/probe.h',
    [mac + '/crossbind/producer.cpp']: 'platform-abi/producer.cpp',
    [mac + '/crossbind/producer.rs']: 'platform-abi/producer.rs',
};

export function buildPackage() {
    const pkg = new URL(import.meta.resolve('crossbind/package.json'));
    const cli = fileURLToPath(new URL(JSON.parse(fs.readFileSync(pkg, 'utf8')).bin.crossbind, pkg));
    execFileSync(process.execPath, [cli, 'build', '-o', 'cocos'], { cwd: import.meta.dirname, stdio: 'inherit', timeout: 20000 });
    return path.join(import.meta.dirname, 'dist', name + '-Creator-' + creator + '.zip');
}

export function install(project, archive = buildPackage()) {
    return installPlugin(project, archive, { name, files: Object.keys(files) });
}

if (import.meta.main) {
    if (!process.argv[2]) throw new Error('Pass the Creator project directory.');
    install(process.argv[2], process.argv[3]);
}
