import fs from 'node:fs';
import buildModule from './module.js';
import { installLink } from '../src/modules.js';

const [configuration = 'Release', sdk = process.env.PLATFORM_NAME] = process.argv.slice(2);
const arch = { iphoneos: 'device', iphonesimulator: 'simulator' };
if (sdk && !Object.hasOwn(arch, sdk)) throw new Error(`crossbind: unknown iOS SDK ${sdk}.`);

for (const name of sdk ? [sdk] : Object.keys(arch)) {
    const { file } = buildModule('ios', arch[name], configuration);
    installLink(process.cwd(), name, fs.readFileSync(file, 'utf8'));
}
