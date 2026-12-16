import { cloudUrl, cloudRunner } from '@crossbind/core-account';
import { clientCommand } from '@crossbind/extension-remote';

export default (options = {}) => ({
    name: 'cloud', contract: 13, root: import.meta.dirname, options,
    settings: {
        CLOUD_URL: { help: 'The origin of the cloud service.' },
        CLOUD_TOKEN: { isSecret: true, help: 'The cloud token for a CI build.' },
    },
    runner: Object.assign(function run(step) {
        const origin = cloudUrl(step.settings, {});
        return clientCommand(step, { origin }, import.meta.dirname + '/client.js');
    }, {
        transfersFiles: true,
        describe: settings => ['steps run on ' + cloudRunner(settings).url],
    }),
});
