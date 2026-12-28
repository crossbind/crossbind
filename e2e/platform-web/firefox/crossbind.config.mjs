import { outDir } from '../chrome/extension.mjs';
import { firefoxExtension } from './extension.mjs';

const firefox = firefoxExtension({
    root: import.meta.dirname, id: 'offline-addition@crossbind.invalid', dataCollection: { required: ['none'] },
});

export default { extensions: [firefox], output: 'firefox', platforms: ['wasm'], outDir };
