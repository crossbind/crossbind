import fs from 'node:fs';
import path from 'node:path';
import buildModule from './module.js';
import { copyData, installLink } from '../src/modules.js';

const [configuration = 'Release', sdk = process.env.PLATFORM_NAME] = process.argv.slice(2);
const arch = { iphoneos: 'device', iphonesimulator: 'simulator' };
if (sdk && !Object.hasOwn(arch, sdk)) throw new Error(`crossbind: unknown iOS SDK ${sdk}.`);

// The app target's "crossbind data" phase, which react-native.config.js gives it, copies the data into the app.
for (const name of sdk ? [sdk] : Object.keys(arch)) {
    const { file, data } = buildModule('ios', arch[name], configuration);
    installLink(process.cwd(), name, fs.readFileSync(file, 'utf8'));
    copyData(data, path.join(process.cwd(), 'ios/.crossbind/ios', name + '.data'));
}
