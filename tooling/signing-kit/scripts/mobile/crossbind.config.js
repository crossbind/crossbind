import app from '@crossbind/extension-app/crossbind.extension.js';

export default {
    general: { name: 'studio' },
    target: { runtimeEnv: 'app' },
    extensions: [app({
        id: 'dev.crossbind.template', name: 'Template', icon: 'icon.png',
    })],
    paths: { config: import.meta.url },
};
