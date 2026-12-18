// crossbind app open: the app the last build made, in the iOS Simulator or on the attached Android device, on the page it
// carries, as no server starts. Its page's console shows in the terminal, and the command ends with the app.
import fs from 'node:fs';
import { appOutputPath } from '../actions/buildApp.js';
import openOnDevice, { applicationIdOf, attachedDevice, removeFromDevice } from '../actions/androidDevice.js';
import { buildApk } from '../actions/androidGradle.js';
import openInSimulator, { buildForSimulator, bundleIdOf, removeFromSimulator, simulator } from '../actions/iosSimulator.js';
import { held } from './dev.js';

const env = { CROSSBIND_APP_CONSOLE: '1' };
const stdio = ['ignore', 'inherit', 'inherit'];

// An Android app opens as a debuggable build, the only one whose page's console the app hands on.
const phones = {
    ios: {
        build: (project) => buildForSimulator(project),
        idOf: bundleIdOf,
        device: simulator,
        remove: ({ device }, id) => removeFromSimulator(device, id),
        open: (file, on) => openInSimulator(file, { env, stdio, show: process.env.CI !== 'true', on }),
    },
    android: {
        build: (project) => buildApk(project),
        idOf: applicationIdOf,
        device: () => attachedDevice().serial,
        remove: (serial, id) => removeFromDevice(serial, id),
        open: (file, serial) => openOnDevice(file, { env, stdio, serial }),
    },
};

function lastBuild(platform) {
    const project = appOutputPath({ platform, buildType: 'release' });
    if (!fs.existsSync(project)) throw new Error(`crossbind: ${project} is missing: run crossbind build -p ${platform} first.`);
    return project;
}

// Written whole, so that a script waiting for it never reads half of it.
function writeOpened(file, opened) {
    fs.writeFileSync(`${file}.part`, `${JSON.stringify(opened)}\n`);
    fs.renameSync(`${file}.part`, file);
}

async function untilEnded(opened) {
    const app = held(opened);
    const stop = () => app.close();
    process.once('SIGINT', stop);
    process.once('SIGTERM', stop);
    try {
        return await app.ended;
    } finally {
        process.off('SIGINT', stop);
        process.off('SIGTERM', stop);
    }
}

export default async function open({ platform, arch, options: { file, id, clean, json } }) {
    const phone = phones[platform];
    if (!phone) throw new Error(`crossbind: app open opens an app in the iOS Simulator or on an Android device: choose -p ios or -p android. A ${platform} app opens from its folder in the output.`);
    if (arch) throw new Error('crossbind: app open builds the app for the Simulator or for the attached Android device: leave -a out.');
    if (file && !fs.existsSync(file)) throw new Error(`crossbind: ${file} is missing.`);
    const built = file ?? phone.build(lastBuild(platform));
    const builtId = phone.idOf(built);
    if (id && builtId !== id) throw new Error(`crossbind: ${built} is ${builtId}, not ${id}: nothing was installed or removed.`);
    const on = phone.device();
    if (clean) phone.remove(on, builtId);
    const opened = phone.open(built, on);
    if (json) writeOpened(json, { id: builtId, device: opened.device, file: built });
    return untilEnded(opened);
}
