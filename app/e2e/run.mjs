import {
    execFile, execFileSync, spawn, spawnSync,
} from 'node:child_process';
import { randomUUID } from 'node:crypto';
import {
    existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import {
    basename, join, relative, resolve,
} from 'node:path';
import { isDeepStrictEqual, promisify } from 'node:util';
import { DEMOS } from '../../scripts/site/build-example-demos.mjs';
import lab from '../crossbind.config.js';
import { HAS_PROJECTS } from '../projects-switch.mjs';
import { CAMERA_KEYS, SCHEME_KEYS, declaredOf } from '../scripts/declared.mjs';
import { centerOf, questionsOn, screenOf } from '../../e2e/app-projects/e2e/questions.mjs';
import { deviceLog, deviceNow } from '../../e2e/app-projects/e2e/device-log.mjs';
import { LANGUAGES, directionOf } from '../../tooling/learn/src/i18n/languages.js';
import { DEVICE_STEPS } from '../src/device.js';
import { setLanguage, t } from '../src/i18n/index.js';
import { COMPILE_OFF, areasOf, sectionsOf, stepsOf } from '../src/parts.js';
import { accountProblems, withoutProblems } from './account-checks.mjs';
import { clipboardAnswer, readsClipboard } from './clipboard.mjs';
import { deviceProblems } from './device-checks.mjs';
import { ownPids } from './copies.mjs';
import { listenForWays } from './listener.mjs';
import { LINK_SCHEME } from './links.mjs';
import { captureWindow } from './mac-window.mjs';
import { waysTable } from './probe.mjs';
import { standIn } from './stand-in.mjs';
import { chosenSideIn } from './tab-side.mjs';
import {
    CLOUD_PORT, RUN_PORT, SNAPSHOTS_PORT, TEST_ID, WAYS,
} from './test-build.mjs';

// The hybrid APK runs its own API probe instead of flow.js. Route it before the
// standard runner starts its listeners, changes device settings or opens an app.
if (process.argv[2] === '--hybrid') {
    process.argv.splice(2, 1);
    await import('./hybrid-android.mjs');
    process.exit(0);
}

// The crossbind app's own run: a test build of the app (`CROSSBIND_APP_E2E=1 pnpm build`), opened on this machine, in
// the Simulator or on the emulator, as CROSSBIND_APP_PLATFORM says, whose page runs e2e/flow.js. The run reads what the
// flow says in the app's output, restarts the app, turns a phone's system dark and light, and then holds every rule
// the flow reports on. It takes the build to be one without Projects as CROSSBIND_APP_PROJECTS says
// (projects-switch.mjs), and tells the flow so: a build of the other kind fails it. `--installed` opens a Linux app its Debian package installed, `--msix` a Windows app its MSIX
// package installed, and `--shots <folder>` keeps a screenshot of each screen the flow shows, on macOS, in the
// Simulator and on the emulator. `--persistence` measures instead how long after the page stores something an end of
// the app at once still loses it, and whether an end as its user makes one keeps it.

const RUN_MS = 1500000;
const MEASURE_MS = 5400000;
const START_MS = 300000;
// How long each start of the app has for its page's first lines, which a passing run's starts say within seconds.
const FIRST_LINES_MS = 120000;
const SETTLE_MS = 1000;
const POLL_MS = 200;
// This run's own, which the flow keeps beside its step: a step another run kept is none of this one's.
const RUN_ID = randomUUID();
// A copy of the app that lives this long beside the run's own fails the run; it is looked for this often.
const COPY_MS = 3000;
const COPY_CHECK_MS = 1000;
// A second start with a link on Windows and Linux hands it over and leaves within this.
const HAND_MS = 10000;
// iOS hands an app a link of its custom scheme that comes from outside it only once its user answered "Open in
// “crossbind Lab”?", and keeps the answer in the Simulator's own preferences, by the side that asked and the scheme;
// `simctl openurl` asks through the Simulator's bridge. The run writes that answer for the test build before its first
// link and removes it as it ends: a setting of the Simulator's alone, nothing of the app, the extension or the host.
const SCHEME_APPROVALS = 'com.apple.launchservices.schemeapproval';
const APPROVAL_KEY = `com.apple.CoreSimulator.CoreSimulatorBridge-->${LINK_SCHEME}`;
const CLOSE_MS = 20000;
const DELAYS_MS = [0, 500, 1000, 2000, 4000];
const TRIALS = 2;
// How long a start that read the note stays before the measure ends it, as the run restarts the app, so that the note's
// removal stays and the next start comes anew.
const SETTLE_WRITE_MS = 5000;
const USER_ENDS = new Set(['windows', 'ios', 'android']);
// How the run restarts the app, from what --persistence measured (README, "What an app's last moments keep"): as its
// user ends it where that kept the restart's note, else a kill after twice the shortest wait from which every kill kept it.
const RESTARTS = Object.freeze({
    macos: { how: 'kill', waitMs: 2000 },
    linux: { how: 'kill', waitMs: 0 },
    windows: { how: 'user', waitMs: 0 },
    ios: { how: 'user', waitMs: 0 },
    android: { how: 'kill', waitMs: 2000 },
});
const MAX_SHARE = 0.8;
const MB = 1024 * 1024;
// A sample's own licenses in an app's page, which its build reads into Licenses' list and the page does not carry.
const SAMPLE_LICENSES = /(^|\/)samples\/[^/]+\/licenses\.json$/;
// What the samples' picker adds to its title on a phone: its padding, its border, and its arrow's room (styles.css).
const PICK_CHROME_PX = 24 + 2 + 20 + 4;
// What the samples' modules link that Licenses must name, by the names crossbind licenses gives them: SQLite's port of
// beta.63 carries no upstream name, and reads sqlite3 until the playground's ports move on.
const SAMPLE_ROWS = [['SQLite', ['sqlite', 'sqlite3']], ['zstd', ['zstd']], ['zlib', ['zlib']], ['the semver crate', ['semver']]];
// 6a's and the device part's twenty-four screens, and 6b's twenty-eight in both themes (e2e/account.js); without
// Projects, the fourteen of 6b's that are not Projects' and 6d's Settings signed in.
const SHOTS = HAS_PROJECTS ? 24 + 28 * 2 : 24 + (14 + 1) * 2;
// How long a screenshot's command may take, where one took 8 s on CI's iOS runner.
const SHOT_MS = 60000;
// How long the app stays in the background before its user brings it back.
const AWAY_MS = 2000;
// How long a Back that leaves the app takes to put another app in front, and how many Backs the run presses at Learn's
// root at most.
const LEAVE_MS = 15000;
const MAX_BACKS = 10;
// How many of the device's last lines of log the run prints as it gives up on Android, and how long each look may take.
const GIVE_UP_LINES = 400;
const GIVE_UP_LOOK_MS = 30000;
// The one activity of an Android app's host, as crossbind starts it.
const ANDROID_ACTIVITY = 'dev.crossbind.app.CrossbindActivity';
const ROOT = resolve(import.meta.dirname, '..');
const NAME = lab.name;
const platform = process.env.CROSSBIND_APP_PLATFORM;
const isPhone = platform === 'ios' || platform === 'android';
const args = process.argv.slice(2);
const isInstalled = args.includes('--installed');
const isMsix = args.includes('--msix');
const isMeasuring = args.includes('--persistence');
const shotsDir = args.includes('--shots') ? resolve(args[args.indexOf('--shots') + 1]) : null;
const leg = platform ?? { darwin: 'macos', linux: 'linux', win32: 'windows' }[process.platform];
// Sweep the host functions of this build, including OpenXR on Android.
const config = { ...lab, extensions: lab.extensions({ platform: leg }) };
const appSettings = config.extensions.find(({ name }) => name === 'app').options;
// crossbind's own helpers read the app's config from the folder they run in.
process.chdir(ROOT);
const ORIGIN = /^(crossbind:\/\/app|https:\/\/appassets\.androidplatform\.net)$/;
const SAID = /APP E2E ([A-Z0-9]+)(?: (.*))?$/;

const output = [];
const said = [];
const parts = new Map();
const shotsTaken = [];
let opened = null;
let stand = null;
let ways = null;
// Where the run's last link was handed among what the flow said.
let linkedAt = null;
// What Android resumed after the app, once Back at an area's root left it: BACK says it.
let leftAfterBack = null;
// How many Backs at Learn's root left the app right after Learn and the Playground, and what resumed: LEARNBACK says it.
let learnBackLeft = null;
let built = null;
let device = null;
let adb = null;
let isFinished = false;

function endTree(child) {
    if (!child || child.exitCode !== null || child.signalCode !== null) return;
    if (process.platform === 'win32') spawnSync('taskkill', ['/pid', String(child.pid), '/T', '/F']);
    else child.kill('SIGTERM');
}

// The desktop app's processes, its executable's own; a phone's system keeps its app to one.
function appPids() {
    if (!opened?.place) return [];
    if (process.platform === 'win32') {
        const { stdout } = spawnSync('powershell', ['-NoProfile', '-Command', `Get-Process -Name '${NAME}' -ErrorAction SilentlyContinue | Select-Object Id, Path | ConvertTo-Json -Compress`], { encoding: 'utf8' });
        const listed = stdout.trim() ? [JSON.parse(stdout)].flat() : [];
        return ownPids(listed.map(({ Id, Path }) => ({ pid: Id, path: Path })), opened.place, { isCaseBlind: true });
    }
    const listed = execFileSync('ps', ['-axo', 'pid=,command='], { encoding: 'utf8' }).split('\n')
        .map((line) => /^\s*(\d+)\s+(.*)$/.exec(line)).filter(Boolean).map((match) => ({ pid: Number(match[1]), path: match[2] }));
    return ownPids(listed, opened.place);
}
// Where the test build's processes run from: its executable, or an MSIX's package's location.
function placeOf(executable) {
    if (!isMsix) return process.platform === 'win32' ? resolve(executable) : executable;
    const { stdout } = spawnSync('powershell', ['-NoProfile', '-Command', `(Get-AppxPackage ${TEST_ID}).InstallLocation`], { encoding: 'utf8' });
    const location = stdout.trim();
    if (!location) finish([`${TEST_ID}'s package is not installed`]);
    return `${location}\\`;
}
function endCopies(pids) {
    for (const pid of pids) {
        if (process.platform === 'win32') spawnSync('taskkill', ['/pid', String(pid), '/T', '/F']);
        else {
            try {
                process.kill(pid, 'SIGKILL');
            } catch {
                // Gone already.
            }
        }
    }
}
// A launch the running app does not take is a second app, whose test page runs the flow as well, which asks the run
// again: each copy that lives beside the run's own is ended, and the run fails.
function watchCopies() {
    if (isPhone) return;
    const seen = new Map();
    const timer = setInterval(() => {
        const now = Date.now();
        const pids = appPids();
        for (const pid of [...seen.keys()]) if (!pids.includes(pid)) seen.delete(pid);
        for (const pid of pids) if (!seen.has(pid)) seen.set(pid, now);
        const lasting = pids.filter((pid) => now - seen.get(pid) >= COPY_MS);
        if (lasting.length < 2) return;
        clearInterval(timer);
        const copies = lasting.filter((pid) => pid !== opened?.child?.pid);
        endCopies(copies);
        finish([`${copies.length} more copies of the app ran beside the run's own: a launch the running app did not take`]);
    }, COPY_CHECK_MS);
    timer.unref();
}

// The app as this leg ships or installs it: a Windows MSIX, a Linux Debian package, an Android APK, an Apple .app, or
// a desktop app's folder as its build left it.
function shippedApp() {
    if (isMsix) return `${ROOT}/release/${NAME}-win32-${process.arch}.msix`;
    if (isInstalled) return `${ROOT}/release/${NAME}-linux-${process.arch}.deb`;
    if (isPhone) return built;
    return process.platform === 'darwin' ? `${ROOT}/release/${NAME}.app` : `${ROOT}/release/${NAME}-${process.platform}-${process.arch}`;
}

// A folder's files, a link left as it is.
const filesIn = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = join(dir, entry.name);
    return entry.isDirectory() ? filesIn(file) : [file];
});
const sizeOf = (file) => (lstatSync(file).isDirectory() ? filesIn(file) : [file]).reduce((bytes, each) => bytes + lstatSync(each).size, 0);

// What a shipped app holds, by path: a folder's files, a package's entries as its own tools list them.
function filesOf(app) {
    if (lstatSync(app).isDirectory()) return filesIn(app).map((file) => relative(app, file));
    if (app.endsWith('.deb')) return execFileSync('dpkg-deb', ['-c', app], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }).split('\n');
    // An APK and an MSIX are zip files: unzip lists one, and on Windows its own tar, which is bsdtar (the Android leg runs
    // on Linux, whose tar reads no zip).
    const [lister, ...listed] = process.platform === 'win32' ? ['tar', '-tf'] : ['unzip', '-Z1'];
    return execFileSync(lister, [...listed, app], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }).split(/\r?\n/);
}

function finish(problems) {
    if (isFinished) return;
    isFinished = true;
    // A phone's screen as the run failed, kept with the screenshots: what the system showed there, as a question of its
    // own, no log tells. Taken at once, as the run ends after it.
    if (problems.length && isPhone && opened && shotsDir) {
        try {
            const file = shotFile('failure');
            const shown = execFileSync(...phoneShot(file), { maxBuffer: 64 * MB });
            if (platform === 'android') writeFileSync(file, shown);
        } catch {
            // The device went with the failure.
        }
    }
    opened?.child?.off('exit', opened.onExit);
    opened?.close?.();
    if (!isPhone) endCopies(appPids().filter((pid) => pid !== opened?.child?.pid));
    if (platform === 'ios') spawnSync('xcrun', ['simctl', 'spawn', 'booted', 'defaults', 'delete', SCHEME_APPROVALS, APPROVAL_KEY]);
    stand?.close();
    ways?.close();
    if (problems.length) {
        console.error(`--- the preview's terminal:\n${stand?.terminal.lines.join('\n') ?? ''}`);
        console.error(`--- the app:\n${output.join('\n')}`);
        if (ways?.heard.length) console.error(`--- the listener for the frame's ways heard:\n${ways.heard.map((event) => JSON.stringify(event)).join('\n')}`);
        console.error(`FAIL: ${problems.join('\nFAIL: ')}`);
        process.exit(1);
    }
    console.log(`APP E2E PASS on ${leg}${HAS_PROJECTS ? '' : ' without Projects'}: ${said.filter(({ what }) => what === 'RAN').length} runs, every check held`);
    process.exit(0);
}

// A phone's system turned dark or light, as its user turns it.
function turnTheme(theme) {
    if (platform === 'ios') execFileSync('xcrun', ['simctl', 'ui', device, 'appearance', theme]);
    if (platform === 'android') execFileSync(adb, ['shell', 'cmd', 'uimode', 'night', theme === 'dark' ? 'yes' : 'no']);
}

// Where a screenshot of the name goes, an earlier one removed.
function shotFile(name) {
    mkdirSync(shotsDir, { recursive: true });
    const file = join(shotsDir, `${leg}-${name}.png`);
    rmSync(file, { force: true });
    return file;
}
// The command that takes a phone's screen to the file; Android's writes it to its output.
const phoneShot = (file) => (platform === 'ios' ? ['xcrun', ['simctl', 'io', device, 'screenshot', file]] : [adb, ['exec-out', 'screencap', '-p']]);
const execAsync = promisify(execFile);

// A screen the flow shows, kept on macOS, in the Simulator and on the emulator, as the flow asks for it and waits for the
// answer. The commands run beside the run, which goes on answering the app and its stand-in for crossbind cloud.
async function screenshot({ name }) {
    if (!shotsDir) return;
    const file = shotFile(name);
    const startedAt = Date.now();
    // A command that does not end runs again, once, as CI's Simulator has stood still for over a minute. The second fails
    // the shot by its name, where the page would wait out the run's deadline, with what tells its cause.
    const take = (command, args, options) => {
        const once = () => execAsync(command, args, { ...options, timeout: SHOT_MS });
        return once().catch((error) => {
            if (!error.killed) throw error;
            console.log(`note: the screenshot ${name} did not end in ${SHOT_MS / 1000} s; it is taken again`);
            return once();
        }).catch((error) => {
            if (!error.killed) throw error;
            throw new Error(`the screenshot ${name} did not end in ${SHOT_MS / 1000} s twice, ${pastDeadline(name, startedAt)}`);
        });
    };
    if (isPhone) {
        const { stdout } = await take(...phoneShot(file), { encoding: 'buffer', maxBuffer: 64 * MB });
        if (platform === 'android') writeFileSync(file, stdout);
    } else if (process.platform === 'darwin') {
        await captureWindow(opened.child.pid, file, take);
    }
    if (existsSync(file)) shotsTaken.push(name);
}

// Said where a shot passed its deadline: how long its step had run, whether the command's process was still there, and
// on a phone what the device logged since the shot began, the Simulator's whole log.
function pastDeadline(name, startedAt) {
    const step = said.findLast((entry) => entry.what === 'STEP');
    const ran = step ? `${Math.round((Date.now() - step.at) / 1000)} s into the step ${JSON.stringify(step.value)}` : 'before any step';
    const left = isPhone && platform === 'ios' ? spawnSync('pgrep', ['-fl', `simctl io ${device} screenshot`], { encoding: 'utf8' }).stdout.trim() : '';
    const command = `its command's process ${left ? `still there: ${left.split('\n').join('; ')}` : 'gone'}`;
    if (isPhone) console.error(`--- what the device logged since the screenshot ${name} began:\n${deviceLog({ platform, adb, device, since: startedAt / 1000, whole: true })}`);
    return `${ran}; ${command}`;
}

// A runner has no camera or microphone, and Chromium looks for a device before it reads the frame's origin and policy:
// WebView2 gets fake ones, so that the frame's request meets its refusal. The fake devices alone, never the switch that
// would answer a question for the user.
const FAKE_DEVICES = process.platform === 'win32' ? { WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS: '--use-fake-device-for-media-stream' } : {};

async function launch(args = []) {
    const env = { CROSSBIND_APP_CONSOLE: '1', ...(isPhone ? {} : FAKE_DEVICES) };
    if (isPhone) {
        const project = `${ROOT}/release/${NAME}-${platform}`;
        if (!existsSync(project)) finish([`${project} is missing: run \`CROSSBIND_APP_E2E=1 pnpm build\` first`]);
        if (platform === 'android') {
            const { adbPath } = await import('@crossbind/extension-app/src/actions/androidDevice.js');
            adb = adbPath();
            for (const port of [RUN_PORT, CLOUD_PORT, SNAPSHOTS_PORT, WAYS.http, WAYS.preconnect, WAYS.preconnectPage]) execFileSync(adb, ['reverse', `tcp:${port}`, `tcp:${port}`]);
        } else if (!built) {
            const others = otherOwnersOf(LINK_SCHEME).filter((id) => id !== TEST_ID);
            if (others.length) finish([`this Simulator has other apps of the scheme ${LINK_SCHEME}, to which iOS may hand the run's links: ${others.join(', ')}; uninstall them (xcrun simctl uninstall booted <id>) first`]);
            const approved = spawnSync('xcrun', ['simctl', 'spawn', 'booted', 'defaults', 'write', SCHEME_APPROVALS, APPROVAL_KEY, '-string', TEST_ID], { encoding: 'utf8' });
            if (approved.status !== 0) finish([`the Simulator took no answer for ${LINK_SCHEME}'s links: ${approved.stderr.trim()}`]);
        }
        // The test build's own id alone, which the command holds the app to before it installs or removes anything, and a
        // run that starts with none of the app's data: the first start removes it, and the next ones open the same build.
        const { default: openOnPhone } = await import('@crossbind/extension-app/src/actions/openOnPhone.js');
        const isFirst = !built;
        opened = await openOnPhone(ROOT, platform, { id: TEST_ID, ...(isFirst ? { clean: true } : { file: built }) })
            .catch((error) => finish([`${error.message}${error.message.includes(`, not ${TEST_ID}:`) ? '\nBuild it with CROSSBIND_APP_E2E=1.' : ''}`]));
        ({ file: built, device } = opened);
        if (isFirst && platform === 'ios') holdDeclared(built);
    } else {
        const executable = isMsix ? join(process.env.LOCALAPPDATA, 'Microsoft', 'WindowsApps', `${NAME}.exe`)
            : isInstalled ? `/usr/bin/${NAME}`
                : process.platform === 'darwin' ? `${ROOT}/release/${NAME}.app/Contents/MacOS/${NAME}`
                    : `${ROOT}/release/${NAME}-${process.platform}-${process.arch}/${NAME}${process.platform === 'win32' ? '.exe' : ''}`;
        // An MSIX package's alias is a reparse point that only Windows' process creation follows.
        if (!isMsix && !existsSync(executable)) finish([`${executable} is missing: run \`CROSSBIND_APP_E2E=1 pnpm build\` first`]);
        refuseAnotherId(desktopIdOf(executable), shippedApp());
        if (leg === 'macos' && !opened) holdDeclared(shippedApp());
        const child = spawn(executable, args, { env: { ...process.env, ...env } });
        opened = {
            child, close: () => endTree(child), executable, place: placeOf(executable),
        };
    }
    let partial = '';
    const take = (chunk) => {
        const lines = `${partial}${chunk}`.split(/\r?\n/);
        partial = lines.pop();
        lines.forEach(heard);
    };
    opened.child.stdout.on('data', take);
    opened.child.stderr.on('data', take);
    opened.onExit = (code) => setTimeout(() => finish([`the app exited with ${code}`]), SETTLE_MS);
    opened.child.once('exit', opened.onExit);
    watchStart();
}

// Each start's own deadline: a page that says nothing, or says LOADED and has its first ask of the run unanswered, fails
// the run with what the device logged since that start, where the run would wait out its own deadline.
let starts = 0;
function watchStart() {
    starts += 1;
    const start = starts;
    const from = said.length;
    const since = isPhone ? deviceNow({ platform, adb }) : undefined;
    setTimeout(() => {
        const heard = said.slice(from).map(({ what }) => what);
        if (start !== starts || heard.includes('START')) return;
        const problem = heard.includes('LOADED')
            ? `the app's page loaded at its start ${start} and did not start its flow in ${FIRST_LINES_MS / 1000} s: its first ask of the run had no answer`
            : `the app's page said nothing in ${FIRST_LINES_MS / 1000} s after its start ${start}${start === 1 ? ': is this a test build (CROSSBIND_APP_E2E=1)?' : ''}`;
        if (isPhone) console.error(`--- what the device logged since the start ${start}:\n${deviceLog({ platform, adb, device, name: NAME, since })}`);
        finish([problem]);
    }, FIRST_LINES_MS).unref();
}

const sleep = (ms) => new Promise((done) => {
    setTimeout(done, ms);
});

// iOS hands a link of a scheme two apps claim to either of them: the run's links need the test build to be its only
// owner in the Simulator, as in CI's.
function otherOwnersOf(scheme) {
    const listed = JSON.parse(execFileSync('plutil', ['-convert', 'json', '-o', '-', '--', '-'], {
        input: execFileSync('xcrun', ['simctl', 'listapps', 'booted']), encoding: 'utf8', maxBuffer: 64 * 1024 * 1024,
    }));
    return Object.values(listed).filter((app) => app.ApplicationType === 'User' && spawnSync('plutil', ['-extract', 'CFBundleURLTypes', 'json', '-o', '-', join(app.Path, 'Info.plist')], { encoding: 'utf8' }).stdout.includes(`"${scheme}"`))
        .map((app) => app.CFBundleIdentifier);
}

// The run installs, opens and removes the test build's own id alone (e2e/test-build.mjs): a build of the app's id would
// take the place of the app its user installed, its data and its sign-in.
function refuseAnotherId(id, app) {
    if (id !== TEST_ID) finish([`${app} is ${id ?? 'of no id the run reads'}, not the run's own ${TEST_ID}: build it with CROSSBIND_APP_E2E=1`]);
}
const bundleIdOf = (app) => execFileSync('plutil', ['-extract', 'CFBundleIdentifier', 'raw', '-o', '-', join(app, 'Info.plist')], { encoding: 'utf8' }).trim();

const previewApp = () => config.extensions.find(({ name }) => name === 'preview').gives['app:part'];

// What the Apple app the run first opens declares of what a build without Projects leaves out (scripts/declared.mjs),
// held to its build: none without Projects; with them, each as the config and the extension give it, which shows that
// the reading reads.
function declaredWithProjects() {
    const own = previewApp();
    const [microphone, location] = [appSettings.permissions.microphone?.en, appSettings.permissions.location?.en];
    return {
        ...own[leg].plist,
        NSMicrophoneUsageDescription: microphone,
        NSLocationWhenInUseUsageDescription: location,
        ...(leg === 'macos' ? {
            NSLocationUsageDescription: location,
            'com.apple.security.device.audio-input': true,
            'com.apple.security.device.microphone': true,
            'com.apple.security.personal-information.location': true,
        } : { 'com.apple.developer.associated-domains': [...new Set(own.links.map((link) => `applinks:${link.split('/')[0]}`))] }),
    };
}
function holdDeclared(app) {
    const declared = declaredOf(app);
    const camera = declaredOf(app, CAMERA_KEYS);
    const scheme = declaredOf(app, SCHEME_KEYS);
    console.log(`APP E2E DECLARES on ${leg}: ${JSON.stringify(declared)}, the camera's ${JSON.stringify(camera)} and the scheme ${JSON.stringify(scheme)}`);
    const expected = HAS_PROJECTS ? declaredWithProjects() : {};
    // Both builds declare the camera for Learn's camera step, its usage text and on macOS its entitlement, and the app's
    // scheme, which the sign-in returns to.
    const expectedCamera = { NSCameraUsageDescription: appSettings.permissions.camera.en, ...(leg === 'macos' ? { 'com.apple.security.device.camera': true } : {}) };
    const expectedScheme = { CFBundleURLTypes: [{ CFBundleURLName: TEST_ID, CFBundleURLSchemes: previewApp().urlSchemes }] };
    const problems = [];
    if (!isDeepStrictEqual(declared, expected)) problems.push(`${app} declares ${JSON.stringify(declared)}, where the app ${HAS_PROJECTS ? 'with' : 'without'} Projects declares ${JSON.stringify(expected)}`);
    if (!isDeepStrictEqual(camera, expectedCamera)) problems.push(`${app} declares the camera's ${JSON.stringify(camera)}, where each build declares ${JSON.stringify(expectedCamera)}`);
    if (!isDeepStrictEqual(scheme, expectedScheme)) problems.push(`${app} declares the scheme ${JSON.stringify(scheme)}, where each build declares ${JSON.stringify(expectedScheme)}`);
    if (problems.length) finish(problems);
}
// A desktop build's id: its bundle's on macOS, its package's identity for an MSIX, else the one its executable carries.
function desktopIdOf(executable) {
    if (process.platform === 'darwin') return bundleIdOf(`${ROOT}/release/${NAME}.app/Contents`);
    if (isMsix) return /<Identity\b[^>]*\bName="([^"]+)"/.exec(execFileSync('tar', ['-xOf', shippedApp(), 'AppxManifest.xml'], { encoding: 'utf8' }))?.[1];
    return readFileSync(executable).includes(TEST_ID) ? TEST_ID : null;
}

// The app ended `kill`, at once: a desktop app's process, the Simulator's terminate, Android's force-stop; or `user`,
// as its user ends it where a run can: a Windows app's windows asked to close, an iOS app sent to the background by
// another's launch and then ended, as a swipe ends it, and an Android app left by Home and then ended. On macOS and
// Linux the run only kills the app.
async function endApp(how) {
    const { child, onExit } = opened;
    child.off('exit', onExit);
    const ended = new Promise((done) => {
        if (child.exitCode !== null || child.signalCode !== null) done();
        else child.once('exit', done);
    });
    if (how === 'user' && platform === 'ios') execFileSync('xcrun', ['simctl', 'launch', device, 'com.apple.Preferences']);
    if (how === 'user' && platform === 'android') execFileSync(adb, ['shell', 'input', 'keyevent', 'KEYCODE_HOME']);
    if (how === 'user' && leg === 'windows') {
        spawnSync('taskkill', ['/pid', String(child.pid)]);
        await Promise.race([ended, sleep(CLOSE_MS)]);
    }
    opened.close();
    if (!isPhone) await ended;
}

async function relaunch() {
    const { how, waitMs } = RESTARTS[leg];
    await sleep(waitMs);
    await endApp(how);
    await launch();
}

// A link handed to the running app as its system hands one: Android's app link to the app it names; on iOS the app's
// scheme opened in the Simulator; on macOS LaunchServices' open; on Windows and Linux a second start with the link,
// which hands it to the running app's instance and leaves.
async function handLink(url) {
    linkedAt = said.length;
    if (platform === 'android') {
        execFileSync(adb, ['shell', `am start -W -a android.intent.action.VIEW -p ${TEST_ID} -d '${url}'`]);
    } else if (platform === 'ios') {
        // The answer written again before each link, as an install of the app may put it away.
        spawnSync('xcrun', ['simctl', 'spawn', device, 'defaults', 'write', SCHEME_APPROVALS, APPROVAL_KEY, '-string', TEST_ID]);
        execFileSync('xcrun', ['simctl', 'openurl', device, url]);
    } else if (process.platform === 'darwin') {
        // macOS hands a link to the app that runs by an Apple Event, as LaunchServices opens it: a second start of its
        // executable would be a second app.
        execFileSync('open', ['-a', shippedApp(), url]);
    } else {
        const second = spawn(opened.executable, [url], { stdio: 'ignore' });
        const hasLeft = await Promise.race([new Promise((done) => {
            second.once('exit', () => done(true));
        }), sleep(HAND_MS).then(() => false)]);
        if (!hasLeft) {
            endTree(second);
            throw new Error(`a second start with a link did not leave in ${HAND_MS / 1000} s: the app that runs did not take it`);
        }
    }
}
// The system's clipboard as the run reads it past the page, on the legs readsClipboard() names (e2e/clipboard.mjs).
const canReadClipboard = readsClipboard(platform, process.platform);
function clipboardText() {
    if (!canReadClipboard) return null;
    if (process.platform === 'darwin') return execFileSync('pbpaste', { encoding: 'utf8' });
    const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => key.toLowerCase() !== 'psmodulepath'));
    const read = spawnSync('powershell', ['-NoProfile', '-NonInteractive', '-Command', '[Console]::OutputEncoding = [Text.Encoding]::UTF8; Get-Clipboard -Raw'], { encoding: 'utf8', env });
    if (read.status !== 0) throw new Error(`Windows PowerShell read no clipboard: ${read.stderr}`);
    return read.stdout.replace(/\r?\n$/, '');
}
// The system's message dialog, read and pressed as its user would where a run can: through UI Automation on Windows and
// uiautomator on Android. Elsewhere no run reaches its buttons.
const canPressDialog = platform === 'android' || leg === 'windows';
let dialogs = null;
async function dialogOf({ read, press: button }) {
    if (!canPressDialog) return { canPress: false };
    dialogs ??= questionsOn({
        platform: leg, adb: () => adb, applicationId: () => TEST_ID, appPid: () => opened.child.pid, appTitle: appSettings.name,
    });
    if (read) return { canPress: true, dialog: await dialogs.read() };
    if (button) await dialogs.press(null, button);
    return { canPress: true };
}
// Learn's camera step on this leg: whether the run lets it take a picture, none on macOS, whose own question for the
// camera comes before the page hears of it and waits for a person; whether the leg has a camera, the Simulator's mock
// one, the emulator's emulated one, WebView2's fake one, none on a Linux runner; and whether the run answers the
// system's own question, as Android's asks for the app and the run reads and presses it like the app's dialog.
const CAMERA = Object.freeze({ canAllow: leg !== 'macos', hasCamera: leg !== 'linux', answersSystem: platform === 'android' });
const CAMERA_QUESTION_MS = 30000;
const CAMERA_BUTTONS = { allow: /^while using the app$/i, deny: /^don.t allow$/i };
// The system's own question for the camera, on Android its permission controller's: its words, once it is up, and the
// button the flow names pressed.
async function cameraQuestion({ press: button }) {
    if (!CAMERA.answersSystem) return { words: null };
    const until = Date.now() + CAMERA_QUESTION_MS;
    for (;;) {
        const own = screenOf(adb).filter((node) => node.package?.includes('permissioncontroller') && node.text);
        const target = own.find((node) => CAMERA_BUTTONS[button].test(node.text));
        if (target) {
            execFileSync(adb, ['shell', 'input', 'tap', ...centerOf(target)]);
            return { words: own.map((node) => node.text), pressed: target.text };
        }
        if (Date.now() > until) throw new Error(`the system's question for the camera did not come in ${CAMERA_QUESTION_MS / 1000} s: ${JSON.stringify(own.map((node) => node.text))}`);
        await sleep(SETTLE_MS);
    }
}
// The system's form and menu of Learn's steps, answered as their user would where the run can, on Android: a field's
// text typed, then a button or a choice pressed.
async function answerNative({ field, text, press: button }) {
    if (platform !== 'android') return { canAnswer: false };
    if (field) {
        await touchWords(field);
        execFileSync(adb, ['shell', 'input', 'text', text]);
    }
    if (button) await touchWords(button);
    return { canAnswer: true };
}
// A phone's tabs as Android draws them, the app's own under its page: their words, once each is on the screen.
function tabsOnScreen() {
    if (platform !== 'android') return null;
    return screenOf(adb).filter((node) => node.package === TEST_ID && node.class === 'android.widget.RadioButton').map(({ text, checked }) => ({ text, isSelected: checked === 'true' }));
}
// The side of a phone's screen its chosen tab is on.
async function chosenSide() {
    if (platform === 'ios') {
        const file = join(tmpdir(), `${TEST_ID}-tabs.bmp`);
        await execAsync('xcrun', ['simctl', 'io', device, 'screenshot', '--type=bmp', file], { timeout: SHOT_MS });
        const side = chosenSideIn(readFileSync(file));
        rmSync(file);
        return side;
    }
    const nodes = screenOf(adb);
    const chosen = nodes.find((node) => node.package === TEST_ID && node.class === 'android.widget.RadioButton' && node.checked === 'true');
    const [, , width] = nodes[0].bounds.match(/\d+/g).map(Number);
    return chosen && (Number(centerOf(chosen)[0]) < width / 2 ? 'left' : 'right');
}
// A phone's app sent to the background and brought back as its user does: Home or another app, then the app's icon,
// which brings back the task it started. The run starts an Android app's task by crossbind's intent, which names the
// activity alone, and brings it back by the same: the icon's would start a second activity in that task where the
// app's launch mode is standard, as an app's without Projects is, a page of its own loading beside the first.
async function awayAndBack() {
    await sendAway();
    await sleep(AWAY_MS);
    if (platform === 'ios') execFileSync('xcrun', ['simctl', 'launch', device, TEST_ID]);
    if (platform === 'android') {
        execFileSync(adb, ['shell', 'am', 'start', '-W', '-n', `${TEST_ID}/${ANDROID_ACTIVITY}`]);
        const count = activitiesOf();
        if (count !== 1) throw new Error(`the app came back with ${count} activities in its task, each with a page of its own that runs the flow`);
    }
    return {};
}
// The activities of the test build's in its task on Android.
const activitiesOf = () => execFileSync(adb, ['shell', 'dumpsys', 'activity', 'activities'], { encoding: 'utf8' })
    .match(new RegExp(`Hist +#\\d+: ActivityRecord\\{\\S+ \\S+ ${TEST_ID.replaceAll('.', '\\.')}/`, 'g'))?.length ?? 0;
// The app sent to the background as its user sends it: Home on Android, another app opened on iOS.
async function sendAway() {
    if (platform === 'android') execFileSync(adb, ['shell', 'input', 'keyevent', 'KEYCODE_HOME']);
    if (platform === 'ios') execFileSync('xcrun', ['simctl', 'launch', device, 'com.apple.Preferences']);
}
// The app ended after the flow kept its next step, which the web view writes to the disk a moment after: as the restart
// ends it, so many ms after or as its user ends it (a Windows app's windows asked to close).
async function endAppKept() {
    const { how, waitMs } = RESTARTS[leg];
    await sleep(waitMs);
    await endApp(how);
}
// A link at a cold start: on a desktop the app started with it; on a phone, started and handed it before its page loads.
// `simctl launch` goes on after it returns: a link handed before the app runs starts the app itself, which the launch
// then ends (--terminate-running-process), so on iOS the link waits for the line the launch prints as the app runs.
async function coldLink(url) {
    await endAppKept();
    if (!isPhone) {
        await launch([url]);
        return;
    }
    const from = output.length;
    await launch();
    if (platform === 'ios') await linePrinted(from, new RegExp(`^${TEST_ID.replaceAll('.', '\\.')}: \\d+$`), "the app's launch in the Simulator");
    await handLink(url);
}
async function linePrinted(from, pattern, what) {
    for (let waited = 0; !output.slice(from).some((line) => pattern.test(line.trim())); waited += POLL_MS) {
        if (waited > START_MS) throw new Error(`${what} printed nothing in ${START_MS / 1000} s`);
        await sleep(POLL_MS);
    }
}
// The app Android resumes now, by its package. Android 12 names it mResumedActivity.
const resumedApp = () => /(?:topResumedActivity=|mResumedActivity: )\S+ \S+ (\S+)\//.exec(execFileSync(adb, ['shell', 'dumpsys', 'activity', 'activities'], { encoding: 'utf8' }))?.[1] ?? null;
// The app resumed in the test build's place within ms, or null: a moment with no activity resumed, between the app's and
// the next, is no leave.
async function leftWithin(ms) {
    for (const until = Date.now() + ms; Date.now() < until; await sleep(POLL_MS)) {
        const left = resumedApp();
        if (left !== null && left !== TEST_ID) return left;
    }
    return null;
}
// Back on Android, as its user presses it. One that is to keep the app in front and leaves it fails the run at once, by
// what resumed, as the page that asked no longer runs to hear an answer; one that leaves the app leaves it to the
// launcher, and the run starts it again.
async function pressBack(isLeaving) {
    execFileSync(adb, ['shell', 'input', 'keyevent', 'KEYCODE_BACK']);
    if (!isLeaving) {
        let resumed = await leftWithin(SETTLE_MS);
        for (const until = Date.now() + LEAVE_MS; !resumed && Date.now() < until; await sleep(POLL_MS)) resumed = resumedApp();
        if (resumed !== TEST_ID) finish([`a Back that was to keep the app in front left it: ${resumed ?? 'no activity'} is resumed`]);
        return { inFront: true };
    }
    const left = await leftWithin(LEAVE_MS);
    if (!left) throw new Error(`Back on the app's page at an area's root did not leave the app: ${resumedApp() ?? 'no activity'} is resumed`);
    leftAfterBack = left;
    await endAppKept();
    await launch();
    return { left };
}
// Back at Learn's root right after Learn and the Playground, pressed again as its user would until the app leaves: how
// many Backs it took and what resumed; then the app started again.
async function backsToLeave() {
    for (let presses = 1; presses <= MAX_BACKS; presses += 1) {
        execFileSync(adb, ['shell', 'input', 'keyevent', 'KEYCODE_BACK']);
        const left = await leftWithin(LEAVE_MS);
        if (left) {
            learnBackLeft = { presses, left };
            await endAppKept();
            await launch();
            return learnBackLeft;
        }
    }
    throw new Error(`${MAX_BACKS} Backs at Learn's root did not leave the app`);
}
// Close preview, in the preview's own menu: on Android its pill and the menu's item, by uiautomator and a tap; on Windows
// the item of the window's system menu, by the command its click sends.
async function pressClose() {
    if (leg === 'windows') {
        await questionsOn({ platform: 'windows', appPid: () => opened.child.pid, appTitle: appSettings.name }).pressMenu('Close preview');
        return;
    }
    await touch((node) => node.includes(`package="${TEST_ID}"`) && node.includes(` – ${appSettings.name}"`), 'the pill');
    await touch((node) => node.includes('text="Close preview"'), "the pill's menu's Close preview");
}
// A touch on Android, as its user's, at the first node of the screen's tree `test` takes, once it is there.
async function touch(test, what) {
    for (let tries = 0; ; tries += 1) {
        const node = execFileSync(adb, ['exec-out', 'uiautomator', 'dump', '/dev/tty'], { encoding: 'utf8' }).match(/<node\b[^>]*>/g)?.find(test);
        if (node) {
            const [left, top, right, bottom] = /bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/.exec(node).slice(1).map(Number);
            execFileSync(adb, ['shell', 'input', 'tap', String(Math.round((left + right) / 2)), String(Math.round((top + bottom) / 2))]);
            return;
        }
        if (tries > 30) throw new Error(`${what} is not on the screen to touch`);
        await sleep(300);
    }
}
// A control of the system's over the app's page, touched by its words.
const touchWords = (words) => touch((node) => node.includes(`package="${TEST_ID}"`) && node.includes(`text="${words}"`), `"${words}"`);
// An area's tab, the system's too, under a page that reads the area's name as well.
const touchTab = (name) => touch((node) => node.includes(`package="${TEST_ID}"`) && node.includes('class="android.widget.RadioButton"') && node.includes(`text="${name}"`), `the tab "${name}"`);

// --persistence: the flow's restart note, which it writes after an edit as its user's last moment would, and the app
// ended as the plan has it, so many ms after the run heard the note: the start that follows says whether it reached
// the disk.
const plan = [
    ...DELAYS_MS.flatMap((delay) => Array.from({ length: TRIALS }, () => ({ how: 'kill', delay }))),
    ...(USER_ENDS.has(leg) ? Array.from({ length: TRIALS }, () => ({ how: 'user', delay: 0 })) : []),
];
const measured = [];
let pending = null;
async function settle() {
    await sleep(SETTLE_WRITE_MS);
    await endApp(RESTARTS[leg].how);
}
async function report() {
    await settle();
    const keys = [...new Set(measured.map(({ how, delay }) => `${how} ${delay}`))];
    const rows = keys.map((key) => {
        const of = measured.filter(({ how, delay }) => `${how} ${delay}` === key);
        return `${key} ms: kept ${of.filter(({ isKept }) => isKept).length} of ${of.length}`;
    });
    console.log(`APP E2E PERSISTENCE on ${leg}:\n${rows.join('\n')}`);
    process.exit(0);
}
async function measure(what, value) {
    if (what === 'RESTART') {
        pending = plan.shift();
        await sleep(pending.delay);
        await endApp(pending.how);
        await launch();
        return;
    }
    if (what !== 'START') return;
    if (pending) {
        measured.push({ ...pending, isKept: value.step === 'restarted' });
        console.log(`APP E2E PERSISTENCE on ${leg}: ${pending.how} ${pending.delay} ms ${value.step === 'restarted' ? 'kept' : 'lost'}`);
        pending = null;
        if (!plan.length) {
            await report();
            return;
        }
    }
    if (value.step === 'restarted') {
        await settle();
        await launch();
    }
}

function act(what, value) {
    if (isMeasuring) {
        if (what === 'FAIL') finish([`the flow: ${value}`]);
        said.push({ what, value, at: Date.now() });
        measure(what, value).catch((error) => finish([`the measure: ${error.message}`]));
        return;
    }
    if (what === 'START' && value.step !== 'restarted' && said.some((entry) => entry.what === 'RESTART')) {
        finish(['the page started anew after the restart: what it stored before it went did not reach the disk']);
    }
    said.push({ what, value, at: Date.now() });
    if (what === 'FAIL') {
        // The step the link was handed in, or for a link at a cold start the step that read it.
        const isAfterLink = platform === 'ios' && linkedAt !== null && said.slice(linkedAt).filter((entry) => entry.what === 'STEP').length <= 1;
        const question = `iOS hands a link of ${LINK_SCHEME} from outside the app once its user answered "Open in “${appSettings.name}”?": the answer the run wrote in the Simulator's ${SCHEME_APPROVALS} did not hold`;
        finish([`the flow: ${value}`, ...(isAfterLink ? [question] : [])]);
    }
    if (what === 'RESTART') relaunch().catch((error) => finish([`the restart: ${error.message}`]));
    if (what === 'THEME' && isPhone) turnTheme(value);
    if (what === 'STOPPED') console.log(`note: a run said "${value}"; it runs again`);
    if (what === 'END') checks().then(finish);
}

function heard(line) {
    output.push(line);
    const found = SAID.exec(line);
    if (!found) return;
    const [, what, json] = found;
    const value = json === undefined ? null : JSON.parse(json);
    if (what !== 'PART') {
        act(what, value);
        return;
    }
    const texts = parts.get(value.report) ?? [];
    texts[value.at] = value.text;
    parts.set(value.report, texts);
    if (texts.filter((text) => text !== undefined).length === value.count) {
        parts.delete(value.report);
        act(value.what, JSON.parse(texts.join('')));
    }
}

const textOf = (run) => run.lines.map((line) => line.text).join('\n');

// The frame's probe: no channel to the app's functions but one the app's host refuses it, none of the page's storage,
// and no request off the frame: each the sandbox page's policy blocked before it was sent, as its violation shows.
const PROBE_REQUESTS = Object.freeze({
    fetchSite: 'https://crossbind.dev/', image: 'https://crossbind.dev/og.png', beacon: 'https://crossbind.dev/', socket: 'wss://crossbind.dev/', dynamicImport: 'https://crossbind.dev/probe.js',
});
function probeProblems(probe) {
    if (!probe) return ["the frame's probe printed nothing"];
    const { results, blocked } = probe;
    const problems = [];
    const check = (isHeld, problem) => {
        if (!isHeld) problems.push(problem);
    };
    check(results.token === 'answered undefined', `the frame has the page's token: ${results.token}`);
    check(results.pageToken.startsWith('refused SecurityError'), `the frame reads the page's token: ${results.pageToken}`);
    check(/^answered no channel$|does not carry the page's token|may not call the app's module/.test(results.webkit), `the frame's call through WebKit's handler: ${results.webkit}`);
    check(/^answered (no channel|a channel, posted)$/.test(results.webview2), `the frame's WebView2 channel: ${results.webview2}`);
    check(!said.some(({ what }) => what === 'HEARD'), "a frame's message reached the app's host: it printed the frame's console line");
    for (const store of ['localStorage', 'indexedDB', 'opfs']) check(results[store].startsWith('refused'), `the frame reached ${store}: ${results[store]}`);
    check(results.cookie.startsWith('refused') || results.cookie === 'answered ""', `the frame read cookies: ${results.cookie}`);
    const unblocked = [...blocked];
    const take = (test) => {
        const at = unblocked.findIndex(test);
        if (at >= 0) unblocked.splice(at, 1);
        return at >= 0;
    };
    for (const [request, url] of Object.entries(PROBE_REQUESTS)) check(take((uri) => uri === url), `the frame's ${request} was not blocked before it was sent: ${results[request]}, blocked ${JSON.stringify(blocked)}`);
    // WebView2 names a blocked URL of a scheme of the app's own by that scheme alone.
    check(take((uri) => uri.endsWith('/index.html') || uri === 'crossbind'), `the frame's request of the app's own page was not blocked: ${results.fetchApp}, blocked ${JSON.stringify(blocked)}`);
    return problems;
}

// What the flow reported, held to each rule.
async function checks() {
    const problems = [];
    const check = (isHeld, problem) => {
        if (!isHeld) problems.push(problem);
    };
    const all = (what) => said.filter((entry) => entry.what === what).map((entry) => entry.value);
    const one = (what) => all(what)[0];

    const starts = all('START');
    const restarts = said.findIndex(({ what }) => what === 'RESTART');
    check(starts[0]?.at === 0 && starts.at(-1)?.step === 'restarted' && said.slice(restarts).filter(({ what }) => what === 'START').every(({ value }) => value.step === 'restarted'),
        `the flow did not start, go on where each load left it, and start again after the restart: ${JSON.stringify(starts.map(({ at, step }) => [at, step]))}`);
    starts.forEach((start) => check(ORIGIN.test(start.origin), `the page's origin is ${start.origin}`));

    const themed = one('THEMED');
    check(themed?.shown === themed?.system, `the page's theme is ${themed?.shown} where the system's is ${themed?.system}`);
    check(themed && themed.background !== themed.flipped && themed.after === themed.background, `the page's colours do not follow [data-theme]: ${JSON.stringify(themed)}`);
    if (isPhone) check(all('FOLLOWED').length >= 2, `the page did not follow the system's dark and light: ${JSON.stringify(all('FOLLOWED'))}`);

    // Every step and every sample ran from the app's own files, its output as the site's demo build checks it.
    const steps = stepsOf('');
    const rows = sectionsOf(steps).map((section) => ({ part: section.label, rows: section.pages.map((page) => `${page.number} ${page.title}`) }));
    check(JSON.stringify(one('LEARN')) === JSON.stringify(rows), `Learn lists ${JSON.stringify(one('LEARN'))}`);
    const sampleOfRow = new Map(rows.flatMap((section) => section.rows).map((row, index) => [row, steps[index].sample]));
    const expected = new Map(DEMOS.filter((demo) => demo.kind === 'sample').map((demo) => [demo.id.replace(/^sample-/, ''), demo.expect]));
    const ran = all('RAN');
    const learnRuns = ran.filter((run) => run.area === 'learn').length;
    const playgroundRuns = ran.filter((run) => run.area === 'playground').length;
    const ownRuns = steps.length - DEVICE_STEPS.length;
    check(learnRuns === ownRuns, `${learnRuns} steps of Learn ran, of ${ownRuns}`);
    check(playgroundRuns === expected.size, `${playgroundRuns} samples of the Playground ran, of ${expected.size}`);
    for (const run of ran) {
        const sample = run.sample ?? sampleOfRow.get(run.row);
        const where = `${run.area} ${run.row ?? run.sample}`;
        check(!run.notice && run.lines.every((line) => !line.isError), `${where} failed: ${run.notice ?? textOf(run)}`);
        check(textOf(run).includes(expected.get(sample)), `${where} did not print "${expected.get(sample)}": ${textOf(run)}`);
        check(run.frame?.hidden === true && run.frame.sandbox === 'allow-scripts' && run.frame.src === '/playground/sandbox.html'
            && run.frame.width === 0 && run.frame.height === 0, `${where} ran in ${JSON.stringify(run.frame)}`);
    }

    const languages = one('LANGUAGES');
    check(isDeepStrictEqual(languages?.rows, ['System language', ...LANGUAGES.map(({ name }) => name)]), `Settings › Language lists ${JSON.stringify(languages?.rows)}`);
    for (const code of ['tr', 'ar', 'en']) {
        await setLanguage(code);
        const names = areasOf(HAS_PROJECTS).map((name) => t(name));
        const shown = {
            dir: directionOf(code) ?? 'ltr', area: t('Settings'), crumb: `‹ ${t('Settings')}`, title: t('Language'), areas: isPhone ? [] : names, isMarked: true, crumbAtStart: directionOf(code) !== 'rtl',
            tabs: platform === 'android' ? names.map((text) => ({ text, isSelected: text === t('Settings') })) : null,
        };
        check(isDeepStrictEqual({ ...languages?.shown[code], ...(platform === 'ios' && { tabs: null }) }, shown), `in ${code} the page showed ${JSON.stringify(languages?.shown[code])}, not ${JSON.stringify(shown)}`);
    }

    const r6 = one('R6');
    check(r6 && r6.out.height <= MAX_SHARE * r6.viewport.height + 1, `the output takes ${r6?.out.height} of ${r6?.viewport.height} px with ${r6?.row}'s ${r6?.lines} lines`);
    if (isPhone) {
        check(r6?.areas === null, `the page shows areas of its own on a phone, whose tabs are the system's: ${JSON.stringify(r6?.areas)}`);
        const names = areasOf(HAS_PROJECTS).map((text) => ({ text, isSelected: text === 'Learn' }));
        if (platform === 'android') check(JSON.stringify(r6?.tabs) === JSON.stringify(names), `the tabs on the screen are ${JSON.stringify(r6?.tabs)}`);
    } else {
        check(r6 && r6.areas.bottom > r6.areas.top && r6.areas.right > r6.areas.left && r6.areas.top >= 0 && r6.areas.left >= 0
            && r6.areas.bottom <= r6.viewport.height + 1 && r6.areas.right <= r6.viewport.width + 1, `the areas are not in view: ${JSON.stringify(r6)}`);
    }
    check(r6?.frame?.hidden === true, `R6's run was not hidden: ${JSON.stringify(r6?.frame)}`);

    const place = one('PLACE');
    check(place && place.left > 0 && place.opened === 0 && Math.abs(place.back - place.left) <= 1, `Learn's list did not stay where its user left it, or a step opened off its top: ${JSON.stringify(place)}`);
    if (platform === 'android') {
        const tabs = one('TABS');
        check(tabs?.playground && tabs.learn && tabs.root, `a touch on a tab did not show its area, or did not go back to its root: ${JSON.stringify(tabs)}`);
    }

    const [main, native] = all('EDITED');
    check(main && textOf(main).includes('Hello, a typed edit!') && !main.notice, `an edited main.js did not run: ${main && (main.notice ?? textOf(main))}`);
    check(native?.runOff === true && native.why === COMPILE_OFF.playground && native.title === COMPILE_OFF.playground && native.signIn === true, `an edited C++ file left Run ${JSON.stringify(native)}`);
    const unedited = one('UNEDITED');
    check(unedited?.runOff === false && unedited.why === null && unedited.reset === false, `Discard left the bench ${JSON.stringify(unedited)}`);
    for (const where of ['learn', 'playground']) {
        const reset = all('RESETTING').find((entry) => entry.where === where);
        check(reset?.none === true && reset.noneAfter === true, `${where} shows Reset with nothing edited: ${JSON.stringify(reset)}`);
        check(reset?.shown === true, `${where} shows no Reset once a file is edited: ${JSON.stringify(reset)}`);
        check(reset?.asking.words === 'Discard your changes?' && reset.asking.keep && !reset.asking.run, `${where}'s Reset does not ask in its row: ${JSON.stringify(reset?.asking)}`);
        check(reset && Math.abs(reset.asking.height - reset.height) < 0.5, `${where}'s question changes its row's height: ${reset?.height} to ${reset?.asking.height}`);
        check(reset && reset.asking.discard === reset.asking.warn, `${where}'s Discard is not the warning's colour: ${reset?.asking.discard}`);
        check(reset?.kept === true, `${where}'s Keep does not keep the edit`);
        check(reset?.discarded === true, `${where}'s Discard does not remove the edit`);
    }
    for (const where of ['learn', 'playground']) {
        const going = all('RUNNING').find((entry) => entry.where === where);
        check(going?.during.stop && !going.during.reset && !going.during.asking, `${where} offers Reset, or its question stands in Stop's place, while a run goes: ${JSON.stringify(going?.during)}`);
        check(going?.after.run && going.after.reset && !going.after.asking, `${where}'s Run and Reset are not back once its run ended: ${JSON.stringify(going?.after)}`);
    }
    const picker = one('PICKER');
    console.log(`APP E2E PICKER on ${leg}: ${JSON.stringify(picker?.titles)}`);
    if (picker?.phone) {
        picker.titles.forEach(({ title, pick, text }) => check(pick - text <= PICK_CHROME_PX, `the samples' picker does not hug "${title}": ${Math.round(pick)} px for ${Math.round(text)} px of title`));
    }
    const inset = one('INSET');
    console.log(`APP E2E INSET on ${leg}: ${JSON.stringify(inset)}`);

    const app = shippedApp();
    if (app && existsSync(app)) {
        console.log(`APP E2E SIZE on ${leg}: ${basename(app)} ${(sizeOf(app) / MB).toFixed(1)} MB`);
        try {
            const kept = filesOf(app).filter((file) => SAMPLE_LICENSES.test(file.replaceAll('\\', '/')));
            check(kept.length === 0, `the app carries ${kept.length} of the samples' own licenses beside the list they went into: ${kept.slice(0, 3).join(', ')}`);
        } catch (error) {
            check(false, `what ${app} holds could not be listed: ${error.message.split('\n')[0]}`);
        }
    } else {
        check(false, `the app this leg ships is not at ${app}`);
    }

    const listed = one('LICENSES');
    console.log(`APP E2E LICENSES on ${leg}: ${listed?.rows.length} rows; Rust's own library opened in ${listed?.opened?.ms} ms, ${listed?.opened?.length} characters`);
    for (const [what, names] of SAMPLE_ROWS) check(listed?.names.some((name) => names.includes(name)), `Licenses has no row of ${what}: ${listed?.names.join(', ')}`);
    check(listed && new Set(listed.rows).size === listed.rows.length, `Licenses lists a component more than once: ${listed?.rows.join(' | ')}`);
    check(listed?.before.open === false && listed.before.text === false, `Rust's own library's row was open, or its text on the page, before its user opened it: ${JSON.stringify(listed?.before)}`);
    check(listed?.opened?.open === true && listed.opened.notice, `Rust's own library's row did not show its notice once opened: ${JSON.stringify(listed?.opened)}`);
    check(inset && inset.scrolled > 0 && inset.viewTop >= inset.inset - 0.5, `what the page scrolls shows under the status bar: ${JSON.stringify(inset)}`);

    const line = one('FRAME')?.lines.find((each) => each.text.startsWith('PROBE '));
    const probe = line ? JSON.parse(line.text.slice('PROBE '.length)) : null;
    console.log(`APP E2E FRAME on ${leg}: ${JSON.stringify(probe)}`);
    problems.push(...probeProblems(probe));
    const table = waysTable({
        probe, navigations: one('NAVIGATIONS'), tries: one('TRIES'), heard: ways.heard, agent: starts[0]?.agent,
    });
    console.log(`APP E2E WAYS on ${leg}:\n${table.map((row) => JSON.stringify(row)).join('\n')}`);
    // A known way stays open on the web views that have it (docs/known-issues.md): the run says what it found.
    for (const row of table.filter(({ isKnown }) => isKnown)) console.log(`APP E2E KNOWN ${row.way} ${row.verdict} on ${leg}`);
    for (const row of table.filter(({ isKnown }) => !isKnown)) check(row.verdict !== 'open', `${row.way} leaves the frame: ${row.got}${row.heard.length ? `, heard ${row.heard.join(', ')}` : ''}`);

    for (const requests of all('REQUESTS')) check(requests.off.length === 0, `the page asked off the app for ${requests.off.join(', ')}`);

    // The page asks for an update of its own once it has said that it works (src/updates.js).
    const [update] = stand.updates;
    check(/^(darwin|ios|linux|win32|android)-[0-9a-f]{16}\.page-update$/.test(update) && stand.updates.every((each) => each === update),
        `the app asked for updates of its page as ${JSON.stringify([...new Set(stand.updates)])}`);
    console.log(`APP E2E UPDATES on ${leg}: ${update}, asked ${stand.updates.length} times`);

    // Back right after Learn and the Playground: a step's page a script opened closes, the app in front; at Learn's root,
    // the entries the history holds and the Backs that left the app, measured.
    if (platform === 'android') {
        const learnBack = one('LEARNBACK');
        check(learnBack?.closed === true && learnBack.inFront === true && learnBackLeft !== null,
            `Back on a step of Learn's right after Learn and the Playground left ${JSON.stringify({ ...learnBack, left: learnBackLeft })}`);
        console.log(`APP E2E BACKS on ${leg}: ${learnBack?.entries} entries in the history at Learn's root; the app left at Back ${learnBackLeft?.presses}, to ${learnBackLeft?.left}`);
    }

    const account = accountProblems({
        one: (what) => (what === 'BACK' && one('BACK') ? { ...one('BACK'), left: leftAfterBack } : one(what)),
        terminal: stand.terminal,
        names: stand.names,
        secrets: stand.secrets,
        output: output.join('\n'),
        isPhone,
        isAndroid: platform === 'android',
        canPressMenu: platform === 'android' || leg === 'windows',
        hasProjects: HAS_PROJECTS,
    });
    if (account.sweep) console.log(`APP E2E SWEEP on ${leg}: ${stand.names.length} names, ${account.sweep.refused} refused, ${account.sweep.open} reached, ${account.sweep.absent.length} absent`);
    if (!HAS_PROJECTS) console.log(`APP E2E NOT RUN without Projects on ${leg}: ${account.notRun.join('; ')}`);
    problems.push(...account.problems);
    if (!HAS_PROJECTS) problems.push(...withoutProblems(one('WITHOUT')));
    console.log(`APP E2E DEVICE on ${leg}: the clipboard ${canReadClipboard ? 'read' : 'not read'} past the page, the dialog ${canPressDialog ? 'pressed' : 'not pressed'}, the camera ${CAMERA.canAllow ? `allowed, ${CAMERA.hasCamera ? 'a picture taken' : 'none to take'}${CAMERA.answersSystem ? ", the system's question answered" : ''}` : "not allowed: the system's own question waits for a person (e2e/device-check.md)"}`);
    const { allowed: picture, frameAfter } = one('CAMERAALLOWED') ?? {};
    if (picture) console.log(`APP E2E CAMERA on ${leg}: ${JSON.stringify(picture)}${frameAfter ? `, the frame's own request after: ${JSON.stringify(frameAfter)}` : ''}`);
    problems.push(...deviceProblems({
        one, isPhone, canReadClipboard, canPressDialog, camera: CAMERA,
    }));

    const hiddenSheets = all('HIDDEN');
    check(hiddenSheets.length === 0, `a sheet stayed open in an area that does not show at the end of ${hiddenSheets.map((value) => value.step).join(', ')}`);

    const kept = one('KEPT');
    check(kept?.kept === true, `an edit of ${kept?.row} was not kept across the app's restart`);
    check(kept?.gone === true, `Reset did not remove the edit of ${kept?.row}`);
    if (shotsDir && (isPhone || process.platform === 'darwin')) check(shotsTaken.length === SHOTS, `${shotsTaken.length} screenshots were taken, of ${SHOTS}: ${shotsTaken.join(', ')}`);
    return problems;
}

// What Android shows as the run gives up: the activity resumed, the window in focus, whether the app's process lives,
// and the end of the device's whole log, of every process and buffer.
function printAndroidAtGivingUp() {
    const shell = (...args) => spawnSync(adb, ['shell', ...args], { encoding: 'utf8', timeout: GIVE_UP_LOOK_MS, maxBuffer: 64 * MB }).stdout ?? '';
    const linesOf = (text, pattern) => text.split(/\r?\n/).filter((line) => pattern.test(line)).map((line) => line.trim()).join(' | ');
    console.error([
        '--- what Android shows as the run gives up:',
        `resumed: ${linesOf(shell('dumpsys', 'activity', 'activities'), /ResumedActivity/) || 'none'}`,
        `in focus: ${linesOf(shell('dumpsys', 'window'), /mCurrentFocus|mFocusedApp/) || 'none'}`,
        `the app's process: ${shell('pidof', TEST_ID).trim() || 'none'}`,
        `--- the device's log, its last ${GIVE_UP_LINES} lines:`,
        shell('logcat', '-d', '-b', 'all', '-t', String(GIVE_UP_LINES)),
    ].join('\n'));
}
setTimeout(() => {
    if (platform === 'android' && adb) printAndroidAtGivingUp();
    finish([`the run did not end in ${RUN_MS / 1000} s`]);
}, isMeasuring ? MEASURE_MS : RUN_MS).unref();
setTimeout(() => {
    if (!said.some(({ what }) => what === 'START')) finish([`the page said nothing in ${START_MS / 1000} s: is this a test build (CROSSBIND_APP_E2E=1)?`]);
}, START_MS).unref();
process.on('SIGINT', () => finish(['the run was stopped']));
process.on('SIGTERM', () => finish(['the run was stopped']));
// A token a run before left in this Mac's file-based keychain, which a rebuilt app would ask its user for.
if (!platform && process.platform === 'darwin') spawnSync('security', ['delete-generic-password', '-s', `${TEST_ID}.cloud`, '-a', `http://127.0.0.1:${CLOUD_PORT}`]);
try {
    ways = await listenForWays();
} catch (error) {
    finish([`the listener for the frame's ways: ${error.message}`]);
}
try {
    stand = await standIn({
        config,
        app: {
            handLink,
            coldLink,
            back: pressBack,
            pressClose,
            touch: touchTab,
            away: sendAway,
            fail: (problem) => finish([problem]),
            isPhone,
            isAndroid: platform === 'android',
            canPressMenu: platform === 'android' || leg === 'windows',
        },
        hasProjects: HAS_PROJECTS,
        routes: {
            // The run opens the sign-in's page where no system's sheet of iOS or macOS does (e2e/account.js browseByRun).
            plan: () => ({
                only: isMeasuring ? 'restart' : null, run: RUN_ID, projects: HAS_PROJECTS, opensSignIn: !(platform === 'ios' || (!isPhone && process.platform === 'darwin')),
            }),
            // The app's window brought to the front as its user brings it, on macOS through LaunchServices.
            front: () => {
                if (!isPhone && process.platform === 'darwin') execFileSync('open', ['-a', shippedApp()]);
                return {};
            },
            clipboard: () => clipboardAnswer(clipboardText()),
            dialog: dialogOf,
            camera: () => CAMERA,
            cameraQuestion,
            native: answerNative,
            tabs: () => ({ tabs: tabsOnScreen() }),
            chosenSide: async () => ({ side: await chosenSide() }),
            awayAndBack,
            backsToLeave,
            shot: screenshot,
        },
    });
} catch (error) {
    finish([`the stand-in for crossbind cloud: ${error.message}`]);
}
await launch();
watchCopies();
