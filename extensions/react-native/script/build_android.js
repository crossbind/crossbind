import fs from 'node:fs';
import buildModule, { androidArch } from './module.js';

const [abi, configuration = 'Release', outFile] = process.argv.slice(2);
if (!abi || !outFile) throw new Error('Usage: node build_android.js <abi> <buildType> <paramsOutFile>');

const { file, source } = buildModule('android', androidArch(abi), configuration);
fs.copyFileSync(file, outFile);
fs.writeFileSync(outFile + '.source', source);
