// crossbind app build and crossbind app dev of a macOS app whose page each tool builds, one tool after another. The built
// app tells its sum, its platform and how many licenses it lists, and quits, and its page holds no other platform's code;
// the list is Vite's, which runs first, and what the tool itself puts in the page. On the tool's dev server the app
// tells them too, opens anew with the sum an edit of its native code makes and quits, which ends the tool's dev server
// and crossbind; for a tool with no dev server of its own crossbind serves the page itself, which served.mjs checks edit
// by edit. With -p ios or -p android, the session crossbind serves is checked so in the iOS Simulator, which crossbind
// boots, or on the Android device attached, which ANDROID_SERIAL names among several; there is no build to run there.
// Usage: node run.mjs [-p ios|android] [tool ...], every tool, or every tool crossbind serves, without one.
import fs from 'node:fs';
import path from 'node:path';
import {
    APP_TIMEOUT_MS, BUILD_TIMEOUT_MS, CROSSBIND, DEV_TIMEOUT_MS, ENV, accepts, assert, filesUnder, started, timedOut,
} from './helpers.mjs';
import checkServed from './served.mjs';

// Whether the tool empties the folder of the apps for a build, which crossbind does in Vite's and Rsbuild's place, keeping
// the apps of the other platforms, the rest emptying nothing there, as Next's apps are in dist/, beside the export in
// out/ which every next build empties; whether crossbind serves the page itself, as for a tool with no dev server of its
// own; the folder the page goes to, which esbuild's script names apart, as crossbind's session must leave it out; what
// the build is given; and the packages the page's licenses list beside Vite's, which the tool puts in the page.
// webpack keeps in its chunks a module it cannot tell is free of side effects, though the page uses none of its exports:
// crossbind/app re-exports back, which Rollup renders nothing of. Next adds its runtime, the copies it ships of React,
// path-to-regexp and process among it.
const WEBPACK_KEPT = ['@crossbind/extension-back'];
const NEXT_RUNTIME = [
    '@swc/helpers', 'next', 'path-to-regexp', 'process', 'react', 'react-builtin', 'react-dom', 'react-dom-builtin',
    'react-server-dom-webpack-builtin', 'scheduler', 'scheduler-builtin',
];
const TOOL_RUNS = {
    vite: { empties: true },
    rsbuild: { empties: true, extras: WEBPACK_KEPT },
    rspack: { empties: false, extras: WEBPACK_KEPT },
    webpack: { empties: false, extras: WEBPACK_KEPT },
    next: { empties: false, buildArgs: ['--webpack'], extras: [...WEBPACK_KEPT, ...NEXT_RUNTIME] },
    rollup: { empties: false, isServed: true },
    rolldown: { empties: false, isServed: true },
    esbuild: { empties: false, isServed: true, out: 'www' },
    bun: { empties: false, isServed: true },
};
const TOOLS = Object.keys(TOOL_RUNS);
const SERVED = TOOLS.filter((tool) => TOOL_RUNS[tool].isServed);
const PLATFORMS = ['macos', 'ios', 'android'];
const REFERENCE = 'vite';
// Turbopack, Next's default, says nothing of the modules a build holds, whose licenses the page lists.
const TURBOPACK_STOP = 'build the page with webpack, with next build --webpack or crossbind app build --webpack';
const LIST = 'crossbind-licenses.json';
// The licenses Vite's build of the page lists, once it ran.
let reference = null;

const entryOf = ({ name, version, license }) => `${name}@${version} ${license}`;
const toldLicenses = (told) => told.match(/ licenses=(\S+)/)?.[1];

// A build under Turbopack of a page that reads its licenses stops, saying how to build it, and the next one too, which
// Turbopack's cache answers.
async function checkTurbopackStops(project) {
    fs.rmSync(path.join(project, '.next'), { recursive: true, force: true });
    for (const run of ['cold', 'cached']) {
        const build = started(CROSSBIND, ['app', 'build', '-p', 'macos'], { cwd: project, env: ENV });
        const code = await timedOut(build.exited, BUILD_TIMEOUT_MS, `crossbind app build under Turbopack, ${run},`);
        assert(code !== 0 && build.output().includes(TURBOPACK_STOP), `a ${run} build under Turbopack ended with ${code}, without saying to build with webpack`);
    }
}

// The list beside the glue in the app's page, whose length the page told: Vite's, and what the tool itself adds.
function checkLicenses(tool, app, told) {
    const file = filesUnder(path.join(app, 'Contents', 'Resources', 'page')).find((name) => path.basename(name) === LIST);
    assert(file, `the app's page holds no ${LIST}`);
    const list = JSON.parse(fs.readFileSync(file, 'utf8'));
    assert(Number(toldLicenses(told)) === list.length, `the page told ${toldLicenses(told)} licenses, and ${LIST} lists ${list.length}`);
    const entries = list.map(entryOf);
    if (tool === REFERENCE) {
        reference = entries;
        return;
    }
    const missing = reference.filter((entry) => !entries.includes(entry));
    const extra = list.filter((entry) => !reference.includes(entryOf(entry))).map(({ name }) => name).sort();
    const extras = [...(TOOL_RUNS[tool].extras ?? [])].sort();
    assert(missing.length === 0, `the page's licenses lack what Vite's list: ${missing.join(', ')}`);
    assert(extra.join() === extras.join(), `beside Vite's, the page's licenses list ${extra.join(', ') || 'nothing'}, where the tool puts ${extras.join(', ') || 'nothing'} in the page`);
}

async function checkBuild(tool) {
    const project = path.join(import.meta.dirname, tool);
    const name = `crossbind-e2e-app-${tool}`;
    const dist = path.join(project, TOOL_RUNS[tool].out ?? 'dist');
    // What a build for another platform left, and a file of no build's.
    const kept = path.join(dist, `${name}-linux-x64`, 'kept.txt');
    const stale = path.join(dist, 'stale.txt');
    fs.mkdirSync(path.dirname(kept), { recursive: true });
    fs.writeFileSync(kept, '');
    fs.writeFileSync(stale, '');
    if (tool === 'next') await checkTurbopackStops(project);
    const build = started(CROSSBIND, ['app', 'build', '-p', 'macos', ...(TOOL_RUNS[tool].buildArgs ?? [])], { cwd: project, env: ENV });
    const code = await timedOut(build.exited, BUILD_TIMEOUT_MS, 'crossbind app build');
    assert(code === 0, `crossbind app build ended with ${code}`);
    assert(fs.existsSync(kept), "the build took the Linux app's folder away");
    const { empties } = TOOL_RUNS[tool];
    assert(fs.existsSync(stale) !== empties, empties ? 'the build left the folder unemptied' : 'the build emptied the folder, which the tool does not');
    const app = path.join(dist, `${name}.app`);
    const page = filesUnder(path.join(app, 'Contents', 'Resources', 'page')).filter((file) => /\.(m?js|html)$/.test(file))
        .map((file) => fs.readFileSync(file, 'utf8')).join('\n');
    assert(page.includes('APP_TOOLS'), "the app holds no page the tool built");
    assert(!page.includes('APP_TOOLS_IOS_ONLY') && !page.includes('CROSSBIND_APP_PLATFORM'), "the page keeps the code of another platform's app");
    const run = started(path.join(app, 'Contents', 'MacOS', name), [], { env: ENV });
    const told = await run.line(new RegExp(`APP_TOOLS ${tool} sum=5 platform=macos url=crossbind://[^\\n]* licenses=\\S+`), APP_TIMEOUT_MS);
    const appCode = await timedOut(run.exited, APP_TIMEOUT_MS, 'the app');
    assert(appCode === 0, `the app ended with ${appCode}`);
    checkLicenses(tool, app, told);
    return [told];
}

async function checkDev(tool, platform) {
    if (TOOL_RUNS[tool].isServed) return checkServed(tool, { project: path.join(import.meta.dirname, tool), isCopyingStyle: tool === 'esbuild', platform });
    const project = path.join(import.meta.dirname, tool);
    const source = path.join(project, 'src', 'native', 'sample.cpp');
    const original = fs.readFileSync(source, 'utf8');
    // In its own process group, which a failed check ends whole: crossbind, the tool and the app.
    const dev = started(CROSSBIND, ['app', 'dev', '-p', 'macos'], { cwd: project, env: ENV, detached: true });
    try {
        // The dev server has no list of the page's licenses.
        const first = await dev.line(new RegExp(`APP_TOOLS ${tool} sum=5 platform=macos url=http://localhost:\\d+/\\S* licenses=none`), DEV_TIMEOUT_MS);
        fs.writeFileSync(source, original.replace('return a + b;', 'return a + b + 2;'));
        const reopened = await dev.line(new RegExp(`APP_TOOLS ${tool} sum=7 platform=macos url=http://localhost:\\d+/`), DEV_TIMEOUT_MS);
        const code = await timedOut(dev.exited, APP_TIMEOUT_MS, 'crossbind app dev, once the app quit,');
        assert(code === 0, `crossbind app dev ended with ${code}`);
        // The app's session builds the debug host alone: the tool builds no app, which would sign it and build for release.
        assert(!/is signed ad hoc|-mt-release\//.test(dev.output()), 'the tool built an app during development');
        const port = Number(first.match(/localhost:(\d+)/)[1]);
        assert(!(await accepts(port)), `the dev server still listens on port ${port}`);
        return [first, reopened];
    } finally {
        fs.writeFileSync(source, original);
        if (dev.child.exitCode === null && dev.child.signalCode === null) {
            try {
                process.kill(-dev.child.pid, 'SIGTERM');
            } catch {
                // It ended meanwhile.
            }
        }
    }
}

const args = process.argv.slice(2);
const platformAt = args.indexOf('-p');
const platform = platformAt === -1 ? 'macos' : args[platformAt + 1];
const asked = platformAt === -1 ? args : args.filter((_, at) => at !== platformAt && at !== platformAt + 1);
if (!PLATFORMS.includes(platform)) {
    console.error(`run.mjs runs on ${PLATFORMS.join(', ')}, and not ${platform ?? 'a platform -p leaves unnamed'}.`);
    process.exit(2);
}
const isDesktop = platform === 'macos';
const runs = isDesktop ? TOOLS : SERVED;
// Every page's licenses are compared with Vite's, which a run of the others builds first.
const tools = asked.length === 0 ? runs : [...(isDesktop && !asked.includes(REFERENCE) ? [REFERENCE] : []), ...asked];
const unknown = tools.find((tool) => !runs.includes(tool));
if (unknown) {
    console.error(`run.mjs runs ${runs.join(', ')} on ${platform}, and not ${unknown}.`);
    process.exit(2);
}
const steps = isDesktop ? [['build', checkBuild], ['dev', checkDev]] : [['dev', checkDev]];
const where = isDesktop ? '' : ` on ${platform}`;
const failures = [];
for (const tool of tools) {
    for (const [step, check] of steps) {
        const startedAt = Date.now();
        try {
            const told = await check(tool, platform);
            console.log(`\napp-tools: ${tool} ${step}${where} passed in ${((Date.now() - startedAt) / 1000).toFixed(1)} s: ${told.join(' | ')}\n`);
        } catch (error) {
            failures.push(`${tool} ${step}${where}: ${error.message}`);
            console.log(`\napp-tools: ${tool} ${step}${where} FAILED: ${error.message}\n`);
        }
    }
}
if (failures.length > 0) {
    console.error(`app-tools failed:\n${failures.join('\n')}`);
    process.exit(1);
}
