import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { state, getDependLibs } from './crossbind.js';
import buildModule from './module.js';
import { installLink, responseLine } from '../src/modules.js';

const [configuration = 'Release', sdk = process.env.PLATFORM_NAME] = process.argv.slice(2);
const arch = { iphoneos: 'device', iphonesimulator: 'simulator' };
if (sdk && !Object.hasOwn(arch, sdk)) throw new Error(`crossbind: unknown iOS SDK ${sdk}.`);

if (state.config.channels) {
    for (const name of sdk ? [sdk] : Object.keys(arch)) {
        installLink(state.config.paths.project, name, fs.readFileSync(buildModule('ios', arch[name], configuration), 'utf8'));
    }
} else {
    // Before the example and template migration, keep their old module builder behind the same pod.
    if (sdk) execFileSync(process.execPath, [path.join(import.meta.dirname, 'build_js.js'), 'ios'], { stdio: 'inherit' });
    await import('./legacyIos.js');
    if (sdk) {
        const targets = state.targets.filter(one => one.platform === 'ios' && one.arch === sdk);
        const target = targets.find(one => one.buildType === configuration.toLowerCase()) ?? targets[0];
        const slice = sdk === 'iphoneos' ? 'ios-arm64' : 'ios-arm64-simulator';
        const archive = path.resolve(import.meta.dirname, '../react-native-crossbind.xcframework', slice, 'libreact-native-crossbind.a');
        installLink(state.config.paths.project, sdk, [...getDependLibs(target), '-Wl,-force_load,' + archive].map(responseLine).join('\n') + '\n');
    }
}
