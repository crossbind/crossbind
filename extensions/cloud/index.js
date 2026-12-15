import { clientCommand } from '@crossbind/extension-remote';

export default (options = {}) => ({
    name: 'cloud', contract: 13, root: import.meta.dirname, options,
    settings: {
        CLOUD_URL: { help: 'The origin of the cloud service.' },
        CLOUD_TOKEN: { isSecret: true, help: 'The cloud token for a CI build.' },
    },
    runner(step) {
        const { CLOUD_URL, CLOUD_TOKEN } = step.settings;
        if (!CLOUD_TOKEN) throw new Error('crossbind: run crossbind login or set CROSSBIND_CLOUD_TOKEN.');
        return clientCommand(step, { cloud: true, url: CLOUD_URL + '/runner/' + step.role });
    },
});
