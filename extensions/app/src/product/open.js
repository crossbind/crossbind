// crossbind app open: the app the last build made, in the iOS Simulator, on a connected iPhone or iPad or on the attached
// Android device, on the page it carries, as no server starts. Its page's console shows in the terminal, and the command
// ends with the app.
import fs from 'node:fs';
import { appConfig } from '../crossbind.js';
import { appOutputPath } from '../actions/buildApp.js';
import { applicationIdOf } from '@crossbind/extension-android/device';
import openOnDevice, { attachedDevice, removeFromDevice } from '../actions/androidDevice.js';
import { buildApk } from '../actions/androidGradle.js';
import openOnIosDevice, { buildForIosDevice, connectedIosDevice, removeFromIosDevice } from '../actions/iosDevice.js';
import openInSimulator, { buildForSimulator, bundleIdOf, removeFromSimulator, simulator } from '../actions/iosSimulator.js';
import { TV_OUTPUT, hasTvPackage } from '../utils/androidTv.js';
import { held, isOnIosDevice } from './dev.js';

const env = { CROSSBIND_APP_CONSOLE: '1' };
const stdio = ['ignore', 'inherit', 'inherit'];

const androidDevice = () => attachedDevice({ hasTv: hasTvPackage(appConfig()) });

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
        device: () => androidDevice().serial,
        remove: (serial, id) => removeFromDevice(serial, id),
        open: (file, serial) => openOnDevice(file, { env, stdio, serial }),
    },
};

// Xcode builds and signs for the one device, which is found before the build.
function iosDevice(choice) {
    const device = connectedIosDevice(choice);
    return {
        build: (project) => buildForIosDevice(project, device, 'Release'),
        idOf: bundleIdOf,
        device: () => device,
        remove: removeFromIosDevice,
        open: (file) => openOnIosDevice(file, { env, stdio, device }),
    };
}

function lastBuild(platform) {
    const isOnTv = platform === 'android' && hasTvPackage(appConfig()) && androidDevice().isTv;
    const project = appOutputPath({ platform, buildType: 'release', ...(isOnTv && { output: TV_OUTPUT }) });
    if (!fs.existsSync(project)) throw new Error(`crossbind: ${project} is missing: run crossbind build -p ${platform}${isOnTv ? ` -o ${TV_OUTPUT}` : ''} first.`);
    return project;
}

// Written whole, so that a script waiting for it never reads half of it.
function writeOpened(file, opened) {
    fs.writeFileSync(`${file}.part`, `${JSON.stringify(opened)}\n`);
    fs.renameSync(`${file}.part`, file);
}

export default async function open(context) {
    const { platform, arch, options: { file, id, clean, json, device } } = context;
    if (!phones[platform]) throw new Error(`crossbind: app open opens an iOS or Android app: choose -p ios or -p android. A ${platform} app opens from its folder in the output.`);
    const isDevice = isOnIosDevice(context);
    if (arch && !(isDevice && arch === 'device')) throw new Error('crossbind: app open builds the app for the Simulator or the attached Android device with no -a, and for an iPhone or iPad with -p ios -a device.');
    if (file && !fs.existsSync(file)) throw new Error(`crossbind: ${file} is missing.`);
    const project = file ? null : lastBuild(platform);
    const phone = isDevice ? iosDevice(device) : phones[platform];
    const built = file ?? phone.build(project);
    const builtId = phone.idOf(built);
    if (id && builtId !== id) throw new Error(`crossbind: ${built} is ${builtId}, not ${id}: nothing was installed or removed.`);
    const on = phone.device();
    if (clean) phone.remove(on, builtId);
    const opened = phone.open(built, on);
    if (json) writeOpened(json, { id: builtId, device: opened.device, file: built });
    return held(opened);
}
