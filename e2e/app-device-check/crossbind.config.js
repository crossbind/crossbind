import app from '@crossbind/extension-app/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

// A project a hand opens as a preview in the crossbind app (app/e2e/device-check.md, "A preview, with the device-check
// project"): a control for each check of a preview on a phone, and one function of native code the page prints. With
// DEVICE_CHECK_PROJECT=2 the same folder runs as a second project, as a project's id is of its name and its folder.
const project = process.env.DEVICE_CHECK_PROJECT;
if (![undefined, '', '2'].includes(project)) {
    throw new Error(`DEVICE_CHECK_PROJECT is 2 for the second project, or unset for the first, not ${JSON.stringify(project)}.`);
}

export default {
    general: {
        name: project === '2' ? 'device-check-2' : 'device-check',
    },
    extensions: [app(), cpp()],
    paths: {
        config: import.meta.url,
        base: '../..',
    },
};
