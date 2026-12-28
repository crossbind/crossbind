import { outDir, webExtension } from '../chrome/extension.mjs';

const firefox = webExtension({
    name: 'firefox', root: import.meta.dirname, sources: true,
    adapt({ background, ...manifest }) {
        return {
            ...manifest,
            background: { scripts: [background.service_worker] },
            browser_specific_settings: {
                gecko: {
                    id: 'offline-addition@crossbind.invalid',
                    data_collection_permissions: { required: ['none'] },
                },
            },
        };
    },
});

export default { extensions: [firefox], output: 'firefox', platforms: ['wasm'], outDir };
