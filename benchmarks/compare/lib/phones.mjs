import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { cargo, cargoEnv, cargoNdkEnv, crateVersions } from './cargo.mjs';
import { inTurns, output, run } from './exec.mjs';
import { bin, editJson, folderOf, install, remove, scaffold, sharedHome, versionsOf, write } from './project.mjs';
import { GREET_H, GREET_RS, SAMPLES, helper } from './samples.mjs';
import { VERSIONS, pinned } from './versions.mjs';

// The React Native apps: one native function in each tool's app, called on an iOS Simulator and an Android emulator that
// run already. COMPARE_SIMULATOR names the Simulator by its id, and ANDROID_SERIAL the emulator. Both run this Mac's
// arm64 code, so each app is built for arm64 alone.
const { COMPARE_SIMULATOR: SIMULATOR, ANDROID_HOME, ANDROID_SERIAL } = process.env;
const adb = path.join(ANDROID_HOME ?? '', 'platform-tools/adb');
const MODULE = 'modules/react-native-greeter';

// The page's App.tsx, which calls `greet`, and lines that time the calls and log their times. A release build on iOS
// logs its errors alone.
const REPORT = 'STUDY ';
const timed = (sample) => sample.replace(/^( *)console\.log\((.*)\('.*'\)\);$/m, `$1timeCalls((name) => $2(name)).then((times) => console.error('${REPORT}' + JSON.stringify(times)));`);
const APP = `import { Text } from 'react-native';
import './sample';

export default () => <Text>greet</Text>;
`;
const page = (sample) => ({
    'src/App.tsx': APP,
    'src/sample.ts': `import { timeCalls } from './calls';\n${timed(sample)}`,
    'src/calls.js': helper('calls.js'),
});

// Every app has a name of its own, so that all of them can be installed at once.
// crossbind's own template is a React Native app with crossbind in it; its language is C++ or Rust.
const crossbind = (folder, extension, native, sample) => ({
    name: 'crossbindSampleReactNativeCLI',
    generator: [pinned('create-crossbind'), folder, 'Mobile', 'React Native', 'Native CLI'],
    folder,
    async setUp(work) {
        remove(work, ['src/native/*']);
        const imported = extension.split('-').at(-1);
        write(work, {
            'crossbind.config.mjs': `import reactNative from '@crossbind/extension-react-native';
import ${imported} from '${extension}';

export default {
    output: 'react-native',
    platforms: ['ios', 'android'],
    extensions: [reactNative(), ${imported}()],
};
`,
            ...native,
            ...page(sample),
        });
        await install(work, { packages: ['crossbind', '@crossbind/extension-react-native', extension] });
    },
    ids(work) {
        const [, id] = fs.readFileSync(path.join(work, 'maestro.yaml'), 'utf8').match(/^appId: (.+)$/m);
        return { ios: id, android: id, activity: 'dev.crossbind.sampleReactNativeCLI.MainActivity' };
    },
    versions: (work) => versionsOf(work, ['crossbind', '@crossbind/extension-react-native', extension]),
});

// The other tools' apps come from React Native's own template, with the tool's module in it.
const community = (name) => ({
    name,
    generator: [pinned('@react-native-community/cli'), 'init', name, '--version', VERSIONS['react-native'], '--pm', 'npm', '--install-pods', 'false', '--skip-git-init'],
    folder: name,
    ids: () => ({ ios: `org.reactjs.native.example.${name}`, android: `com.${name.toLowerCase()}`, activity: `com.${name.toLowerCase()}.MainActivity` }),
});
async function useModule(work, sample) {
    await run('npm', ['install', '--no-audit', '--no-fund', `./${MODULE}`], { cwd: work });
    write(work, { 'App.tsx': "export { default } from './src/App';\n", ...page(sample) });
}

const TOOLS = {
    crossbind: crossbind('greetcpp', '@crossbind/extension-cpp', { 'src/native/greet.h': GREET_H }, SAMPLES.CROSSBIND.phoneCpp),
    'crossbind-rust': crossbind('greetrust', '@crossbind/extension-rust', { 'src/native/greet.rs': GREET_RS }, SAMPLES.CROSSBIND.phoneRust),
    nitro: {
        ...community('GreetNitro'),
        async setUp(work) {
            await install(work, { packages: ['react-native-nitro-modules'], devPackages: ['nitrogen'] });
            fs.mkdirSync(path.join(work, 'modules'));
            // `nitrogen init` takes its template from the main branch, ahead of the release; the function behind it
            // takes the release's own.
            await run(process.execPath, ['--input-type=module', '-e', `const { initNewNitroModule } = await import('${work}/node_modules/nitrogen/lib/init.js');
await initNewNitroModule('${work}/modules', '${path.basename(MODULE)}', 'v${VERSIONS.nitrogen}');`], { cwd: work });
            const files = SAMPLES.NITRO;
            remove(work, [`${MODULE}/src/specs/Example.nitro.ts`]);
            write(path.join(work, MODULE), {
                'src/specs/Greeter.nitro.ts': files['Greeter.nitro.ts'],
                'src/index.ts': files['index.ts'],
                'cpp/HybridGreeter.hpp': files['HybridGreeter.hpp'],
                'cpp/greet.h': GREET_H,
            });
            editJson(work, `${MODULE}/nitro.json`, (config) => ({ ...config, ...JSON.parse(`{${files['nitro.json']}}`) }));
            await useModule(work, files['App.tsx']);
            await run(bin(work, 'nitrogen'), [], { cwd: path.join(work, MODULE), env: sharedHome('phones') });
        },
        versions: (work) => versionsOf(work, ['react-native', 'react-native-nitro-modules']),
    },
    uniffi: {
        ...community('GreetUniffi'),
        async setUp(work) {
            await install(work, { packages: ['uniffi-bindgen-react-native', '@ubjs/core'] });
            await run('npx', ['-y', pinned('create-react-native-library'), '--local', '--directory', MODULE, '--slug', path.basename(MODULE), '--description', 'greet',
                '--type', 'turbo-module', '--languages', 'kotlin-objc', '--no-interactive'], { cwd: work });
            const module = path.join(work, MODULE);
            // The tool reads it, and the generator leaves it out of a library inside an app.
            await run('npm', ['pkg', 'set', 'repository.type=git', 'repository.url=https://github.com/crossbind/crossbind'], { cwd: module });
            // What the tool's own tutorial clears, since the tool writes these files itself.
            remove(module, ['cpp', 'android/CMakeLists.txt', 'android/src/main/java', 'ios', 'android/*.cpp', 'src/Native*', 'src/index.*']);
            write(module, {
                'ubrn.config.yaml': 'rust:\n  directory: ./rust\n  manifestPath: Cargo.toml\n',
                // Not `greeter`: macOS takes libgreeter.a for the pod's own libGreeter.a, and links that one twice.
                'rust/Cargo.toml': '[package]\nname = "greeting"\nversion = "0.1.0"\nedition = "2024"\n\n[lib]\ncrate-type = ["staticlib"]\n',
                'rust/src/lib.rs': SAMPLES.UNIFFI['lib.rs'],
                // The build.gradle the tool writes names this file, which nothing makes.
                'android/proguard-rules.pro': '',
            });
            await cargo(work, `${MODULE}/rust`, ['add', '--quiet', `uniffi@${VERSIONS['uniffi-bindgen-react-native'].split('.').slice(0, 2).join('.')}`]);
            await useModule(work, SAMPLES.UNIFFI['App.tsx']);
            // The tool compiles the crate, for the study's devices alone, and writes the module around it.
            const targets = { ios: ['aarch64-apple-ios-sim', cargoEnv(work)], android: ['aarch64-linux-android', await cargoNdkEnv(work, folderOf('phones', 'tools'))] };
            for (const [platform, [target, env]] of Object.entries(targets)) {
                await run(bin(work, 'ubrn'), ['build', platform, '--config', 'ubrn.config.yaml', '--and-generate', '--release', '--targets', target], { cwd: module, env });
            }
        },
        versions: (work) => ({ ...versionsOf(work, ['uniffi-bindgen-react-native']), ...crateVersions(work, `${MODULE}/rust`, ['uniffi']) }),
    },
};
const NAMES = Object.keys(TOOLS);
const workOf = (name) => path.join(folderOf('phones', name), TOOLS[name].folder);

const PLATFORMS = {
    ios: {
        async install(work, { name }) {
            // In the user's own HOME, where CocoaPods itself may be: a gem installed without sudo is there.
            await run('pod', ['install'], { cwd: path.join(work, 'ios'), env: { LANG: 'en_US.UTF-8' } });
            await run('xcodebuild', ['-workspace', `ios/${name}.xcworkspace`, '-scheme', name, '-configuration', 'Release', '-destination', 'generic/platform=iOS Simulator',
                '-derivedDataPath', 'xcode', 'ARCHS=arm64', 'COMPILER_INDEX_STORE_ENABLE=NO', '-quiet', 'build'], { cwd: work, env: sharedHome('phones') });
            await run('xcrun', ['simctl', 'install', SIMULATOR, path.join(work, `xcode/Build/Products/Release-iphonesimulator/${name}.app`)]);
        },
        // simctl passes the signal that ends it on to the app.
        open: ({ ios }) => reported('xcrun', ['simctl', 'launch', '--console-pty', '--terminate-running-process', SIMULATOR, ios], { SIMCTL_CHILD_OS_ACTIVITY_DT_MODE: 'YES' }),
    },
    android: {
        async install(work) {
            await run('./gradlew', ['assembleRelease', '--no-daemon', '-PreactNativeArchitectures=arm64-v8a', '--console=plain'], { cwd: path.join(work, 'android'), env: sharedHome('phones') });
            await run(adb, ['install', '-r', path.join(work, 'android/app/build/outputs/apk/release/app-release.apk')]);
        },
        async open({ android, activity }) {
            await run(adb, ['logcat', '-c']);
            await run(adb, ['shell', 'am', 'start', '-S', '-W', '-n', `${android}/${activity}`]);
            const times = await reported(adb, ['logcat', '-v', 'raw', '-s', 'ReactNativeJS:V']);
            await run(adb, ['shell', 'am', 'force-stop', android]);
            return times;
        },
    },
};

// Starts a program that prints an app's log, and resolves with the times the app reports in it.
const REPORT_TIMEOUT = 60_000;
function reported(command, args, env) {
    return new Promise((resolve, reject) => {
        const child = spawn(command, args, { env: { ...process.env, ...env }, stdio: ['ignore', 'pipe', 'pipe'] });
        let log = '';
        const end = (settle, value) => {
            clearTimeout(timer);
            child.kill();
            settle(value);
        };
        const fail = (why) => end(reject, new Error(`${command} ${args.join(' ')} ${why}:\n${log.slice(-3000)}`));
        const timer = setTimeout(() => fail(`reported nothing in ${REPORT_TIMEOUT} ms`), REPORT_TIMEOUT);
        const read = (chunk) => {
            log += chunk;
            const [, times] = log.match(new RegExp(`${REPORT}(\\[[^\\]]*\\])`)) ?? [];
            if (times) end(resolve, JSON.parse(times));
        };
        child.stdout.on('data', read);
        child.stderr.on('data', read);
        child.on('error', reject);
        child.on('exit', (code) => fail(`ended with ${code}`));
    });
}

function devices() {
    const all = Object.entries(JSON.parse(output('xcrun', ['simctl', 'list', 'devices', 'booted', '--json'])).devices);
    const [runtime, [simulator]] = all.map(([name, list]) => [name, list.filter(({ udid }) => udid === SIMULATOR)]).find(([, list]) => list.length) ?? [null, []];
    if (!simulator) throw new Error('name a booted iOS Simulator in COMPARE_SIMULATOR');
    if (!ANDROID_SERIAL) throw new Error('name a running Android emulator in ANDROID_SERIAL');
    const property = (name) => output(adb, ['shell', 'getprop', name]);
    return {
        simulator: simulator.deviceTypeIdentifier.split('.').at(-1).replaceAll('-', ' '),
        ios: runtime.split('.iOS-')[1].replaceAll('-', '.'),
        android: property('ro.build.version.release'),
    };
}

export default async function measure({ rounds, ready, log }) {
    const versions = devices();
    fs.mkdirSync(sharedHome('phones').HOME, { recursive: true });
    for (const name of NAMES) {
        await scaffold(workOf(name), TOOLS[name].generator, []);
        await TOOLS[name].setUp(workOf(name));
        await Promise.all(Object.values(PLATFORMS).map((platform) => platform.install(workOf(name), TOOLS[name])));
        log(`${name}: installed on both`);
    }
    const runs = Object.fromEntries(NAMES.map((name) => [name, {}]));
    for (const [key, platform] of Object.entries(PLATFORMS)) {
        await ready();
        const times = await inTurns(NAMES, rounds, (name) => platform.open(TOOLS[name].ids(workOf(name))));
        for (const name of NAMES) runs[name][key] = times[name].flat();
        log(`${key}: ${JSON.stringify(times)}`);
    }
    return { versions: Object.assign(versions, ...NAMES.map((name) => TOOLS[name].versions(workOf(name)))), runs };
}
