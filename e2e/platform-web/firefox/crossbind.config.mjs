import { firefox } from '@crossbind/extension-web-extension';
import { demoOptions, outDir } from '../chrome/extension.mjs';

const extension = firefox({
    ...demoOptions({ root: import.meta.dirname }), id: 'offline-addition@crossbind.invalid', dataCollection: { required: ['none'] },
});

export default { extensions: [extension], output: 'firefox', platforms: ['wasm'], outDir };
