import { chrome } from '@crossbind/extension-web-extension';
import { demoOptions, outDir } from './extension.mjs';

const extension = chrome(demoOptions({ root: import.meta.dirname }));
export default { extensions: [extension], output: 'chrome', platforms: ['wasm'], outDir };
