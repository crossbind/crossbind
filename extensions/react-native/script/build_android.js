import fs from 'node:fs';
import { state } from './crossbind.js';
import buildModule from './module.js';

const [abi, configuration = 'Release', outFile] = process.argv.slice(2);
if (!abi || !outFile) throw new Error('Usage: node build_android.js <abi> <buildType> <paramsOutFile>');

if (state.config.channels) {
    const arch = { 'arm64-v8a': 'arm64', x86_64: 'x64' }[abi];
    fs.copyFileSync(buildModule('android', arch, configuration), outFile);
} else {
    await import('./legacyAndroid.js');
}
