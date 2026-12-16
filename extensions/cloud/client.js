import { cloudRunner } from '@crossbind/core-account';
import { runClient } from '@crossbind/extension-remote/src/remoteClient.js';

// Resolve the sign-in here so the stored token never travels in a step or the command that starts it.
try {
    const { origin, ...step } = JSON.parse(process.argv[2]);
    const { url, token } = cloudRunner({ CLOUD_URL: origin, CLOUD_TOKEN: process.env.CROSSBIND_CLOUD_TOKEN });
    process.env.CROSSBIND_TOKEN = token;
    process.exitCode = await runClient({ ...step, url: url + '/runner/' + step.role });
} catch (error) {
    process.stderr.write(error.message + '\n');
    process.exitCode = 1;
}
