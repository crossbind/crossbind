import { outDir, webExtension } from './extension.mjs';

const chrome = webExtension({ name: 'chrome', root: import.meta.dirname });
export default { extensions: [chrome], output: 'chrome', platforms: ['wasm'], outDir };
