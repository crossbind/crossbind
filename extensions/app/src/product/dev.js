// crossbind app dev: the app on this computer, in the Simulator or on a phone, on the page its tool serves.
import { appConfig } from '../crossbind.js';
import { appLayout } from '../actions/buildApp.js';
import openOnDevice, { attachedDevice } from '../actions/androidDevice.js';
import { buildApk } from '../actions/androidGradle.js';
import openInSimulator, { buildForSimulator } from '../actions/iosSimulator.js';
import openOnIosDevice, { buildForIosDevice, connectedIosDevice, iosDevServer, iosDeviceAppEnv, teamOfPhone } from '../actions/iosDevice.js';
import { TV_OUTPUT, hasTvPackage } from '../utils/androidTv.js';

const STOP_MS = 5000;
// The terminal's input stays the page's server's, as simctl, devicectl and adb would hand it to the device.
const stdio = ['ignore', 'inherit', 'inherit'];
const pageAt = (url) => ({ CROSSBIND_APP_URL: url });

// What carries an app's output on a phone or in the Simulator, as the core waits for it and ends it. The terminal's Ctrl+C reaches
// that one and not the app, so the app is told to end where its carrier is gone too.
export function held({ child, close }) {
    const ended = new Promise((resolve, reject) => {
        child.once('error', reject);
        child.once('exit', (code) => resolve(code ?? 1));
    });
    return {
        ended,
        async close() {
            close();
            if (child.exitCode !== null || child.signalCode !== null) return;
            if (!child.killed) child.kill();
            const killer = setTimeout(() => child.kill('SIGKILL'), STOP_MS);
            await ended.catch(() => {});
            clearTimeout(killer);
        },
    };
}

const iphone = ({ options: { device, host } }) => {
    // Without a team nothing signs it, which is better said now than after the native code has compiled.
    teamOfPhone();
    const phone = connectedIosDevice(device);
    const server = iosDevServer(phone, host);
    return {
        arch: 'device', form: 'project', host: server.host,
        prepare: ({ file }) => buildForIosDevice(file, phone),
        // The app opens its own localhost, which its debug host relays to the page's server at this Mac's address.
        open({ file, url }) {
            const { port, pathname } = new URL(url);
            return held(openOnIosDevice(file, { env: iosDeviceAppEnv(server.address, port, pathname), stdio, device: phone }));
        },
    };
};
const simulator = () => ({
    arch: 'simulator', form: 'project',
    prepare: ({ file }) => buildForSimulator(file, 'Debug'),
    open: ({ file, url }) => held(openInSimulator(file, { env: pageAt(url), stdio, show: process.env.CI !== 'true' })),
});
const ABIS = { 'arm64-v8a': 'arm64', x86_64: 'x64', 'armeabi-v7a': 'arm' };
const android = () => {
    const { serial, abi, isTv } = attachedDevice({ hasTv: hasTvPackage(appConfig()) });
    return {
        arch: ABIS[abi], form: 'project', ...(isTv && { output: TV_OUTPUT }),
        prepare: ({ file, run }) => buildApk(file, run),
        open: ({ file, url }) => held(openOnDevice(file, { env: pageAt(url), stdio, serial })),
    };
};
const desktop = ({ platform, start }) => ({
    arch: process.arch, form: 'app',
    open: ({ file, url }) => start([`${file}/${appLayout({ platform: ({ macos: 'darwin', windows: 'win32' })[platform] ?? platform }).executable}`], { env: pageAt(url) }),
});

// Whether the app opens on an iPhone or iPad, not in the Simulator.
export function isOnIosDevice({ platform, arch, options: { device } }) {
    if (device && platform !== 'ios') throw new Error('crossbind: --device is one of several iPhones and iPads, and goes with -p ios. An Android app opens on the attached device, which ANDROID_SERIAL picks among several.');
    return platform === 'ios' && (arch === 'device' || Boolean(device));
}

export default async function open(context) {
    const { platform, arch, options: { port, host }, dev } = context;
    const isPhone = isOnIosDevice(context);
    if (arch && platform === 'android') throw new Error('crossbind: an Android app opens on the attached device, and is built for it: leave -a out.');
    const way = ({ ios: isPhone ? iphone : simulator, android }[platform] ?? desktop)(context);
    console.log('To preview in a browser, switch to crossbind app dev --web.');
    return dev({
        output: way.output ?? 'app', platform, arch: way.arch === 'device' ? 'device' : arch ?? way.arch, form: way.form, port, host: way.host ?? host,
        ...(way.prepare ? { prepare: way.prepare } : {}),
        open: way.open,
    });
}
