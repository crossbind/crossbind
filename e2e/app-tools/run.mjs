// crossbind app build and crossbind app dev of a macOS app whose page each tool builds, one tool after another. The built
// app tells its sum and platform and quits, and its page holds no other platform's code. On the tool's dev server the app
// tells them too, opens anew with the sum an edit of its native code makes and quits, which ends the tool's dev server
// and crossbind; for a tool with no dev server of its own crossbind serves the page itself, which served.mjs checks edit
// by edit. Usage: node run.mjs [tool ...], every tool without one.
import fs from 'node:fs';
import path from 'node:path';
import {
    APP_TIMEOUT_MS, BUILD_TIMEOUT_MS, CROSSBIND, DEV_TIMEOUT_MS, ENV, accepts, assert, filesUnder, started, timedOut,
} from './helpers.mjs';
import checkServed from './served.mjs';

// Whether the tool empties the folder of the apps for a build, which crossbind does in Rsbuild's place, keeping the apps
// of the other platforms, the rest emptying nothing there, as Next's apps are in dist/, beside the export in out/ which
// every next build empties; whether crossbind serves the page itself, as for a tool with no dev server of its own; and
// the folder the page goes to, which esbuild's script names apart, as crossbind's session must leave it out.
const TOOL_RUNS = {
    rsbuild: { empties: true },
    rspack: { empties: false },
    webpack: { empties: false },
    next: { empties: false },
    rollup: { empties: false, isServed: true },
    esbuild: { empties: false, isServed: true, out: 'www' },
    bun: { empties: false, isServed: true },
};
const TOOLS = Object.keys(TOOL_RUNS);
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
    const build = started(CROSSBIND, ['app', 'build', '-p', 'macos'], { cwd: project, env: ENV });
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
    const told = await run.line(new RegExp(`APP_TOOLS ${tool} sum=5 platform=macos url=crossbind://\\S*`), APP_TIMEOUT_MS);
    const appCode = await timedOut(run.exited, APP_TIMEOUT_MS, 'the app');
    assert(appCode === 0, `the app ended with ${appCode}`);
    return [told];
}

async function checkDev(tool) {
    if (TOOL_RUNS[tool].isServed) return checkServed(tool, { project: path.join(import.meta.dirname, tool), isCopyingStyle: tool === 'esbuild' });
    const project = path.join(import.meta.dirname, tool);
    const source = path.join(project, 'src', 'native', 'sample.cpp');
    const original = fs.readFileSync(source, 'utf8');
    // In its own process group, which a failed check ends whole: crossbind, the tool and the app.
    const dev = started(CROSSBIND, ['app', 'dev', '-p', 'macos'], { cwd: project, env: ENV, detached: true });
    try {
        const first = await dev.line(new RegExp(`APP_TOOLS ${tool} sum=5 platform=macos url=http://localhost:\\d+/`), DEV_TIMEOUT_MS);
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

const asked = process.argv.slice(2);
const tools = asked.length > 0 ? asked : TOOLS;
const unknown = tools.find((tool) => !TOOLS.includes(tool));
if (unknown) {
    console.error(`run.mjs runs ${TOOLS.join(', ')}, and not ${unknown}.`);
    process.exit(2);
}
const failures = [];
for (const tool of tools) {
    for (const [step, check] of [['build', checkBuild], ['dev', checkDev]]) {
        const startedAt = Date.now();
        try {
            const told = await check(tool);
            console.log(`\napp-tools: ${tool} ${step} passed in ${((Date.now() - startedAt) / 1000).toFixed(1)} s: ${told.join(' | ')}\n`);
        } catch (error) {
            failures.push(`${tool} ${step}: ${error.message}`);
            console.log(`\napp-tools: ${tool} ${step} FAILED: ${error.message}\n`);
        }
    }
}
if (failures.length > 0) {
    console.error(`app-tools failed:\n${failures.join('\n')}`);
    process.exit(1);
}
